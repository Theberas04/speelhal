#!/usr/bin/env python3
# Maakt de beelden voor de documentatie: het spellenrooster, een spel in de
# speler, de voortgang, het beheerpaneel, de telefoonversie -- en een korte video
# van een ronde door de site.
#
# De server wordt door dit script zelf gestart met een lege database, zodat de
# beelden altijd dezelfde, nette stand laten zien.
#
# Gebruik:  python3 scripts/shoot.py [poort]
import glob
import json
import os
import shutil
import subprocess
import sys
import tempfile
import time
import urllib.error
import urllib.request

sys.path.insert(0, os.path.expanduser(os.environ.get("CDP_HULP", "~/tools")))
from cdp import CDP  # noqa: E402

WORTEL = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DOCS = os.path.join(WORTEL, "docs")
POORT = int(sys.argv[1]) if len(sys.argv) > 1 and sys.argv[1].isdigit() else 8233
BASIS = "http://127.0.0.1:{}".format(POORT)
PROFIEL = os.path.join(tempfile.gettempdir(), "speelhal-shoot-profiel")
DEMODATA = os.path.join(tempfile.gettempdir(), "speelhal-demo-data")
FRAMES = os.path.join(tempfile.gettempdir(), "speelhal-frames")
BEELD_B = 1440
BEELD_H = 1000

# Wat de demo-gebruikers gespeeld hebben: (spel, score, tijd in ms, zetten, gewonnen)
UITSLAGEN = [
    ("slangen", 260, 96000, None, False), ("slangen", 180, 72000, None, False),
    ("2048", 1420, 240000, None, True), ("2048", 860, 180000, None, False),
    ("mijnenveger", 320, 118000, None, True), ("mijnenveger", 190, 165000, None, True),
    ("geheugen", 210, 74000, 22, True), ("botsbal", 380, 150000, None, True),
    ("pingpong", 50, 210000, None, True), ("galgje", 80, 64000, None, True),
    ("rekenen", 340, 60000, None, True), ("woordzoeker", 240, 132000, None, True),
    ("boterkaaseneieren", 30, 45000, None, True), ("mastermind", 60, 88000, 4, True),
    ("simon", 175, 120000, None, False), ("molslaan", 210, 30000, None, True),
]
LISA = [("slangen", 420, 88000, None, False), ("2048", 2016, 300000, None, True),
        ("geheugen", 190, 61000, 19, True), ("rekenen", 520, 60000, None, True)]


def start_server():
    shutil.rmtree(DEMODATA, ignore_errors=True)
    os.makedirs(DEMODATA, exist_ok=True)
    omgeving = dict(os.environ, SPEELHAL_DATA=DEMODATA, SPEELHAL_POORT=str(POORT))
    proc = subprocess.Popen([sys.executable, os.path.join(WORTEL, "engine", "server.py"), "--poort", str(POORT)],
                            env=omgeving, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    for _ in range(40):
        try:
            urllib.request.urlopen(BASIS + "/api/spellen", timeout=2)
            return proc
        except (urllib.error.URLError, OSError):
            time.sleep(0.3)
    proc.kill()
    sys.exit("De server startte niet op poort {}".format(POORT))


def post(pad, gegevens, koekjes=None):
    verzoek = urllib.request.Request(BASIS + pad, data=json.dumps(gegevens).encode(), method="POST",
                                     headers={"Content-Type": "application/json", "X-Speelhal": "1"})
    if koekjes:
        verzoek.add_header("Cookie", koekjes)
    with urllib.request.urlopen(verzoek, timeout=10) as antwoord:
        return antwoord.headers.get("Set-Cookie", ""), json.load(antwoord)


def vul_demo():
    koekje, _ = post("/api/registreer", {"naam": "demo", "wachtwoord": "speelhal123"})
    koekje = koekje.split(";")[0]
    for spel, score, tijd, zetten, gewonnen in UITSLAGEN:
        post("/api/uitslag", {"spel": spel, "score": score, "tijdMs": tijd, "zetten": zetten, "gewonnen": gewonnen}, koekje)
    lisa, _ = post("/api/registreer", {"naam": "lisa", "wachtwoord": "speelhal123"})
    lisa = lisa.split(";")[0]
    for spel, score, tijd, zetten, gewonnen in LISA:
        post("/api/uitslag", {"spel": spel, "score": score, "tijdMs": tijd, "zetten": zetten, "gewonnen": gewonnen}, lisa)
    post("/api/registreer", {"naam": "willem", "wachtwoord": "speelhal123"})
    return koekje


def chromium():
    kandidaten = [os.environ["CHROME"]] if os.environ.get("CHROME") else []
    kandidaten += sorted(glob.glob(os.path.expanduser("~/.hermes/tools/chromium-*/chrome-linux64/chrome")))
    kandidaten += [p for p in (shutil.which(n) for n in ("google-chrome", "chromium")) if p]
    if not kandidaten:
        sys.exit("Geen Chromium gevonden; zet CHROME=/pad/naar/chrome")
    return kandidaten[-1]


def start_browser():
    shutil.rmtree(PROFIEL, ignore_errors=True)
    os.makedirs(PROFIEL, exist_ok=True)
    omgeving = dict(os.environ)
    omgeving["LD_LIBRARY_PATH"] = ":".join([
        os.path.expanduser("~/.local/lib"),
        os.path.expanduser("~/.local/chromedeps/root/usr/lib/x86_64-linux-gnu"),
        omgeving.get("LD_LIBRARY_PATH", ""),
    ])
    proc = subprocess.Popen(
        [chromium(), "--headless=new", "--no-sandbox", "--disable-gpu", "--disable-dev-shm-usage",
         "--hide-scrollbars", "--mute-audio", "--force-color-profile=srgb", "--font-render-hinting=none",
         "--remote-debugging-port=0", "--user-data-dir=" + PROFIEL,
         "--window-size={},{}".format(BEELD_B, BEELD_H), "about:blank"],
        env=omgeving, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    actief = os.path.join(PROFIEL, "DevToolsActivePort")
    for _ in range(80):
        if os.path.exists(actief):
            break
        time.sleep(0.25)
    else:
        proc.kill()
        sys.exit("Chromium startte niet")
    with open(actief) as f:
        poort = int(f.readline().strip())
    verzoek = urllib.request.Request("http://127.0.0.1:{}/json/new?about:blank".format(poort), method="PUT")
    with urllib.request.urlopen(verzoek, timeout=10) as antwoord:
        return proc, CDP(json.load(antwoord)["webSocketDebuggerUrl"])


def maat(b, breedte, hoogte, dsf=1, mobiel=False):
    b.call("Emulation.setDeviceMetricsOverride", width=breedte, height=hoogte,
           deviceScaleFactor=dsf, mobile=mobiel)


def schiet(b, naam, breedte=BEELD_B, hoogte=BEELD_H, dsf=1, mobiel=False):
    maat(b, breedte, hoogte, dsf, mobiel)
    time.sleep(0.6)
    pad = os.path.join(DOCS, naam)
    b.schermafbeelding(pad)
    print("  {}".format(naam))
    return pad


def wacht(b, uitdrukking, seconden=15):
    for _ in range(int(seconden * 4)):
        if b.js(uitdrukking):
            return True
        time.sleep(0.25)
    return False


def film_start(b):
    shutil.rmtree(FRAMES, ignore_errors=True)
    os.makedirs(FRAMES, exist_ok=True)


def film_beelden(b, aantal=1):
    for _ in range(aantal):
        nummer = len(os.listdir(FRAMES))
        b.schermafbeelding(os.path.join(FRAMES, "beeld{:05d}.png".format(nummer)))


def main():
    os.makedirs(DOCS, exist_ok=True)
    server = start_server()
    browser = None
    try:
        vul_demo()
        browser, b = start_browser()
        b.call("Page.enable")
        b.call("Runtime.enable")
        b.call("Page.navigate", url=BASIS + "/")
        if not wacht(b, "document.querySelectorAll('.spelkaart').length > 10"):
            sys.exit("Het spellenrooster kwam niet op gang")
        # Inloggen als demo (de beheerder) zodat de voortgang gevuld is.
        b.js("""(() => {
          fetch('/api/inloggen', { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Speelhal': '1' },
            body: JSON.stringify({ naam: 'demo', wachtwoord: 'speelhal123' }) }).then(() => location.reload());
          return true;
        })()""")
        wacht(b, "!!document.getElementById('wie-naam') && !document.getElementById('wie-naam').classList.contains('verborgen')")
        time.sleep(0.6)

        print("Beelden maken:")
        schiet(b, "speelhal-spellen.png")
        film_start(b)

        # Een spel openen en echt spelen. 2048 is hiervoor het prettigst: je ziet de
        # blokken smelten en de score oplopen, en het potje loopt niet meteen af.
        b.js("""(() => {
          const kaart = [...document.querySelectorAll('.spelkaart')].find(k => k.textContent.includes('2048'));
          kaart.click();
          return true;
        })()""")
        wacht(b, "!document.getElementById('speelscherm').classList.contains('verborgen')")
        time.sleep(1.2)
        for _ in range(8):
            film_beelden(b)

        # Rustig echt zetten doen, met tussenpozen: dan loopt de score op.
        for toets in ("ArrowLeft", "ArrowDown", "ArrowRight", "ArrowUp") * 3:
            b.js("document.getElementById('speel-frame').contentDocument"
                 ".dispatchEvent(new KeyboardEvent('keydown', {key: '%s', bubbles: true}))" % toets)
            time.sleep(0.32)
            film_beelden(b)
        time.sleep(0.8)
        schiet(b, "speelhal-spelen.png")
        b.js("document.getElementById('speel-ranglijst').click()")
        time.sleep(0.6)
        schiet(b, "speelhal-ranglijst.png")
        for _ in range(8):
            film_beelden(b)
        b.js("document.getElementById('sluit-spel').click()")
        time.sleep(0.6)
        for _ in range(6):
            film_beelden(b)

        # De voortgang.
        b.js("document.querySelector('[data-paneel=voortgang]').click()")
        wacht(b, "document.querySelectorAll('#vorderingen tbody tr').length > 5")
        time.sleep(0.8)
        schiet(b, "speelhal-voortgang.png", hoogte=1240)
        for _ in range(10):
            film_beelden(b)

        # Het beheerpaneel.
        b.js("document.querySelector('[data-paneel=beheer]').click()")
        wacht(b, "document.querySelectorAll('#gebruikers tbody tr').length >= 3")
        time.sleep(0.8)
        schiet(b, "speelhal-beheer.png", hoogte=900)
        for _ in range(8):
            film_beelden(b)

        # De telefoonversie.
        b.js("document.querySelector('[data-paneel=spellen]').click()")
        time.sleep(0.8)
        schiet(b, "speelhal-telefoon.png", breedte=390, hoogte=844, dsf=2, mobiel=True)
        for _ in range(6):
            film_beelden(b)

        maak_video()
        print("\nKlaar. De beelden staan in docs/.")
    finally:
        if browser:
            browser.kill()
        server.terminate()


def maak_video():
    bron = os.path.join(FRAMES, "beeld%05d.png")
    doel = os.path.join(DOCS, "speelhal.mp4")
    uit = subprocess.run(
        ["ffmpeg", "-y", "-loglevel", "error", "-framerate", "6", "-i", bron,
         "-vf", "scale=trunc(iw/2)*2:trunc(ih/2)*2", "-c:v", "libx264", "-preset", "medium",
         "-crf", "24", "-pix_fmt", "yuv420p", "-movflags", "+faststart", doel],
        capture_output=True, text=True)
    if uit.returncode != 0:
        print("  (de video lukte niet: {})".format(uit.stderr.strip()[:300]))
        return
    aantal = len(os.listdir(FRAMES))
    print("  speelhal.mp4 ({} beelden, {:.1f}s, {:.0f} kB)".format(
        aantal, aantal / 6.0, os.path.getsize(doel) / 1024))


if __name__ == "__main__":
    main()
