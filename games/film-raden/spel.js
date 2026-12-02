// Film raden: raad de film.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var VRAGEN = [
    { vraag: "Tekenfilm over een leeuwenwelp in de savanne.", opties: ["De Leeuwenkoning", "Bambi", "Madagascar", "Tarzan"], goed: 0 },
    { vraag: "Film over een schip dat tegen een ijsberg vaart.", opties: ["Titanic", "Pirates of the Caribbean", "Master and Commander", "Life of Pi"], goed: 0 },
    { vraag: "Sprookje over een meisje en zeven dwergen.", opties: ["Sneeuwwitje", "Assepoester", "Doornroosje", "Rapunzel"], goed: 0 },
    { vraag: "Speelgoed komt tot leven, met cowboy Woody.", opties: ["Toy Story", "Cars", "Finding Nemo", "WALL-E"], goed: 0 },
    { vraag: "Tovenaarsleerling met een litteken op zijn voorhoofd.", opties: ["Harry Potter", "Percy Jackson", "De Kronieken van Narnia", "Eragon"], goed: 0 },
    { vraag: "Animatiefilm over een vissenkind dat zijn vader zoekt.", opties: ["Finding Nemo", "De Kleine Zeemeermin", "Shark Tale", "Finding Dory"], goed: 0 },
    { vraag: "Film over een pratende auto: Bliksem McQueen.", opties: ["Cars", "Toy Story", "Turbo", "Planes"], goed: 0 },
    { vraag: "Sprookje over een glazen muiltje en een pompoenkoets.", opties: ["Assepoester", "Sneeuwwitje", "Belle en het Beest", "Doornroosje"], goed: 0 },
    { vraag: "Superheldenfilm met Iron Man en Captain America.", opties: ["The Avengers", "Spider-Man", "Batman", "Superman"], goed: 0 },
    { vraag: "Film over een blauw ruimtewezen dat op aarde verdwaalt.", opties: ["Lilo & Stitch", "E.T.", "Alien", "Avatar"], goed: 0 },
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
