#!/usr/bin/env python3
# Maakt een pdf met de lijst van spellen die de Speelhal nog kan nabouwen:
# herkenbare browserspellen die op internet bestaan, hier opnieuw als eigen code.
#
# Gebruik:  python3 scripts/maak-lijst-pdf.py [bron.json] [uitvoer.pdf]
import base64
import glob
import html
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
DOCS = os.path.join(WORTEL, "docs")
BRON = os.path.abspath(sys.argv[1]) if len(sys.argv) > 1 else "/tmp/nabouw-lijst.json"
PDF_PAD = os.path.abspath(sys.argv[2]) if len(sys.argv) > 2 else os.path.join(DOCS, "speelhal-nabouwen.pdf")
HTML_PAD = os.path.join(tempfile.gettempdir(), "speelhal-nabouw.html")
PROFIEL = os.path.join(tempfile.gettempdir(), "speelhal-lijst-profiel")

SOORTEN = [("arcade", "Arcade en reflex"), ("puzzel", "Puzzel"), ("denken", "Denken en quiz"),
           ("woord", "Woord"), ("getal", "Getal en rekenen"), ("bord", "Bord"), ("kaart", "Kaart")]

KOP = """<!DOCTYPE html>
<html lang="nl"><head><meta charset="utf-8"><style>
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; }
  body { margin: 0; font-family: "DejaVu Sans", Arial, sans-serif; color: #1b1f2a; }
  .pagina { width: 210mm; min-height: 297mm; padding: 18mm 16mm; page-break-after: always; position: relative; }
  h1 { margin: 0 0 6px; font-size: 26px; }
  h2 { font-size: 15px; margin: 22px 0 8px; color: #2563eb; border-bottom: 2px solid #dfe4ee; padding-bottom: 4px; }
  .kolommen { column-count: 2; column-gap: 12mm; }
  .rij { break-inside: avoid; margin: 0 0 9px; padding-left: 26px; position: relative; }
  .rij .nr { position: absolute; left: 0; top: 1px; font-size: 11px; color: #8792a6; font-weight: 700; }
  .rij .nm { font-weight: 700; font-size: 12.5px; }
  .rij .ui { font-size: 11px; color: #4a5262; }
  .rij .bg { font-size: 9px; color: #0f9d58; font-weight: 700; text-transform: uppercase; letter-spacing: .3px; }
  .omslag { display: flex; flex-direction: column; justify-content: center; }
  .groot { font-size: 90px; font-weight: 800; color: #2563eb; line-height: 1; }
  .sub { font-size: 17px; color: #4a5262; margin: 6px 0 26px; }
  .uitleg { font-size: 13px; line-height: 1.6; max-width: 150mm; }
  .tellen { margin: 24px 0; columns: 2; font-size: 13px; }
  .let-op { margin-top: 26px; background: #f4f6fb; border-left: 4px solid #2563eb; padding: 14px 16px; font-size: 12px; line-height: 1.6; }
  .voet { position: absolute; left: 16mm; right: 16mm; bottom: 10mm; font-size: 10px; color: #8792a6; display: flex; justify-content: space-between; }
</style></head><body>"""


def omslag(spellen):
    per = {}
    for s in spellen:
        per[s["soort"]] = per.get(s["soort"], 0) + 1
    rijen = "".join("<div>{} <b>({})</b></div>".format(
        dict(SOORTEN).get(k, k), v) for k, v in sorted(per.items(), key=lambda x: -x[1]))
    nieuw = sum(1 for s in spellen if not s.get("gebouwd"))
    gebouwd = sum(1 for s in spellen if s.get("gebouwd"))
    return """<section class="pagina omslag">
  <div class="groot">{aantal}</div>
  <h1>Spellen die de Speelhal nog kan nabouwen</h1>
  <div class="sub">Herkenbare browserspellen die op internet bestaan, opnieuw gemaakt als eigen code</div>
  <p class="uitleg">Dit is een lijst van spellen die op heel veel plekken op GitHub als open source staan
  en die de Speelhal met <b>eigen code</b> kan nabouwen. Van elk spel worden alleen het <b>idee en de
  spelregel</b> overgenomen &mdash; die zijn niet auteursrechtelijk beschermd. De code zelf wordt
  opnieuw geschreven, in het Nederlands, in het eigen spelcontract van de Speelhal. Er zit dus geen
  code of licentie van een ander in. De bronnen staan in <code>docs/bronnen.md</code>.</p>
  <div class="tellen">{rijen}</div>
  <p class="uitleg"><b>{nieuw} nog te bouwen</b> en <b>{gebouwd} al gebouwd</b> (die staan al in de
  Speelhal). De nummers staan per groep in dit boekje.</p>
  <div class="let-op"><b>Eerlijkheid van de namen:</b> belooft een naam een bekende regel (dammen,
  patience, yahtzee, backgammon, ...), dan speelt het spel die regel ook echt. Lukt dat niet
  betrouwbaar, dan krijgt het spel een eerlijker naam in plaats van een halfgemaakte regel.</div>
</section>""".format(aantal=len(spellen), rijen=rijen, nieuw=nieuw, gebouwd=gebouwd)


def pagina(spellen, nummer, laatste):
    per = {}
    for s in spellen:
        per.setdefault(s["soort"], []).append(s)
    blokken = []
    for soort, titel in SOORTEN:
        if soort not in per:
            continue
        rijen = "".join(
            """<div class="rij"><span class="nr">{nr}</span><span class="nm">{nm}</span>{bg}<div class="ui">{ui}</div></div>""".format(
                nr=s["nummer"], nm=html.escape(s["naam"]),
                bg=' <span class="bg">al gebouwd</span>' if s.get("gebouwd") else "",
                ui=html.escape(s["uitleg"]))
            for s in per[soort])
        blokken.append('<h2>{titel} ({n})</h2><div class="kolommen">{rijen}</div>'.format(
            titel=titel, n=len(per[soort]), rijen=rijen))
    return """<section class="pagina">
  {blokken}
  <div class="voet"><span>Speelhal &middot; lijst om na te bouwen</span><span>pagina {nr} van {laatste}</span></div>
</section>""".format(blokken="".join(blokken), nr=nummer, laatste=laatste)


def main():
    with open(BRON, encoding="utf-8") as f:
        spellen = json.load(f)
    for i, s in enumerate(spellen, 1):
        s["nummer"] = i
    # Splits de lijst in pagina's van ongeveer 60 spellen, per groep op volgorde.
    orde = {k: i for i, (k, _) in enumerate(SOORTEN)}
    spellen.sort(key=lambda s: (orde.get(s["soort"], 99), s["naam"].lower()))
    for i, s in enumerate(spellen, 1):
        s["nummer"] = i
    bladzijden = [spellen[i:i + 58] for i in range(0, len(spellen), 58)]
    laatste = len(bladzijden) + 1
    delen = [KOP, omslag(spellen)]
    for i, blad in enumerate(bladzijden, 1):
        delen.append(pagina(blad, i + 1, laatste))
    delen.append("</body></html>")
    with open(HTML_PAD, "w", encoding="utf-8") as f:
        f.write("".join(delen))
    print("HTML: {} ({:.1f} MB, {} pagina's)".format(HTML_PAD, os.path.getsize(HTML_PAD) / 1e6, laatste))

    kandidaten = [os.environ["CHROME"]] if os.environ.get("CHROME") else []
    kandidaten += sorted(glob.glob(os.path.expanduser("~/.hermes/tools/chromium-*/chrome-linux64/chrome")))
    kandidaten += [p for p in (shutil.which(n) for n in ("google-chrome", "chromium")) if p]
    if not kandidaten:
        sys.exit("Geen Chromium gevonden; zet CHROME=/pad/naar/chrome")
    shutil.rmtree(PROFIEL, ignore_errors=True)
    os.makedirs(PROFIEL, exist_ok=True)
    omgeving = dict(os.environ)
    omgeving["LD_LIBRARY_PATH"] = ":".join([os.path.expanduser("~/.local/lib"),
        os.path.expanduser("~/.local/chromedeps/root/usr/lib/x86_64-linux-gnu"), omgeving.get("LD_LIBRARY_PATH", "")])
    proc = subprocess.Popen([kandidaten[-1], "--headless=new", "--no-sandbox", "--disable-gpu", "--disable-dev-shm-usage",
                             "--remote-debugging-port=0", "--user-data-dir=" + PROFIEL, "about:blank"],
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
        b = CDP(json.load(antwoord)["webSocketDebuggerUrl"])
    try:
        b.sok.settimeout(180)
        b.call("Page.enable")
        b.call("Page.navigate", url="file://" + HTML_PAD)
        begin = time.time()
        while time.time() - begin < 60:
            if b.js("document.readyState === 'complete' && document.querySelectorAll('.pagina').length > 0"):
                break
            time.sleep(0.4)
        uit = b.call("Page.printToPDF", printBackground=True, paperWidth=8.27, paperHeight=11.69,
                     marginTop=0, marginBottom=0, marginLeft=0, marginRight=0, preferCSSPageSize=True)
        gegevens = uit.get("data") or uit.get("result", {}).get("data")
        if not gegevens:
            sys.exit("Geen PDF-gegevens terug van Chromium: {}".format(str(uit)[:200]))
        with open(PDF_PAD, "wb") as f:
            f.write(base64.b64decode(gegevens))
        print("PDF: {} ({:.2f} MB)".format(PDF_PAD, os.path.getsize(PDF_PAD) / 1e6))
    finally:
        proc.kill()


if __name__ == "__main__":
    main()
