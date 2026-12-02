// Vraag en antwoord: beantwoord de quizvragen voordat de tijd om is.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var VRAGEN = [
    { v: "Wat is de hoofdstad van Nederland?", a: ["Antwerpen", "Amsterdam", "Den Haag", "Utrecht"], goed: 1 },
    { v: "Hoeveel is 7 x 8?", a: ["54", "48", "56", "64"], goed: 2 },
    { v: "Welk dier legt eieren?", a: ["Koe", "Hond", "Kip", "Paard"], goed: 2 },
    { v: "Hoeveel dagen heeft een schrikkeljaar?", a: ["364", "365", "367", "366"], goed: 3 },
    { v: "Geel en blauw samen geven welke kleur?", a: ["Groen", "Paars", "Oranje", "Bruin"], goed: 0 },
    { v: "Wat is de grootste planeet?", a: ["Aarde", "Mars", "Venus", "Jupiter"], goed: 3 },
    { v: "Hoeveel poten heeft een spin?", a: ["6", "10", "8", "4"], goed: 2 },
    { v: "Parijs is de hoofdstad van welk land?", a: ["Italie", "Frankrijk", "Spanje", "Duitsland"], goed: 1 }
  ];
  var lijst, idx, score, klaar, klokVak, paneel, meld, timer, resterend, begintijd;

  function nieuw() {
    vlak.innerHTML = "";
    klaar = false; score = 0; idx = 0; resterend = 60; begintijd = Date.now();
    if (timer) clearInterval(timer);
    lijst = VRAGEN.slice();
    for (var i = lijst.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = lijst[i]; lijst[i] = lijst[j]; lijst[j] = t; }
    lijst = lijst.slice(0, 6);
    klokVak = document.createElement("p");
    klokVak.className = "klad";
    klokVak.textContent = "Tijd: " + resterend + " s";
    vlak.appendChild(klokVak);
    paneel = document.createElement("div");
    vlak.appendChild(paneel);
    meld = document.createElement("p");
    meld.className = "klad";
    vlak.appendChild(meld);
    timer = setInterval(function () {
      if (klaar) return;
      resterend--;
      klokVak.textContent = "Tijd: " + resterend + " s";
      if (resterend <= 0) einde(false);
    }, 1000);
    Speelhal.bezig(0);
    toon();
  }

  function toon() {
    paneel.innerHTML = "";
    var q = lijst[idx];
    var kop = document.createElement("p");
    kop.style.fontWeight = "600";
    kop.style.fontSize = "1.1rem";
    kop.textContent = "Vraag " + (idx + 1) + " van " + lijst.length + ": " + q.v;
    paneel.appendChild(kop);
    var rij = document.createElement("div");
    rij.style.display = "flex";
    rij.style.gap = "8px";
    rij.style.flexWrap = "wrap";
    rij.style.marginTop = "10px";
    q.a.forEach(function (antwoord, i) {
      var knop = document.createElement("button");
      knop.className = "knopje klein";
      knop.textContent = antwoord;
      knop.addEventListener("click", function () { kies(i); });
      rij.appendChild(knop);
    });
    paneel.appendChild(rij);
  }

  function kies(i) {
    if (klaar) return;
    if (i === lijst[idx].goed) score += 10;
    idx++;
    Speelhal.bezig(score);
    if (idx >= lijst.length) einde(true); else toon();
  }

  function einde(gewonnen) {
    klaar = true;
    clearInterval(timer);
    Speelhal.klaar({ score: score, tijdMs: Date.now() - begintijd, zetten: idx, gewonnen: gewonnen && score >= 30, detail: score + " van " + (lijst.length * 10) + " punten" });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
