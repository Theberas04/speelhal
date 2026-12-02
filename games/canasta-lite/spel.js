// Canasta-lite: verzamel zeven kaarten van dezelfde soort op een rij.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var KLEUR = ["harten", "ruiten", "klaveren", "schoppen"];
  var WAARDE = ["", "aas", "2", "3", "4", "5", "6", "7", "8", "9", "10", "boer", "vrouw", "heer"];
  var TREKKEN = 9, beurt, hand, dek, klaarVlag;
  var klad = document.createElement("p"); klad.className = "klad";
  var handRij = document.createElement("p"); handRij.style.cssText = "display:flex;gap:6px;justify-content:center;flex-wrap:wrap;";
  var knoppen = document.createElement("p"); knoppen.style.cssText = "display:flex;gap:8px;justify-content:center;margin:8px 0;";
  var melding = document.createElement("p"); melding.className = "klad";
  vlak.appendChild(klad); vlak.appendChild(handRij); vlak.appendChild(knoppen); vlak.appendChild(melding);

  function rood(c) { return c.k === 0 || c.k === 1; }
  function naam(c) { return WAARDE[c.w] + " " + KLEUR[c.k].slice(0, 3); }
  function schud(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  function nieuw() {
    var d = [];
    for (var k = 0; k < 4; k++) for (var w = 1; w <= 13; w++) d.push({ k: k, w: w });
    schud(d);
    hand = d.slice(0, 5); dek = d.slice(5);
    beurt = 0; klaarVlag = false;
    Speelhal.bezig(0);
    teken();
  }

  function beste() {
    var perRang = {}, max = 0, wmax = 0;
    for (var i = 0; i < hand.length; i++) { var w = hand[i].w; perRang[w] = (perRang[w] || 0) + 1; if (perRang[w] > max) { max = perRang[w]; wmax = w; } }
    return { n: max, w: wmax };
  }

  function pak() {
    if (klaarVlag) return;
    for (var i = 0; i < 2 && dek.length; i++) hand.push(dek.pop());
    beurt++;
    Speelhal.bezig(beste().n);
    var b = beste();
    if (b.n >= 7) { klaarVlag = true; teken(); Speelhal.klaar({ score: 50 + hand.length, gewonnen: true, detail: "canasta van zeven " + WAARDE[b.w] }); return; }
    if (beurt >= TREKKEN) { einde(); return; }
    teken();
  }

  function einde() {
    klaarVlag = true;
    var b = beste();
    teken();
    Speelhal.klaar({ score: b.n * 10, gewonnen: b.n >= 5, detail: "je meeste reeks: " + b.n + " keer " + WAARDE[b.w] });
  }

  function teken() {
    handRij.innerHTML = "";
    for (var i = 0; i < hand.length; i++) {
      var c = hand[i];
      var b = document.createElement("span");
      b.className = "knopje klein"; b.style.cssText = "display:inline-block;min-width:66px;text-align:center;font-size:.78rem;padding:.35rem;color:" + (rood(c) ? "#c0272d" : "#1b1f2a") + ";";
      b.textContent = naam(c);
      handRij.appendChild(b);
    }
    knoppen.innerHTML = "";
    var p = document.createElement("button");
    p.type = "button"; p.className = "knopje klein"; p.textContent = "Pak twee kaarten";
    p.addEventListener("click", pak);
    knoppen.appendChild(p);
    klad.textContent = "Pak kaarten en probeer zeven dezelfde op een rij te krijgen.";
    melding.textContent = "Beurt " + beurt + " van " + TREKKEN + " - kaarten in het dek: " + dek.length + ".";
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
