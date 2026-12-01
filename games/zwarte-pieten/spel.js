
// Zwarte Pieten: wie blijft er met de zwarte piet zitten?
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var hand, comp, klaarVlag, melding, beurt;
  var klad = document.createElement("p"); klad.className = "klad";
  var mijnRij = document.createElement("p"); mijnRij.className = "grid";
  mijnRij.style.gridTemplateColumns = "repeat(6, 1fr)"; mijnRij.style.gap = "6px";
  var compRij = document.createElement("p"); compRij.className = "grid";
  compRij.style.gridTemplateColumns = "repeat(6, 1fr)"; compRij.style.gap = "6px";
  var tekst = document.createElement("p"); tekst.className = "klad";
  vlak.appendChild(klad); vlak.appendChild(mijnRij); vlak.appendChild(compRij); vlak.appendChild(tekst);

  function naam(c) { return c.w === 0 ? "zwarte piet" : "kaart " + c.w; }

  function nieuw() {
    var dek = [];
    for (var w = 1; w <= 6; w++) { dek.push({ w: w }); dek.push({ w: w }); }
    dek.push({ w: 0 }); // de zwarte piet, zonder paar
    for (var i = dek.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = dek[i]; dek[i] = dek[j]; dek[j] = t; }
    hand = []; comp = [];
    for (var n = 0; n < dek.length; n++) (n % 2 === 0 ? hand : comp).push(dek[n]);
    klaarVlag = false; beurt = 0;
    melding = "Kies een kaart uit de hand van de computer.";
    ruimParen(hand); ruimParen(comp);
    Speelhal.bezig(0);
    teken();
  }

  function ruimParen(h) {
    var veranderd = true;
    while (veranderd) {
      veranderd = false;
      for (var i = 0; i < h.length; i++) for (var j = i + 1; j < h.length; j++) {
        if (h[i].w !== 0 && h[i].w === h[j].w) { h.splice(j, 1); h.splice(i, 1); veranderd = true; break; }
      }
      if (veranderd) continue;
    }
  }

  function kijkEinde() {
    if (hand.length === 0) { klaarVlag = true; einde(true); return true; }
    if (comp.length === 0) { klaarVlag = true; einde(false); return true; }
    return false;
  }

  function einde(gewonnen) {
    tekst.textContent = gewonnen ? "Jij bent veilig; de computer houdt de zwarte piet." :
      "Helaas, jij houdt de zwarte piet.";
    Speelhal.klaar({ score: gewonnen ? 1 : 0, zetten: beurt, gewonnen: gewonnen,
      detail: gewonnen ? "veilig" : "met de piet blijven zitten" });
  }

  function pak(i) {
    if (klaarVlag) return;
    if (i < 0 || i >= comp.length) return;
    hand.push(comp.splice(i, 1)[0]);
    ruimParen(hand);
    beurt++;
    Speelhal.bezig(beurt);
    if (kijkEinde()) { teken(); return; }
    // computer pakt terug
    comp.push(hand.splice(Math.floor(Math.random() * hand.length), 1)[0]);
    ruimParen(comp);
    if (kijkEinde()) { teken(); return; }
    melding = "Kies een kaart uit de hand van de computer.";
    teken();
  }

  function teken() {
    mijnRij.innerHTML = "";
    for (var i = 0; i < hand.length; i++) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje klein";
      b.style.cssText = "background:#fff;" + (hand[i].w === 0 ? "color:#c0272d;" : "");
      b.textContent = naam(hand[i]);
      b.disabled = true;
      mijnRij.appendChild(b);
    }
    compRij.innerHTML = "";
    for (var j = 0; j < comp.length; j++) {
      var k = document.createElement("button");
      k.type = "button"; k.className = "knopje klein";
      k.style.cssText = "background:#e8efff;";
      k.textContent = "?";
      (function (ii) { k.addEventListener("click", function () { pak(ii); }); })(j);
      compRij.appendChild(k);
    }
    klad.textContent = "Jij: " + hand.length + " kaarten - computer: " + comp.length + " kaarten (beurt " + beurt + ")";
    tekst.textContent = klaarVlag ? tekst.textContent : melding;
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
