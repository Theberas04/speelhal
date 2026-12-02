// Quiz: planten. Tien meerkeuzevragen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var VRAGEN = [["Wat heeft een plant nodig om te groeien?", "water en licht", ["alleen donker", "alleen zand"]], ["Welk deel zit meestal onder de grond?", "de wortel", ["de bloem", "het blad"]], ["Waar groeit een plant uit?", "uit een zaadje", ["uit een steen", "uit water"]], ["Wat doen bijen bij bloemen?", "stuifmeel overbrengen", ["bladeren eten", "wortels water geven"]], ["Welk dier eet graag blad?", "een slak", ["een haai", "een arend"]], ["Wat gebeurt er in de herfst met veel bomen?", "de bladeren vallen af", ["ze gaan bloeien", "ze krijgen geen stam"]], ["Hoe heet het groene spul in een blad?", "bladgroen", ["zand", "hout"]], ["Welke plant heeft doorns?", "de roos", ["de tulp", "de madelief"]], ["Wat heb je nodig om te zaaien?", "aarde en water", ["een schaar", "een lamp"]], ["Wat is een boom?", "een grote plant met een stam", ["een dier", "een soort steen"]]];
  var nr = 0, goed = 0, klaar = false, bezig = false, begin = Date.now();
  var vraag = document.createElement("p"); vraag.style.cssText = "font-size:1.15rem;font-weight:700;text-align:center;";
  var bord = document.createElement("div"); bord.className = "grid"; bord.style.cssText = "grid-template-columns:1fr;gap:10px;max-width:460px;width:100%;margin:0 auto;";
  var melding = document.createElement("p"); melding.className = "klad";
  vlak.appendChild(vraag); vlak.appendChild(bord); vlak.appendChild(melding);

  var VOLGORDE = [];
  for (var i = 0; i < VRAGEN.length; i++) VOLGORDE.push(i);

  function volgende() {
    var v = VRAGEN[VOLGORDE[nr]];
    vraag.textContent = (nr + 1) + ". " + v[0];
    var opties = [v[1]].concat(v[2]).sort(function () { return Math.random() - 0.5; });
    bord.innerHTML = "";
    opties.forEach(function (w) {
      var b = document.createElement("button"); b.type = "button"; b.className = "knopje";
      b.style.cssText = "aspect-ratio:auto;padding:14px 16px;font-size:1rem;text-align:left;";
      b.textContent = w;
      b.addEventListener("click", function () { antwoord(w, v[1]); });
      bord.appendChild(b);
    });
  }
  function antwoord(g, juist) {
    if (klaar || bezig) return;
    bezig = true;
    if (g === juist) { goed++; melding.textContent = "Goed!"; } else { melding.textContent = "Helaas, het is: " + juist + "."; }
    nr++; Speelhal.bezig(goed);
    setTimeout(function () { bezig = false; if (nr >= VRAGEN.length) { einde(); return; } volgende(); }, 700);
  }
  function einde() { klaar = true; Speelhal.klaar({ score: goed, tijdMs: Date.now() - begin, zetten: nr, gewonnen: goed >= 6, detail: goed + " van " + VRAGEN.length + " goed" }); }
  function nieuw() { nr = 0; goed = 0; klaar = false; bezig = false; begin = Date.now(); Speelhal.bezig(0); melding.textContent = ""; volgende(); }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
