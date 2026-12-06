#!/usr/bin/env bash
# ═══════════════════════════════════════════════════════
#  Werdens Tools Stack — Proxmox LXC installer
#  Draai dit als root op de Proxmox host:
#    bash werdens-tools-install.sh
#
#  Overschrijven:
#    CTID=109 IP=192.168.1.230 bash werdens-tools-install.sh
# ═══════════════════════════════════════════════════════
set -euo pipefail

CTID=${CTID:-109}
IP=${IP:-192.168.1.230}
GW="192.168.1.1"
BRIDGE="vmbr0"
STORAGE=${STORAGE:-local-lvm}
HOSTNAME="werdens-tools"
MEMORY=4096
SWAP=1024
DISK=30
CORES=2
OLLAMA="http://192.168.1.235:11434"

GROEN='\033[0;32m'; GEEL='\033[1;33m'; ROOD='\033[0;31m'; NC='\033[0m'
ok()   { echo -e "${GROEN}✓ $*${NC}"; }
info() { echo -e "${GEEL}→ $*${NC}"; }
fout() { echo -e "${ROOD}✗ $*${NC}"; exit 1; }

echo ""
echo "╔══════════════════════════════════════════╗"
echo "║      Werdens Tools Stack installer       ║"
echo "║  FFmpeg · Pandoc · Manim · Aider         ║"
echo "║  Open WebUI (RAG) · Dashboard            ║"
echo "╚══════════════════════════════════════════╝"
info "CTID=$CTID  IP=$IP  Ollama=$OLLAMA"
echo ""

[[ "$(id -u)" -eq 0 ]] || fout "Draai als root op de Proxmox host"
pct status "$CTID" &>/dev/null && fout "CTID $CTID bestaat al — kies een ander: CTID=110 bash $0"

# ── Template ─────────────────────────────────────────
info "Debian 12 template ophalen..."
pveam update &>/dev/null || true
TMPL_NAME=$(pveam available --section system 2>/dev/null \
  | grep "debian-12-standard" | sort -V | tail -1 | awk '{print $2}')
[[ -z "$TMPL_NAME" ]] && fout "Geen debian-12-standard template gevonden"
pveam list local 2>/dev/null | grep -q "$TMPL_NAME" \
  || pveam download local "$TMPL_NAME"
ok "Template: $TMPL_NAME"

# ── LXC aanmaken ─────────────────────────────────────
info "LXC aanmaken..."
pct create "$CTID" "local:vztmpl/$TMPL_NAME" \
  --hostname "$HOSTNAME" \
  --memory "$MEMORY" \
  --swap "$SWAP" \
  --cores "$CORES" \
  --net0 "name=eth0,bridge=${BRIDGE},ip=${IP}/24,gw=${GW}" \
  --storage "$STORAGE" \
  --rootfs "${STORAGE}:8" \
  --unprivileged 1 \
  --features nesting=1 \
  --start 0
pct resize "$CTID" rootfs "${DISK}G" &>/dev/null || true
pct start "$CTID"
sleep 10
ok "LXC $CTID gestart op $IP"

IN() { pct exec "$CTID" -- bash -c "$1"; }

# ── Systeem updaten ───────────────────────────────────
info "Systeem updaten en pakketten installeren..."
IN "apt-get update -qq && apt-get upgrade -y -qq"
IN "apt-get install -y -qq \
  curl wget git ca-certificates \
  python3 python3-pip python3-venv python3-dev \
  build-essential pkg-config \
  ffmpeg \
  libcairo2-dev libpango1.0-dev libgdk-pixbuf2.0-dev libffi-dev \
  fonts-liberation fonts-dejavu-core \
  sox libsox-fmt-all \
  texlive-latex-base texlive-fonts-recommended \
  xvfb"
ok "Systeem pakketten klaar (ffmpeg, cairo, LaTeX)"

# ── Pandoc binair ─────────────────────────────────────
info "Pandoc installeren..."
PANDOC_VER=$(curl -s https://api.github.com/repos/jgm/pandoc/releases/latest \
  | grep '"tag_name"' | cut -d'"' -f4)
IN "curl -sL https://github.com/jgm/pandoc/releases/download/${PANDOC_VER}/pandoc-${PANDOC_VER}-linux-amd64.tar.gz \
  | tar -xzC /tmp/ && cp /tmp/pandoc-${PANDOC_VER}/bin/pandoc /usr/local/bin/ && chmod +x /usr/local/bin/pandoc"
IN "pandoc --version | head -1"
ok "Pandoc $PANDOC_VER"

# ── Python venv ───────────────────────────────────────
info "Python venv aanmaken en tools installeren..."
IN "python3 -m venv /opt/werdens-tools"
IN "source /opt/werdens-tools/bin/activate && pip install --upgrade pip setuptools wheel -q"
IN "source /opt/werdens-tools/bin/activate && pip install manim -q"
IN "source /opt/werdens-tools/bin/activate && pip install aider-chat -q"
IN "source /opt/werdens-tools/bin/activate && pip install open-webui -q"
IN "source /opt/werdens-tools/bin/activate && python3 -c 'import manim; print(\"manim\", manim.__version__)'"
IN "source /opt/werdens-tools/bin/activate && aider --version 2>&1 | head -1"
ok "Manim, Aider, Open WebUI geïnstalleerd"

# ── Mappen ────────────────────────────────────────────
IN "mkdir -p /srv/renders /srv/docs /srv/exports /etc/werdens-tools /var/lib/open-webui"

# ── Open WebUI config ─────────────────────────────────
info "Open WebUI configureren..."
SECRET=$(head -c 32 /dev/urandom | xxd -p)
pct exec "$CTID" -- bash -c "cat > /etc/werdens-tools/openwebui.env << ENVEOF
OLLAMA_BASE_URL=${OLLAMA}
WEBUI_SECRET_KEY=${SECRET}
DATA_DIR=/var/lib/open-webui
PORT=3001
WEBUI_NAME=Werdens AI
ENABLE_SIGNUP=false
ENVEOF"
ok "Open WebUI config klaar"

# ── Aider wrapper ─────────────────────────────────────
pct exec "$CTID" -- bash -c 'cat > /usr/local/bin/aider-werdens << WEOF
#!/bin/bash
source /opt/werdens-tools/bin/activate
MODEL=$(curl -s '"${OLLAMA}"'/api/tags 2>/dev/null \
  | python3 -c "import sys,json; m=json.load(sys.stdin).get(\"models\",[]); print(m[0][\"name\"] if m else \"llama3.2:3b\")")
exec aider \
  --model "ollama/$MODEL" \
  --ollama-api-base "'"${OLLAMA}"'" \
  --no-auto-commits \
  "$@"
WEOF
chmod +x /usr/local/bin/aider-werdens'
ok "Aider wrapper: aider-werdens"

# ── Dashboard Python script (op host schrijven, dan pushen) ──
info "Dashboard bouwen..."
TMPPY=$(mktemp /tmp/dashboard.XXXX.py)
cat > "$TMPPY" << 'HEREDOC_END'
#!/usr/bin/env python3
"""Werdens Tools Dashboard — poort 8080"""
import http.server, json, subprocess, os, tempfile, urllib.request, shutil
from pathlib import Path

RENDERS = Path("/srv/renders")
EXPORTS = Path("/srv/exports")

# Lees Ollama URL uit omgeving (ingesteld via systemd)
OLLAMA = os.environ.get("OLLAMA_URL", "http://192.168.1.235:11434")

STIJL = """
:root{--bg:#f4f7fb;--pane:#fff;--line:#e3eaf4;--txt:#0f172a;--accent:#2ea3f2;
  --accent-d:#1e73be;--merk:linear-gradient(118deg,#5ff0e8 0%,#2ea3f2 55%,#1e73be 100%)}
*{box-sizing:border-box;margin:0;padding:0}
body{background:var(--bg);color:var(--txt);font:15px/1.6 system-ui,sans-serif}
header.kop{background:var(--merk);color:#fff;padding:14px 24px;display:flex;align-items:center;gap:12px}
header.kop h1{font-size:1.1rem;font-weight:700}
header.kop small{opacity:.8;font-size:.8rem}
.raster{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:16px;padding:24px;max-width:1200px;margin:0 auto}
.kaart{background:var(--pane);border:1px solid var(--line);border-radius:10px;overflow:hidden}
.kaart-kop{padding:14px 16px;border-bottom:1px solid var(--line);font-weight:600;display:flex;align-items:center;gap:8px}
.kaart-body{padding:16px}
.kaart-body p{font-size:.85rem;color:#64748b;margin-bottom:12px}
.knop{display:inline-flex;align-items:center;gap:6px;padding:8px 16px;border-radius:6px;border:none;cursor:pointer;font-size:.85rem;font-weight:600;text-decoration:none;transition:background .15s}
.knop.primair{background:var(--accent);color:#fff}
.knop.primair:hover{background:var(--accent-d)}
.knop.secundair{background:var(--line);color:var(--txt)}
textarea,input[type=text],select{width:100%;padding:8px;border:1px solid var(--line);border-radius:6px;font-size:.85rem;font-family:monospace;resize:vertical;margin-top:4px}
label{display:block;font-size:.8rem;font-weight:600;margin-top:10px}
.uitvoer{background:#0f172a;color:#e2e8f0;padding:12px;border-radius:6px;font-size:.8rem;font-family:monospace;white-space:pre-wrap;max-height:200px;overflow-y:auto;margin-top:10px}
.badge{display:inline-block;padding:2px 8px;border-radius:12px;font-size:.7rem;font-weight:700}
.groen{background:#dcfce7;color:#166534}
.rood{background:#fee2e2;color:#991b1b}
code.blok{display:block;background:var(--line);padding:8px;border-radius:6px;font-size:.8rem;line-height:1.8}
"""

PAGE = """<!DOCTYPE html>
<html lang="nl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Werdens Tools</title>
<style>__STIJL__</style>
</head>
<body>
<header class="kop">
  <span style="font-size:1.5rem">&#128295;</span>
  <div><h1>Werdens Tools</h1>
  <small>FFmpeg &middot; Pandoc &middot; Manim &middot; Aider &middot; Open WebUI</small></div>
</header>
<div class="raster">

  <div class="kaart">
    <div class="kaart-kop"><span>&#129302;</span> Open WebUI <span class="badge groen">RAG</span></div>
    <div class="kaart-body">
      <p>Upload documenten (PDF, Word) en stel vragen. Verbonden met jouw lokale Ollama.</p>
      <a href="http://__IP__:3001" target="_blank" class="knop primair">Openen &#8594;</a>
    </div>
  </div>

  <div class="kaart">
    <div class="kaart-kop"><span>&#127916;</span> Manim animator</div>
    <div class="kaart-body">
      <p>Plak Manim Python-code. De animatie wordt als MP4 gerenderd.</p>
      <label>Manim code</label>
      <textarea id="manimcode" rows="6">from manim import *

class VoorbeeldAnimatie(Scene):
    def construct(self):
        cirkel = Circle(color=BLUE)
        tekst = Text("Werdens", font_size=36)
        self.play(Create(cirkel))
        self.play(Write(tekst))
        self.wait(1)</textarea>
      <br><br>
      <button class="knop primair" onclick="manimRender()">&#9654; Renderen</button>
      <div id="manimlink"></div>
    </div>
  </div>

  <div class="kaart">
    <div class="kaart-kop"><span>&#128196;</span> Pandoc converter</div>
    <div class="kaart-body">
      <p>Zet Markdown om naar PDF, Word of HTML.</p>
      <label>Markdown tekst</label>
      <textarea id="pdtekst" rows="5"># Mijn document

Tekst hier met **vet** en *cursief*.

## Sectie 2

- Punt 1
- Punt 2</textarea>
      <label>Uitvoerformaat</label>
      <select id="pdfmt">
        <option value="pdf">PDF</option>
        <option value="docx">Word (.docx)</option>
        <option value="html">HTML</option>
        <option value="epub">EPUB</option>
      </select>
      <br><br>
      <button class="knop primair" onclick="pandocConvert()">&#128196; Omzetten</button>
      <div id="pdlink" style="margin-top:10px"></div>
    </div>
  </div>

  <div class="kaart">
    <div class="kaart-kop"><span>&#127909;</span> FFmpeg</div>
    <div class="kaart-body">
      <p>Converteer video of audio. Bestanden staan in /srv/renders/ en /srv/exports/</p>
      <label>Commando (na "ffmpeg -y")</label>
      <input type="text" id="ffcmd" value="-f lavfi -i testsrc=duration=3:size=640x360:rate=25 /srv/exports/test.mp4">
      <br><br>
      <button class="knop primair" onclick="ffmpegTaak()">&#9654; Uitvoeren</button>
      <div class="uitvoer" id="ffuit" style="display:none"></div>
    </div>
  </div>

  <div class="kaart">
    <div class="kaart-kop"><span>&#128187;</span> Codevraag (via Ollama)</div>
    <div class="kaart-body">
      <p>Stel een codevraag. Het antwoord komt van jouw lokale Ollama.</p>
      <label>Vraag</label>
      <textarea id="aidervraag" rows="3" placeholder="Schrijf een Python functie die..."></textarea>
      <br><br>
      <button class="knop primair" onclick="aiderVraag()">&#128172; Vragen</button>
      <div class="uitvoer" id="aiderout" style="display:none"></div>
    </div>
  </div>

  <div class="kaart">
    <div class="kaart-kop"><span>&#128225;</span> Status</div>
    <div class="kaart-body" id="status"><p>Laden...</p></div>
  </div>

</div>
<script>
async function manimRender() {
  const code = document.getElementById('manimcode').value;
  const el = document.getElementById('manimlink');
  el.innerHTML = '<p style="color:#64748b;font-size:.85rem">Renderen... (kan 30-60 sec duren)</p>';
  const r = await fetch('/api/manim', {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({code})});
  const d = await r.json();
  if (d.bestand) {
    el.innerHTML = '<br><a href="/download/' + d.bestand + '" class="knop secundair">&#11015; Download video</a>';
  } else {
    el.innerHTML = '<div class="uitvoer">' + (d.fout || 'Fout') + '</div>';
  }
}

async function pandocConvert() {
  const tekst = document.getElementById('pdtekst').value;
  const fmt = document.getElementById('pdfmt').value;
  const el = document.getElementById('pdlink');
  el.textContent = 'Omzetten...';
  const r = await fetch('/api/pandoc', {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({tekst, fmt})});
  const d = await r.json();
  if (d.bestand) {
    el.innerHTML = '<a href="/download/' + d.bestand + '" class="knop secundair">&#11015; Download ' + d.bestand + '</a>';
  } else {
    el.innerHTML = '<div class="uitvoer">' + (d.fout || 'Fout') + '</div>';
  }
}

async function ffmpegTaak() {
  const args = document.getElementById('ffcmd').value;
  const el = document.getElementById('ffuit');
  el.style.display = 'block';
  el.textContent = 'Bezig...';
  const r = await fetch('/api/ffmpeg', {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({args})});
  const d = await r.json();
  el.textContent = d.uitvoer || d.fout || 'Klaar';
}

async function aiderVraag() {
  const vraag = document.getElementById('aidervraag').value;
  const el = document.getElementById('aiderout');
  el.style.display = 'block';
  el.textContent = 'Bezig (kan even duren)...';
  const r = await fetch('/api/codevraag', {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({vraag})});
  const d = await r.json();
  el.textContent = d.antwoord || d.fout || 'Geen antwoord';
}

async function laadStatus() {
  try {
    const r = await fetch('/api/status');
    const d = await r.json();
    document.getElementById('status').innerHTML =
      Object.entries(d).map(([k,v]) =>
        '<div style="display:flex;justify-content:space-between;padding:5px 0;border-bottom:1px solid var(--line)">'
        + '<span style="font-size:.85rem">' + k + '</span>'
        + '<span class="badge ' + (v ? 'groen' : 'rood') + '">' + (v ? '&#10003; actief' : '&#10007; uit') + '</span>'
        + '</div>'
      ).join('');
  } catch(e) {}
}

laadStatus();
setInterval(laadStatus, 30000);
</script>
</body>
</html>"""

def stuur_json(handler, data, code=200):
    body = json.dumps(data).encode()
    handler.send_response(code)
    handler.send_header("Content-Type", "application/json")
    handler.send_header("Content-Length", str(len(body)))
    handler.end_headers()
    handler.wfile.write(body)

def stuur_html(handler, html):
    body = html.encode()
    handler.send_response(200)
    handler.send_header("Content-Type", "text/html; charset=utf-8")
    handler.send_header("Content-Length", str(len(body)))
    handler.end_headers()
    handler.wfile.write(body)

class Handler(http.server.BaseHTTPRequestHandler):
    def log_message(self, fmt, *args): pass

    def do_GET(self):
        if self.path in ("/", "/index.html"):
            ip = self.headers.get("Host", "localhost:8080").split(":")[0]
            html = PAGE.replace("__STIJL__", STIJL).replace("__IP__", ip)
            stuur_html(self, html)
        elif self.path == "/api/status":
            def chk(cmd):
                try:
                    subprocess.run(cmd.split(), capture_output=True, timeout=3)
                    return True
                except Exception:
                    return False
            ollama_ok = False
            try:
                urllib.request.urlopen(OLLAMA + "/api/tags", timeout=3)
                ollama_ok = True
            except Exception:
                pass
            stuur_json(self, {
                "FFmpeg": chk("ffmpeg -version"),
                "Pandoc": chk("pandoc --version"),
                "Manim": chk("/opt/werdens-tools/bin/python3 -c import manim"),
                "Aider": chk("/opt/werdens-tools/bin/aider --version"),
                "Open WebUI :3001": chk("curl -s http://localhost:3001"),
                "Ollama verbinding": ollama_ok,
            })
        elif self.path.startswith("/download/"):
            naam = self.path[10:].lstrip("/")
            for d in [RENDERS, EXPORTS]:
                pad = d / naam
                if pad.exists() and pad.is_file():
                    data = pad.read_bytes()
                    ctype = "video/mp4" if naam.endswith(".mp4") else "application/octet-stream"
                    self.send_response(200)
                    self.send_header("Content-Type", ctype)
                    self.send_header("Content-Disposition", f"attachment; filename={naam}")
                    self.send_header("Content-Length", str(len(data)))
                    self.end_headers()
                    self.wfile.write(data)
                    return
            stuur_json(self, {"fout": "Niet gevonden"}, 404)
        else:
            stuur_json(self, {"fout": "Niet gevonden"}, 404)

    def do_POST(self):
        lengte = int(self.headers.get("Content-Length", 0))
        body = json.loads(self.rfile.read(lengte))

        if self.path == "/api/manim":
            code = body.get("code", "")
            try:
                with tempfile.NamedTemporaryFile(suffix=".py", mode="w", delete=False, dir="/tmp") as f:
                    f.write(code)
                    scriptpad = f.name
                naam_scene = "Scene"
                for regel in code.splitlines():
                    if "class " in regel and "Scene" in regel:
                        naam_scene = regel.split("class ")[1].split("(")[0].strip()
                        break
                r = subprocess.run(
                    ["/opt/werdens-tools/bin/python3", "-m", "manim",
                     scriptpad, naam_scene, "--media_dir", "/srv/renders", "-ql"],
                    capture_output=True, text=True, timeout=300,
                    env={**os.environ, "DISPLAY": ":99"}
                )
                os.unlink(scriptpad)
                for root, _, files in os.walk("/srv/renders"):
                    for f in sorted(files):
                        if f.endswith(".mp4"):
                            src = Path(root) / f
                            dst = RENDERS / "laatste.mp4"
                            shutil.copy(str(src), str(dst))
                            stuur_json(self, {"bestand": "laatste.mp4"})
                            return
                stuur_json(self, {"fout": (r.stderr or r.stdout)[-1500:]})
            except Exception as e:
                stuur_json(self, {"fout": str(e)})

        elif self.path == "/api/pandoc":
            tekst = body.get("tekst", "")
            fmt = body.get("fmt", "pdf")
            ext = {"pdf": "pdf", "docx": "docx", "html": "html", "epub": "epub"}.get(fmt, "pdf")
            naam = f"document.{ext}"
            uitpad = EXPORTS / naam
            try:
                with tempfile.NamedTemporaryFile(suffix=".md", mode="w", delete=False) as f:
                    f.write(tekst)
                    invpad = f.name
                r = subprocess.run(["pandoc", invpad, "-o", str(uitpad)],
                                   capture_output=True, text=True, timeout=60)
                os.unlink(invpad)
                if r.returncode == 0:
                    stuur_json(self, {"bestand": naam})
                else:
                    stuur_json(self, {"fout": r.stderr})
            except Exception as e:
                stuur_json(self, {"fout": str(e)})

        elif self.path == "/api/ffmpeg":
            args = body.get("args", "")
            try:
                r = subprocess.run(
                    ["ffmpeg", "-y"] + args.split(),
                    capture_output=True, text=True, timeout=120
                )
                stuur_json(self, {"uitvoer": (r.stdout + r.stderr)[-2000:]})
            except Exception as e:
                stuur_json(self, {"fout": str(e)})

        elif self.path == "/api/codevraag":
            vraag = body.get("vraag", "")
            try:
                # Haal beschikbare modellen op
                modellen = []
                try:
                    with urllib.request.urlopen(OLLAMA + "/api/tags", timeout=5) as resp:
                        modellen = json.loads(resp.read()).get("models", [])
                except Exception:
                    pass
                model = modellen[0]["name"] if modellen else "llama3.2:3b"
                payload = json.dumps({
                    "model": model,
                    "messages": [
                        {"role": "system", "content": "Je bent een expert programmeur. Geef korte werkende code met uitleg in het Nederlands."},
                        {"role": "user", "content": vraag}
                    ],
                    "stream": False
                }).encode()
                req = urllib.request.Request(
                    OLLAMA + "/api/chat",
                    data=payload,
                    headers={"Content-Type": "application/json"},
                    method="POST"
                )
                with urllib.request.urlopen(req, timeout=180) as resp:
                    data = json.loads(resp.read())
                    stuur_json(self, {"antwoord": data.get("message", {}).get("content", "Geen antwoord")})
            except Exception as e:
                stuur_json(self, {"fout": str(e)})

        else:
            stuur_json(self, {"fout": "Niet gevonden"}, 404)

if __name__ == "__main__":
    import socketserver
    socketserver.TCPServer.allow_reuse_address = True
    print(f"Werdens Tools Dashboard → http://0.0.0.0:8080")
    with socketserver.TCPServer(("", 8080), Handler) as srv:
        srv.serve_forever()
HEREDOC_END

pct push "$CTID" "$TMPPY" /opt/werdens-tools-dashboard.py
rm -f "$TMPPY"
ok "Dashboard script gepusht"

# ── Systemd services ──────────────────────────────────
info "Systemd services aanmaken..."

# Open WebUI service
pct exec "$CTID" -- bash -c 'cat > /etc/systemd/system/open-webui.service << EOF
[Unit]
Description=Open WebUI RAG document chat
After=network.target

[Service]
EnvironmentFile=/etc/werdens-tools/openwebui.env
ExecStart=/opt/werdens-tools/bin/open-webui serve
WorkingDirectory=/var/lib/open-webui
Restart=on-failure
RestartSec=10
TimeoutStartSec=120

[Install]
WantedBy=multi-user.target
EOF'

# Dashboard service
pct exec "$CTID" -- bash -c "cat > /etc/systemd/system/werdens-tools.service << EOF
[Unit]
Description=Werdens Tools Dashboard
After=network.target

[Service]
Environment=OLLAMA_URL=${OLLAMA}
ExecStart=/usr/bin/python3 /opt/werdens-tools-dashboard.py
Restart=on-failure
RestartSec=5

[Install]
WantedBy=multi-user.target
EOF"

# Xvfb voor Manim headless rendering
pct exec "$CTID" -- bash -c 'cat > /etc/systemd/system/xvfb.service << EOF
[Unit]
Description=Xvfb virtueel scherm voor Manim
After=network.target

[Service]
ExecStart=/usr/bin/Xvfb :99 -screen 0 1920x1080x24
Restart=on-failure

[Install]
WantedBy=multi-user.target
EOF'

IN "systemctl daemon-reload"
IN "systemctl enable --now xvfb"
IN "systemctl enable --now werdens-tools"
IN "systemctl enable open-webui"
IN "systemctl start open-webui" || true

ok "Alle services gestart"
sleep 5

# ── Dashboard check ───────────────────────────────────
info "Dashboard controleren..."
IN "curl -s http://localhost:8080/api/status | python3 -m json.tool" || true

# ── Klaar ─────────────────────────────────────────────
echo ""
echo "════════════════════════════════════════════"
ok "Werdens Tools Stack geïnstalleerd!"
echo ""
echo "  &#127760; Dashboard:       http://${IP}:8080"
echo "  &#129302; Open WebUI:      http://${IP}:3001"
echo "  &#128187; Aider (SSH):     ssh root@${IP}  dan: aider-werdens"
echo "  &#127909; Renders map:     /srv/renders/"
echo "  &#128196; Exports map:     /srv/exports/"
echo ""
echo "  Verbonden met Ollama: ${OLLAMA}"
echo "════════════════════════════════════════════"
echo ""
echo "Open WebUI kan nog 1-2 min starten."
echo "Eerste bezoek: maak een admin account aan op poort 3001."
