// Honderdzevenen: de kaarten tellen op tot 107; ga er niet overheen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var KLEUR = ["harten", "ruiten", "klaveren", "schoppen"];
  var WAARDE = ["", "aas", "2", "3", "4", "5", "6", "7", "8", "9", "10", "boer", "vrouw", "heer"];
  var hand, aiHand, stapel, totaal, klaarVlag, beurt;
  var klad = document.createElement("p"); klad.className = "klad";
  var teller = document.createElement("p"); teller.style.cssText = "text-align:center;font-size:1.4rem;font-weight:700;";
  var handRij = document.createElement("p"); handRij.style.cssText = "display:flex;gap:6px;justify-content:center;flex-wrap:wrap;";
  var melding = document.createElement("p"); melding.className = "klad";
  vlak.appendChild(klad); vlak.appendChild(teller); vlak.appendChild(handRij); vlak.appendChild(melding);

  function rood(c) { return c.k === 0 || c.k === 1; }
  function naam(c) { return WAARDE[c.w] + " " + KLEUR[c.k].slice(0, 3); }
  function punten(c) { return Math.min(c.w, 10); }
  function schud(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  function nieuw() {
    var dek = [];
    for (var k = 0; k < 4; k++) for (var w = 1; w <= 13; w++) dek.push({ k: k, w: w });
    schud(dek);
    hand = dek.slice(0, 6); aiHand = dek.slice(6, 12); stapel = dek.slice(12);
    totaal = 0; klaarVlag = false; beurt = 0;
    Speelhal.bezig(0);
    teken();
  }

  function vul(h) { if (!h.length && stapel.length) h.push(stapel.pop()); }

  function speelKaart(c, isMens) {
    totaal += punten(c);
    Speelhal.bezig(totaal);
    if (totaal === 107) { klaarVlag = true; teken(); Speelhal.klaar({ score: 107, gewonnen: isMens, detail: isMens ? "precies 107 gehaald" : "de computer haalde 107" }); return; }
    if (totaal > 107) { klaarVlag = true; teken(); Speelhal.klaar({ score: totaal, gewonnen: !isMens, detail: isMens ? "over de 107" : "de computer ging over de 107" }); return; }
  }

  function aiBeurt() {
    vul(aiHand);
    if (!aiHand.length) { klaarVlag = true; teken(); return; }
    var idx = -1;
    for (var i = 0; i < aiHand.length; i++) if (totaal + punten(aiHand[i]) <= 107) { if (idx < 0 || punten(aiHand[i]) > punten(aiHand[idx])) idx = i; }
    if (idx < 0) idx = 0;
    speelKaart(aiHand.splice(idx, 1)[0], false);
    beurt = 0;
  }

  function klik(i) {
    if (klaarVlag || beurt !== 0 || i < 0 || i >= hand.length) return;
    speelKaart(hand.splice(i, 1)[0], true);
    if (klaarVlag) return;
    vul(hand);
    aiBeurt();
    teken();
  }

  function teken() {
    teller.textContent = "Totaal: " + totaal + " van 107";
    handRij.innerHTML = "";
    for (var i = 0; i < hand.length; i++) {
      var c = hand[i];
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje klein";
      b.style.cssText = "min-width:66px;font-size:.78rem;padding:.35rem;background:#fff;color:" + (rood(c) ? "#c0272d" : "#1b1f2a") + ";";
      b.textContent = naam(c) + " (" + punten(c) + ")";
      (function (ii) { b.addEventListener("click", function () { klik(ii); }); })(i);
      handRij.appendChild(b);
    }
    klad.textContent = "Leg om de beurt een kaart; de waarden tellen op. Precies 107 is winst, eroverheen is verlies.";
    melding.textContent = "Jouw kaarten: " + hand.length + " - computer: " + aiHand.length;
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
