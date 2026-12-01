// Wie liegt er? Vind de joker onder vier vrienden.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var RONDES = 5;
  var ronde = 0, goed = 0, zetten = 0, afgelopen = false;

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

  function maak() {     var TABEL = [
      [[1, 0, 0, 0], 0], [[1, 0, 1, 1], 1], [[1, 2, 1, 1], 1],
      [[2, 0, 0, 0], 0], [[2, 2, 0, 2], 2], [[2, 2, 1, 2], 2]
    ];
    var NAMEN = ["Aya", "Ben", "Cleo", "Daan", "Eva", "Finn"];
    var p = TABEL[Math.floor(Math.random() * TABEL.length)];
    var namen = schud(NAMEN.slice()).slice(0, 4);
    var tekst = namen.map(function (n, i) { return n + " zegt: \"" + namen[p[0][i]] + " jokt.\""; }).join("   ");
    var vraag = "Vier vrienden: precies één jokt altijd, de rest spreekt altijd de waarheid. " + tekst + "  Wie jokt er?";
    return { vraag: vraag, opties: schud(namen.slice()), antwoord: namen[p[1]] }; }

  function nieuw() { ronde = 0; goed = 0; zetten = 0; afgelopen = false; Speelhal.bezig(0); volgende(); }

  function volgende() {
    if (ronde >= RONDES) {
      afgelopen = true;
      Speelhal.klaar({ score: goed * 10, tijdMs: null, zetten: zetten, gewonnen: true,
        detail: goed + " goed, " + zetten + " fout" });
      vraagVak.textContent = "Klaar: " + goed + " goed, " + zetten + " fout.";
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

  function kies(o, juist) {
    if (afgelopen) return;
    if (String(o) === String(juist)) { goed += 1; } else { zetten += 1; }
    Speelhal.bezig(goed * 10);
    ronde += 1;
    volgende();
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
