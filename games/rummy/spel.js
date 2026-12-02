// Rummy: leg rijtjes en setjes en houd de hand die het meest waard is.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var KLEUR = ["harten", "ruiten", "klaveren", "schoppen"];
  var WAARDE = ["", "aas", "2", "3", "4", "5", "6", "7", "8", "9", "10", "boer", "vrouw", "heer"];
  var DOEL = 6, hand, dek, afleg, beurten, klaarVlag, meld;
  var klad = document.createElement("p"); klad.className = "klad";
  var handRij = document.createElement("p"); handRij.style.cssText = "display:flex;gap:6px;justify-content:center;flex-wrap:wrap;";
  var knoppen = document.createElement("p"); knoppen.style.cssText = "display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin:8px 0;";
  var melding = document.createElement("p"); melding.className = "klad";
  vlak.appendChild(klad); vlak.appendChild(handRij); vlak.appendChild(knoppen); vlak.appendChild(melding);

  function rood(c) { return c.k === 0 || c.k === 1; }
  function naam(c) { return WAARDE[c.w] + " " + KLEUR[c.k].slice(0, 3); }
  function schud(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  function nieuw() {
    var d = [];
    for (var k = 0; k < 4; k++) for (var w = 1; w <= 13; w++) d.push({ k: k, w: w });
    schud(d);
    hand = d.slice(0, 7); dek = d.slice(7); afleg = [];
    beurten = 0; klaarVlag = false; meld = "Pak eerst een kaart.";
    Speelhal.bezig(0);
    teken();
  }

  function besteMeld(h) {
    var beste = 0, besteNaam = "geen";
    var perRang = {};
    for (var i = 0; i < h.length; i++) { var w = h[i].w; (perRang[w] = perRang[w] || []).push(h[i]); }
    for (var w2 in perRang) { if (perRang[w2].length >= 3) { var som = perRang[w2].reduce(function (a, c) { return a + c.w; }, 0); if (som > beste) { beste = som; besteNaam = "set van " + perRang[w2].length; } } }
    for (var k = 0; k < 4; k++) {
      var kaarten = h.filter(function (c) { return c.k === k; }).map(function (c) { return c.w; }).sort(function (a, b) { return a - b; });
      for (var start = 0; start < kaarten.length; start++) {
        var len = 1;
        while (start + len < kaarten.length && kaarten[start + len] === kaarten[start + len - 1] + 1) len++;
        if (len >= 3) { var s2 = 0; for (var t = 0; t < len; t++) s2 += kaarten[start + t]; if (s2 > beste) { beste = s2; besteNaam = "rijtje van " + len; } }
      }
    }
    return { score: beste, naam: besteNaam };
  }

  function pak() {
    if (klaarVlag) return;
    if (dek.length) hand.push(dek.pop());
    else if (afleg.length) hand.push(afleg.pop());
    meld = "Je pakt een kaart. Leg nu een kaart af.";
    teken();
  }

  function leg(i) {
    if (klaarVlag) return;
    afleg.push(hand.splice(i, 1)[0]);
    beurten++;
    Speelhal.bezig(beurten);
    if (beurten >= DOEL) { einde(); return; }
    meld = "Afgelegd. Beurt " + beurten + " van " + DOEL + ".";
    teken();
  }

  function einde() {
    klaarVlag = true;
    var b = besteMeld(hand);
    teken();
    Speelhal.klaar({ score: b.score, gewonnen: true, detail: "beste meld: " + b.naam + " (" + b.score + " punten)" });
  }

  function teken() {
    handRij.innerHTML = "";
    for (var i = 0; i < hand.length; i++) {
      var c = hand[i];
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje klein";
      b.style.cssText = "min-width:66px;font-size:.78rem;padding:.35rem;background:#fff;color:" + (rood(c) ? "#c0272d" : "#1b1f2a") + ";";
      b.textContent = naam(c);
      (function (ii) { b.addEventListener("click", function () { leg(ii); }); })(i);
      handRij.appendChild(b);
    }
    knoppen.innerHTML = "";
    var p = document.createElement("button");
    p.type = "button"; p.className = "knopje klein"; p.textContent = "Pak kaart";
    p.addEventListener("click", pak);
    knoppen.appendChild(p);
    var b2 = besteMeld(hand);
    klad.textContent = "Klik een handkaart om af te leggen. Je beste meld nu: " + b2.naam + " (" + b2.score + " punten).";
    melding.textContent = meld + " Kaarten in het dek: " + dek.length + ".";
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
