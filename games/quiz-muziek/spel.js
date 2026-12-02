// Quiz: muziek. Tien meerkeuzevragen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var AANTAL = 10;
  var score = 0, goed = 0, beurt = 0, klaar = false, vraag = "", juist = "", opties = [];
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:14px;align-items:center;max-width:560px";
  vlak.appendChild(scherm);
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);

  function schud(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function uniek(a) { var u = []; a.forEach(function (x) { if (u.indexOf(x) < 0) u.push(x); }); return u; }

  var VRAGEN = [
    ["Welk instrument heeft zwarte en witte toetsen?", "piano", ["fluit", "drum"]],
    ["Waar blaas je op om muziek te maken?", "fluit", ["gitaar", "trommel"]],
    ["Welk instrument heeft snaren en een hals?", "gitaar", ["trompet", "orgel"]],
    ["Wat doet een dirigent?", "het orkest leiden", ["de muziek schrijven", "de kaartjes verkopen"]],
    ["Hoe noem je iemand die zingt?", "zanger", ["drummer", "dirigent"]],
    ["Welk slagwerk bespeel je met stokken?", "trommel", ["viool", "harp"]],
    ["Uit hoeveel noten bestaat een octaaf?", "acht", ["vijf", "twaalf"]],
    ["Welk instrument bespeel je met een strijkstok?", "viool", ["trompet", "piano"]],
    ["Welk blaasinstrument is van koper?", "trompet", ["fluit", "klarinet"]],
    ["Wat betekent forte in de muziek?", "hard", ["zacht", "snel"]],
    ["Wat is een koor?", "een groep zangers", ["een muziekstuk", "een instrument"]],
    ["Welk riet-instrument heeft een lange buis?", "klarinet", ["drum", "gitaar"]]
  ];
  function nieuweVraag() {
    var k = VRAGEN[Math.floor(Math.random() * VRAGEN.length)];
    vraag = k[0]; juist = k[1];
    opties = schud(uniek(k[2].concat([juist])));
    teken();
  }
  function nieuw() {
    score = 0; goed = 0; beurt = 0; klaar = false;
    Speelhal.bezig(0); klad.textContent = AANTAL + " vragen over muziek."; nieuweVraag();
  }
  function kies(waarde) {
    if (klaar) return;
    if (waarde === juist) { goed++; score += 10; Speelhal.bezig(score); }
    else { score = Math.max(0, score - 5); Speelhal.bezig(score); }
    beurt++;
    if (beurt >= AANTAL) return einde();
    nieuweVraag();
  }
  function einde() {
    klaar = true;
    scherm.innerHTML = "";
    klad.textContent = "Klaar: " + goed + " van " + AANTAL + " goed.";
    Speelhal.klaar({ score: goed * 10, zetten: AANTAL, gewonnen: goed * 2 >= AANTAL,
      detail: goed + " van " + AANTAL + " goed" });
  }
  function teken() {
    scherm.innerHTML = "";
    var vr = document.createElement("div");
    vr.style.cssText = "font:700 1.4rem system-ui;text-align:center";
    vr.textContent = vraag;
    scherm.appendChild(vr);
    var rij = document.createElement("div");
    rij.style.cssText = "display:flex;gap:12px;flex-wrap:wrap;justify-content:center";
    opties.forEach(function (waarde) {
      var kn = document.createElement("button");
      kn.type = "button"; kn.className = "knopje klein";
      kn.style.cssText = "font:600 1.15rem system-ui;min-width:120px;min-height:60px";
      kn.textContent = waarde;
      kn.addEventListener("click", function () { kies(waarde); });
      rij.appendChild(kn);
    });
    scherm.appendChild(rij);
    klad.textContent = "Vraag " + (beurt + 1) + " van " + AANTAL + " -- score " + score;
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
