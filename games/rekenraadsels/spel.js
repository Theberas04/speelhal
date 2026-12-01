// Rekenraadsels: reken het antwoord uit.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var RONDES = 6;
  var ronde = 0, score = 0, afgelopen = false;

  var vraagVak = document.createElement("p");
  vraagVak.style.cssText = "max-width:640px;text-align:center;font-size:1.05rem;line-height:1.45;margin:0;";
  vlak.appendChild(vraagVak);

  var regel = document.createElement("p");
  regel.className = "klad";
  vlak.appendChild(regel);

  var optiesVak = document.createElement("div");
  optiesVak.className = "grid";
  optiesVak.style.gridTemplateColumns = "repeat(2, 230px)";
  optiesVak.style.gap = "8px";
  optiesVak.style.justifyContent = "center";
  vlak.appendChild(optiesVak);

  function schud(l) {
    for (var i = l.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = l[i]; l[i] = l[j]; l[j] = t; }
    return l;
  }

  function maak() {     function numOpties(a) {
      var o = [a];
      while (o.length < 4) { var k = a + (Math.floor(Math.random() * 11) - 5); if (k !== a && o.indexOf(k) < 0 && k >= 0) o.push(k); }
      return schud(o);
    }
    var soort = Math.floor(Math.random() * 3);
    var ans, vraag;
    if (soort === 0) {
      var x = 2 + Math.floor(Math.random() * 8), y = 2 + Math.floor(Math.random() * 6), z = 2 + Math.floor(Math.random() * 5);
      ans = x * y * z;
      vraag = x + " kippen leggen elk " + y + " eieren per dag. Hoeveel eieren leggen ze samen in " + z + " dagen?";
    } else if (soort === 1) {
      var prijs = 2 + Math.floor(Math.random() * 9), aantal = 3 + Math.floor(Math.random() * 8);
      ans = prijs * aantal;
      vraag = "Een schrift kost " + prijs + " euro. Hoeveel kosten " + aantal + " schriften?";
    } else {
      var per = 2 + Math.floor(Math.random() * 6), kind = 2 + Math.floor(Math.random() * 5);
      ans = per * kind;
      vraag = per * kind + " snoepjes worden eerlijk verdeeld over " + kind + " kinderen. Hoeveel krijgt ieder kind?";
    }
    return { vraag: vraag, opties: numOpties(ans), antwoord: ans }; }

  function nieuw() { ronde = 0; score = 0; afgelopen = false; Speelhal.bezig(0); volgende(); }

  function volgende() {
    if (ronde >= RONDES) {
      afgelopen = true;
      Speelhal.klaar({ score: score, tijdMs: null, gewonnen: true, detail: score + " van " + (RONDES * 10) + " punten" });
      vraagVak.textContent = "Klaar: " + score + " punten.";
      regel.textContent = "";
      optiesVak.innerHTML = "";
      return;
    }
    var v = maak();
    vraagVak.textContent = v.vraag;
    regel.textContent = "Vraag " + (ronde + 1) + " van " + RONDES + ".";
    optiesVak.innerHTML = "";
    v.opties.forEach(function (o) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "knopje klein";
      b.textContent = String(o);
      b.addEventListener("click", function () { kies(o, v.antwoord); });
      optiesVak.appendChild(b);
    });
  }

  function kies(o, goed) {
    if (afgelopen) return;
    if (String(o) === String(goed)) { score += 10; Speelhal.bezig(score); }
    ronde += 1;
    volgende();
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
