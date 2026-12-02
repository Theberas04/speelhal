// Darten: cricket. Sluit alle vakken als eerste: 20 t/m 15 en de roos.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var DOELEN = ["20", "19", "18", "17", "16", "15", "roos"];
  var sp = [0, 0, 0, 0, 0, 0, 0], comp = [0, 0, 0, 0, 0, 0, 0];
  var pos = 0, richting = 1, raf = null, lopend = false, klaar = false, dart = 0, bezig = false;
  var kop = document.createElement("p"); kop.className = "klad"; vlak.appendChild(kop);
  var baan = document.createElement("div");
  baan.style.cssText = "position:relative;width:min(320px,84vw);height:46px;margin:.5rem auto;" +
    "background:#eef1f9;border-radius:12px;overflow:hidden";
  var mik = document.createElement("div");
  mik.style.cssText = "position:absolute;top:0;bottom:0;width:8px;background:#2563eb;left:0";
  baan.appendChild(mik);
  vlak.appendChild(baan);
  var bord = document.createElement("div");
  bord.style.cssText = "display:grid;grid-template-columns:repeat(7,1fr);gap:4px;max-width:520px;margin:.5rem auto";
  vlak.appendChild(bord);
  var knop = document.createElement("button");
  knop.type = "button"; knop.className = "knopje"; knop.textContent = "Gooi";
  knop.style.cssText = "display:block;margin:.4rem auto"; vlak.appendChild(knop);
  var meld = document.createElement("p"); meld.className = "klad"; meld.style.minHeight = "1.2em";
  vlak.appendChild(meld);

  function lus() { if (!lopend) return; pos += 0.02 * richting; if (pos > 1) { pos = 1; richting = -1; } else if (pos < 0) { pos = 0; richting = 1; } mik.style.left = (pos * 100) + "%"; raf = requestAnimationFrame(lus); }
  function gesloten(m) { return m.every(function (x) { return x >= 3; }); }
  function teken() {
    kop.textContent = "Pijl " + (dart + 1) + " van 3 -- jij en de computer moeten elk vak drie keer raken.";
    bord.innerHTML = "";
    DOELEN.forEach(function (d, i) {
      var v = document.createElement("div");
      v.style.cssText = "text-align:center;padding:.4rem 0;border-radius:8px;background:" +
        (sp[i] >= 3 ? "#d8f3e2" : "#eef1f9") + ";font-size:.9rem";
      v.innerHTML = "<b>" + d + "</b><br>jij " + sp[i] + " / pc " + comp[i];
      bord.appendChild(v);
    });
  }
  function startMik() { dart = 0; lopend = true; pos = 0; richting = 1; knop.disabled = false; cancelAnimationFrame(raf); raf = requestAnimationFrame(lus); teken(); }
  function gooi() {
    if (klaar || bezig || !lopend) return;
    var nauw = 1 - Math.abs(pos - 0.5) * 2;
    var i = Math.min(DOELEN.length - 1, Math.floor((1 - nauw) * DOELEN.length));
    if (sp[i] < 3) sp[i]++;
    Speelhal.bezig(sp.reduce(function (a, b) { return a + Math.min(3, b); }, 0));
    dart++; teken();
    if (gesloten(sp)) { klaar = true; lopend = false; cancelAnimationFrame(raf); return einde(true); }
    if (dart >= 3) { lopend = false; bezig = true; cancelAnimationFrame(raf); knop.disabled = true; meld.textContent = "Nu gooit de computer..."; setTimeout(compBeurt, 700); }
  }
  function compBeurt() {
    for (var i = 0; i < 3; i++) {
      var k = Math.floor(Math.random() * DOELEN.length);
      if (comp[k] < 3) comp[k]++;
      if (gesloten(comp)) { klaar = true; bezig = false; return einde(false); }
    }
    bezig = false; meld.textContent = "Jouw beurt."; startMik();
  }
  function einde(gewonnen) {
    klaar = true; lopend = false; cancelAnimationFrame(raf); knop.disabled = true;
    meld.textContent = gewonnen ? "Alle vakken dicht! Je wint." : "De computer was eerst klaar.";
    meld.style.color = gewonnen ? "#0f9d58" : "#c0272d";
    Speelhal.klaar({ score: gewonnen ? 1 : 0, gewonnen: gewonnen, detail: gewonnen ? "cricket gewonnen" : "computer won" });
  }
  function nieuw() {
    sp = sp.map(function () { return 0; }); comp = comp.map(function () { return 0; });
    klaar = false; bezig = false; meld.textContent = "";
    Speelhal.bezig(0); startMik();
  }
  knop.addEventListener("click", gooi);
  window.spelOpnieuw = nieuw;
  nieuw();
})();
