#!/usr/bin/env python3
# Controleert elk spel in een echte browser: laadt de pagina, speelt er wat op
# los (klikken, toetsen, opnieuw) en kijkt of er fouten opduiken. Maakt ook per
# spel een schermafbeelding voor de documentatie.
#
# Gebruik:  python3 scripts/controle-spellen.py [poort] [--geen-beelden]
import glob
import json
import os
import shutil
import subprocess
import sys
import tempfile
import time
import urllib.request

sys.path.insert(0, os.path.expanduser(os.environ.get("CDP_HULP", "~/tools")))
from cdp import CDP  # noqa: E402

WORTEL = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DOCS = os.path.join(WORTEL, "docs", "spelen")
POORT = int(sys.argv[1]) if len(sys.argv) > 1 and sys.argv[1].isdigit() else 8232
BASIS = "http://127.0.0.1:{}".format(POORT)
BEELDEN = "--geen-beelden" not in sys.argv
ALLEEN = []
for i, argument in enumerate(sys.argv):
    if argument == "--alleen" and i + 1 < len(sys.argv):
        ALLEEN = [s for s in sys.argv[i + 1].split(",") if s]
PROFIEL = os.path.join(tempfile.gettempdir(), "speelhal-controle-profiel")

# Deze code loopt mee in elke spelpagina voordat het spel zelf begint.
VANG = """
window.__fouten = [];
window.addEventListener('error', function (e) { window.__fouten.push('fout: ' + (e.message || e.error)); });
window.addEventListener('unhandledrejection', function (e) { window.__fouten.push('belofte: ' + e.reason); });
window.onerror = function (m, u, l) { window.__fouten.push('onerror: ' + m + ' op regel ' + l); return false; };
"""

SPELEN = """(() => {
  const knoppen = [...document.querySelectorAll('#vlak button')].slice(0, 4);
  knoppen.forEach(k => { try { k.click(); } catch (e) {} });
  ['ArrowUp', 'ArrowRight', 'ArrowDown', 'ArrowLeft', 'a', 'e', '3', ' '].forEach(k => {
    document.dispatchEvent(new KeyboardEvent('keydown', { key: k, bubbles: true }));
  });
  const invoer = document.querySelector('#vlak input');
  if (invoer) {
    invoer.value = 'test';
    invoer.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
  }
  const opnieuw = document.getElementById('hud-opnieuw');
  if (opnieuw) opnieuw.click();
  return true;
})()"""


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
         "--hide-scrollbars", "--mute-audio", "--remote-debugging-port=0",
         "--user-data-dir=" + PROFIEL, "--window-size=1280,900", "about:blank"],
        env=omgeving, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    actief = os.path.join(PROFIEL, "DevToolsActivePort")
    for _ in range(80):
        if os.path.exists(actief):
            break
        time.sleep(0.25)
    else:
        proc.kill()
        sys.exit("Chromium startte niet (geen DevToolsActivePort)")
    with open(actief) as f:
        poort = int(f.readline().strip())
    verzoek = urllib.request.Request("http://127.0.0.1:{}/json/new?about:blank".format(poort), method="PUT")
    with urllib.request.urlopen(verzoek, timeout=10) as antwoord:
        doel = json.load(antwoord)
    return proc, CDP(doel["webSocketDebuggerUrl"])


def spellen():
    with urllib.request.urlopen(BASIS + "/api/spellen", timeout=10) as antwoord:
        return json.load(antwoord)["spellen"]


def keur(b, spel):
    b.call("Page.navigate", url="{}/spel/{}/".format(BASIS, spel["id"]))
    for _ in range(24):
        if b.js("!!document.getElementById('hud-score')"):
            break
        time.sleep(0.25)
    time.sleep(0.4)
    heeft_hud = bool(b.js("!!document.getElementById('hud-score')"))
    heeft_opnieuw = bool(b.js("typeof window.spelOpnieuw === 'function'"))
    b.js(SPELEN)
    time.sleep(0.7)
    fouten = [str(f) for f in (b.js("window.__fouten || []") or [])][:4]
    if BEELDEN:
        os.makedirs(DOCS, exist_ok=True)
        b.call("Emulation.setDeviceMetricsOverride", width=980, height=720, deviceScaleFactor=1, mobile=False)
        time.sleep(0.35)
        b.schermafbeelding(os.path.join(DOCS, "{}.png".format(spel["id"])))
    return {"id": spel["id"], "naam": spel["naam"], "hud": heeft_hud, "opnieuw": heeft_opnieuw, "fouten": fouten}


def main():
    proc, b = start_browser()
    try:
        b.call("Page.enable")
        b.call("Runtime.enable")
        b.call("Page.addScriptToEvaluateOnNewDocument", source=VANG)
        lijst = spellen()
        if ALLEEN:
            lijst = [s for s in lijst if s["id"] in ALLEEN]
            ontbreekt = [s for s in ALLEEN if s not in [x["id"] for x in lijst]]
            if ontbreekt:
                sys.exit("Niet gevonden (spel.json ontbreekt of is ongeldig): " + ", ".join(ontbreekt))
        print("{} spellen; elk wordt in een echte browser geopend en bespeeld.\n".format(len(lijst)))
        fout = 0
        for spel in lijst:
            uit = keur(b, spel)
            if uit["fouten"] or not uit["hud"] or not uit["opnieuw"]:
                fout += 1
                print("  \033[1;31mnee\033[0m  {:16s} hud={} opnieuw={} {}".format(
                    uit["id"], uit["hud"], uit["opnieuw"], "; ".join(uit["fouten"])))
            else:
                print("  \033[1;32mok\033[0m   {:16s} {}".format(uit["id"], uit["naam"]))
        print("\n{} van {} spellen zonder fouten.".format(len(lijst) - fout, len(lijst)))
        sys.exit(1 if fout else 0)
    finally:
        proc.kill()


if __name__ == "__main__":
    main()
