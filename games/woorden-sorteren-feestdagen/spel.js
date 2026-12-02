// Woorden sorteren: feestdagen -- sleep elk woord naar de juiste groep.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var GROEPEN = [{"naam": "Sinterklaas", "woorden": ["pepernoot", "cadeau", "schoen"]}, {"naam": "Kerst", "woorden": ["kerstboom", "kerstman", "dennenboom"]}, {"naam": "Oud en nieuw", "woorden": ["vuurwerk", "oliebol", "champagne"]}];   // [{naam:..., woorden:[...]}, ...]
  var pool, huidige, score, klaar, beginTijd, zetten;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:14px;align-items:center;max-width:640px";
  vlak.appendChild(scherm);
  var woord = document.createElement("div");
  woord.style.cssText = "font:700 1.7rem system-ui;min-height:2.2rem;color:#2563eb";
  vlak.appendChild(woord);
  var klad = document.createElement("p"); klad.className = "klad";
  vlak.appendChild(klad);
  var bakken = document.createElement("div");
  bakken.style.cssText = "display:flex;gap:10px;flex-wrap:wrap;justify-content:center";
  vlak.appendChild(bakken);

  function schud(a) { for (var j = a.length - 1; j > 0; j--) { var r = Math.floor(Math.random() * (j + 1)); var t = a[j]; a[j] = a[r]; a[r] = t; } return a; }
  function sleep() {
    for (var i = pool.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = pool[i]; pool[i] = pool[j]; pool[j] = t; }
  }
  function nieuw() {
    pool = [];
    GROEPEN.forEach(function (g, gi) { g.woorden.forEach(function (w) { pool.push({ w: w, gi: gi }); }); });
    GROEPEN.forEach(function (g) { g.geplaatst = []; });
    sleep(); huidige = 0; score = 0; zetten = 0; klaar = false; beginTijd = Date.now();
    Speelhal.bezig(0); teken();
  }
  function teken() {
    scherm.innerHTML = "";
    klad.textContent = "Zet elk woord in de juiste groep.";
    if (huidige >= pool.length) { woord.textContent = ""; tekenBakken(false); return; }
    woord.textContent = pool[huidige].w;
    tekenBakken(true);
  }
  function tekenBakken(actief) {
    bakken.innerHTML = "";
    GROEPEN.forEach(function (g, gi) {
      var kol = document.createElement("div");
      kol.style.cssText = "flex:1;min-width:130px;background:#fff;border:1px solid #e6e8f0;border-radius:12px;padding:8px";
      var kop = document.createElement("div");
      kop.style.cssText = "font:600 .9rem system-ui;color:#2563eb;margin-bottom:6px";
      kop.textContent = g.naam;
      kol.appendChild(kop);
      g.geplaatst.forEach(function (w) {
        var d = document.createElement("div");
        d.style.cssText = "font:.85rem system-ui;color:#374151";
        d.textContent = w;
        kol.appendChild(d);
      });
      if (actief) {
        var b = document.createElement("button");
        b.type = "button"; b.className = "knopje klein";
        b.style.cssText = "margin-top:6px;width:100%;font-size:.85rem";
        b.textContent = "Hierheen";
        b.addEventListener("click", function () { kies(gi); });
        kol.appendChild(b);
      }
      bakken.appendChild(kol);
    });
  }
  function kies(gi) {
    if (klaar || huidige >= pool.length) return;
    zetten++;
    var juist = pool[huidige].gi;
    if (gi === juist) {
      GROEPEN[gi].geplaatst.push(pool[huidige].w);
      score += 10; Speelhal.bezig(score);
      huidige++;
      if (huidige >= pool.length) { einde(); return; }
      teken();
    } else {
      score = Math.max(0, score - 2); Speelhal.bezig(score);
      klad.textContent = "Dat hoort niet bij " + GROEPEN[gi].naam + ". Probeer nog eens.";
    }
  }
  function einde() {
    klaar = true;
    var ms = Date.now() - beginTijd;
    woord.textContent = "Alles gesorteerd!";
    tekenBakken(false);
    klad.textContent = "Klaar in " + Math.round(ms / 1000) + " seconden.";
    Speelhal.klaar({ score: score, tijdMs: ms, zetten: zetten, gewonnen: true, detail: pool.length + " woorden gesorteerd" });
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();