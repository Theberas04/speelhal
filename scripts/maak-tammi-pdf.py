#!/usr/bin/env python3
# Maakt het ontwerp-pdf voor het spel "Tammi op missie":
# de uitwerking, een paar foto's en schermafbeeldingen van het proefspel.
# Gebruik:  python3 scripts/maak-tammi-pdf.py
import base64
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
DOCS = os.path.join(WORTEL, "docs", "tammi")
PDF_PAD = os.path.join(DOCS, "tammi-op-missie-ontwerp.pdf")
HTML_PAD = os.path.join(tempfile.gettempdir(), "tammi-ontwerp.html")
PROFIEL = os.path.join(tempfile.gettempdir(), "tammi-pdf")


def beeld(pad):
    with open(pad, "rb") as f:
        gegeven = base64.b64encode(f.read()).decode()
    mime = "image/jpeg" if pad.lower().endswith((".jpg", ".jpeg")) else "image/png"
    return "data:{};base64,{}".format(mime, gegeven)


def blok(kop, tekst):
    return "<h2>{kop}</h2><p>{tekst}</p>".format(kop=kop, tekst=tekst)


def main():
    foto = beeld(os.path.join(DOCS, "tammi-foto.jpg"))
    start = beeld(os.path.join(DOCS, "tammi-start.png"))
    spel = beeld(os.path.join(DOCS, "tammi-snuffelen.png"))
    schat = beeld(os.path.join(DOCS, "tammi-schat.png"))
    mfoto = beeld(os.path.join(DOCS, "mayra-foto.jpg"))
    mmayra = beeld(os.path.join(DOCS, "tammi-mayra.png"))
    vtammi = beeld(os.path.join(DOCS, "voorbeeld-tammi.png"))
    vmayra = beeld(os.path.join(DOCS, "voorbeeld-mayra.png"))

    html = """<!DOCTYPE html>
<html lang="nl"><head><meta charset="utf-8"><style>
  @page { size: A4; margin: 0; }
  body { margin: 0; font-family: "DejaVu Sans", Arial, sans-serif; color: #1b1f2a; }
  .pagina { width: 210mm; min-height: 297mm; padding: 18mm 18mm; page-break-after: always; position: relative; box-sizing: border-box; }
  h1 { font-size: 30px; margin: 0 0 4px; }
  h2 { font-size: 16px; color: #2563eb; margin: 20px 0 6px; border-bottom: 2px solid #dfe4ee; padding-bottom: 3px; }
  p, li { font-size: 12.5px; line-height: 1.6; }
  ul { margin: 4px 0 0 18px; padding: 0; }
  .lead { color: #4a5262; font-size: 14px; }
  .omslag { display: flex; flex-direction: column; justify-content: center; text-align: center; }
  .foto { width: 150mm; height: 96mm; object-fit: cover; border-radius: 10px; margin: 0 auto 18px; display: block; box-shadow: 0 8px 30px rgba(0,0,0,.25); }
  .shot { width: 100%; border: 2px solid #dfe4ee; border-radius: 8px; margin: 6px 0; }
  .shot.portret { height: 108mm; object-fit: cover; object-position: 50% 22%; }
  .rast { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
  .kaart { background: #f4f6fb; border-radius: 8px; padding: 10px 12px; }
  .kaart b { color: #1b1f2a; }
  .let-op { background: #eef6ea; border-left: 4px solid #0f9d58; padding: 12px 14px; font-size: 12px; line-height: 1.6; margin-top: 16px; }
  .voet { position: absolute; left: 18mm; right: 18mm; bottom: 10mm; font-size: 10px; color: #8792a6; display: flex; justify-content: space-between; }
  code { background: #eef1f6; padding: 1px 5px; border-radius: 4px; font-size: 11.5px; }
</style></head><body>

<section class="pagina omslag">
  <img class="foto" src="@@FOTO@@">
  <h1>Tammi op missie</h1>
  <div class="lead">Een zoekspel met 250 missies waarin je met Tammi het bos in gaat om alle begraven schatten op te graven</div>
  <p style="margin-top:22px"><b>Ontwerpvoorstel</b> -- gemaakt in opdracht van Tom Werdens, ter goedkeuring voordat
  het spel definitief in de Speelhal wordt gebouwd.</p>
</section>

<section class="pagina">
  <h1 style="font-size:24px">De uitwerking</h1>
  @@IDEE@@
  @@DOEL@@
  @@BESTURING@@
  @@REGELS@@
  @@MISSIES@@
  @@SCORE@@
  @@WAAROM@@
</section>

<section class="pagina">
  <h1 style="font-size:24px">Zo ziet het spel eruit</h1>
  <p class="lead">Opnamen uit de speelbare proefversie (het spel is echt te spelen; de knoppen staan er ook
  voor de telefoon in).</p>
  <div class="rast">
    <div><img class="shot" src="@@START@@"><p style="font-size:11px;color:#4a5262;text-align:center">Het startscherm</p></div>
    <div><img class="shot" src="@@SPEL@@"><p style="font-size:11px;color:#4a5262;text-align:center">In het mosbos, op zoek naar geursporen</p></div>
  </div>
  <img class="shot" src="@@SCHAT@@">
  <p style="font-size:11px;color:#4a5262;text-align:center">Tammi graaft een schat op: de teller staat op 1/5 en de score loopt op</p>
  <div class="let-op">Bij dit ontwerp hoort ook een <b>korte video</b> van het spel in beweging (meegeleverd als
  <code>tammi.mp4</code>). Daarin is te zien hoe Tammi loopt, snuffelt, graaft en een schat opgraaft.</div>
</section>

<section class="pagina">
  <h1 style="font-size:24px">Naar jouw voorbeelden</h1>
  <p class="lead">Het hele spel is in de stijl van de twee voorbeelden die je stuurde.</p>
  @@STIJL@@
  <div class="rast">
    <div><img class="shot" src="@@VTAMMI@@" style="height:70mm;object-fit:contain;background:#f4f6fb"><p style="font-size:11px;color:#4a5262;text-align:center">Jouw voorbeeld van Tammi</p></div>
    <div><img class="shot" src="@@VMAYRA@@" style="height:70mm;object-fit:contain;background:#f4f6fb"><p style="font-size:11px;color:#4a5262;text-align:center">Jouw voorbeeld van Mayra</p></div>
  </div>
  <img class="shot" src="@@TAMMIGROOT@@">
  <p style="font-size:11px;color:#4a5262;text-align:center">Tammi in het spel, in de stijl van jouw voorbeeld</p>
  <p style="font-size:11px;color:#4a5262;text-align:center">Mayra in het spel, in de stijl van jouw voorbeeld</p>
</section>

<section class="pagina">
  <h1 style="font-size:24px">Mayra</h1>
  @@MAYRA@@
  <div class="rast">
    <div><img class="shot portret" src="@@MFOTO@@"><p style="font-size:11px;color:#4a5262;text-align:center">Het voorbeeld: de foto waarop Mayra is gebaseerd</p></div>
    <div><img class="shot" src="@@MMAYRA@@"><p style="font-size:11px;color:#4a5262;text-align:center">Mayra in het spel, met Tammi naast haar</p></div>
  </div>
</section>

<section class="pagina">
  <h1 style="font-size:24px">Wat er nog bij kan</h1>
  @@IDEEEN@@
  @@KLAAR@@
  @@SLOT@@
</section>

</body></html>"""
    idee = blok("Het idee", "Tammi is de hond van Tom. In dit spel gaat Tammi het bos in om begraven schatten op te "
                "graven: botten, ballen en botjes. Je bestuurt Tammi, laat haar snuffelen om de plek te vinden waar "
                "iets begraven ligt, en graaft de schat op. Hoe meer schatten je in de tijd vindt, hoe hoger de score.")
    doel = blok("Het doel van het spel", "Per missie moet je <b>een aantal schatten opgraven voordat de tijd om is</b>. "
                "Elke missie speelt in een eigen stuk bos en wordt iets moeilijker: meer schatten, minder tijd en meer "
                "bos om te doorzoeken.")
    besturing = ("<h2>Zo speel je</h2><ul>"
                 "<li><b>Lopen</b> -- pijltjestoetsen of WASD; op een telefoon: vegen over het scherm.</li>"
                 "<li><b>Snuffelen</b> -- houd de <b>Shift</b>-toets ingedrukt (of de SNUFFEL-knop); waar een schat "
                 "begraven ligt, verschijnt een warme gloed: hoe dichterbij, hoe warmer het licht.</li>"
                 "<li><b>Graven</b> -- sta op de gloeiende plek en druk op E (of de GRAAF-knop); een balkje laat zien "
                 "hoe ver het graven is.</li></ul>")
    regels = blok("De spelregels", "Je wint een missie als je alle schatten hebt opgegraven voordat de klok op nul staat. "
                  "Lukt dat niet, dan begint dezelfde missie opnieuw. Er is geen levensmeter: het spel is rustig en "
                  "vergevingsgezind, want het is bedoeld als ontspannen zoekspel voor jong en oud.")
    missies = ("<h2>De 250 missies</h2><p>Het spel heeft <b>250 missies in tien hoofdstukken van 25</b>. "
               "Op het startscherm kies je zelf een missie: met de pijltjes links en rechts (één verder), omhoog en "
               "omlaag (tien verder) of met een tik op de balk. Elk hoofdstuk begint rustig en wordt naar het einde toe "
               "zwaarder: meer bomen, meer schatten en een groter bos, terwijl de tijd per schat krapper wordt.</p><ul>"
               "<li><b>1. Het mosbos</b> -- 5 schatten, 85 seconden.</li>"
               "<li><b>2. De varenvallei</b> -- 6 schatten, 100 seconden.</li>"
               "<li><b>3. De rotsenpas</b> -- 7 schatten, 115 seconden.</li>"
               "<li><b>4. Het dennenscherm</b> -- 8 schatten, 130 seconden.</li>"
               "<li><b>5. De beekzoom</b> -- 9 schatten, 145 seconden.</li>"
               "<li><b>6. Het nachtegalenbos</b> -- 10 schatten, 160 seconden.</li>"
               "<li><b>7. De paddestoelenkring</b> -- 11 schatten, 175 seconden.</li>"
               "<li><b>8. De oude eik</b> -- 12 schatten, 190 seconden.</li>"
               "<li><b>9. De nevelvlakte</b> -- 13 schatten, 205 seconden.</li>"
               "<li><b>10. Het hart van het woud</b> -- 15 schatten, 235 seconden.</li></ul>")
    score = ("<h2>De puntentelling</h2><ul>"
             "<li>Elke opgegraven schat: <b>100 punten</b> plus de resterende tijd.</li>"
             "<li>Alle schatten binnen de tijd: <b>bonus</b> van de overgebleven seconden.</li>"
             "<li>Kom je Mayra tegen, dan krijg je <b>50 punten</b> en <b>12 seconden</b> extra tijd.</li>"
             "<li>De score komt in de gewone Speelhal-ranglijst, net als bij de andere spellen.</li></ul>")
    waarom = blok("Waarom dit spel in de Speelhal past", "Het spel volgt hetzelfde contract als de andere spellen: het "
                 "tekent zelf op een doek, werkt op een telefoon, heeft geen internet nodig en stuurt de score naar de "
                 "Speelhal. De naam <b>Tammi op missie</b> is de naam van de hond, en wat de naam belooft -- schatten "
                 "zoeken en opgraven met Tammi -- is precies wat het spel doet.")
    stijl = blok("De stijl", "Alles wat je in dit spel ziet is in dezelfde stijl als de twee voorbeelden die je "
                 "stuurde: een 3D-animatiefilmlook met zachte belichting en gladde, glanzende vormen. Dat geldt voor "
                 "de twee personages, maar net zo goed voor het bos (loofbomen, dennen, stronken, rotsen, varens, "
                 "paddestoelen, bosjes en bloemen), voor de schatten (bot, bal en touwspeeltje) en voor de bosgrond "
                 "zelf. De beelden staan in de map <code>beelden</code> bij het spel, dus het spel heeft nog steeds "
                 "geen internet nodig.")
    mayra = blok("Wie is Mayra?", "Rond missie 150 staat er iemand in het bos: <b>Mayra</b>, een meisje met lang "
                 "steil blond haar, blauwe ogen, een groene gebreide trui onder een open donkerblauw fleecejasje en een "
                 "wijde spijkerbroek. Ze staat rustig te wachten en heet Tammi welkom. Kom "
                 "je bij haar in de buurt, dan krijg je een duwtje in de rug: <b>50 punten en 12 seconden extra tijd</b>, "
                 "en tien seconden lang wijst een gouden pijl je de weg naar de dichtstbijzijnde schat. Ze loopt mee in "
                 "de missies 150 tot en met 175, in het hoofdstuk <b>De paddestoelenkring</b>. Op het startscherm staat "
                 "bij die missies meteen: \u201cMayra loopt hier rond -- zoek haar op!\u201d.")
    ideeen = ("<h2>Extra's die er later bij kunnen</h2><ul>"
              "<li><b>Meer werelden</b> -- het strand (schelpjes), het park (ballen), het bos in de sneeuw (botjes).</li>"
              "<li><b>Een geurspoor</b> -- een warme spoorlijn op de grond dat je naar de schat leidt als je goed snuffelt.</li>"
              "<li><b>Vriendjes</b> -- een tweede hond die je kunt tegenkomen.</li>"
              "<li><b>Prestaties</b> -- 'eerste schat', 'alle schatten in het mosbos', 'recordscore'.</li>"
              "<li><b>Dagelijkse missie</b> -- elke dag een nieuw bos met een andere indeling.</li>"
              "<li><b>Een foto van Tammi</b> als portret op het startscherm.</li></ul>")
    klaar = ("<h2>Wat al klaar is</h2><p>Het spel is gebouwd en staat als echt spel in de Speelhal "
             "(<code>games/tammi-op-missie/</code>), volgens hetzelfde contract als de andere spellen. Alles wat je in de "
             "beelden ziet, gebeurt echt: Tammi loopt door een bos dat groter is dan het scherm, snuffelt naar geursporen, "
             "graaft schatten op, de tijd loopt af en de score gaat naar de Speelhal. De video bij dit ontwerp is een "
             "opname van het spel dat met toetsaanslagen is uitgespeeld. Het spel telt <b>250 missies in tien "
             "hoofdstukken</b>, kiest zelf een missie op het startscherm, en rond missie 150 kom je Mayra tegen. "
             "Het hele spel is getekend in de 3D-filmpjesstijl van de voorbeeldfoto's: de twee personages, het hele "
             "bos, de schatten en de bosgrond.</p>")
    slot = ("<div class=\"let-op\"><b>Ter goedkeuring:</b> klopt het idee, de naam en de uitstraling? Dan bouw ik dit "
            "spel volgens hetzelfde contract als de rest van de Speelhal, in het Nederlands, en zet ik het in de site. "
            "Wil je iets anders -- andere schatten, een andere hond, andere missies -- dan hoor ik het graag voordat ik "
            "het vastleg.</div>")
    for tok, val in (
        ("@@FOTO@@", foto), ("@@START@@", start), ("@@SPEL@@", spel), ("@@SCHAT@@", schat),
        ("@@IDEE@@", idee), ("@@DOEL@@", doel), ("@@BESTURING@@", besturing), ("@@REGELS@@", regels),
        ("@@MISSIES@@", missies), ("@@SCORE@@", score), ("@@WAAROM@@", waarom), ("@@IDEEEN@@", ideeen),
        ("@@KLAAR@@", klaar), ("@@SLOT@@", slot), ("@@MAYRA@@", mayra),
        ("@@MFOTO@@", mfoto), ("@@MMAYRA@@", mmayra), ("@@VTAMMI@@", vtammi), ("@@VMAYRA@@", vmayra),
        ("@@TAMMIGROOT@@", mmayra), ("@@STIJL@@", stijl)):
        html = html.replace(tok, val)

    with open(HTML_PAD, "w", encoding="utf-8") as f:
        f.write(html)
    print("HTML: {} ({:.1f} MB)".format(HTML_PAD, os.path.getsize(HTML_PAD) / 1e6))

    kandidaten = [os.environ["CHROME"]] if os.environ.get("CHROME") else []
    kandidaten += sorted(glob.glob(os.path.expanduser("~/.hermes/tools/chromium-*/chrome-linux64/chrome")))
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
    poort = int(open(actief).readline().strip())
    verzoek = urllib.request.Request("http://127.0.0.1:{}/json/new?about:blank".format(poort), method="PUT")
    b = CDP(json.load(urllib.request.urlopen(verzoek, timeout=10))["webSocketDebuggerUrl"])
    try:
        b.sok.settimeout(180)
        b.call("Page.enable")
        b.call("Page.navigate", url="file://" + HTML_PAD)
        begin = time.time()
        while time.time() - begin < 60:
            if b.js("document.readyState === 'complete' && document.querySelectorAll('.pagina').length > 0"):
                break
            time.sleep(0.4)
        tijd = 0
        while tijd < 12:  # wacht tot de ingebedde beelden geladen zijn
            if b.js("Array.from(document.images).every(function(i){return i.complete && i.naturalWidth>0})"):
                break
            time.sleep(0.3); tijd += 0.3
        uit = b.call("Page.printToPDF", printBackground=True, paperWidth=8.27, paperHeight=11.69,
                     marginTop=0, marginBottom=0, marginLeft=0, marginRight=0, preferCSSPageSize=True)
        gegevens = uit.get("data") or uit.get("result", {}).get("data")
        with open(PDF_PAD, "wb") as f:
            f.write(base64.b64decode(gegevens))
        print("PDF: {} ({:.2f} MB)".format(PDF_PAD, os.path.getsize(PDF_PAD) / 1e6))
    finally:
        proc.kill()


if __name__ == "__main__":
    main()
