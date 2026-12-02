// Meten en wegen: kies de juiste maat.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var VRAGEN = [
    { vraag: "Hoe meet je de lengte van een potlood?", opties: ["in centimeters", "in liters", "in kilo's", "in seconden"], goed: 0 },
    { vraag: "Hoeveel gram is één kilogram?", opties: ["1000 gram", "100 gram", "10 gram", "10000 gram"], goed: 0 },
    { vraag: "Hoe meet je melk in de winkel?", opties: ["in liters", "in meters", "in kilo's", "in uren"], goed: 0 },
    { vraag: "Hoe lang is ongeveer een deur?", opties: ["2 meter", "2 centimeter", "2 kilometer", "2 millimeter"], goed: 0 },
    { vraag: "Hoeveel minuten zitten er in een kwartier?", opties: ["15", "25", "45", "60"], goed: 0 },
    { vraag: "Hoe weeg je een zak appels?", opties: ["in kilogram", "in liter", "in meter", "in graden"], goed: 0 },
    { vraag: "Hoeveel centimeter is één meter?", opties: ["100", "10", "1000", "50"], goed: 0 },
    { vraag: "Waarmee meet je temperatuur?", opties: ["met een thermometer", "met een liniaal", "met een weegschaal", "met een stopwatch"], goed: 0 },
    { vraag: "Hoeveel milliliter in een halve liter?", opties: ["500", "50", "5000", "100"], goed: 0 },
    { vraag: "Hoe meet je hoe warm het buiten is?", opties: ["in graden Celsius", "in kilogram", "in meters", "in liters"], goed: 0 },
  ];
  var AANTAL = Math.min(8, VRAGEN.length);
  var reeks, beurt, goed, klaar, begin, bezig;
  var kader = document.createElement("div");
  kader.style.cssText = "max-width:560px;width:100%;display:flex;flex-direction:column;gap:.8rem;";
  vlak.appendChild(kader);
  var kop = document.createElement("p");
  kop.style.cssText = "font-weight:600;margin:0;text-align:center;font-size:1.05rem;";
  kader.appendChild(kop);
  var opties = document.createElement("div");
  opties.className = "grid"; opties.style.gridTemplateColumns = "1fr 1fr";
  kader.appendChild(opties);
  var tussen = document.createElement("p");
  tussen.className = "klad"; tussen.style.margin = "0";
  kader.appendChild(tussen);
  function schud(a){ for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;} return a; }
  function nieuw() {
    reeks = schud(VRAGEN.slice()).slice(0, AANTAL).map(function (v) {
      var ord = v.opties.map(function (_, i) { return i; }); schud(ord);
      return { vraag: v.vraag, opties: v.opties, goed: v.goed, ord: ord };
    });
    beurt = 0; goed = 0; klaar = false; bezig = false; begin = Date.now();
    Speelhal.bezig(0); toon();
  }
  function toon() {
    if (beurt >= reeks.length) return einde();
    var v = reeks[beurt];
    kop.textContent = v.vraag;
    tussen.textContent = "Vraag " + (beurt + 1) + " van " + reeks.length + ", goed: " + goed;
    opties.innerHTML = "";
    v.ord.forEach(function (orig) {
      var knop = document.createElement("button");
      knop.type = "button"; knop.className = "knopje klein"; knop.textContent = v.opties[orig];
      knop.style.cssText = "aspect-ratio:auto;padding:.55rem .7rem;min-height:44px;";
      knop.addEventListener("click", function () { kies(orig, knop); });
      opties.appendChild(knop);
    });
  }
  function kies(orig, knop) {
    if (klaar || bezig) return;
    bezig = true;
    var v = reeks[beurt];
    if (orig === v.goed) { goed++; knop.style.background = "#d7f5e3"; knop.style.borderColor = "#0f9d58"; }
    else {
      knop.style.background = "#fde2e2"; knop.style.borderColor = "#c0272d";
      var g = opties.children[v.ord.indexOf(v.goed)];
      if (g) { g.style.background = "#d7f5e3"; g.style.borderColor = "#0f9d58"; }
    }
    tussen.textContent = (orig === v.goed ? "Goed!" : "Het juiste antwoord is " + v.opties[v.goed] + ".") + " Goed: " + goed;
    Speelhal.bezig(goed * 100);
    beurt++;
    setTimeout(function () { bezig = false; toon(); }, 900);
  }
  function einde() {
    klaar = true;
    var gewonnen = goed >= Math.ceil(AANTAL * 0.6);
    kop.textContent = "Klaar";
    tussen.textContent = goed + " van " + reeks.length + " goed.";
    Speelhal.klaar({ score: goed * 100, tijdMs: Date.now() - begin, zetten: reeks.length, gewonnen: gewonnen, detail: goed + " van " + reeks.length + " goed" });
  }
  window.spelOpnieuw = nieuw; nieuw();
})();