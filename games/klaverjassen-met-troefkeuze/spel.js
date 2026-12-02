// Kaartspel met slagen: speel je kaarten uit en probeer het beste resultaat te halen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var KLEUR = ["harten", "ruiten", "klaveren", "schoppen"];
  var WAARDE = ["", "aas", "2", "3", "4", "5", "6", "7", "8", "9", "10", "boer", "vrouw", "heer"];
  var P = {"aantal": 3, "mode": "punten", "naam": "Klaverjassen met troefkeuze", "strafKleur": -1, "bieden": false, "troefKeuze": true, "troefVast": null};
  var A = P.aantal, HAND = 5;
  var handen, troef, slag, leider, beurt, klaarVlag, begin, bod, fase, mensBod;
  var punten, straf, slagen, totaalPunten;

  var klad = document.createElement("p"); klad.className = "klad";
  var tafel = document.createElement("div");
  tafel.style.cssText = "display:flex;gap:8px;justify-content:center;min-height:80px;align-items:center;flex-wrap:wrap;";
  var keuzes = document.createElement("div");
  keuzes.style.cssText = "display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin:8px 0;";
  var handRij = document.createElement("p"); handRij.style.cssText = "display:flex;gap:6px;justify-content:center;flex-wrap:wrap;";
  var melding = document.createElement("p"); melding.className = "klad";
  vlak.appendChild(klad); vlak.appendChild(tafel); vlak.appendChild(keuzes); vlak.appendChild(handRij); vlak.appendChild(melding);

  function rood(c) { return c.k === 0 || c.k === 1; }
  function naam(c) { return WAARDE[c.w] + " " + KLEUR[c.k].slice(0, 3); }
  function kp(c) { return c.w === 1 ? 11 : (c.w === 10 ? 10 : (c.w === 13 ? 4 : (c.w === 12 ? 3 : (c.w === 11 ? 2 : 0)))); }
  function schud(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  function maakHanden() {
    var dek = [];
    for (var k = 0; k < 4; k++) for (var w = 1; w <= 13; w++) dek.push({ k: k, w: w });
    schud(dek);
    handen = [];
    for (var s = 0; s < A; s++) { handen.push([]); for (var i = 0; i < HAND; i++) handen[s].push(dek.pop()); }
    totaalPunten = 0;
    for (var s2 = 0; s2 < A; s2++) for (var i2 = 0; i2 < HAND; i2++) totaalPunten += kp(handen[s2][i2]);
  }

  function nieuw() {
    maakHanden();
    punten = []; straf = []; slagen = [];
    for (var s = 0; s < A; s++) { punten.push(0); straf.push(0); slagen.push(0); }
    slag = []; leider = 0; beurt = 0; klaarVlag = false; begin = Date.now();
    bod = 0; mensBod = 0; troef = null;
    if (P.bieden) fase = "bieden";
    else if (P.troefKeuze) fase = "troef";
    else { troef = (P.troefVast !== null && P.troefVast !== undefined) ? P.troefVast : Math.floor(Math.random() * 4); fase = "spelen"; }
    Speelhal.bezig(0);
    teken();
  }

  function volgKaarten(speler) {
    var lead = slag.length ? slag[0].kaart.k : -1;
    var hand = handen[speler];
    if (lead < 0) return hand;
    var zelfde = hand.filter(function (c) { return c.k === lead; });
    return zelfde.length ? zelfde : hand;
  }

  function speel(speler, kaart) {
    var hand = handen[speler];
    var idx = hand.indexOf(kaart);
    if (idx < 0) return;
    hand.splice(idx, 1);
    slag.push({ speler: speler, kaart: kaart });
    if (slag.length === A) {
      var win = winnaar(slag);
      slagen[win]++;
      for (var i = 0; i < slag.length; i++) {
        punten[win] += kp(slag[i].kaart);
        if (slag[i].kaart.k === P.strafKleur) straf[win]++;
      }
      slag = []; leider = win;
      if (handen[0].length === 0) { einde(); return; }
      beurt = leider;
      if (beurt === 0) { teken(); return; }
    } else {
      beurt = (beurt + 1) % A;
    }
    teken();
    aiDoorgaan();
  }

  function winnaar(s) {
    var beste = s[0];
    for (var i = 1; i < s.length; i++) {
      var k = s[i].kaart, b = beste.kaart;
      if (k.k === b.k) { if (k.w > b.w) beste = s[i]; }
      else if (k.k === troef && b.k !== troef) beste = s[i];
    }
    return beste.speler;
  }

  function aiKies(speler) {
    var opties = volgKaarten(speler);
    var beste = opties[0];
    for (var i = 1; i < opties.length; i++) if (opties[i].w < beste.w) beste = opties[i];
    return beste;
  }

  function aiDoorgaan() {
    var stappen = 0;
    while (!klaarVlag && beurt !== 0 && stappen < A * HAND + 5) {
      stappen++;
      speel(beurt, aiKies(beurt));
      if (klaarVlag) return;
      if (beurt === 0) break;
    }
    teken();
  }

  function einde() {
    klaarVlag = true;
    var score, gewonnen, detail;
    if (P.mode === "straf") { score = Math.max(0, 26 - straf[0] * 2); gewonnen = straf[0] === 0; detail = straf[0] + " strafkaarten gepakt"; }
    else if (P.mode === "bieden") { score = slagen[0] * 10; gewonnen = slagen[0] >= bod; detail = slagen[0] + " slagen gehaald, bod was " + bod; }
    else if (P.mode === "team") { score = punten[0] + punten[2]; gewonnen = score > totaalPunten / 2; detail = "team " + score + " van " + totaalPunten + " punten"; }
    else { score = punten[0]; gewonnen = punten[0] > totaalPunten / 2; detail = punten[0] + " van " + totaalPunten + " punten"; }
    teken();
    Speelhal.klaar({ score: score, tijdMs: Date.now() - begin, gewonnen: gewonnen, detail: detail });
  }

  function kiesTroef(k) { if (fase !== "troef") return; troef = k; fase = "spelen"; teken(); }
  function kiesBod(b) { if (fase !== "bieden") return; mensBod = b; bod = b; fase = "spelen"; teken(); }

  function klikKaart(kaart) {
    if (klaarVlag || fase !== "spelen" || beurt !== 0) return;
    if (volgKaarten(0).indexOf(kaart) < 0) { melding.textContent = "Je moet de gevraagde kleur volgen als dat kan."; return; }
    speel(0, kaart);
  }

  function kaartKnop(c, cb, actief) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "knopje klein";
    b.style.cssText = "min-width:66px;font-size:.78rem;padding:.3rem .35rem;background:#fff;color:" +
      (rood(c) ? "#c0272d" : "#1b1f2a") + ";" + (actief ? "" : "opacity:.55;");
    b.textContent = naam(c);
    if (cb) b.addEventListener("click", cb);
    return b;
  }

  function teken() {
    tafel.innerHTML = "";
    for (var i = 0; i < slag.length; i++) tafel.appendChild(kaartKnop(slag[i].kaart, null, false));
    keuzes.innerHTML = "";
    if (fase === "troef") {
      for (var k = 0; k < 4; k++) {
        var tb = document.createElement("button");
        tb.type = "button"; tb.className = "knopje klein"; tb.textContent = KLEUR[k];
        (function (kk) { tb.addEventListener("click", function () { kiesTroef(kk); }); })(k);
        keuzes.appendChild(tb);
      }
    } else if (fase === "bieden") {
      for (var b = 0; b <= HAND; b++) {
        var bb = document.createElement("button");
        bb.type = "button"; bb.className = "knopje klein"; bb.textContent = "bod " + b;
        (function (bv) { bb.addEventListener("click", function () { kiesBod(bv); }); })(b);
        keuzes.appendChild(bb);
      }
    }
    handRij.innerHTML = "";
    var opties = volgKaarten(0);
    for (var j = 0; j < handen[0].length; j++) {
      var kaart = handen[0][j];
      var mag = fase === "spelen" && beurt === 0 && opties.indexOf(kaart) >= 0;
      handRij.appendChild(kaartKnop(kaart, (function (cc) { return function () { klikKaart(cc); }; })(kaart), mag));
    }
    var troefTxt = troef === null ? "nog niet gekozen" : KLEUR[troef];
    klad.textContent = "Jouw kaarten staan onderaan. Troef: " + troefTxt + ". Slagen van jou: " + slagen[0] + ".";
    melding.textContent = P.naam + " - jouw punten: " + punten[0] + (P.mode === "straf" ? " - strafkaarten: " + straf[0] : "");
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
