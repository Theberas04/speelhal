// Rikken: twee tegen twee. De rikker kiest troef en moet met de maat minstens 8 van de 13 slagen halen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var KLEUR = ["harten", "ruiten", "klaveren", "schoppen"];
  var SYM = ["\u2665", "\u2666", "\u2663", "\u2660"];
  var RN = { 2: "2", 3: "3", 4: "4", 5: "5", 6: "6", 7: "7", 8: "8", 9: "9", 10: "10", 11: "B", 12: "V", 13: "H", 14: "A" };
  var N = 4, DOEL = 8;
  var teamVan = function (i) { return i % 2; };
  function dek() { var d = []; for (var s = 0; s < 4; s++) for (var r = 2; r <= 14; r++) d.push({ s: s, r: r }); return d; }
  function schud(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function lab(k) { return RN[k.r] + SYM[k.s]; }
  function rood(k) { return k.s === 0 || k.s === 1; }

  var handen, troef, slag, leider, beurt, klaarVlag, fase, begin, rikker, slagen;
  var klad = document.createElement("p"); klad.className = "klad";
  var tafel = document.createElement("div"); tafel.style.cssText = "display:flex;gap:8px;justify-content:center;min-height:80px;align-items:center;flex-wrap:wrap;";
  var keuzes = document.createElement("div"); keuzes.style.cssText = "display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin:8px 0;";
  var handRij = document.createElement("p"); handRij.style.cssText = "display:flex;gap:6px;justify-content:center;flex-wrap:wrap;";
  var melding = document.createElement("p"); melding.className = "klad";
  var stand = document.createElement("p"); stand.className = "klad";
  vlak.appendChild(klad); vlak.appendChild(tafel); vlak.appendChild(keuzes); vlak.appendChild(handRij); vlak.appendChild(melding); vlak.appendChild(stand);

  function nieuw() {
    var d = schud(dek());
    handen = []; for (var s = 0; s < N; s++) handen.push(d.slice(s * 13, s * 13 + 13));
    slag = []; leider = 0; beurt = 0; klaarVlag = false; troef = -1; rikker = -1; begin = Date.now();
    slagen = [0, 0, 0, 0];
    // de rikker biedt (hier: de speler die het eerst aan de beurt is mag rikken)
    fase = "rikken";
    Speelhal.bezig(0);
    teken();
  }

  function volgKaarten(sp) {
    if (!slag.length) return handen[sp];
    var led = slag[0].kaart.s;
    var zelfde = handen[sp].filter(function (c) { return c.s === led; });
    return zelfde.length ? zelfde : handen[sp];
  }
  function winnaar(s) {
    var led = s[0].kaart.s, beste = s[0].kaart;
    for (var i = 1; i < s.length; i++) { var k = s[i].kaart; if (k.s === beste.s) { if (k.r > beste.r) beste = k; } else if (k.s === troef && beste.s !== troef) beste = k; }
    for (var j = 0; j < s.length; j++) if (s[j].kaart === beste) return s[j].speler;
    return s[0].speler;
  }
  function speel(sp, kaart) {
    handen[sp].splice(handen[sp].indexOf(kaart), 1);
    slag.push({ speler: sp, kaart: kaart });
    if (slag.length === N) { var w = winnaar(slag); slagen[w]++; slag = []; leider = w; beurt = w; if (!handen[0].length) { einde(); return; } }
    else beurt = (beurt + 1) % N;
    teken();
    aiDoorgaan();
  }
  function aiKies(sp) {
    var opties = volgKaarten(sp), led = slag.length ? slag[0].kaart : null;
    if (led) { var ik = opties.filter(function (c) { return c.s === led.s; }); if (ik.length) opties = ik; }
    var beste = opties[0]; for (var i = 1; i < opties.length; i++) if (opties[i].r < beste.r) beste = opties[i];
    return beste;
  }
  function aiDoorgaan() { var st = 0; while (!klaarVlag && beurt !== 0 && st++ < N * 20 + 40) { speel(beurt, aiKies(beurt)); if (klaarVlag) return; if (beurt === 0) break; } teken(); }

  function einde() {
    klaarVlag = true;
    var maat = (rikker + 2) % N;               // de maat zit tegenover de rikker
    var gehaald = slagen[rikker] + slagen[maat];
    var gewonnen = gehaald >= DOEL;
    melding.textContent = "Rik " + (gewonnen ? "gehaald" : "nat") + ": " + gehaald + " van " + DOEL + " slagen.";
    stand.textContent = "Slagen: " + slagen.join(" / ");
    teken();
    Speelhal.klaar({ score: gewonnen ? gehaald + 10 : 0, tijdMs: Date.now() - begin, zetten: gehaald, gewonnen: gewonnen, detail: "rik " + gehaald + "/" + DOEL + " slagen" });
  }

  function rik(kleur) { if (fase !== "rikken") return; rikker = 0; troef = kleur; fase = "spelen"; beurt = 0; melding.textContent = "Jij rikt met " + KLEUR[kleur] + " als troef. Haal met je maat " + DOEL + " slagen."; teken(); aiDoorgaan(); }
  function pas() {
    if (fase !== "rikken") return;
    // een tegenstander rikt; kies troef en ga spelen
    rikker = 1; troef = Math.floor(Math.random() * 4); fase = "spelen"; beurt = 0;
    melding.textContent = "De tegenstander rikt met " + KLEUR[troef] + " als troef.";
    teken(); aiDoorgaan();
  }

  function klikKaart(kaart) { if (klaarVlag || fase !== "spelen" || beurt !== 0) return; if (volgKaarten(0).indexOf(kaart) < 0) { melding.textContent = "Je moet de gevraagde kleur bekennen als dat kan."; return; } speel(0, kaart); }
  function kaartKnop(c, cb, actief) { var b = document.createElement("button"); b.type = "button"; b.className = "knopje klein"; b.style.cssText = "min-width:56px;font-size:.78rem;padding:.3rem;background:#fff;color:" + (rood(c) ? "#c0272d" : "#1b1f2a") + ";" + (actief ? "" : "opacity:.55;"); b.textContent = lab(c); if (cb) b.addEventListener("click", cb); return b; }

  function teken() {
    tafel.innerHTML = ""; for (var i = 0; i < slag.length; i++) tafel.appendChild(kaartKnop(slag[i].kaart, null, false));
    keuzes.innerHTML = "";
    if (fase === "rikken") {
      for (var k = 0; k < 4; k++) {
        (function (kk) { var tb = document.createElement("button"); tb.type = "button"; tb.className = "knopje klein"; tb.textContent = "rik met " + KLEUR[kk] + " troef"; tb.addEventListener("click", function () { rik(kk); }); keuzes.appendChild(tb); })(k);
      }
      var pb = document.createElement("button"); pb.type = "button"; pb.className = "knopje klein"; pb.textContent = "Pas"; pb.addEventListener("click", pas); keuzes.appendChild(pb);
      klad.textContent = "Rik je (minstens " + DOEL + " slagen met je maat) of pas je?";
    } else {
      klad.textContent = "Troef: " + (troef < 0 ? "geen" : KLEUR[troef]) + ". Verplicht kleur bekennen.";
    }
    handRij.innerHTML = "";
    var opties = volgKaarten(0);
    for (var j = 0; j < handen[0].length; j++) { var kaart = handen[0][j]; var mag = fase === "spelen" && beurt === 0 && opties.indexOf(kaart) >= 0; handRij.appendChild(kaartKnop(kaart, (function (cc) { return function () { klikKaart(cc); }; })(kaart), mag)); }
    melding.textContent = "Rikken \u2013 jouw slagen: " + slagen[0];
    stand.textContent = "Slagen: " + slagen.join(" / ");
  }

  window.spelOpnieuw = nieuw;
  window.spelTest = { doel: DOEL, rik: rik, pas: pas, speelMens: function () { var o = volgKaarten(0); if (o.length) klikKaart(o[0]); },
    peil: function () { return { klaar: klaarVlag, slagen: slagen.slice(), rikker: rikker, fase: fase }; },
    doorspeel: function () {
      nieuw(); rik(0);
      var s = 0;
      while (!klaarVlag && s++ < 500) { var o = volgKaarten(0); if (o.length) klikKaart(o[0]); else break; }
      return { klaar: klaarVlag, slagen: slagen.slice() };
    } };
  nieuw();
})();
