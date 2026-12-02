// Legpuzzel: kies een stukje van de tekening en leg het op de juiste plek.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 3, T = 88, ZIJ = 92;
  var vakken, stukken, gekozen, zetten, klaar, begin;

  var bord = document.createElement("div");
  bord.style.cssText = "display:grid;grid-template-columns:repeat(3," + ZIJ + "px);gap:6px;padding:6px;background:#eef1f9;border-radius:12px;";
  var lade = document.createElement("div");
  lade.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;width:300px;margin-top:10px;justify-content:center;";
  var uitleg = document.createElement("p");
  uitleg.className = "klad";
  vlak.appendChild(bord); vlak.appendChild(lade); vlak.appendChild(uitleg);

  function tekenMeester(ctx) {
    ctx.fillStyle = "#bfe3ff"; ctx.fillRect(0, 0, 264, 264);
    ctx.fillStyle = "#7dc86a"; ctx.fillRect(0, 168, 264, 96);
    ctx.fillStyle = "#68b455";
    ctx.beginPath(); ctx.ellipse(70, 182, 95, 28, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#ffd23f";
    ctx.beginPath(); ctx.arc(206, 52, 30, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#e8b98a"; ctx.fillRect(78, 122, 84, 82);
    ctx.fillStyle = "#c0563b";
    ctx.beginPath(); ctx.moveTo(66, 122); ctx.lineTo(120, 76); ctx.lineTo(174, 122); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#6b4a2f"; ctx.fillRect(108, 164, 24, 40);
    ctx.fillStyle = "#8fd0ff"; ctx.fillRect(88, 138, 22, 22); ctx.fillRect(130, 138, 22, 22);
  }

  function maakStuk(i) {
    var m = document.createElement("canvas");
    m.width = m.height = 264;
    tekenMeester(m.getContext("2d"));
    var c = document.createElement("canvas");
    c.width = c.height = T;
    c.getContext("2d").drawImage(m, (i % N) * T, Math.floor(i / N) * T, T, T, 0, 0, T, T);
    c.style.cssText = "border-radius:8px;cursor:pointer;display:block;box-shadow:0 1px 3px rgba(20,24,40,.15);";
    return c;
  }

  function nieuw() {
    klaar = false; gekozen = null; zetten = 0; begin = Date.now();
    bord.innerHTML = ""; lade.innerHTML = ""; vakken = []; stukken = [];
    for (var i = 0; i < N * N; i++) {
      var v = document.createElement("div");
      v.style.cssText = "width:" + ZIJ + "px;height:" + ZIJ + "px;border-radius:8px;background:#d7dcec;display:grid;place-items:center;";
      (function (idx) { v.addEventListener("click", function () { leg(idx); }); })(i);
      bord.appendChild(v); vakken.push(null);
    }
    var orde = [];
    for (var k = 0; k < N * N; k++) orde.push(k);
    for (var a = orde.length - 1; a > 0; a--) {
      var b = Math.floor(Math.random() * (a + 1)), t = orde[a]; orde[a] = orde[b]; orde[b] = t;
    }
    orde.forEach(function (i) {
      var c = maakStuk(i);
      var p = { i: i, el: c, geplaatst: false };
      c.addEventListener("click", function (e) { e.stopPropagation(); stukKlik(p); });
      lade.appendChild(c); stukken.push(p);
    });
    uitleg.textContent = "Kies een stukje onderaan en tik daarna op het vak waar het hoort. Tik op een geplaatst stukje om het terug te leggen.";
    Speelhal.bezig(0);
  }

  function stukKlik(p) {
    if (klaar) return;
    if (p.geplaatst) {
      for (var i = 0; i < vakken.length; i++) if (vakken[i] === p) vakken[i] = null;
      p.geplaatst = false; p.el.style.outline = "";
      lade.appendChild(p.el); gekozen = null;
      return;
    }
    if (gekozen) gekozen.el.style.outline = "";
    gekozen = p; p.el.style.outline = "3px solid #2563eb";
  }

  function leg(vak) {
    if (klaar || !gekozen || vakken[vak]) return;
    var p = gekozen; gekozen = null;
    p.el.style.outline = ""; p.geplaatst = true;
    vakken[vak] = p;
    bord.children[vak].appendChild(p.el);
    zetten++;
    Speelhal.bezig(Math.max(0, 1000 - zetten * 8));
    var goed = true;
    for (var i = 0; i < vakken.length; i++) if (!vakken[i] || vakken[i].i !== i) goed = false;
    if (goed) einde();
  }

  function einde() {
    klaar = true;
    var tijd = Date.now() - begin;
    var score = Math.max(0, 1000 - zetten * 8 - Math.floor(tijd / 1000) * 2);
    Speelhal.klaar({ score: score, tijdMs: tijd, zetten: zetten, gewonnen: true, detail: "tekening compleet in " + zetten + " zetten" });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
