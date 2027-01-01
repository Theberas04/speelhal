#!/usr/bin/env python3
# Zet de gegenereerde 3D-beelden om in sprites voor het spel.
#
# De achtergrond van de gegenereerde beelden is roze/magenta met een zachte
# verloop. Een gewone kleurtoets pakt dan ook de oranje vacht van Tammi mee,
# want oranje en roze liggen dicht bij elkaar. Daarom doen we het slimmer:
#   * roze herkennen we aan blauw > groen (bij oranje is groen juist groter);
#   * we lopen vanaf de rand het hele roze vlak af, zodat blauwe kleding die
#     door het onderwerp omsloten wordt blijft staan.
# Gebruik:  python3 scripts/maak-tammi-beelden.py
import os
import subprocess
import sys

BRON = os.path.expanduser("~/.hermes/cache/generated/images")
WORTEL = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DOEL = os.path.join(WORTEL, "games", "tammi-op-missie", "beelden")

BEELDEN = {
    "tammi-loop": ("133419_8e496999", 420),
    "tammi-snuffel": ("133450_76b938dd", 420),
    "tammi-front": ("133452_ae34d4df", 420),
    "mayra": ("133452_7cc8aebc", 340),
    "boom-loof": ("133450_c2e0fc7d", 460),
    "boom-den": ("133459_dc72a774", 460),
    "strunk": ("133522_f1ea9a40", 340),
    "rots": ("023410_fe4fe4fd", 300),  # nieuw beeld: solide grijs-bruine kei op groene achtergrond
    "varen": ("133517_a55d86e6", 260),
    "paddestoel": ("133518_05a1977a", 240),
    "bosje": ("133527_31c9eb37", 280),
    "bloem": ("133545_004b35db", 200),
    "schat-bot": ("133548_57e6c012", 170),
    "schat-bal": ("133548_1c58c01e", 170),
    "schat-speelgoed": ("133547_fedb28f7", 170),
}


def vind(naam):
    for bestand in sorted(os.listdir(BRON)):
        if naam in bestand:
            return os.path.join(BRON, bestand)
    raise SystemExit("geen beeld gevonden voor " + naam)


def is_roze(r, g, b):
    """Roze/magenta: meer blauw dan groen. Oranje vacht heeft juist meer groen.

    Let op de ondergrens: eerst stond hier r >= 70, en daardoor viel de doorschijnende
    roze rand in de schaduw (bijvoorbeeld 60,20,50) buiten de toets. Het gevolg was een
    rafelige donkere strook langs de onderkant van de stenen en de struiken, want die
    plekken werden niet weggehaald en bleven als vuile rand staan.
    """
    return (b - g) >= 9 and r >= g and r >= 25


def is_groen(r, g, b):
    """Groen chroma-key: meer groen dan rood én blauw (1.5× marge).

    Gebruikt voor de rots (bronbestand op groene achtergrond zodat de grijze
    steen niet als roze wordt herkend).
    """
    return g > 200 and g > r * 1.5 and g > b * 1.5


def achtergrond_toets(naam, r, g, b):
    """Geef terug of de pixel achtergrond is voor het opgegeven beeld."""
    if naam == "rots":
        return is_groen(r, g, b)
    return is_roze(r, g, b)


def ontleed(pad):
    """Lees het beeld als kale pixels."""
    maat = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0",
                           "-show_entries", "stream=width,height", "-of", "csv=p=0:s=x", pad],
                          capture_output=True, text=True).stdout.strip().split("x")
    breed, hoog = int(maat[0]), int(maat[1])
    ruw = subprocess.run(["ffmpeg", "-v", "error", "-i", pad, "-f", "rawvideo",
                          "-pix_fmt", "rgb24", "-"], capture_output=True, check=True).stdout
    return breed, hoog, ruw


def maak_vrij(breed, hoog, ruw, naam=""):
    """Loop de achtergrond vanaf de rand af; geef de alpha en het kader terug."""
    alpha = bytearray(b"\xff" * (breed * hoog))
    stapel = []
    for x in range(breed):
        stapel.append(x)
        stapel.append((hoog - 1) * breed + x)
    for y in range(hoog):
        stapel.append(y * breed)
        stapel.append(y * breed + breed - 1)
    while stapel:
        plek = stapel.pop()
        if alpha[plek] == 0:
            continue
        i = plek * 3
        if not achtergrond_toets(naam, ruw[i], ruw[i + 1], ruw[i + 2]):
            continue
        alpha[plek] = 0
        x = plek % breed
        if x > 0:
            stapel.append(plek - 1)
        if x < breed - 1:
            stapel.append(plek + 1)
        if plek >= breed:
            stapel.append(plek - breed)
        if plek < breed * (hoog - 1):
            stapel.append(plek + breed)

    # Randpixels met een achtergrondkleur horen niet bij het onderwerp: die gaan er ook
    # uit, anders blijven er gekleurde spikkels langs de randen staan. De toets is streng
    # (duidelijk achtergrond, niet "iets meer"): met een losse toets werden er happen uit
    # het mos en de rand van de steen genomen, zichtbaar als witte spikkels.
    zacht = bytearray(alpha)
    for y in range(1, hoog - 1):
        for x in range(1, breed - 1):
            plek = y * breed + x
            if alpha[plek] == 0:
                continue
            if alpha[plek - 1] and alpha[plek + 1] and alpha[plek - breed] and alpha[plek + breed]:
                continue
            i = plek * 3
            r, g, b = ruw[i], ruw[i + 1], ruw[i + 2]
            # Bij roze achtergrond: strenge toets op blauw > groen
            # Bij groene achtergrond (rots): verwijder groene restpixels langs de rand
            if naam == "rots":
                if g > r * 1.3 and g > b * 1.3 and g > 80:
                    zacht[plek] = 0
            else:
                if (b - g) >= 18 and r >= g:
                    zacht[plek] = 0

    # gaten tussen de bladeren: daar zit de achtergrond nog, maar die is van de rand
    # af niet te bereiken. Zulke plekken herkennen we aan hun eigen kleur (fel roze).
    # De tong van Tammi (meer rood dan groen, maar blauw laag) blijft zo staan.
    for plek in range(breed * hoog):
        if zacht[plek] == 0:
            continue
        i = plek * 3
        r, g, b = ruw[i], ruw[i + 1], ruw[i + 2]
        if (b - g) >= 24 and (r - g) >= 45:
            zacht[plek] = 0

    # kader van het onderwerp
    minx, miny, maxx, maxy = breed, hoog, -1, -1
    for y in range(0, hoog, 2):
        rij = y * breed
        for x in range(0, breed, 2):
            if zacht[rij + x]:
                if x < minx:
                    minx = x
                if x > maxx:
                    maxx = x
                if y < miny:
                    miny = y
                if y > maxy:
                    maxy = y
    if maxx < 0:
        return zacht, None
    rand = 6
    x = max(0, minx - rand)
    y = max(0, miny - rand)
    b2 = min(breed, maxx + rand + 1) - x
    h2 = min(hoog, maxy + rand + 1) - y
    return zacht, (b2, h2, x, y)


def ontroze(ruw, alpha, breed, hoog):
    """Haal de roze gloed uit het onderwerp zelf.

    De generator laat roze achter langs de randen en in de schaduw onder een steen:
    onder de stenen liep bijvoorbeeld een paarse strook mee. Roze is meer blauw dan
    groen (bij de oranje vacht van Tammi is groen juist groter), dus het overschot
    van rood en blauw boven groen hoort niet bij het onderwerp en gaat eraf.

    Maar niet alles eraf: als je rood en blauw helemaal naar het groen toe trekt, wordt
    een steen dof grijs en verliest het mos zijn kleur. Daarom gaat driekwart van het
    overschot van rood en blauw af en komt een kwart bij het groen terug -- de steen
    houdt zo zijn helderheid en krijgt het groen van het bos terug in plaats van een
    grijze waas.
    """
    for plek in range(breed * hoog):
        if not alpha[plek]:
            continue
        i = plek * 3
        r, g, b = ruw[i], ruw[i + 1], ruw[i + 2]
        overschot = min(r, b) - g
        if overschot > 2:
            af = (overschot * 3) // 4
            bij = overschot - af
            ruw[i] = max(0, r - af)
            ruw[i + 2] = max(0, b - af)
            ruw[i + 1] = min(255, g + bij)


def vul_rand(ruw, alpha, breed, hoog):
    """Zet de kleur van elke doorzichtige plek op die van de dichtstbijzijnde
    zichtbare plek, eerst in dezelfde rij en daarna in dezelfde kolom.

    Het verkleinen mengt de kleuren van doorzichtige en zichtbare plekken door
    elkaar. Zonder deze vulling komt de roze achtergrond zo weer als een roze
    randje om de sprite terug, ook al is de alpha helemaal schoon.
    """
    gevuld = bytearray(alpha)
    for y in range(hoog):
        rij = y * breed
        kleur = -1
        for x in range(breed):
            plek = rij + x
            if alpha[plek]:
                kleur = plek
            elif kleur >= 0:
                ruw[plek * 3:plek * 3 + 3] = ruw[kleur * 3:kleur * 3 + 3]
                gevuld[plek] = 1
        kleur = -1
        for x in range(breed - 1, -1, -1):
            plek = rij + x
            if alpha[plek]:
                kleur = plek
            elif kleur >= 0 and not gevuld[plek]:
                ruw[plek * 3:plek * 3 + 3] = ruw[kleur * 3:kleur * 3 + 3]
                gevuld[plek] = 1

    for x in range(breed):
        kleur = -1
        for y in range(hoog):
            plek = y * breed + x
            if alpha[plek]:
                kleur = plek
            elif kleur >= 0 and not gevuld[plek]:
                ruw[plek * 3:plek * 3 + 3] = ruw[kleur * 3:kleur * 3 + 3]
                gevuld[plek] = 1
        kleur = -1
        for y in range(hoog - 1, -1, -1):
            plek = y * breed + x
            if alpha[plek]:
                kleur = plek
            elif kleur >= 0 and not gevuld[plek]:
                ruw[plek * 3:plek * 3 + 3] = ruw[kleur * 3:kleur * 3 + 3]
                gevuld[plek] = 1


def doe(naam, bron_naam, breedte):
    bron = vind(bron_naam)
    bw, bh, ruw = ontleed(bron)
    ruw = bytearray(ruw)
    alpha, kader = maak_vrij(bw, bh, ruw, naam)
    ontroze(ruw, alpha, bw, bh)
    vul_rand(ruw, alpha, bw, bh)
    rgba = bytearray(bw * bh * 4)
    for i in range(bw * bh):
        rgba[i * 4] = ruw[i * 3]
        rgba[i * 4 + 1] = ruw[i * 3 + 1]
        rgba[i * 4 + 2] = ruw[i * 3 + 2]
        rgba[i * 4 + 3] = alpha[i]
    stappen = []
    if kader:
        stappen.append("crop=%d:%d:%d:%d" % kader)
    stappen.append("scale=%d:-2" % breedte)
    uit = os.path.join(DOEL, naam + ".png")
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "rawvideo", "-pix_fmt", "rgba",
                    "-s", "%dx%d" % (bw, bh), "-i", "-", "-vf", ",".join(stappen), uit],
                   input=bytes(rgba), check=True)
    maat = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0",
                           "-show_entries", "stream=width,height", "-of", "csv=p=0:s=x", uit],
                          capture_output=True, text=True).stdout.strip()
    print("%-16s %-9s" % (naam, maat))


def doe_bodem(bron_naam, breedte):
    bron = vind(bron_naam)
    uit = os.path.join(DOEL, "bodem.jpg")
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", bron, "-vf",
                    "scale=%d:%d" % (breedte, breedte), "-q:v", "4", uit], check=True)
    print("%-16s %d x %d" % ("bodem", breedte, breedte))


def bundel():
    """Schrijf alle beelden uit beelden/ als één beelden.js met data-URI's.

    De pagina laadt zo één bestand in plaats van zestien losse beelden; dat scheelt
    bij het opstarten en werkt ook als de server even traag is. We gebruiken ffmpeg
    (dat dit script toch al nodig heeft) in plaats van een extra pakket.
    """
    import base64
    import tempfile

    regels = ["// Automatisch gegenereerd — niet handmatig bewerken.",
              "// Alle beelden voor Tammi op missie, ingebed als data-URI (WebP/JPEG).",
              "window.TAMMI_BEELDEN = {"]
    namen = sorted(b for b in os.listdir(DOEL) if b.lower().endswith((".png", ".jpg", ".jpeg")))
    with tempfile.TemporaryDirectory() as tijdelijk:
        for bestand in namen:
            naam = os.path.splitext(bestand)[0]
            bron = os.path.join(DOEL, bestand)
            if bestand.lower().endswith((".jpg", ".jpeg")):
                uit = os.path.join(tijdelijk, naam + ".jpg")
                subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", bron, "-q:v", "4", uit], check=True)
                soort = "image/jpeg"
            else:
                uit = os.path.join(tijdelijk, naam + ".webp")
                # yuva444p laat de kleur op volle scherpte staan. Met de gebruikelijke
                # 4:2:0 halveert de kleurinformatie en dan komt er langs een scherpe
                # rand toch weer een roze waas terug -- precies wat we net uit de
                # beelden gehaald hebben. Kwaliteit 95 is nodig om die rand helemaal
                # schoon te houden; daaronder blijven er tientallen roze randpixels
                # staan (zie tools/check_beelden.py in de app, dat dit narekent).
                subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", bron, "-c:v", "libwebp",
                                "-pix_fmt", "yuva444p", "-quality", "95", "-compression_level", "6", uit],
                               check=True)
                soort = "image/webp"
            with open(uit, "rb") as f:
                b64 = base64.b64encode(f.read()).decode()
            regels.append('  "%s": "data:%s;base64,%s",' % (naam, soort, b64))
    regels.append("};")
    uit = os.path.join(WORTEL, "games", "tammi-op-missie", "beelden.js")
    with open(uit, "w", encoding="utf-8") as f:
        f.write("\n".join(regels) + "\n")
    print("beelden.js geschreven: %d beelden, %.0f KB" % (len(namen), os.path.getsize(uit) / 1000))


def tel_paars():
    """Hoeveel paarse randpixels staan er nog in de beelden? Hoort nul te zijn."""
    last = 0
    for bestand in sorted(os.listdir(DOEL)):
        if not bestand.lower().endswith(".png"):
            continue
        pad = os.path.join(DOEL, bestand)
        maat = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0",
                               "-show_entries", "stream=width,height", "-of", "csv=p=0:s=x", pad],
                              capture_output=True, text=True).stdout.strip().split("x")
        bw, bh = int(maat[0]), int(maat[1])
        ruw = subprocess.run(["ffmpeg", "-v", "error", "-i", pad, "-f", "rawvideo",
                              "-pix_fmt", "rgba", "-"], capture_output=True, check=True).stdout
        for i in range(0, len(ruw), 4):
            r, g, b, a = ruw[i], ruw[i + 1], ruw[i + 2], ruw[i + 3]
            if a and (min(r, b) - g) > 12 and min(r, b) > 40:
                last += 1
    print("paarse randpixels over: %d" % last)
    return last


def main():
    os.makedirs(DOEL, exist_ok=True)
    if "--alleen-bundel" in sys.argv:
        bundel()
        return
    for naam, (bron, breedte) in BEELDEN.items():
        doe(naam, bron, breedte)
    doe_bodem("133554_20ee2e89", 512)
    totaal = sum(os.path.getsize(os.path.join(DOEL, b)) for b in os.listdir(DOEL))
    print("samen: %.2f MB" % (totaal / 1e6))
    bundel()
    tel_paars()


if __name__ == "__main__":
    main()
