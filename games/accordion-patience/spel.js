
// Accordion-patience: schuif kaarten samen tot één stapel.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var KLEUR = ["harten", "ruiten", "klaveren", "schoppen"];
  var WAARDE = ["", "aas", "2", "3", "4", "5", "6", "7", "8", "9", "10", "boer", "vrouw", "heer"];
  var stapels, zetten, klaarVlag;
  var klad = document.createElement("p"); klad.className = "klad";
  var veld = document.createElement("div");
  veld.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;justify-content:center;max-width:900px;";
  vlak.appendChild(klad); vlak.appendChild(veld);

  function rood(c) { return c.k === 0 || c.k === 1; }
  function naam(c) { return WAARDE[c.w] + " " + KLEUR[c.k].slice(0, 3); }

  function nieuw() {
    var dek = [];
    for (var k = 0; k < 4; k++) for (var w = 1; w <= 13; w++) dek.push({ k: k, w: w });
    for (var i = dek.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = dek[i]; dek[i] = dek[j]; dek[j] = t; }
    stapels = dek.map(function (c) { return [c]; });
    zetten = 0; klaarVlag = false;
    Speelhal.bezig(0);
    teken();
  }

  function past(a, b) { return a.k === b.k || a.w === b.w; }

  function klik(i) {
    if (klaarVlag || i <= 0) return;
    var top = stapels[i][stapels[i].length - 1];
    if (past(top, stapels[i - 1][stapels[i - 1].length - 1])) {
      stapels[i - 1].push(top); stapels[i].pop();
      if (!stapels[i].length) stapels.splice(i, 1);
      naZet(); return;
    }
    if (i - 3 >= 0 && past(top, stapels[i - 3][stapels[i - 3].length - 1])) {
      stapels[i - 3].push(top); stapels[i].pop();
      if (!stapels[i].length) stapels.splice(i, 1);
      naZet(); return;
    }
  }

  function naZet() {
    zetten++; Speelhal.bezig(zetten); teken();
    if (stapels.length === 1) {
      klaarVlag = true;
      Speelhal.klaar({ score: zetten, zetten: zetten, gewonnen: true, detail: "één stapel in " + zetten + " zetten" });
    }
  }

  function teken() {
    veld.innerHTML = "";
    for (var i = 0; i < stapels.length; i++) {
      var c = stapels[i][stapels[i].length - 1];
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje klein";
      b.style.cssText = "min-width:70px;background:#fff;color:" + (rood(c) ? "#c0272d" : "#1b1f2a") + ";";
      b.textContent = naam(c) + (stapels[i].length > 1 ? " (" + stapels[i].length + ")" : "");
      (function (ii) { b.addEventListener("click", function () { klik(ii); }); })(i);
      veld.appendChild(b);
    }
    klad.textContent = "Klik een kaart die op de stapel één of drie naar links past (zelfde kleur of waarde). " +
      stapels.length + " stapels, zetten: " + zetten;
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
