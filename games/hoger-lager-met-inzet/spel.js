// Hoger-lager met inzet: waag je erop of niet?
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var KLEUR = ["harten", "ruiten", "klaveren", "schoppen"];
  var WAARDE = ["", "aas", "2", "3", "4", "5", "6", "7", "8", "9", "10", "boer", "vrouw", "heer"];
  var RONDEN = 12, ronde, score, huidig, dek, klaarVlag;
  var klad = document.createElement("p"); klad.className = "klad";
  var kaart = document.createElement("div"); kaart.style.cssText = "display:flex;justify-content:center;margin:10px 0;";
  var knoppen = document.createElement("p"); knoppen.style.cssText = "display:flex;gap:8px;justify-content:center;margin:8px 0;";
  var melding = document.createElement("p"); melding.className = "klad";
  vlak.appendChild(klad); vlak.appendChild(kaart); vlak.appendChild(knoppen); vlak.appendChild(melding);

  function rood(c) { return c.k === 0 || c.k === 1; }
  function naam(c) { return WAARDE[c.w] + " " + KLEUR[c.k].slice(0, 3); }
  function schud(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  function nieuw() {
    dek = [];
    for (var k = 0; k < 4; k++) for (var w = 1; w <= 13; w++) dek.push({ k: k, w: w });
    schud(dek);
    ronde = 0; score = 0; huidig = dek.pop(); klaarVlag = false;
    Speelhal.bezig(0);
    teken();
  }

  function gok(hoger) {
    if (klaarVlag) return;
    var volgende = dek.length ? dek.pop() : huidig;
    var goed = hoger ? volgende.w > huidig.w : volgende.w < huidig.w;
    if (volgende.w === huidig.w) goed = false;
    if (goed) score += 10; else score = Math.max(0, score - 5);
    ronde++;
    huidig = volgende;
    Speelhal.bezig(score);
    if (ronde >= RONDEN) { klaarVlag = true; teken(); Speelhal.klaar({ score: score, gewonnen: score > 0, detail: score + " punten na " + RONDEN + " rondes" }); return; }
    teken();
  }

  function teken() {
    kaart.innerHTML = "";
    var d = document.createElement("div");
    d.style.cssText = "min-width:110px;height:66px;border:2px solid #c4cde0;border-radius:10px;display:flex;align-items:center;" +
      "justify-content:center;font-size:1.1rem;font-weight:700;background:#fff;color:" + (rood(huidig) ? "#c0272d" : "#1b1f2a") + ";";
    d.textContent = naam(huidig);
    kaart.appendChild(d);
    knoppen.innerHTML = "";
    ["hoger", "lager"].forEach(function (t) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje klein"; b.textContent = t;
      b.addEventListener("click", function () { gok(t === "hoger"); });
      knoppen.appendChild(b);
    });
    klad.textContent = "Is de volgende kaart hoger of lager? Goed is +10, fout is -5.";
    melding.textContent = "Ronde " + (ronde + 1) + " van " + RONDEN + " - score: " + score;
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
