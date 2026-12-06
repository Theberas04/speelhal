#!/usr/bin/env bash
# Maakt de LXC voor de Speelhal (of gaat verder met een half-ingerichte).
set -uo pipefail

CT_HOSTNAME="${CT_HOSTNAME:-speelhal}"
CTID="${CTID:-}"
CORES="${CORES:-2}"
GEHEUGEN="${GEHEUGEN:-1024}"
SCHIJF="${SCHIJF:-8}"
BRUG="${BRUG:-vmbr0}"
DEBIAN_MAJOR="${DEBIAN_MAJOR:-13}"
KIT="${KIT_DIR:-/opt/speelhal-kit}"
REPO="${REPO:-Theberas04/speelhal}"
DROOG="${DROOG:-0}"
ARCH="${ARCH:-$(dpkg --print-architecture)}"

log()  { printf '\033[1;36m==>\033[0m %s\n' "$*"; }
warn() { printf '\033[1;33m[!]\033[0m %s\n' "$*"; }
die()  { printf '\033[1;31m[fout]\033[0m %s\n' "$*" >&2; exit 1; }

# ---- opslag kiezen: lokaal eerst, en proeven of er geschreven mag worden
opslag_pad() {
  local s="$1" t pad
  t="$(pvesm status 2>/dev/null | awk -v s="$s" 'NR>1 && $1==s{print $2}')"
  pad="$(awk -v s="$s" '$1 ~ /:$/ {naam=$2} naam==s && $1=="path" {print $2; exit}' /etc/pve/storage.cfg 2>/dev/null)"
  [ -n "$pad" ] || case "$t" in nfs|cifs|glusterfs) pad="/mnt/pve/$s" ;; esac
  printf '%s' "$pad"
}
opslag_schrijfbaar() {
  local pad; pad="$(opslag_pad "$1")"; [ -n "$pad" ] && { [ -d "$pad" ] || return 1; }
  [ -n "$pad" ] || return 0
  local proef="$pad/.schrijfproef.$$"
  touch "$proef" 2>/dev/null || return 1
  rm -f "$proef"
}
opslag_kandidaten() {
  pvesm status --content rootdir 2>/dev/null | awk 'NR>1 && $3=="active"{
      t=$2
      p = (t=="lvmthin" || t=="zfspool" || t=="btrfs") ? 1 : (t=="lvm" || t=="dir") ? 2 : 3
      printf "%d %019d %s\n", p, 999999999999999999-$6, $1
    }' | sort | awk '{print $3}'
}

OPSLAG=""
for kandidaat in $(opslag_kandidaten); do
  if opslag_schrijfbaar "$kandidaat"; then OPSLAG="$kandidaat"; break; fi
  warn "Opslag '$kandidaat' is niet beschrijfbaar (root_squash?); ik probeer de volgende."
done
[ -n "$OPSLAG" ] || die "Geen beschikbare opslag gevonden. Controleer 'pvesm status --content rootdir' en de rechten op de opslagmap."
log "Schijf op '$OPSLAG'"

# ---- sjabloon-opslag: apart van de schijf-opslag (rootdir ≠ vztmpl)
sjabloon_opslag_kandidaten() {
  pvesm status --content vztmpl 2>/dev/null | awk 'NR>1 && $3=="active"{print $1}'
}

SJABLOON_OPSLAG="${SJABLOON_OPSLAG:-}"
if [ -z "$SJABLOON_OPSLAG" ]; then
  # Zoek eerst een opslag die al sjablonen bevat (snelste pad)
  for kandidaat in $(sjabloon_opslag_kandidaten); do
    if pvesm list "$kandidaat" --content vztmpl 2>/dev/null | grep -q '\.tar\.\(zst\|gz\|xz\)'; then
      SJABLOON_OPSLAG="$kandidaat"; break
    fi
  done
fi
if [ -z "$SJABLOON_OPSLAG" ]; then
  # Geen bestaand sjabloon: neem de eerste actieve opslag die vztmpl ondersteunt
  SJABLOON_OPSLAG="$(sjabloon_opslag_kandidaten | head -1)"
fi
[ -n "$SJABLOON_OPSLAG" ] || die "Geen opslag gevonden die sjablonen ondersteunt (vztmpl). Controleer 'pvesm status --content vztmpl'."
log "Sjablonen op '$SJABLOON_OPSLAG'"

# ---- template: per architectuur, en de volledige naam moet er echt staan
beschikbaar() {
  pveam available --section system 2>/dev/null \
    | grep -oE "[A-Za-z0-9._+-]+\.tar\.(zst|gz|xz)" \
    | grep -E "^debian-${1}-standard_.*_${ARCH}\." | sort -V | tail -1 || true
}
template_aanwezig() { pvesm list "$SJABLOON_OPSLAG" --content vztmpl 2>/dev/null | grep -qF "$SJABLOON_OPSLAG:vztmpl/$1"; }

TEMPLATE="${TEMPLATE:-$(beschikbaar "$DEBIAN_MAJOR")}"
[ -n "$TEMPLATE" ] || die "Geen Debian-$DEBIAN_MAJOR-sjabloon voor $ARCH gevonden. Draai 'pveam update' en kijk met 'pveam available --section system | grep debian'."
case "$TEMPLATE" in *_${ARCH}.tar*) : ;; *) die "Sjabloon $TEMPLATE hoort niet bij $ARCH." ;; esac

if template_aanwezig "$TEMPLATE"; then
  log "Sjabloon $TEMPLATE staat al op $SJABLOON_OPSLAG"
else
  log "Sjabloon $TEMPLATE ophalen naar $SJABLOON_OPSLAG"
  [ "$DROOG" = "1" ] || pveam download "$SJABLOON_OPSLAG" "$TEMPLATE" >/dev/null 2>&1 || true
  if ! template_aanwezig "$TEMPLATE"; then
    # Probeer elke sjabloon-opslag langs als de hoofdkeuze niet werkt
    for alt_opslag in $(sjabloon_opslag_kandidaten); do
      if pvesm list "$alt_opslag" --content vztmpl 2>/dev/null | grep -qF "$alt_opslag:vztmpl/$TEMPLATE"; then
        warn "Sjabloon gevonden op alternatieve opslag '$alt_opslag'; ik gebruik die."
        SJABLOON_OPSLAG="$alt_opslag"; break
      fi
    done
  fi
  if ! template_aanwezig "$TEMPLATE"; then
    ALTERNATIEF="$(beschikbaar "$DEBIAN_MAJOR")"
    if [ -n "$ALTERNATIEF" ] && template_aanwezig "$ALTERNATIEF"; then
      warn "Het downloaden lukte niet; ik gebruik $ALTERNATIEF, dat staat er wel."
      TEMPLATE="$ALTERNATIEF"
    else
      warn "Het sjabloon staat nog niet op de opslag; pct create kan hierop stuklopen."
    fi
  fi
fi
TEMPLATE_PAD="$SJABLOON_OPSLAG:vztmpl/$TEMPLATE"

# ---- container-ID: clusterbreed, en een lus als Proxmox iets ziet wat wij niet zien
if [ -z "$CTID" ]; then
  CTID="$(pvesh get /cluster/nextid 2>/dev/null || true)"
  case "$CTID" in ''|*[!0-9]*) CTID=200 ;; esac
fi

onze_container() {
  pct status "$1" >/dev/null 2>&1 || return 1
  local naam; naam="$(pct config "$1" 2>/dev/null | sed -n 's/^hostname:[[:space:]]*//p' | head -1)"
  [ -n "$naam" ] && [ "$naam" = "$CT_HOSTNAME" ]
}

HERVATTEN=0
if onze_container "$CTID"; then
  HERVATTEN=1
  log "Container $CTID is al van $CT_HOSTNAME; ik sla het aanmaken over en ga verder met inrichten."
fi

if [ "${DROOG:-0}" = "1" ]; then
  log "DROOG=1: ik zou nu container $CTID aanmaken met sjabloon $TEMPLATE_PAD op $OPSLAG en daarna inrichten."
  exit 0
fi

if [ "$HERVATTEN" = "0" ]; then
  GELUKT=0
  for poging in 1 2 3 4 5 6 7 8 9 10; do
    if pct create "$CTID" "$TEMPLATE_PAD" \
        --hostname "$CT_HOSTNAME" \
        --cores "$CORES" --memory "$GEHEUGEN" --swap 512 \
        --rootfs "$OPSLAG:$SCHIJF" \
        --net0 "name=eth0,bridge=$BRUG,ip=dhcp" \
        --unprivileged 1 --features nesting=1 \
        --description "Speelhal: spelen en bijhouden" >/tmp/speelhal-create.log 2>&1; then
      GELUKT=1
      break
    fi
    if grep -qi "already exists" /tmp/speelhal-create.log; then
      warn "Nummer $CTID is al bezet; ik probeer $((CTID + 1))."
      CTID=$((CTID + 1))
      continue
    fi
    break
  done
  if [ "$GELUKT" != "1" ]; then
    printf '\033[1;31m[fout]\033[0m De container kon niet aangemaakt worden:\n' >&2
    tail -15 /tmp/speelhal-create.log | sed 's/^/    /' >&2
    die "Kijk in /tmp/speelhal-create.log. Er is geen container achtergebleven; je kunt dit script opnieuw draaien."
  fi
  log "Container $CTID aangemaakt"

  if ! pct start "$CTID"; then
    warn "Container $CTID startte niet. De oorzaak staat hieronder:"
    pct start "$CTID" --debug 2>&1 | tail -20 | sed 's/^/    /'
    die "De container is aangemaakt maar draait niet. Weghalen kan met: pct destroy $CTID"
  fi
fi

log "Wachten tot de container een adres heeft"
IP=""
for poging in $(seq 1 40); do
  IP="$(pct exec "$CTID" -- hostname -I 2>/dev/null | awk '{print $1}')"
  if [ -n "$IP" ]; then break; fi
  sleep 2
done
if [ -z "$IP" ]; then
  warn "Nog geen adres gezien; ik ga verder, want de inrichting werkt ook zonder netwerk naar buiten."
fi

log "De app-bestanden naar de container sturen"
TARBALL="$(mktemp -t speelhal-app.XXXXXXXX.tar.gz)"
trap 'rm -f "${TARBALL:-}"' EXIT
tar czf "$TARBALL" -C "$KIT" engine web games tests deploy version.txt || die "Kon de app-bestanden niet inpakken."
pct exec "$CTID" -- mkdir -p /opt/speelhal-inrichting || true
pct push "$CTID" "$TARBALL" /tmp/speelhal-app.tar.gz || die "Kon de app-bestanden niet naar de container sturen."
pct exec "$CTID" -- tar xzf /tmp/speelhal-app.tar.gz -C /opt/speelhal-inrichting || die "Kon de app-bestanden in de container niet uitpakken."

log "De container inrichten"
pct exec "$CTID" -- bash /opt/speelhal-inrichting/deploy/proxmox/provision-speelhal.sh || die "Het inrichten mislukte; kijk met: pct exec $CTID -- journalctl -u speelhal -n 40"

printf '\n\033[1;32mKlaar.\033[0m De Speelhal draait.\n'
printf '  Adres   : http://%s:8232\n' "${IP:-<ip-van-de-container>}"
printf '  Beheer  : de eerste die een account maakt op de site is beheerder.\n'
printf '  Controle: pct exec %s -- bash /opt/speelhal/deploy/proxmox/check-speelhal.sh\n' "$CTID"
printf '  Logboek : pct exec %s -- journalctl -u speelhal -f\n' "$CTID"
printf '  Bijwerk : pct exec %s -- bash /opt/speelhal/deploy/proxmox/update-speelhal.sh\n' "$CTID"
