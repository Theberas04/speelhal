// Kwartet met thema: verzamel vier kaarten van hetzelfde thema.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var THEMAS = ["dieren", "landen", "beroepen", "sporten"];
  var hand, ai, stapel, klaarVlag, begin, meld;
  var klad = document.createElement("p"); klad.className = "klad";
  var handRij = document.createElement("p"); handRij.style.cssText = "display:flex;gap:6px;justify-content:center;flex-wrap:wrap;";
  var knoppen = document.createElement("p"); knoppen.style.cssText = "display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin:8px 0;";
  var melding = document.createElement("p"); melding.className = "klad";
  vlak.appendChild(klad); vlak.appendChild(handRij); vlak.appendChild(knoppen); vlak.appendChild(melding);

  function schud(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  function nieuw() {
    var dek = [];
    for (var t = 0; t < THEMAS.length; t++) for (var n = 0; n < 4; n++) dek.push({ thema: t, nr: n });
    schud(dek);
    hand = dek.slice(0, 5); ai = dek.slice(5, 10); stapel = dek.slice(10);
    klaarVlag = false; begin = Date.now(); meld = "Vraag om een thema dat je zelf hebt.";
    Speelhal.bezig(0);
    teken();
  }

  function kwartet(h, t) { var n = 0; for (var i = 0; i < h.length; i++) if (h[i].thema === t) n++; return n === 4; }

  function vraag(t) {
    if (klaarVlag) return;
    var heeft = -1;
    for (var i = 0; i < hand.length; i++) if (hand[i].thema === t) heeft = i;
    if (heeft < 0) { meld = "Je moet om een thema vragen dat je zelf hebt."; teken(); return; }
    var j = -1;
    for (var k = 0; k < ai.length; k++) if (ai[k].thema === t) { j = k; break; }
    if (j >= 0) { hand.push(ai.splice(j, 1)[0]); meld = "Je kreeg een kaart van " + THEMAS[t] + "."; }
    else if (stapel.length) { hand.push(stapel.pop()); meld = "Geen kaart; je vist er een uit de stapel."; }
    else meld = "Geen kaart en de stapel is leeg.";
    if (kwartet(hand, t)) { klaarVlag = true; teken(); Speelhal.klaar({ score: 4, tijdMs: Date.now() - begin, gewonnen: true, detail: "kwartet " + THEMAS[t] }); return; }
    aiBeurt();
  }

  function aiBeurt() {
    if (klaarVlag) return;
    var t = -1;
    for (var i = 0; i < ai.length && t < 0; i++) t = ai[i].thema;
    if (t < 0) { meld = "De tegenstander heeft niets te vragen."; teken(); return; }
    var j = -1;
    for (var k = 0; k < hand.length; k++) if (hand[k].thema === t) { j = k; break; }
    if (j >= 0) { ai.push(hand.splice(j, 1)[0]); meld = "De tegenstander vroeg om " + THEMAS[t] + " en kreeg jouw kaart."; }
    else if (stapel.length) { ai.push(stapel.pop()); meld = "De tegenstander viste uit de stapel."; }
    if (kwartet(ai, t)) { klaarVlag = true; teken(); Speelhal.klaar({ score: 0, tijdMs: Date.now() - begin, gewonnen: false, detail: "tegenstander had een kwartet" }); }
    teken();
  }

  function teken() {
    handRij.innerHTML = "";
    for (var i = 0; i < hand.length; i++) {
      var b = document.createElement("span");
      b.className = "knopje klein"; b.style.cssText = "display:inline-block;min-width:70px;text-align:center;font-size:.78rem;padding:.35rem;";
      b.textContent = THEMAS[hand[i].thema];
      handRij.appendChild(b);
    }
    knoppen.innerHTML = "";
    for (var t = 0; t < THEMAS.length; t++) {
      var kb = document.createElement("button");
      kb.type = "button"; kb.className = "knopje klein"; kb.textContent = "vraag " + THEMAS[t];
      (function (tt) { kb.addEventListener("click", function () { vraag(tt); }); })(t);
      knoppen.appendChild(kb);
    }
    klad.textContent = "Vraag om een thema dat je zelf hebt. Heeft de tegenstander het, dan krijg je een kaart. Vier dezelfde is een kwartet.";
    melding.textContent = meld + " Jouw kaarten: " + hand.length + " - tegenstander: " + ai.length;
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
