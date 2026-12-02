// Bordspel: cluedo-lite -- verdachten, wapens en kamers; drie kaarten in de envelop,
// logisch uitsluiten door vragen te stellen en te laten zien.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");

  var NAMEN = {
    verdachte: ["Mevrouw Rood", "Kolonel Geel", "Mevrouw Wit", "Dominee Groen", "Mevrouw Blauw", "Professor Paars"],
    wapen: ["de kandelaar", "de dolk", "de loden pijp", "de revolver", "het touw", "de sleutel"],
    kamer: ["de keuken", "de balzaal", "de serre", "de eetkamer", "de biljartkamer", "de bibliotheek"]
  };
  var AANTAL = 4;              // hoe veel kaarten per soort meedoen
  var SOORTEN = ["verdachte", "wapen", "kamer"];

  var envelop, handen, gezien, compGezien, beurt, klaar, gewonnen, log, keuze, suggesties, begin;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:8px;align-items:center;max-width:640px";
  vlak.appendChild(scherm);
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);

  function kaartId(soort, i) { return soort + ":" + i; }
  function kiesRandom(a) { return a[Math.floor(Math.random() * a.length)]; }
  function maakKaarten() {
    var uit = [];
    SOORTEN.forEach(function (s) { for (var i = 0; i < AANTAL; i++) uit.push({ soort: s, i: i }); });
    return uit;
  }
  function schud(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  function nieuw() {
    envelop = {};
    SOORTEN.forEach(function (s) { envelop[s] = Math.floor(Math.random() * AANTAL); });
    var kaarten = maakKaarten().filter(function (k) { return envelop[k.soort] !== k.i; });
    schud(kaarten);
    handen = [[], []];
    kaarten.forEach(function (k, i) { handen[i % 2].push(k); });
    gezien = {}; compGezien = {};
    beurt = 0; klaar = false; gewonnen = false; keuze = [0, 0, 0]; suggesties = 0; begin = Date.now(); log = [];
    klad.textContent = "Stel vragen en sluit uit. Weet je het zeker? Klaag dan aan met de drie juiste kaarten.";
    Speelhal.bezig(0);
    teken();
  }

  // laat de andere speler één kaart uit het drietal zien; null als hij niets heeft
  function onthul(vrager, triple) {
    var ander = 1 - vrager, opties = [];
    handen[ander].forEach(function (k) {
      if ((k.soort === "verdachte" && k.i === triple.verdachte) ||
        (k.soort === "wapen" && k.i === triple.wapen) ||
        (k.soort === "kamer" && k.i === triple.kamer)) opties.push(k);
    });
    return opties.length ? kiesRandom(opties) : null;
  }
  function isEnvelop(triple) {
    return triple.verdachte === envelop.verdachte && triple.wapen === envelop.wapen && triple.kamer === envelop.kamer;
  }
  function tripleVanKeuze() { return { verdachte: keuze[0], wapen: keuze[1], kamer: keuze[2] }; }

  function vraag() {
    if (klaar || beurt !== 0) return;
    var triple = tripleVanKeuze();
    suggesties++;
    var uitslag = onthul(0, triple);
    if (uitslag) {
      gezien[kaartId(uitslag.soort, uitslag.i)] = true;
      log.unshift("De computer toont je " + NAMEN[uitslag.soort][uitslag.i] + " (" + uitslag.soort + ").");
    } else {
      log.unshift("Niemand kan iets tonen: alle drie zitten in de envelop!");
    }
    Speelhal.bezig(suggesties);
    teken();
    setTimeout(computerBeurt, 500);
  }

  function aanklacht() {
    if (klaar || beurt !== 0) return;
    var triple = tripleVanKeuze();
    if (isEnvelop(triple)) {
      klaar = true; gewonnen = true;
      klad.textContent = "Opgelost! Het was " + NAMEN.verdachte[envelop.verdachte] + " met " + NAMEN.wapen[envelop.wapen] + " in " + NAMEN.kamer[envelop.kamer] + ".";
      teken();
      Speelhal.klaar({ score: Math.max(10, 200 - suggesties * 10), gewonnen: true, tijdMs: Date.now() - begin, zetten: suggesties, detail: "opgelost in " + suggesties + " vragen" });
      return;
    }
    klaar = true; gewonnen = false;
    klad.textContent = "Helaas, die aanklacht was fout. Het was " + NAMEN.verdachte[envelop.verdachte] + " met " + NAMEN.wapen[envelop.wapen] + " in " + NAMEN.kamer[envelop.kamer] + ".";
    teken();
    Speelhal.klaar({ score: 0, gewonnen: false, zetten: suggesties, detail: "foute aanklacht" });
  }

  // de computer raadt, leert van wat hij ziet, en klaagt aan zodra hij het zeker weet
  function computerBeurt() {
    if (klaar || beurt !== 1) return;
    var zeker = deductionComputer();
    if (zeker) {
      klaar = true; gewonnen = false;
      klad.textContent = "De computer klaagt aan: " + NAMEN.verdachte[zeker.verdachte] + " met " + NAMEN.wapen[zeker.wapen] + " in " + NAMEN.kamer[zeker.kamer] + ". Dat klopt!";
      teken();
      Speelhal.klaar({ score: 0, gewonnen: false, zetten: suggesties, detail: "computer loste het op" });
      return;
    }
    var triple = { verdachte: Math.floor(Math.random() * AANTAL), wapen: Math.floor(Math.random() * AANTAL), kamer: Math.floor(Math.random() * AANTAL) };
    var uitslag = onthul(1, triple);
    if (uitslag) {
      compGezien[kaartId(uitslag.soort, uitslag.i)] = true;
      log.unshift("De computer vraagt: " + NAMEN.verdachte[triple.verdachte] + ", " + NAMEN.wapen[triple.wapen] + ", " + NAMEN.kamer[triple.kamer] + " -- jij toont " + NAMEN[uitslag.soort][uitslag.i] + ".");
    } else {
      envelop = triple;
      klaar = true; gewonnen = false;
      klad.textContent = "De computer vroeg en niemand kon tonen. Hij klaagt aan en heeft gelijk: " + NAMEN.verdachte[triple.verdachte] + " met " + NAMEN.wapen[triple.wapen] + " in " + NAMEN.kamer[triple.kamer] + ".";
      teken();
      Speelhal.klaar({ score: 0, gewonnen: false, zetten: suggesties, detail: "computer loste het op" });
      return;
    }
    beurt = 0; teken();
  }

  // kent de computer de envelop uit eigen kaarten + wat hij zag?
  function deductionComputer() {
    var gekend = {};
    SOORTEN.forEach(function (s) { gekend[s] = {}; });
    handen[1].forEach(function (k) { gekend[k.soort][k.i] = true; });
    for (var id in compGezien) { if (compGezien[id]) { var p = id.split(":"); gekend[p[0]][p[1]] = true; } }
    var uit = {};
    for (var s2 = 0; s2 < SOORTEN.length; s2++) {
      var soort = SOORTEN[s2], ontbreekt = [];
      for (var i = 0; i < AANTAL; i++) if (!gekend[soort][i]) ontbreekt.push(i);
      if (ontbreekt.length !== 1) return null;
      uit[soort] = ontbreekt[0];
    }
    return uit;
  }

  function statusKaart(soort, i) {
    if (handen[0].some(function (k) { return k.soort === soort && k.i === i; })) return "hand";
    if (gezien[kaartId(soort, i)]) return "gezien";
    return "onbekend";
  }

  function teken() {
    scherm.innerHTML = "";

    var hand = document.createElement("div");
    hand.style.cssText = "font:600 .85rem system-ui;text-align:center;color:#2563eb";
    hand.textContent = "Jouw kaarten: " + handen[0].map(function (k) { return NAMEN[k.soort][k.i]; }).join(", ");
    scherm.appendChild(hand);

    var notitie = document.createElement("div");
    notitie.style.cssText = "display:flex;gap:14px;font:600 .78rem system-ui;flex-wrap:wrap;justify-content:center";
    SOORTEN.forEach(function (soort) {
      var kol = document.createElement("div");
      kol.style.cssText = "min-width:150px";
      var kop = document.createElement("div"); kop.style.color = "#6b7280"; kop.textContent = soort; kol.appendChild(kop);
      for (var i = 0; i < AANTAL; i++) {
        var st = statusKaart(soort, i), regel = document.createElement("div");
        var merk = st === "hand" ? "✓ eigen" : st === "gezien" ? "✓ gezien" : "?";
        regel.textContent = merk + "  " + NAMEN[soort][i];
        regel.style.color = st === "onbekend" ? "#9aa1ad" : "#1f2937";
        kol.appendChild(regel);
      }
      notitie.appendChild(kol);
    });
    scherm.appendChild(notitie);

    if (!klaar) {
      var keuzeBlok = document.createElement("div");
      keuzeBlok.style.cssText = "display:flex;flex-direction:column;gap:6px;align-items:center";
      SOORTEN.forEach(function (soort, si) {
        var rij = document.createElement("div");
        rij.style.cssText = "display:flex;gap:5px;flex-wrap:wrap;justify-content:center";
        for (var i = 0; i < AANTAL; i++) {
          var b = document.createElement("button");
          b.type = "button"; b.className = "knopje klein";
          b.textContent = NAMEN[soort][i];
          if (keuze[si] === i) b.style.background = "#c7d7ff";
          (function (idx, s) { b.addEventListener("click", function () { if (!klaar && beurt === 0) { keuze[s] = idx; teken(); } }); })(i, si);
          rij.appendChild(b);
        }
        keuzeBlok.appendChild(rij);
      });
      scherm.appendChild(keuzeBlok);

      var balk = document.createElement("div");
      balk.style.cssText = "display:flex;gap:8px;justify-content:center";
      var vb = document.createElement("button"); vb.type = "button"; vb.className = "knopje klein";
      vb.textContent = "Vraag stellen"; vb.disabled = beurt !== 0;
      vb.addEventListener("click", vraag); balk.appendChild(vb);
      var ab = document.createElement("button"); ab.type = "button"; ab.className = "knopje klein";
      ab.textContent = "Aanklagen"; ab.disabled = beurt !== 0;
      ab.addEventListener("click", aanklacht); balk.appendChild(ab);
      scherm.appendChild(balk);
    }

    if (log.length) {
      var uit = document.createElement("div");
      uit.style.cssText = "font:600 .82rem system-ui;color:#6b7280;white-space:pre-line;text-align:center;max-width:600px";
      uit.textContent = log.slice(0, 5).join("\n");
      scherm.appendChild(uit);
    }
  }

  window.spelRegels = {
    NAMEN: NAMEN, AANTAL: AANTAL, kaartId: kaartId, onthul: onthul, isEnvelop: isEnvelop,
    envelop: function () { return envelop; }, handen: function () { return handen; },
    maakKaarten: maakKaarten, deductionComputer: deductionComputer
  };
  window.spelOpnieuw = nieuw;
  nieuw();
})();
