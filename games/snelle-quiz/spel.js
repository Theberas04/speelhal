// Snelle quiz: kies zo snel als je kunt het juiste antwoord.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var AANTAL = 10, PER_VRAAG = 8;
  var lijst, idx, score, klaar, paneel, meld, klokVak, resterend, begintijd, timer;

  function maakVraag() {
    var soort = Math.floor(Math.random() * 3);
    if (soort === 0) {
      var a = 2 + Math.floor(Math.random() * 9), b = 2 + Math.floor(Math.random() * 9);
      var fout = [a * b + a, a * b - b, a * b + 2, a * b - 1].filter(function (v) { return v !== a * b; });
      return { v: "Hoeveel is " + a + " x " + b + "?", goed: a * b, fout: fout.slice(0, 3) };
    }
    if (soort === 1) {
      var x = 5 + Math.floor(Math.random() * 20), y = 1 + Math.floor(Math.random() * 9);
      return { v: "Hoeveel is " + x + " + " + y + "?", goed: x + y, fout: [x + y + 1, x + y - 2, x + y + 10] };
    }
    var woorden = [["hond", "dier"], ["fiets", "voertuig"], ["brood", "eten"], ["roos", "bloem"], ["beuk", "boom"]];
    var w = woorden[Math.floor(Math.random() * woorden.length)];
    var alle = ["dier", "voertuig", "eten", "bloem", "boom"].filter(function (k) { return k !== w[1]; });
    return { v: "Wat is een " + w[0] + "?", goed: w[1], fout: [alle[0], alle[1], alle[2]] };
  }

  function nieuw() {
    vlak.innerHTML = "";
    klaar = false; score = 0; idx = 0; begintijd = Date.now();
    if (timer) clearInterval(timer);
    lijst = [];
    for (var i = 0; i < AANTAL; i++) lijst.push(maakVraag());
    klokVak = document.createElement("p");
    klokVak.className = "klad";
    vlak.appendChild(klokVak);
    paneel = document.createElement("div");
    vlak.appendChild(paneel);
    meld = document.createElement("p");
    meld.className = "klad";
    vlak.appendChild(meld);
    Speelhal.bezig(0);
    toon();
  }

  function opties(vraag) {
    var opties = [vraag.goed].concat(vraag.fout);
    for (var i = opties.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = opties[i]; opties[i] = opties[j]; opties[j] = t; }
    return opties;
  }

  function toon() {
    if (klaar) return;
    if (timer) clearInterval(timer);
    resterend = PER_VRAAG;
    klokVak.textContent = "Vraag " + (idx + 1) + " van " + AANTAL + "   tijd: " + resterend + " s";
    paneel.innerHTML = "";
    var vraag = lijst[idx];
    var kop = document.createElement("p");
    kop.style.fontWeight = "600"; kop.style.fontSize = "1.15rem";
    kop.textContent = vraag.v;
    paneel.appendChild(kop);
    var rij = document.createElement("div");
    rij.style.display = "flex"; rij.style.gap = "8px"; rij.style.flexWrap = "wrap"; rij.style.marginTop = "10px";
    opties(vraag).forEach(function (antwoord) {
      var knop = document.createElement("button");
      knop.className = "knopje klein";
      knop.textContent = String(antwoord);
      knop.addEventListener("click", function () {
        if (klaar) return;
        if (antwoord === vraag.goed) score += 10 + resterend * 2;
        Speelhal.bezig(score);
        idx++;
        if (idx >= AANTAL) einde(); else toon();
      });
      rij.appendChild(knop);
    });
    paneel.appendChild(rij);
    timer = setInterval(function () {
      if (klaar) return;
      resterend--;
      klokVak.textContent = "Vraag " + (idx + 1) + " van " + AANTAL + "   tijd: " + resterend + " s";
      if (resterend <= 0) { idx++; if (idx >= AANTAL) einde(); else toon(); }
    }, 1000);
  }

  function einde() {
    klaar = true;
    if (timer) clearInterval(timer);
    Speelhal.klaar({ score: score, tijdMs: Date.now() - begintijd, zetten: AANTAL, gewonnen: score >= 100, detail: score + " punten" });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
