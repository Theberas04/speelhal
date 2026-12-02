// Wat hoort er niet bij? muziek. Wijs het woord aan dat er niet bij past.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var AANTAL = 10;
  var SETS = [
    ["piano", "gitaar", "viool", "appel"],
    ["fluit", "trompet", "drum", "fiets"],
    ["zanger", "dirigent", "drummer", "bakker"],
    ["noot", "akkoord", "maat", "regen"],
    ["koor", "orkest", "band", "stoep"],
    ["refrein", "couplet", "melodie", "tafel"],
    ["saxofoon", "klarinet", "hobo", "fietsbel"],
    ["notenbalk", "partituur", "muziekschrift", "bord"],
    ["hard", "zacht", "snel", "groen"],
    ["piano", "orgel", "accordeon", "boterham"],
    ["ritme", "tempo", "toon", "lamp"],
    ["harp", "cello", "trommel", "paraplu"]
  ];
  var score = 0, goed = 0, ronde = 0, klaar = false, opties = [], juist = "";
  var kop = document.createElement("p"); kop.className = "klad"; vlak.appendChild(kop);
  var rij = document.createElement("div");
  rij.style.cssText = "display:flex;gap:12px;flex-wrap:wrap;justify-content:center;margin:.6rem 0";
  vlak.appendChild(rij);
  var meld = document.createElement("p"); meld.className = "klad"; meld.style.minHeight = "1.2em";
  vlak.appendChild(meld);

  function schud(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  var orde;
  function nieuwe() {
    var set = orde[ronde];
    opties = schud(set.slice());
    juist = "";
    set.forEach(function (w) {
      var music = ["appel", "fiets", "bakker", "regen", "stoep", "tafel", "fietsbel", "bord", "groen", "boterham", "lamp", "paraplu"];
      if (music.indexOf(w) >= 0) juist = w;
    });
    teken();
  }
  function kies(w) {
    if (klaar) return;
    if (w === juist) { goed++; score += 10; meld.textContent = "Goed!"; meld.style.color = "#0f9d58"; }
    else { meld.textContent = "Helaas, " + juist + " hoort er niet bij."; meld.style.color = "#c0272d"; }
    Speelhal.bezig(score);
    ronde++;
    if (ronde >= AANTAL) return einde();
    nieuwe();
  }
  function einde() {
    klaar = true;
    kop.textContent = "Klaar: " + goed + " van " + AANTAL + " goed.";
    Speelhal.klaar({ score: score, zetten: AANTAL, gewonnen: goed * 2 >= AANTAL, detail: goed + " van " + AANTAL + " goed" });
  }
  function teken() {
    kop.textContent = "Ronde " + (ronde + 1) + " van " + AANTAL + " -- welk woord hoort er niet bij?";
    rij.innerHTML = "";
    opties.forEach(function (w) {
      var kn = document.createElement("button");
      kn.type = "button"; kn.className = "knopje klein";
      kn.style.cssText = "font:600 1.1rem system-ui;min-width:120px;min-height:60px";
      kn.textContent = w;
      kn.addEventListener("click", function () { kies(w); });
      rij.appendChild(kn);
    });
  }
  function nieuw() {
    orde = schud(SETS.slice()).slice(0, AANTAL);
    score = 0; goed = 0; ronde = 0; klaar = false; meld.textContent = "";
    Speelhal.bezig(0); nieuwe();
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
