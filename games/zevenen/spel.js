// Zevenen: bouw de kaarten op vanaf de zevens.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var KLEUR = ["harten", "ruiten", "klaveren", "schoppen"];
  var WAARDE = ["", "aas", "2", "3", "4", "5", "6", "7", "8", "9", "10", "boer", "vrouw", "heer"];
  var hand, AI = 2, aiHanden, stapel, laag, hoog, klaarVlag, begin, gepast;
  var klad = document.createElement("p"); klad.className = "klad";
  var bordje = document.createElement("div"); bordje.style.cssText = "display:flex;gap:14px;justify-content:center;flex-wrap:wrap;";
  var handRij = document.createElement("p"); handRij.style.cssText = "display:flex;gap:6px;justify-content:center;flex-wrap:wrap;";
  var knoppen = document.createElement("p"); knoppen.style.cssText = "display:flex;gap:8px;justify-content:center;margin:8px 0;";
  var melding = document.createElement("p"); melding.className = "klad";
  vlak.appendChild(klad); vlak.appendChild(bordje); vlak.appendChild(handRij); vlak.appendChild(knoppen); vlak.appendChild(melding);

  function rood(c) { return c.k === 0 || c.k === 1; }
  function naam(c) { return WAARDE[c.w] + " " + KLEUR[c.k].slice(0, 3); }
  function schud(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  function nieuw() {
    var dek = [];
    for (var k = 0; k < 4; k++) for (var w = 1; w <= 13; w++) dek.push({ k: k, w: w });
    schud(dek);
    hand = []; aiHanden = [[], []];
    for (var i = 0; i < 6; i++) { hand.push(dek.pop()); aiHanden[0].push(dek.pop()); aiHanden[1].push(dek.pop()); }
    stapel = dek;
    laag = [7, 7, 7, 7]; hoog = [7, 7, 7, 7];
    klaarVlag = false; begin = Date.now(); gepast = "";
    Speelhal.bezig(0);
    teken();
  }

  function mag(c) { return c.w === laag[c.k] - 1 || c.w === hoog[c.k] + 1; }

  function plaats(c) {
    if (c.w === laag[c.k] - 1) laag[c.k]--;
    else if (c.w === hoog[c.k] + 1) hoog[c.k]++;
    else return false;
    return true;
  }

  function aiBeurt(wi) {
    var h = aiHanden[wi], idx = -1;
    for (var i = 0; i < h.length; i++) if (mag(h[i])) { idx = i; break; }
    if (idx >= 0) { plaats(h.splice(idx, 1)[0]); gepast = "Tegenstander " + (wi + 1) + " speelde een kaart."; }
    else if (stapel.length) { h.push(stapel.pop()); gepast = "Tegenstander " + (wi + 1) + " pakt een kaart."; }
    else gepast = "Tegenstander " + (wi + 1) + " past.";
    if (!h.length) { klaarVlag = true; Speelhal.klaar({ score: 0, tijdMs: Date.now() - begin, gewonnen: false, detail: "tegenstander was eerder leeg" }); }
  }

  function klik(i) {
    if (klaarVlag) return;
    var c = hand[i];
    if (!mag(c)) { melding.textContent = "Die kaart sluit niet aan; speel een 7 of een kaart naast de rij."; return; }
    hand.splice(i, 1); plaats(c);
    Speelhal.bezig(6 - hand.length);
    if (!hand.length) { klaarVlag = true; teken(); Speelhal.klaar({ score: 6, tijdMs: Date.now() - begin, gewonnen: true, detail: "jij was eerder leeg" }); return; }
    aiBeurt(0); if (!klaarVlag) aiBeurt(1);
    teken();
  }

  function pas() {
    if (klaarVlag) return;
    if (stapel.length) hand.push(stapel.pop());
    aiBeurt(0); if (!klaarVlag) aiBeurt(1);
    teken();
  }

  function teken() {
    bordje.innerHTML = "";
    for (var k = 0; k < 4; k++) {
      var kol = document.createElement("div");
      kol.style.cssText = "display:flex;flex-direction:column;gap:3px;align-items:center;min-width:70px;";
      var titel = document.createElement("b"); titel.textContent = KLEUR[k]; titel.style.fontSize = ".8rem";
      kol.appendChild(titel);
      for (var w = 13; w >= 1; w--) {
        var d = document.createElement("div");
        var inRij = w >= laag[k] && w <= hoog[k];
        d.style.cssText = "width:54px;height:22px;border-radius:5px;font-size:.68rem;display:flex;align-items:center;" +
          "justify-content:center;border:1px solid #e6e8f0;background:" + (inRij ? "#dbe6ff" : "#fff") + ";color:" +
          (inRij ? "#1b1f2a" : "#c4cde0") + ";";
        d.textContent = inRij ? WAARDE[w] : WAARDE[w];
        kol.appendChild(d);
      }
      bordje.appendChild(kol);
    }
    handRij.innerHTML = "";
    for (var i = 0; i < hand.length; i++) {
      var c = hand[i];
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje klein";
      b.style.cssText = "min-width:66px;font-size:.78rem;padding:.35rem;background:#fff;color:" + (rood(c) ? "#c0272d" : "#1b1f2a") + ";" + (mag(c) ? "" : "opacity:.55;");
      b.textContent = naam(c);
      (function (ii) { b.addEventListener("click", function () { klik(ii); }); })(i);
      handRij.appendChild(b);
    }
    knoppen.innerHTML = "";
    var p = document.createElement("button");
    p.type = "button"; p.className = "knopje klein"; p.textContent = "Pak een kaart";
    p.addEventListener("click", pas);
    knoppen.appendChild(p);
    klad.textContent = "Begin met de zevens en bouw per kleur naar het aas en de heer. Wie het eerst leeg is, wint.";
    melding.textContent = gepast + " Jij: " + hand.length + " kaarten.";
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
