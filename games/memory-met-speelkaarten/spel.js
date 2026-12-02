// Memory met speelkaarten: onthoud waar de paren liggen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var KLEUR = ["harten", "ruiten", "klaveren", "schoppen"];
  var WAARDE = ["", "aas", "2", "3", "4", "5", "6", "7", "8", "9", "10", "boer", "vrouw", "heer"];
  var N = 4, kaarten, open, gevonden, gekozen, zetten, klaarVlag, begin, wacht;
  var rooster = document.createElement("div");
  rooster.style.cssText = "display:grid;grid-template-columns:repeat(4,74px);gap:8px;margin:0 auto;width:max-content;";
  var klad = document.createElement("p"); klad.className = "klad";
  vlak.appendChild(rooster); vlak.appendChild(klad);

  function rood(c) { return c.k === 0 || c.k === 1; }
  function naam(c) { return WAARDE[c.w] + " " + KLEUR[c.k].slice(0, 3); }
  function schud(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  function nieuw() {
    var paren = [];
    for (var v = 0; v < 8; v++) { var c = { k: v % 4, w: 1 + v }; paren.push(c); }
    kaarten = schud(paren.concat(paren.map(function (c) { return { k: c.k, w: c.w }; })));
    open = []; for (var i = 0; i < 16; i++) open.push(false);
    gevonden = 0; gekozen = []; zetten = 0; klaarVlag = false; begin = Date.now(); wacht = false;
    Speelhal.bezig(0);
    teken();
  }

  function klik(i) {
    if (klaarVlag || wacht || open[i] || gekozen.indexOf(i) >= 0) return;
    gekozen.push(i);
    zetten++;
    Speelhal.bezig(zetten);
    if (gekozen.length === 2) {
      var a = kaarten[gekozen[0]], b = kaarten[gekozen[1]];
      if (a.k === b.k && a.w === b.w) {
        open[gekozen[0]] = true; open[gekozen[1]] = true; gevonden++; gekozen = [];
        if (gevonden === 8) { klaarVlag = true; teken(); Speelhal.klaar({ score: 0, tijdMs: Date.now() - begin, zetten: zetten, gewonnen: true, detail: "alle paren gevonden in " + zetten + " keer" }); return; }
      } else {
        wacht = true;
        setTimeout(function () { gekozen = []; wacht = false; teken(); }, 700);
      }
    }
    teken();
  }

  function teken() {
    rooster.innerHTML = "";
    for (var i = 0; i < 16; i++) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje klein";
      var zichtbaar = open[i] || gekozen.indexOf(i) >= 0;
      var c = kaarten[i];
      b.style.cssText = "width:74px;height:52px;font-size:.72rem;background:" + (zichtbaar ? "#fff" : "#94a3b8") +
        ";color:" + (zichtbaar ? (rood(c) ? "#c0272d" : "#1b1f2a") : "#fff") + ";";
      b.textContent = zichtbaar ? naam(c) : "?";
      (function (ii) { b.addEventListener("click", function () { klik(ii); }); })(i);
      rooster.appendChild(b);
    }
    klad.textContent = "Klik twee kaarten die hetzelfde zijn. Zetten (keren): " + zetten + " - paren gevonden: " + gevonden + " van 8.";
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
