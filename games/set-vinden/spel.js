// Set vinden: zoek drie kaarten waarbij elk kenmerk (aantal, kleur, vorm) hetzelfde of juist alle verschillend is.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var DOEL = 5;
  var AANTAL = [1, 2, 3], KLEUREN = ["#c0272d", "#0f9d58", "#2563eb"], VORMEN = ["rond", "vierkant", "driehoek"];
  var kaarten, gekozen, score, gevonden, klaar, begin;
  var kop = document.createElement("h2");
  kop.style.cssText = "margin:0 0 .3rem;font-size:1.05rem;";
  var raster = document.createElement("div");
  raster.style.cssText = "display:grid;grid-template-columns:repeat(4,72px);gap:8px;justify-content:center;";
  var meld = document.createElement("p");
  meld.className = "klad";
  vlak.appendChild(kop); vlak.appendChild(raster); vlak.appendChild(meld);

  function willekeurig() {
    return { a: AANTAL[Math.floor(Math.random() * 3)], k: Math.floor(Math.random() * 3), v: VORMEN[Math.floor(Math.random() * 3)] };
  }

  function isSet(x, y, z) {
    function eig(f) { var a = f(x), b = f(y), c = f(z); return (a === b && b === c) || (a !== b && b !== c && a !== c); }
    return eig(function (c) { return c.a; }) && eig(function (c) { return c.k; }) && eig(function (c) { return c.v; });
  }

  function heeftSet() {
    for (var i = 0; i < kaarten.length; i++) for (var j = i + 1; j < kaarten.length; j++) for (var k = j + 1; k < kaarten.length; k++) {
      if (isSet(kaarten[i], kaarten[j], kaarten[k])) return true;
    }
    return false;
  }

  function nieuw() {
    klaar = false; score = 0; gevonden = 0; gekozen = []; begin = Date.now();
    var budget = 60;
    do {
      kaarten = [];
      for (var i = 0; i < 12; i++) kaarten.push(willekeurig());
    } while (!heeftSet() && budget-- > 0);
    meld.textContent = "Vind sets: drie kaarten waarbij aantal, kleur en vorm allemaal gelijk of allemaal verschillend zijn.";
    teken();
    Speelhal.bezig(0);
  }

  function teken() {
    kop.textContent = "Sets: " + gevonden + " / " + DOEL + "  (score " + score + ")";
    raster.innerHTML = "";
    kaarten.forEach(function (c, i) {
      var vak = document.createElement("div");
      var g = gekozen.indexOf(i) >= 0;
      vak.style.cssText = "width:72px;height:72px;border-radius:10px;display:flex;align-items:center;justify-content:center;gap:3px;" +
        "cursor:pointer;background:" + (g ? "#dbe4f5" : "#fff") + ";border:2px solid " + (g ? "#2563eb" : "#e6e8f0") + ";";
      for (var n = 0; n < c.a; n++) {
        var s = document.createElement("div");
        var kant = (3 - c.a) * 4 + 16;
        var css = "width:" + kant + "px;height:" + kant + "px;background:" + KLEUREN[c.k] + ";";
        if (c.v === "rond") css += "border-radius:50%;";
        else if (c.v === "driehoek") css += "clip-path:polygon(50% 0,100% 100%,0 100%);";
        s.style.cssText = css;
        vak.appendChild(s);
      }
      (function (idx) { vak.addEventListener("click", function () { klik(idx); }); })(i);
      raster.appendChild(vak);
    });
  }

  function klik(i) {
    if (klaar) return;
    var p = gekozen.indexOf(i);
    if (p >= 0) { gekozen.splice(p, 1); teken(); return; }
    gekozen.push(i);
    if (gekozen.length < 3) { teken(); return; }
    var idx = gekozen.slice().sort(function (a, b) { return a - b; });
    var a = kaarten[idx[0]], b = kaarten[idx[1]], c = kaarten[idx[2]];
    if (isSet(a, b, c)) {
      score += 100; gevonden++;
      idx.forEach(function (k) { kaarten[k] = willekeurig(); });
      var budget = 80;
      while (!heeftSet() && budget-- > 0) kaarten[Math.floor(Math.random() * 12)] = willekeurig();
      gekozen = [];
      Speelhal.bezig(score);
      if (gevonden >= DOEL) return einde();
    } else {
      gekozen = [];
    }
    teken();
  }

  function einde() {
    klaar = true;
    Speelhal.klaar({ score: score, tijdMs: Date.now() - begin, gewonnen: true, detail: DOEL + " sets gevonden" });
    kop.textContent = "Klaar! Score " + score;
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
