// Awele (Oware): de echte Afrikaanse mancala. Je zaait tegen de klok in en
// oogst wanneer je laatste zaadje bij de tegenstander op een put met 2 of 3
// zaadjes valt; daarna oogst je ook de putten daarachter zolang die 2 of 3
// hebben. Je mag nooit de tegenstander helemaal kaal oogsten als dat te
// vermijden is. Wie het meest oogst, wint.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var vak, buit, klaar, beurt, begin, zetten, gekozenPit;
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(6, 54px)"; rooster.style.gap = "4px";
  vlak.appendChild(rooster);
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);

  function kant(p) { return p < 6 ? 1 : 2; }
  function eigenPitten(kleur) { return kleur === 1 ? [0, 1, 2, 3, 4, 5] : [6, 7, 8, 9, 10, 11]; }
  function totaal(b, kleur) { return eigenPitten(kleur).reduce(function (n, p) { return n + b[p]; }, 0); }

  function zaai(b, pit, kleur) {
    var hand = b[pit], i = pit, skip = kleur === 1 ? -1 : -1;  // bij oware geen eigen put om te skippen
    b[pit] = 0;
    while (hand > 0) { i = (i + 1) % 12; b[i]++; hand--; }
    return i;
  }
  function oogst(b, last, kleur) {
    var tegen = kleur === 1 ? 2 : 1, som = 0;
    while (kant(last) === tegen && (b[last] === 2 || b[last] === 3)) { som += b[last]; b[last] = 0; last = (last + 11) % 12; }
    return som;
  }
  // Proef een zet; geeft {bord, winst} zonder de stelling te wijzigen.
  function proef(b, pit, kleur) {
    var k = b.slice();
    var last = zaai(k, pit, kleur);
    var w = 0;
    if (kant(last) === (kleur === 1 ? 2 : 1)) w = oogst(k, last, kleur);
    return { bord: k, winst: w };
  }
  // Legale zetten: zaaien mag, maar een zet die de tegenstander helemaal kaal
  // oogst is verboden zolang er een andere zet is.
  function legaleZetten(b, kleur) {
    var pits = eigenPitten(kleur).filter(function (p) { return b[p] > 0; });
    var met = pits.map(function (p) { return { pit: p, proef: proef(b, p, kleur) }; });
    var vriendelijk = met.filter(function (m) { return totaal(m.proef.bord, kleur === 1 ? 2 : 1) > 0; });
    return (vriendelijk.length ? vriendelijk : met).map(function (m) { return m.pit; });
  }

  function nieuw() {
    vak = new Array(12).fill(4); buit = [0, 0];
    klaar = false; beurt = 1; begin = Date.now(); zetten = 0; gekozenPit = -1;
    klad.textContent = "Klik een van jouw putten (onder) om te zaaien. Laat het laatste zaadje op 2 of 3 vallen bij de tegenstander.";
    Speelhal.bezig(0); teken();
  }
  function afsluiten(tekst) {
    klaar = true;
    Speelhal.klaar({ score: buit[0], zetten: zetten, gewonnen: buit[0] > buit[1], tijdMs: Date.now() - begin,
      detail: (tekst || "") + " Jij " + buit[0] + ", computer " + buit[1] + "." });
  }
  function zet(pit, kleur) {
    var k = proef(vak, pit, kleur);
    vak = k.bord; buit[kleur === 1 ? 0 : 1] += k.winst;
    zetten++;
    teken();
    return k.winst;
  }
  function beurtKlaar(kleur) {
    if (totaal(vak, kleur === 1 ? 2 : 1) === 0) { afsluiten("Klaar: de overkant is leeg."); return true; }
    if (!legaleZetten(vak, kleur === 1 ? 2 : 1).length) {
      // tegenstander kan niet meer: alle overgebleven zaadjes naar de tegenstander
      var over = eigenPitten(kleur === 1 ? 2 : 1).reduce(function (n, p) { return n + vak[p]; }, 0);
      eigenPitten(kleur === 1 ? 2 : 1).forEach(function (p) { vak[p] = 0; });
      buit[kleur === 1 ? 1 : 0] += over;
      afsluiten("Klaar: de tegenstander kon niet meer.");
      return true;
    }
    return false;
  }
  function klik(i) {
    if (klaar || beurt !== 1 || i > 5 || !vak[i]) return;
    if (legaleZetten(vak, 1).indexOf(i) < 0) { klad.textContent = "Die zet zou de tegenstander helemaal kaal oogsten; kies een andere put."; return; }
    zet(i, 1);
    if (beurtKlaar(1)) return;
    beurt = 2; setTimeout(comp, 320);
  }
  function comp() {
    if (klaar || beurt !== 2) return;
    var opties = legaleZetten(vak, 2);
    if (!opties.length) return afsluiten("Klaar.");
    var beste = opties[0], waarde = -1;
    opties.forEach(function (p) { var w = proef(vak, p, 2).winst + Math.random(); if (w > waarde) { waarde = w; beste = p; } });
    zet(beste, 2);
    if (beurtKlaar(2)) return;
    beurt = 1; teken();
  }
  function teken() {
    rooster.innerHTML = "";
    var orde = [11, 10, 9, 8, 7, 6, 0, 1, 2, 3, 4, 5];
    orde.forEach(function (i) {
      var knop = document.createElement("button"); knop.type = "button"; knop.className = "knopje";
      knop.style.cssText = "width:54px;height:54px;border-radius:12px;background:" + (i < 6 ? "#dbe6ff" : "#f4d9d9") + ";color:#1b1f2a;font-weight:700;font-size:1rem;";
      knop.textContent = vak[i];
      if (beurt === 1 && legaleZetten(vak, 1).indexOf(i) >= 0) knop.style.outline = "2px solid #2563eb";
      (function (index) { knop.addEventListener("click", function () { klik(index); }); })(i);
      rooster.appendChild(knop);
    });
    klad.textContent = "Jouw oogst: " + buit[0] + ". Computer: " + buit[1] + ".";
  }

  window.__regels = { proef: proef, legaleZetten: legaleZetten, oogst: oogst, zaai: zaai, kant: kant,
    totaal: totaal, eigenPitten: eigenPitten, start: function () { return { vak: new Array(12).fill(4), buit: [0, 0] }; } };
  window.spelOpnieuw = nieuw;
  nieuw();
})();
