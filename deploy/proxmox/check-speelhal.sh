#!/usr/bin/env bash
# Controleert de Speelhal in de container. Draai dit binnen de container.
set -uo pipefail

POORT="${SPEELHAL_POORT:-8080}"
APP="/opt/speelhal"
DATA_DIR="/var/lib/speelhal"
goed=0

toets() { # naam, commando
  if eval "$2" >/dev/null 2>&1; then printf '  \033[1;32mok\033[0m   %s\n' "$1"; else printf '  \033[1;31mnee\033[0m  %s\n' "$1"; goed=1; fi
}

echo "Speelhal -- controle"
toets "de map $APP bestaat"            "[ -f $APP/engine/server.py ]"
toets "de database-map $DATA_DIR"      "[ -d $DATA_DIR ]"
toets "de dienst draait"               "systemctl is-active --quiet speelhal"
toets "de poort $POORT antwoordt"      "curl -fsS http://127.0.0.1:$POORT/api/spellen"
toets "de versie is te lezen"          "curl -fsS http://127.0.0.1:$POORT/api/spellen | grep -q versie"
toets "de git-herkomst staat goed"     "git -C $APP rev-parse --abbrev-ref HEAD"

AANTAL="$(curl -fsS "http://127.0.0.1:$POORT/api/spellen" 2>/dev/null | python3 -c 'import json,sys; print(len(json.load(sys.stdin)["spellen"]))' 2>/dev/null || echo 0)"
echo
echo "Spellen gevonden: $AANTAL"
echo "Versie op schijf : $(cat $APP/version.txt 2>/dev/null || echo '?')"
echo "Laatste regels van de dienst:"
journalctl -u speelhal -n 5 --no-pager 2>/dev/null | sed 's/^/  /'
exit $goed
