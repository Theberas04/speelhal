#!/usr/bin/env python3
# Neemt het echte spel "Tammi op missie" op uit de Speelhal: schermafbeeldingen
# en een korte video. Het spel wordt met echte toetsaanslagen bespeeld.
# Gebruik:  python3 scripts/tammi-opname.py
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
FRAMES = os.path.join(tempfile.gettempdir(), "tammi-frames")
PROFIEL = os.path.join(tempfile.gettempdir(), "tammi-web")
GEGEVENS = os.path.join(tempfile.gettempdir(), "tammi-data")
POORT = int(os.environ.get("TAMMI_POORT", "8306"))
VB, VH = 1180, 840

os.makedirs(DOCS, exist_ok=True)
shutil.rmtree(FRAMES, ignore_errors=True)
os.makedirs(FRAMES, exist_ok=True)
shutil.rmtree(PROFIEL, ignore_errors=True)
os.makedirs(PROFIEL, exist_ok=True)
shutil.rmtree(GEGEVENS, ignore_errors=True)
os.makedirs(GEGEVENS, exist_ok=True)

omgeving = dict(os.environ)
omgeving["SPEELHAL_POORT"] = str(POORT)
omgeving["SPEELHAL_DATA"] = GEGEVENS
server = subprocess.Popen([sys.executable, os.path.join(WORTEL, "engine", "server.py")],
                          cwd=WORTEL, env=omgeving, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
for _ in range(60):
    try:
        urllib.request.urlopen("http://127.0.0.1:{}/".format(POORT), timeout=1)
        break
    except Exception:
        time.sleep(0.3)

omgeving2 = dict(os.environ)
omgeving2["LD_LIBRARY_PATH"] = ":".join([os.path.expanduser("~/.local/lib"),
    os.path.expanduser("~/.local/chromedeps/root/usr/lib/x86_64-linux-gnu"), omgeving2.get("LD_LIBRARY_PATH", "")])
chrome = sorted(glob.glob(os.path.expanduser("~/.hermes/tools/chromium-*/chrome-linux64/chrome")))[-1]
proc = subprocess.Popen([chrome, "--headless=new", "--no-sandbox", "--disable-gpu", "--disable-dev-shm-usage",
                         "--remote-debugging-port=0", "--user-data-dir=" + PROFIEL, "about:blank"],
                        env=omgeving2, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
actief = os.path.join(PROFIEL, "DevToolsActivePort")
for _ in range(80):
    if os.path.exists(actief):
        break
    time.sleep(0.25)
poort = int(open(actief).readline().strip())
verzoek = urllib.request.Request("http://127.0.0.1:{}/json/new?about:blank".format(poort), method="PUT")
b = CDP(json.load(urllib.request.urlopen(verzoek, timeout=10))["webSocketDebuggerUrl"])

TOETSEN = {
    "left": ("ArrowLeft", "ArrowLeft", 37), "right": ("ArrowRight", "ArrowRight", 39),
    "up": ("ArrowUp", "ArrowUp", 38), "down": ("ArrowDown", "ArrowDown", 40),
    "space": ("Space", " ", 32), "e": ("KeyE", "e", 69),
    "shift": ("ShiftLeft", "Shift", 16),
}


def toets(naam, omlaag):
    code, sleutel, vk = TOETSEN[naam]
    b.call("Input.dispatchKeyEvent", type="keyDown" if omlaag else "keyUp", key=sleutel, code=code,
           windowsVirtualKeyCode=vk, nativeVirtualKeyCode=vk, modifiers=8 if naam == "shift" else 0,
           text=sleutel if (omlaag and naam in ("space", "e")) else "")


def stand():
    return json.loads(b.js(
        "JSON.stringify((function(){var t=TammiOpname.stand();return {x:t.tammi.x,y:t.tammi.y,gedaan:t.gedaan,"
        "tijd:t.tijd,score:t.score,stand:t.stand,"
        "open:TammiOpname.schatten().filter(function(s){return !s.op}).map(function(s){return {x:s.x,y:s.y}})}})())"))


vasthouden = set()
frame = 0


def plaatje():
    global frame
    b.schermafbeelding(os.path.join(FRAMES, "f{:03d}.png".format(frame)))
    frame += 1


def stuur(doel, nu):
    gewenst = set()
    if abs(doel["x"] - nu["x"]) > 14:
        gewenst.add("right" if doel["x"] > nu["x"] else "left")
    if abs(doel["y"] - nu["y"]) > 14:
        gewenst.add("down" if doel["y"] > nu["y"] else "up")
    for k in list(vasthouden - gewenst):
        toets(k, False); vasthouden.discard(k)
    for k in gewenst - vasthouden:
        toets(k, True); vasthouden.add(k)


try:
    b.call("Page.enable")
    b.call("Emulation.setDeviceMetricsOverride", width=VB, height=VH, deviceScaleFactor=1.5, mobile=False)
    b.call("Emulation.setFocusEmulationEnabled", enabled=True)
    b.call("Page.navigate", url="http://127.0.0.1:{}/spel/tammi-op-missie/".format(POORT))
    for _ in range(80):
        if b.js("typeof window.TammiOpname === 'object' && !!document.querySelector('#vlak canvas')"):
            break
        time.sleep(0.3)
    time.sleep(1.2)
    b.schermafbeelding(os.path.join(DOCS, "tammi-start.png"))
    plaatje(); plaatje()

    toets("space", True); time.sleep(0.08); toets("space", False)
    time.sleep(0.4)

    for _ in range(420):
        nu = stand()
        if nu["stand"] != "spelen" or not nu["open"]:
            break
        doel = min(nu["open"], key=lambda s: (s["x"] - nu["x"]) ** 2 + (s["y"] - nu["y"]) ** 2)
        af = ((doel["x"] - nu["x"]) ** 2 + (doel["y"] - nu["y"]) ** 2) ** 0.5
        if af > 34:
            stuur(doel, nu); plaatje(); time.sleep(0.075)
        else:
            for k in list(vasthouden):
                toets(k, False); vasthouden.discard(k)
            toets("shift", True)
            for _i in range(6):
                plaatje(); time.sleep(0.075)
            toets("shift", False)
            b.schermafbeelding(os.path.join(DOCS, "tammi-snuffelen.png"))
            toets("e", True)
            for _i in range(30):
                plaatje(); time.sleep(0.075)
                nn = stand()
                if nn["stand"] != "spelen" or nn["gedaan"] > nu["gedaan"]:
                    break
            toets("e", False)
            b.schermafbeelding(os.path.join(DOCS, "tammi-schat.png"))
            if stand()["stand"] == "gehaald":
                break
    # Mayra opzoeken in missie 150 en daar een beeld van maken
    b.js("window.spelOpnieuw()")
    time.sleep(0.5)
    b.js("TammiOpname.zet(149)")
    toets("space", True); time.sleep(0.08); toets("space", False)
    time.sleep(1.0)
    b.js("(function(){var T=TammiOpname.stand();if(T.meisje){T.tammi.x=T.meisje.x-46;T.tammi.y=T.meisje.y+16;T.tammi.kijk=1;}})()")
    time.sleep(1.3)
    b.schermafbeelding(os.path.join(DOCS, "tammi-mayra.png"))
    print("Mayra-beeld gemaakt | hint:", b.js("TammiOpname.stand().hint"))

    for _i in range(24):
        plaatje(); time.sleep(0.08)
    print("frames:", frame, "| stand:", json.dumps(stand())[:220])
finally:
    proc.kill()
    server.kill()

doel = os.path.join(DOCS, "tammi.mp4")
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-framerate", "12", "-i", os.path.join(FRAMES, "f%03d.png"),
                "-c:v", "libx264", "-pix_fmt", "yuv420p", "-vf", "scale=1180:840", doel], check=True)
print("video:", doel, os.path.getsize(doel), "bytes")
