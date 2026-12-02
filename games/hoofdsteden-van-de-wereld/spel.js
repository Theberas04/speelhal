// Hoofdsteden van de wereld: kies de juiste hoofdstad.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var VRAGEN = [
    { vraag: "Wat is de hoofdstad van Frankrijk?", opties: ["Parijs", "Lyon", "Marseille", "Nice"], goed: 0 },
    { vraag: "Wat is de hoofdstad van Duitsland?", opties: ["Berlijn", "München", "Hamburg", "Keulen"], goed: 0 },
    { vraag: "Wat is de hoofdstad van Spanje?", opties: ["Madrid", "Barcelona", "Sevilla", "Valencia"], goed: 0 },
    { vraag: "Wat is de hoofdstad van Italië?", opties: ["Rome", "Milaan", "Napels", "Turijn"], goed: 0 },
    { vraag: "Wat is de hoofdstad van het Verenigd Koninkrijk?", opties: ["Londen", "Manchester", "Liverpool", "Edinburgh"], goed: 0 },
    { vraag: "Wat is de hoofdstad van Portugal?", opties: ["Lissabon", "Porto", "Braga", "Faro"], goed: 0 },
    { vraag: "Wat is de hoofdstad van Oostenrijk?", opties: ["Wenen", "Graz", "Salzburg", "Linz"], goed: 0 },
    { vraag: "Wat is de hoofdstad van Griekenland?", opties: ["Athene", "Thessaloniki", "Kreta", "Sparta"], goed: 0 },
    { vraag: "Wat is de hoofdstad van Noorwegen?", opties: ["Oslo", "Bergen", "Trondheim", "Stavanger"], goed: 0 },
    { vraag: "Wat is de hoofdstad van Japan?", opties: ["Tokio", "Osaka", "Kyoto", "Nagoya"], goed: 0 },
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
  opties.className = "grid";
  opties.style.gridTemplateColumns = "1fr 1fr";
  kader.appendChild(opties);
  var tussen = document.createElement("p");
  tussen.className = "klad";
  tussen.style.margin = "0";
  kader.appendChild(tussen);

  function schud(a) {
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function nieuw() {
    var alle = schud(VRAGEN.slice());
    reeks = alle.slice(0, AANTAL).map(function (v) {
      var ord = v.opties.map(function (_, i) { return i; });
      schud(ord);
      return { vraag: v.vraag, opties: v.opties, goed: v.goed, ord: ord };
    });
    beurt = 0; goed = 0; klaar = false; bezig = false; begin = Date.now();
    Speelhal.bezig(0);
    toon();
  }

  function toon() {
    if (beurt >= reeks.length) return einde();
    var v = reeks[beurt];
    kop.textContent = v.vraag;
    tussen.textContent = "Vraag " + (beurt + 1) + " van " + reeks.length + ", goed: " + goed;
    opties.innerHTML = "";
    v.ord.forEach(function (orig) {
      var knop = document.createElement("button");
      knop.type = "button";
      knop.className = "knopje klein";
      knop.textContent = v.opties[orig];
      knop.style.cssText = "aspect-ratio:auto;padding:.55rem .7rem;min-height:44px;font-size:.95rem;";
      knop.addEventListener("click", function () { kies(orig, knop); });
      opties.appendChild(knop);
    });
  }

  function kies(orig, knop) {
    if (klaar || bezig) return;
    bezig = true;
    var v = reeks[beurt];
    if (orig === v.goed) {
      goed++;
      knop.style.background = "#d7f5e3"; knop.style.borderColor = "#0f9d58";
    } else {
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
    kop.textContent = gewonnen ? "Gehaald!" : "Klaar";
    tussen.textContent = goed + " van " + AANTAL + " goed.";
    Speelhal.klaar({
      score: goed * 100, tijdMs: Date.now() - begin, zetten: AANTAL,
      gewonnen: gewonnen, detail: goed + " van " + AANTAL + " goed"
    });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
