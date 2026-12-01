
// Blackjack: kom zo dicht mogelijk bij 21 zonder eroverheen te gaan.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var KLEUR = ["harten", "ruiten", "klaveren", "schoppen"];
  var WAARDE = ["", "aas", "2", "3", "4", "5", "6", "7", "8", "9", "10", "boer", "vrouw", "heer"];
  var stapel, hand, dealer, handNr, chips, klaarVlag, afgelopen;
  var klad = document.createElement("p"); klad.className = "klad";
  var mijnvak = document.createElement("p"); mijnvak.style.cssText = "text-align:center;";
  var dealervak = document.createElement("p"); dealervak.style.cssText = "text-align:center;";
  var rij = document.createElement("p"); rij.className = "grid";
  rij.style.gridTemplateColumns = "repeat(3, 1fr)"; rij.style.gap = "6px";
  var uitslag = document.createElement("p"); uitslag.className = "klad";
  vlak.appendChild(klad); vlak.appendChild(dealervak); vlak.appendChild(mijnvak); vlak.appendChild(rij); vlak.appendChild(uitslag);

  function naam(c) { return WAARDE[c.w] + " " + KLEUR[c.k].slice(0, 3); }
  function punten(h) {
    var som = 0, azen = 0;
    h.forEach(function (c) { var v = c.w > 10 ? 10 : c.w; if (c.w === 1) { azen++; v = 11; } som += v; });
    while (som > 21 && azen > 0) { som -= 10; azen--; }
    return som;
  }
  function trek() { return stapel.pop(); }

  function schud() {
    stapel = [];
    for (var k = 0; k < 4; k++) for (var w = 1; w <= 13; w++) stapel.push({ k: k, w: w });
    for (var i = stapel.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = stapel[i]; stapel[i] = stapel[j]; stapel[j] = t; }
  }

  function nieuw() {
    schud();
    handNr = 0; chips = 0; klaarVlag = false;
    klad.textContent = "Je speelt vijf handen. Winnaar krijgt 2 punten, gelijk 1.";
    Speelhal.bezig(0);
    nieuweHand();
  }

  function nieuweHand() {
    afgelopen = false;
    hand = [trek(), trek()];
    dealer = [trek(), trek()];
    uitslag.textContent = "Hand " + (handNr + 1) + " van 5.";
    teken();
  }

  function hit() {
    if (afgelopen || klaarVlag) return;
    hand.push(trek());
    if (punten(hand) > 21) { afgelopen = true; uitslag.textContent = "Je gaat over 21."; beoordeel(); }
    teken();
  }

  function stand() {
    if (afgelopen || klaarVlag) return;
    afgelopen = true;
    while (punten(dealer) < 17) dealer.push(trek());
    beoordeel();
    teken();
  }

  function beoordeel() {
    var p = punten(hand), d = punten(dealer);
    if (p > 21) { }
    else if (d > 21 || p > d) { chips += 2; }
    else if (p === d) { chips += 1; }
    Speelhal.bezig(chips);
    handNr++;
    if (handNr >= 5) {
      klaarVlag = true;
      uitslag.textContent = "Klaar: " + chips + " punten.";
      Speelhal.klaar({ score: chips, zetten: 5, gewonnen: chips > 5, detail: chips + " punten" });
    } else {
      setTimeout(function () { if (!klaarVlag) nieuweHand(); }, 700);
    }
  }

  function teken() {
    dealervak.textContent = "Dealer: " + dealer.map(naam).join(", ") + (afgelopen ? " (" + punten(dealer) + ")" : " (?)");
    mijnvak.textContent = "Jij: " + hand.map(naam).join(", ") + " (" + punten(hand) + ")";
    rij.innerHTML = "";
    var h = document.createElement("button");
    h.type = "button"; h.className = "knopje klein"; h.textContent = "Kaart";
    h.addEventListener("click", hit);
    var s = document.createElement("button");
    s.type = "button"; s.className = "knopje klein"; s.textContent = "Passen";
    s.addEventListener("click", stand);
    var n = document.createElement("button");
    n.type = "button"; n.className = "knopje klein"; n.textContent = "Opnieuw";
    n.addEventListener("click", nieuw);
    rij.appendChild(h); rij.appendChild(s); rij.appendChild(n);
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
