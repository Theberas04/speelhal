#!/usr/bin/env python3
# Neemt het proefspel "Tammi op missie" op: schermafbeeldingen en een korte video.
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
HTML = os.path.join(DOCS, "prototype.html")
FRAMES = os.path.join(tempfile.gettempdir(), "tammi-frames")
PROFIEL = os.path.join(tempfile.gettempdir(), "tammi-opname")

shutil.rmtree(FRAMES, ignore_errors=True)
os.makedirs(FRAMES, exist_ok=True)
shutil.rmtree(PROFIEL, ignore_errors=True)
os.makedirs(PROFIEL, exist_ok=True)
omgeving = dict(os.environ)
omgeving["LD_LIBRARY_PATH"] = ":".join([os.path.expanduser("~/.local/lib"),
    os.path.expanduser("~/.local/chromedeps/root/usr/lib/x86_64-linux-gnu"), omgeving.get("LD_LIBRARY_PATH", "")])
chrome = sorted(glob.glob(os.path.expanduser("~/.hermes/tools/chromium-*/chrome-linux64/chrome")))[-1]
proc = subprocess.Popen([chrome, "--headless=new", "--no-sandbox", "--disable-gpu", "--disable-dev-shm-usage",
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
    b.call("Page.enable")
    b.call("Emulation.setDeviceMetricsOverride", width=960, height=600, deviceScaleFactor=2, mobile=False)
    b.call("Page.navigate", url="file://" + HTML)
    for _ in range(60):
        if b.js("document.readyState==='complete' && !!window.tammi"):
            break
        time.sleep(0.3)
    time.sleep(0.8)
    b.schermafbeelding(os.path.join(DOCS, "tammi-start.png"))
    b.js("window.tammi.start()")
    time.sleep(0.3)
    s = json.loads(b.js("JSON.stringify(window.tammi.schat())"))
    sx, sy = s["x"], s["y"]
    n, dt = 120, 0.1
    for i in range(n):
        t = i * dt
        if t < 2.6:                                    # Tammi loopt naar de plek
            u = min(1.0, t / 2.6); e = u * u * (3 - 2 * u)
            b.js("window.tammi.zet(%f,%f)" % (480 + (sx + 60 - 480) * e, 480 + (sy + 45 - 480) * e))
            b.js("window.tammi.snuffel(false)")
        elif t < 4.2:                                  # snuffelen: gloed verschijnt
            b.js("window.tammi.zet(%f,%f)" % (sx + 60, sy + 45)); b.js("window.tammi.snuffel(true)")
        elif t < 6.2:                                  # graven
            b.js("window.tammi.zet(%f,%f)" % (sx + 16, sy + 12)); b.js("window.tammi.graafNu()")
        elif t < 7.0:                                  # schat gevonden
            b.js("window.tammi.stopGraaf()"); b.js("window.tammi.snuffel(true)")
        elif t < 9.5:                                  # verder snuffelen in het bos
            u = (t - 7.0) / 2.5; e = u * u * (3 - 2 * u)
            b.js("window.tammi.zet(%f,%f)" % (sx + 16 + (sx - 170 - (sx + 16)) * e, sy + 12 + (sy + 160 - (sy + 12)) * e))
            b.js("window.tammi.snuffel(true)")
        else:
            b.js("window.tammi.snuffel(true)")
        b.schermafbeelding(os.path.join(FRAMES, "f{:03d}.png".format(i)))
        if i == 20:
            b.schermafbeelding(os.path.join(DOCS, "tammi-spel.png"))
        if i == 58:
            b.schermafbeelding(os.path.join(DOCS, "tammi-schat.png"))
        time.sleep(0.02)
    print("frames:", len(glob.glob(os.path.join(FRAMES, "*.png"))), "stand:", b.js("window.tammi.stand()"))
finally:
    proc.kill()

doel = os.path.join(DOCS, "tammi.mp4")
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-framerate", "12", "-i", os.path.join(FRAMES, "f%03d.png"),
                "-c:v", "libx264", "-pix_fmt", "yuv420p", "-vf", "scale=960:600", doel], check=True)
print("video:", doel, os.path.getsize(doel), "bytes")
