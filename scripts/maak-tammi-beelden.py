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
import shutil
import subprocess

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
    "rots": ("133517_9cc5ee48", 300),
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
    """Roze/magenta: meer blauw dan groen. Oranje vacht heeft juist meer groen."""
    return (b - g) >= 9 and r >= g and r >= 70


def ontleed(pad):
    """Lees het beeld als kale pixels."""
    maat = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0",
                           "-show_entries", "stream=width,height", "-of", "csv=p=0:s=x", pad],
                          capture_output=True, text=True).stdout.strip().split("x")
    breed, hoog = int(maat[0]), int(maat[1])
    ruw = subprocess.run(["ffmpeg", "-v", "error", "-i", pad, "-f", "rawvideo",
                          "-pix_fmt", "rgb24", "-"], capture_output=True, check=True).stdout
    return breed, hoog, ruw


def maak_vrij(breed, hoog, ruw):
    """Loop het roze vanaf de rand af; geef de alpha en het kader terug."""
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
        if not is_roze(ruw[i], ruw[i + 1], ruw[i + 2]):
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

    # randpixels met een roze zweem horen niet bij het onderwerp: die gaan er ook uit,
    # anders blijven er roze spikkels langs de bladeren staan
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
            if b >= g:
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


def doe(naam, bron_naam, breedte):
    bron = vind(bron_naam)
    bw, bh, ruw = ontleed(bron)
    alpha, kader = maak_vrij(bw, bh, ruw)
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


def main():
    os.makedirs(DOEL, exist_ok=True)
    for naam, (bron, breedte) in BEELDEN.items():
        doe(naam, bron, breedte)
    doe_bodem("133554_20ee2e89", 512)
    totaal = sum(os.path.getsize(os.path.join(DOEL, b)) for b in os.listdir(DOEL))
    print("samen: %.2f MB" % (totaal / 1e6))


if __name__ == "__main__":
    main()
