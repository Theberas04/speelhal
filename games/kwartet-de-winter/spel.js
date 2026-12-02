// Kwartet: de winter. Verzamel de vier kaarten van elk onderwerp.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var FAM = ["Sneeuwpop", "Schaats", "Sjaal", "Kerstboom"];
  var MAX = 4;
  var speler, comp, klaar, beurt, kwS, kwC, wacht;

  var kop = document.createElement("div");
  kop.className = "klad";
  vlak.appendChild(kop);
  var compvak = document.createElement("div");
  compvak.className = "klad";
  vlak.appendChild(compvak);
  var handvak = document.createElement("div");
  handvak.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;justify-content:center;max-width:520px";
  vlak.appendChild(handvak);
  var knoppen = document.createElement("div");
  knoppen.style.cssText = "display:flex;flex-wrap:wrap;gap:8px;justify-content:center;max-width:520px";
  vlak.appendChild(knoppen);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  function maakDeck() {
    var d = [];
    for (var f = 0; f < FAM.length; f++) for (var v = 1; v <= MAX; v++) d.push({ f: f, v: v });
    for (var i = d.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = d[i]; d[i] = d[j]; d[j] = t; }
    return d;
  }
  function aantal(hand, f) {
    var n = 0;
    for (var i = 0; i < hand.length; i++) if (hand[i].f === f) n++;
    return n;
  }
  function neem(hand, f) {
    var weg = [];
    for (var i = hand.length - 1; i >= 0; i--) if (hand[i].f === f) weg.push(hand.splice(i, 1)[0]);
    return weg;
  }
  function kanVragen(hand, andere) {
    for (var f = 0; f < FAM.length; f++) {
      var n = aantal(hand, f);
      if (n >= 1 && n < MAX && aantal(andere, f) >= 1) return true;
    }
    return false;
  }

  function nieuw() {
    if (wacht) { clearTimeout(wacht); wacht = null; }
    var d = maakDeck();
    speler = d.slice(0, 8); comp = d.slice(8, 16);
    klaar = false; beurt = "speler"; kwS = 0; kwC = 0;
    Speelhal.bezig(0);
    for (var f = 0; f < FAM.length; f++) {
      if (aantal(speler, f) === MAX) { neem(speler, f); kwS++; }
      if (aantal(comp, f) === MAX) { neem(comp, f); kwC++; }
    }
    klad.textContent = "Jij begint. Kies een onderwerp waarvan je kaarten hebt.";
    teken();
  }

  function teken() {
    compvak.textContent = "Tegenstander heeft " + comp.length + " kaarten en " + kwC + " kwartet(ten).";
    handvak.innerHTML = "";
    speler.forEach(function (c) {
      var el = document.createElement("span");
      el.textContent = FAM[c.f] + " " + c.v;
      el.style.cssText = "font:600 .85rem system-ui;background:#fff;border:1px solid #e6e8f0;border-radius:8px;padding:.4rem .6rem";
      handvak.appendChild(el);
    });
    knoppen.innerHTML = "";
    FAM.forEach(function (naam, f) {
      var n = aantal(speler, f);
      var b = document.createElement("button");
      b.type = "button";
      b.className = "knopje klein";
      b.textContent = naam + " (" + n + ")";
      b.disabled = klaar || beurt !== "speler" || n === 0 || n === MAX;
      (function (fam) { b.addEventListener("click", function () { speelBeurt(fam); }); })(f);
      knoppen.appendChild(b);
    });
    kop.textContent = "Jouw kwartetten: " + kwS + " -- tegenstander: " + kwC;
  }

  function speelBeurt(f) {
    if (klaar || beurt !== "speler") return;
    var n = aantal(speler, f);
    if (n === 0 || n === MAX) return;
    if (aantal(comp, f) >= 1) {
      var kaart = neem(comp, f)[0];
      speler.push(kaart);
      klad.textContent = "Je vroeg " + FAM[f] + " en kreeg " + FAM[f] + " " + kaart.v + ".";
      if (aantal(speler, f) === MAX) { neem(speler, f); kwS++; klad.textContent += " Kwartet!"; }
    } else {
      klad.textContent = "De tegenstander had geen " + FAM[f] + ". Je beurt gaat voorbij.";
      beurt = "comp";
    }
    naActie();
  }

  function compBeurt() {
    wacht = null;
    if (klaar) return;
    var keus = -1;
    for (var f = 0; f < FAM.length; f++) if (aantal(comp, f) >= 1 && aantal(comp, f) < MAX && aantal(speler, f) >= 1) { keus = f; break; }
    if (keus >= 0) {
      var kaart = neem(speler, keus)[0];
      comp.push(kaart);
      klad.textContent = "De tegenstander vroeg " + FAM[keus] + " en kreeg een kaart.";
      if (aantal(comp, keus) === MAX) { neem(comp, keus); kwC++; klad.textContent += " Kwartet voor de tegenstander."; }
    } else {
      klad.textContent = "De tegenstander kon niets vragen. Jij bent weer.";
      beurt = "speler";
    }
    naActie();
  }

  // Bepaal wie verder mag en of het spel al klaar is.
  function naActie() {
    if (klaar) return;
    var s = kanVragen(speler, comp), c = kanVragen(comp, speler);
    if (!s && !c) { eindig(); return; }
    if (!s && beurt === "speler") beurt = "comp";
    if (!c && beurt === "comp") beurt = "speler";
    teken();
    if (beurt === "comp") wacht = setTimeout(compBeurt, 650);
  }

  function eindig() {
    klaar = true;
    teken();
    var gewonnen = kwS > kwC;
    klad.textContent = "Klaar. Jij " + kwS + " kwartetten, de tegenstander " + kwC + ".";
    Speelhal.klaar({ score: kwS * 100, zetten: 0, gewonnen: gewonnen,
      detail: kwS + " tegen " + kwC });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
