#!/usr/bin/env python3
# Maakt de PDF met de 500 spellen: per spel een pagina met een getekende
# impressie van het bord. Dat zijn ontwerpen, geen schermafbeeldingen van
# bestaande spellen -- die staan in docs/spelen/.
#
# Gebruik:  python3 scripts/maak-pdf.py
import base64
import glob
import html
import json
import os
import random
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
# Bron, uitvoer en titel zijn te kiezen:
#   python3 scripts/maak-pdf.py [bron.json] [uitvoer.pdf] [titel]
BRON = os.path.abspath(sys.argv[1]) if len(sys.argv) > 1 else os.path.join(DOCS, "spellen-500.json")
PDF_PAD = os.path.abspath(sys.argv[2]) if len(sys.argv) > 2 else os.path.join(DOCS, "speelhal-500-spellen.pdf")
TITEL = sys.argv[3] if len(sys.argv) > 3 else "Spellen voor de Speelhal"
# Het tussenbestand is groot (tientallen MB); dat hoort niet in de repo.
HTML_PAD = os.path.join(os.environ.get("TMPDIR", "/tmp"),
                        "impressies-" + os.path.basename(PDF_PAD).replace(".pdf", "") + ".html")
PROFIEL = os.path.join(tempfile.gettempdir(), "speelhal-pdf-profiel")

PALET = ["#2563eb", "#7c3aed", "#0f9d58", "#e57000", "#0e7490", "#c0272d", "#b45309", "#4d7c0f"]
KLEUREN = ["#2563eb", "#7c3aed", "#0f9d58", "#f7c948", "#ef5350", "#0e7490"]
PIKKEN = ["\u2660", "\u2665", "\u2666", "\u2663"]


def teken_impressie(spel, zaad):
    """Een klein getekend ontwerp per soort: roosters, kaarten, letters, banen."""
    rnd = random.Random(zaad)
    soort = spel["soort"]
    accent = PALET[zaad % len(PALET)]
    H = 300
    # Voor een rooster kiezen we de breedte bij het rooster: dan vult de tekening
    # het vak en wordt hij op de pagina lekker groot.
    if soort in ("puzzel", "getal"):
        n, m = rnd.choice([6, 7, 8, 9]), 20
        vak = (H - 2 * m) / n
        B = int(n * vak + 2 * m)
    else:
        B = 620
    deel = ['<rect width="{}" height="{}" rx="14" fill="#f7f8fc" stroke="#e6e8f0"/>'.format(B, H)]

    if soort in ("puzzel", "getal"):
        for r in range(n):
            for k in range(n):
                x, y = m + k * vak, m + r * vak
                gevuld = rnd.random() < 0.32
                deel.append('<rect x="{:.1f}" y="{:.1f}" width="{:.1f}" height="{:.1f}" fill="{}" stroke="#d8dced"/>'.format(
                    x, y, vak, vak, accent if gevuld else "#ffffff"))
                if gevuld and n <= 8:
                    deel.append('<text x="{:.1f}" y="{:.1f}" font-family="sans-serif" font-size="{:.0f}" fill="#fff" text-anchor="middle">{}</text>'.format(
                        x + vak / 2, y + vak * 0.7, vak * 0.5, rnd.randint(1, n)))
        for r in range(0, n + 1, 3):
            y = m + r * vak
            x = m + r * vak
            deel.append('<line x1="{:.1f}" y1="{:.1f}" x2="{:.1f}" y2="{:.1f}" stroke="#b9c0d4" stroke-width="2.5"/>'.format(m, y, m + n * vak, y))
            deel.append('<line x1="{:.1f}" y1="{:.1f}" x2="{:.1f}" y2="{:.1f}" stroke="#b9c0d4" stroke-width="2.5"/>'.format(x, m, x, m + n * vak))

    elif soort == "kaart":
        for i in range(5):
            x, y = 90 + i * 92, 60 + (i % 2) * 12
            kleur = KLEUREN[i % len(KLEUREN)]
            deel.append('<g transform="rotate({} {:.0f} {:.0f})">'.format((i - 2) * 5, x + 38, y + 55))
            deel.append('<rect x="{:.0f}" y="{:.0f}" width="76" height="110" rx="9" fill="#fff" stroke="#c9cfdf" stroke-width="1.6"/>'.format(x, y))
            deel.append('<text x="{:.0f}" y="{:.0f}" font-family="sans-serif" font-size="26" fill="{}">{}</text>'.format(
                x + 10, y + 32, kleur, rnd.choice(["A", "K", "V", "B", "10", "7", "9"])))
            deel.append('<text x="{:.0f}" y="{:.0f}" font-family="sans-serif" font-size="34" fill="{}" text-anchor="middle">{}</text>'.format(
                x + 38, y + 80, kleur, rnd.choice(PIKKEN)))
            deel.append("</g>")

    elif soort == "woord":
        n, m = 8, 40
        vak = (B - 2 * m) / n
        letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
        for r in range(n):
            for k in range(n):
                deel.append('<rect x="{:.1f}" y="{:.1f}" width="{:.1f}" height="{:.1f}" fill="#fff" stroke="#e6e8f0"/>'.format(
                    m + k * vak, m + r * vak, vak, vak))
        for _ in range(4):
            deel.append('<rect x="{:.1f}" y="{:.1f}" width="{:.1f}" height="{:.1f}" fill="{}" opacity=".16"/>'.format(
                m + rnd.randrange(n) * vak, m + rnd.randrange(n) * vak, vak * rnd.choice([2, 3]), vak, accent))
        for r in range(n):
            for k in range(n):
                deel.append('<text x="{:.1f}" y="{:.1f}" font-family="monospace" font-size="{:.0f}" fill="#6b7280" text-anchor="middle">{}</text>'.format(
                    m + k * vak + vak / 2, m + r * vak + vak * 0.68, vak * 0.45, rnd.choice(letters)))

    elif soort == "arcade":
        deel.append('<rect x="34" y="30" width="160" height="16" rx="8" fill="#e6e8f0"/>')
        deel.append('<rect x="34" y="30" width="{}" height="16" rx="8" fill="{}"/>'.format(rnd.randint(40, 150), accent))
        for i in range(14):
            x = 60 + i * 38 + rnd.randint(-6, 6)
            y = 100 + int(60 * abs((i % 7) - 3) / 3)
            deel.append('<circle cx="{}" cy="{}" r="6" fill="{}"/>'.format(x, y, accent))
        deel.append('<rect x="250" y="250" width="120" height="14" rx="7" fill="#1b1f2a"/>')
        deel.append('<circle cx="200" cy="190" r="12" fill="#c0272d"/>')
        for i in range(9):
            deel.append('<rect x="{}" y="{}" width="34" height="14" rx="4" fill="{}"/>'.format(
                430 + (i % 3) * 44, 60 + (i // 3) * 22, KLEUREN[i % len(KLEUREN)]))

    else:  # bord en denken
        n, m = rnd.choice([5, 6, 8]), 40
        vak = (H - 2 * m) / n
        for r in range(n):
            for k in range(n):
                x, y = m + k * vak, m + r * vak
                deel.append('<rect x="{:.1f}" y="{:.1f}" width="{:.1f}" height="{:.1f}" fill="{}" stroke="#d8dced"/>'.format(
                    x, y, vak, vak, "#eef1f9" if (r + k) % 2 == 0 else "#ffffff"))
                worp = rnd.random()
                if worp < 0.2:
                    deel.append('<circle cx="{:.1f}" cy="{:.1f}" r="{:.1f}" fill="{}"/>'.format(
                        x + vak / 2, y + vak / 2, vak * 0.32, accent))
                elif worp < 0.4:
                    d = vak * 0.24
                    deel.append('<path d="M {:.1f} {:.1f} L {:.1f} {:.1f} M {:.1f} {:.1f} L {:.1f} {:.1f}" stroke="#1b1f2a" stroke-width="3" stroke-linecap="round"/>'.format(
                        x + d, y + d, x + vak - d, y + vak - d, x + vak - d, y + d, x + d, y + vak - d))
    return '<svg viewBox="0 0 {} {}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Impressie">{}</svg>'.format(B, H, "".join(deel))


KOP = """<!DOCTYPE html>
<html lang="nl"><head><meta charset="utf-8"><title>Speelhal -- 500 spellen</title>
<style>
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; }
  body { margin: 0; font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; color: #1b1f2a; background: #fff; }
  .pagina { width: 210mm; height: 296mm; padding: 16mm 15mm 18mm; page-break-after: always; position: relative; }
  .pagina:last-child { page-break-after: auto; }
  .kop { display: flex; align-items: center; gap: .6rem; border-bottom: 2px solid #e6e8f0; padding-bottom: .5rem; }
  .nr { font: 700 .95rem/1 monospace; color: #2563eb; background: #e8efff; padding: .35rem .55rem; border-radius: .5rem; }
  h1 { font-size: 1.5rem; margin: 0; }
  .meta { color: #6b7280; font-size: .82rem; margin: .4rem 0 0; }
  .beeld { margin: 1rem 0; border: 1px solid #e6e8f0; border-radius: 14px; overflow: hidden; }
  .beeld svg { display: block; width: 100%; height: auto; }
  .uitleg { font-size: 1.05rem; line-height: 1.5; }
  .vakjes { display: flex; gap: .5rem; flex-wrap: wrap; margin-top: 1rem; font-size: .78rem; color: #6b7280; }
  .vakje { border: 1px solid #e6e8f0; border-radius: 999px; padding: .25rem .7rem; }
  .voet { position: absolute; left: 15mm; right: 15mm; bottom: 8mm; display: flex; justify-content: space-between; font-size: .72rem; color: #9aa1b3; border-top: 1px solid #eef1f9; padding-top: .35rem; }
  .omslag { padding-top: 45mm; }
  .omslag h1 { font-size: 2.8rem; margin: 0 0 .6rem; }
  .omslag p { font-size: 1.05rem; color: #444b5c; }
  .omslag .groot { font: 700 5rem/1 system-ui; color: #2563eb; }
  .omslag ul { columns: 2; font-size: .95rem; margin: .6rem 0 1rem; }
  .let-op { background: #fff8e6; border: 1px solid #f2dfa8; border-radius: 12px; padding: .8rem 1rem; font-size: .92rem; }
</style></head><body>
"""


def omslag(spellen):
    per = {}
    for spel in spellen:
        per[spel["groep"]] = per.get(spel["groep"], 0) + 1
    rijen = "".join("<li>{} <b>({})</b></li>".format(groep, aantal) for groep, aantal in per.items())
    return """<section class="pagina omslag">
  <div class="groot">{aantal}</div>
  <h1>{titel}</h1>
  <p>{inleiding}</p>
  <ul>{rijen}</ul>
  <div class="let-op"><b>Let op:</b> de plaatjes in dit boek zijn ontwerpen die ik zelf heb getekend,
  geen schermafbeeldingen van bestaande spellen. De schermafbeeldingen van de spellen die echt gebouwd
  zijn, staan in de repository onder <code>docs/spelen/</code> en in de README.</div>
</section>""".format(rijen=rijen, titel=TITEL, aantal=len(spellen),
                       inleiding=("{} spellen die er nog bij kunnen, in dezelfde zes groepen als de rest. "
                                  "Bij elk spel staat een <b>getekende impressie</b> van hoe het bord eruit kan zien, "
                                  "met het soort (het filter in de site) en het meetlint (wat &ldquo;beste&rdquo; betekent)."
                                  ).format(len(spellen)))


def main():
    with open(BRON, encoding="utf-8") as f:
        spellen = json.load(f)
    laatste = spellen[-1]["nummer"]
    delen = [KOP, omslag(spellen)]
    for i, spel in enumerate(spellen):
        delen.append("""<section class="pagina">
  <div class="kop"><span class="nr">{nr}</span><h1>{naam}</h1></div>
  <p class="meta">{groep} &middot; soort: {soort} &middot; meetlint: {meetlint}</p>
  <div class="beeld">{beeld}</div>
  <p class="uitleg">{uitleg}</p>
  <div class="vakjes"><span class="vakje">soort: {soort}</span><span class="vakje">beste = {meetlint}</span><span class="vakje">groep: {groep}</span></div>
  <div class="voet"><span>Speelhal &middot; spellenboek</span><span>{nr} van {laatste}</span></div>
</section>""".format(nr=spel["nummer"], naam=html.escape(spel["naam"]), groep=html.escape(spel["groep"]),
                   soort=spel["soort"], meetlint=spel["scoreSoort"], uitleg=html.escape(spel["uitleg"]),
                   beeld=teken_impressie(spel, i + 7), laatste=laatste))
    delen.append("</body></html>")
    with open(HTML_PAD, "w", encoding="utf-8") as f:
        f.write("".join(delen))
    print("HTML: {} ({:.1f} MB, {} pagina's)".format(HTML_PAD, os.path.getsize(HTML_PAD) / 1e6, len(spellen) + 1))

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
        # Een boek van duizenden pagina's heeft meer geduld nodig dan de standaard 30 seconden.
        b.sok.settimeout(900)
        b.call("Page.enable")
        b.call("Page.navigate", url="file://" + HTML_PAD)
        begin = time.time()
        while time.time() - begin < 420:
            if b.js("document.readyState === 'complete' && document.querySelectorAll('.pagina').length > 10"):
                break
            time.sleep(0.5)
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