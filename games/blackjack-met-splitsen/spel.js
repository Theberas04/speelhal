// Blackjack: kom zo dicht mogelijk bij 21 zonder te veel te gaan.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var KLEUR = ["harten", "ruiten", "klaveren", "schoppen"];
  var WAARDE = ["", "aas", "2", "3", "4", "5", "6", "7", "8", "9", "10", "boer", "vrouw", "heer"];
  var P = {"split": true, "dubbel": false, "uitleg": "Splits een paar in twee handen en speel ze apart."};
  var dek, handen, actief, dealer, chips, bet, klaarVlag, begin, meld, afgehandeld;
  var klad = document.createElement("p"); klad.className = "klad";
  var tafel = document.createElement("div"); tafel.style.cssText = "display:flex;flex-direction:column;gap:8px;align-items:center;";
  var knoppen = document.createElement("p"); knoppen.style.cssText = "display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin:8px 0;";
  var melding = document.createElement("p"); melding.className = "klad";
  vlak.appendChild(klad); vlak.appendChild(tafel); vlak.appendChild(knoppen); vlak.appendChild(melding);

  function rood(c) { return c.k === 0 || c.k === 1; }
  function naam(c) { return WAARDE[c.w] + " " + KLEUR[c.k].slice(0, 3); }
  function schud(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function waarde(h) {
    var s = 0, azen = 0, i;
    for (i = 0; i < h.length; i++) { if (h[i].w === 1) { s += 11; azen++; } else s += Math.min(h[i].w, 10); }
    while (s > 21 && azen > 0) { s -= 10; azen--; }
    return s;
  }
  function trek() { if (!dek.length) { dek = maak(); } return dek.pop(); }
  function maak() { var d = []; for (var k = 0; k < 4; k++) for (var w = 1; w <= 13; w++) d.push({ k: k, w: w }); return schud(d); }

  function nieuw() {
    dek = maak(); chips = 100; bet = 10; klaarVlag = false; begin = Date.now(); meld = "";
    handen = [[trek(), trek()]];
    dealer = [trek(), trek()];
    actief = 0; afgehandeld = false;
    Speelhal.bezig(chips);
    teken();
  }

  function kaartVak(c, verborgen) {
    var d = document.createElement("span");
    d.style.cssText = "display:inline-flex;min-width:64px;height:40px;border:1px solid #e6e8f0;border-radius:8px;align-items:center;" +
      "justify-content:center;font-size:.76rem;background:" + (verborgen ? "#94a3b8" : "#fff") + ";color:" + (verborgen ? "#fff" : (rood(c) ? "#c0272d" : "#1b1f2a")) + ";margin:2px;";
    d.textContent = verborgen ? "?" : naam(c);
    return d;
  }

  function eindeHand() {
    // dealer speelt
    while (waarde(dealer) < 17) dealer.push(trek());
    var dw = waarde(dealer);
    var verlies = 0, winst = 0;
    for (var i = 0; i < handen.length; i++) {
      var pw = waarde(handen[i]);
      if (pw > 21) verlies++;
      else if (dw > 21 || pw > dw) winst++;
      else if (pw < dw) verlies++;
    }
    chips += winst * bet - verlies * bet;
    afgehandeld = true; klaarVlag = true;
    teken();
    Speelhal.klaar({ score: Math.max(0, chips), tijdMs: Date.now() - begin, gewonnen: chips >= 100, detail: "chips: " + chips });
  }

  function volgendeHand() {
    while (actief < handen.length && waarde(handen[actief]) >= 21) actief++;
    if (actief >= handen.length) { eindeHand(); return; }
    teken();
  }

  function pas() { if (klaarVlag) return; actief++; volgendeHand(); }
  function kaart() { if (klaarVlag) return; handen[actief].push(trek()); if (waarde(handen[actief]) > 21) { actief++; volgendeHand(); } else teken(); }
  function dubbel() {
    if (klaarVlag || !P.dubbel) return;
    if (handen[actief].length !== 2) return;
    handen[actief].push(trek()); bet *= 0;
    // inzet verdubbelt: één kaart en dan staan
    actief++; volgendeHand();
  }
  function splits() {
    if (klaarVlag || !P.split) return;
    if (handen.length !== 1) return;
    if (handen[0].length !== 2) return;
    if (handen[0][0].w !== handen[0][1].w) return;
    var oud = handen[0];
    handen = [[oud[0], trek()], [oud[1], trek()]];
    actief = 0;
    teken();
  }

  function teken() {
    tafel.innerHTML = "";
    var drij = document.createElement("div");
    drij.appendChild(document.createTextNode("Dealer: "));
    for (var i = 0; i < dealer.length; i++) drij.appendChild(kaartVak(dealer[i], !afgehandeld && i === 1));
    if (afgehandeld) drij.appendChild(document.createTextNode(" (" + waarde(dealer) + ")"));
    tafel.appendChild(drij);
    for (var h = 0; h < handen.length; h++) {
      var hrij = document.createElement("div");
      hrij.appendChild(document.createTextNode("Jij" + (handen.length > 1 ? " hand " + (h + 1) : "") + ": "));
      for (var j = 0; j < handen[h].length; j++) hrij.appendChild(kaartVak(handen[h][j], false));
      hrij.appendChild(document.createTextNode(" (" + waarde(handen[h]) + ")"));
      if (h === actief && !klaarVlag) hrij.style.fontWeight = "700";
      tafel.appendChild(hrij);
    }
    knoppen.innerHTML = "";
    if (!klaarVlag) {
      [["Kaart", kaart], ["Pas", pas]].forEach(function (kv) {
        var b = document.createElement("button");
        b.type = "button"; b.className = "knopje klein"; b.textContent = kv[0];
        b.addEventListener("click", kv[1]);
        knoppen.appendChild(b);
      });
      if (P.dubbel && handen[actief] && handen[actief].length === 2) {
        var db = document.createElement("button");
        db.type = "button"; db.className = "knopje klein"; db.textContent = "Verdubbel";
        db.addEventListener("click", dubbel); knoppen.appendChild(db);
      }
      if (P.split && handen.length === 1 && handen[0].length === 2 && handen[0][0].w === handen[0][1].w) {
        var sb = document.createElement("button");
        sb.type = "button"; sb.className = "knopje klein"; sb.textContent = "Splits";
        sb.addEventListener("click", splits); knoppen.appendChild(sb);
      }
    }
    klad.textContent = P.uitleg;
    melding.textContent = meld + " Inzet per hand: " + bet + " - chips: " + chips;
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
