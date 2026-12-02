// Woorden sorteren: beroepen. Tik een woord en daarna de juiste groep.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var GROEPEN = [{"naam": "Zorg en hulp", "woorden": ["dokter", "verpleegkundige", "leraar", "politieagent"]}, {"naam": "Bouwen en maken", "woorden": ["timmerman", "metselaar", "schilder", "loodgieter"]}, {"naam": "Eten en drinken", "woorden": ["bakker", "kok", "slager", "ober"]}];
  var pool = [], gekozen = null, klaar = false, begin = Date.now(), fout = 0, geplaatst = 0;

  var rooster = document.createElement("div");
  rooster.style.cssText = "display:grid;gap:.6rem;justify-items:center";
  vlak.appendChild(rooster);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  function nieuw() {
    pool = [];
    GROEPEN.forEach(function (g, gi) {
      g.woorden.forEach(function (w) { pool.push({ tekst: w, groep: gi, klaar: false }); });
    });
    pool.sort(function () { return Math.random() - 0.5; });
    gekozen = null; klaar = false; begin = Date.now(); fout = 0; geplaatst = 0;
    klad.textContent = "Tik een woord en daarna de juiste groep.";
    Speelhal.bezig(0);
    teken();
  }

  function teken() {
    rooster.innerHTML = "";
    var woordvak = document.createElement("div");
    woordvak.style.cssText = "display:flex;gap:.5rem;flex-wrap:wrap;justify-content:center;max-width:640px";
    pool.forEach(function (w, i) {
      if (w.klaar) return;
      var kn = document.createElement("button");
      kn.type = "button"; kn.className = "knopje klein";
      kn.style.cssText = "font-size:1rem;min-height:46px;" + (gekozen === i ? "border-color:#2563eb;color:#2563eb;font-weight:700;" : "");
      kn.textContent = w.tekst;
      kn.addEventListener("click", function () { gekozen = (gekozen === i ? null : i); teken(); });
      woordvak.appendChild(kn);
    });
    rooster.appendChild(woordvak);
    GROEPEN.forEach(function (g, gi) {
      var box = document.createElement("button");
      box.type = "button";
      box.className = "knopje klein";
      box.style.cssText = "display:block;text-align:left;width:min(640px,92vw);min-height:64px;padding:.5rem .7rem";
      var titel = document.createElement("div");
      titel.style.cssText = "font-weight:700;margin-bottom:.25rem";
      titel.textContent = g.naam;
      box.appendChild(titel);
      var rijen = document.createElement("div");
      rijen.style.cssText = "color:#0f9d58;font-size:.9rem";
      g.woorden.forEach(function (w) {
        if (pool.some(function (p) { return p.tekst === w && p.groep === gi && p.klaar; })) {
          var s = document.createElement("div"); s.textContent = "\u2713 " + w; rijen.appendChild(s);
        }
      });
      box.appendChild(rijen);
      box.addEventListener("click", function () { plaats(gi); });
      rooster.appendChild(box);
    });
  }

  function plaats(gi) {
    if (klaar || gekozen === null) return;
    var w = pool[gekozen];
    if (w.groep === gi) { w.klaar = true; geplaatst++; Speelhal.bezig(geplaatst); }
    else { fout++; }
    gekozen = null;
    teken();
    if (geplaatst >= pool.length) einde();
  }

  function einde() {
    klaar = true;
    var ms = Date.now() - begin;
    klad.textContent = "Klaar! " + fout + " fouten, " + Math.round(ms / 1000) + " seconden.";
    Speelhal.klaar({ score: Math.round(ms / 1000), tijdMs: ms, zetten: fout, gewonnen: true, detail: "gesorteerd met " + fout + " fouten" });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
