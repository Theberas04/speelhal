// Bordspel: steden bouwen. Jij tegen de computer; wie is het eerst aan het eind?
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var VAKKEN = 21, SPECIAL = {3: 3, 7: -3, 11: 4, 15: -4, 18: 2};
  var pos = { speler: 0, computer: 0 }, worpen = 0, klaar = false, begin = Date.now();
  var track = document.createElement("div");
  track.className = "grid";
  track.style.cssText = "grid-template-columns:repeat(6,1fr);gap:4px;max-width:520px;width:100%;margin:0 auto;";
  var knop = document.createElement("button"); knop.type = "button"; knop.className = "knopje";
  knop.textContent = "Gooi de dobbelsteen";
  knop.style.cssText = "aspect-ratio:auto;padding:16px 24px;font-size:1.1rem;margin:6px auto;";
  var melding = document.createElement("p"); melding.className = "klad";
  vlak.appendChild(track); vlak.appendChild(knop); vlak.appendChild(melding);

  function vak(i) { return Math.max(0, Math.min(VAKKEN - 1, i + (SPECIAL[i] || 0))); }
  function verplaats(wie, ogen) { pos[wie] = vak(Math.min(VAKKEN - 1, pos[wie] + ogen)); }

  function teken() {
    track.innerHTML = "";
    for (var i = 0; i < VAKKEN; i++) {
      var t = document.createElement("div");
      var extra = SPECIAL[i] ? (SPECIAL[i] > 0 ? " +" : " \u2212") : "";
      var mark = "";
      if (pos.speler === i) mark += " \u25cf";
      if (pos.computer === i) mark += " \u25a0";
      t.style.cssText = "min-height:44px;border-radius:8px;display:flex;align-items:center;justify-content:center;" +
        "font-size:0.78rem;font-weight:700;border:1px solid #e6e8f0;" +
        "background:" + (i === VAKKEN - 1 ? "#fde68a" : (SPECIAL[i] ? "#e8f0fe" : "#fff")) + ";";
      t.textContent = (i + 1) + extra + mark;
      track.appendChild(t);
    }
    melding.textContent = "Jij op vak " + (pos.speler + 1) + ", de computer op vak " + (pos.computer + 1) + ".";
  }
  function beurtSpeler() {
    if (klaar) return;
    worpen++;
    if (worpen > 300) return einde(pos.speler >= pos.computer, "te lang geduurd");
    verplaats("speler", 1 + Math.floor(Math.random() * 6));
    teken(); Speelhal.bezig(pos.speler + 1);
    if (pos.speler >= VAKKEN - 1) return einde(true, "jij was het eerst aan het eind");
    knop.disabled = true;
    setTimeout(function () { beurtComputer(); if (!klaar) knop.disabled = false; }, 650);
  }
  function beurtComputer() {
    if (klaar) return;
    verplaats("computer", 1 + Math.floor(Math.random() * 6));
    teken();
    if (pos.computer >= VAKKEN - 1) einde(false, "de computer was eerder");
  }
  function einde(gewonnen, detail) {
    if (klaar) return;
    klaar = true;
    melding.textContent = gewonnen ? "Gewonnen!" : "Helaas, de computer won.";
    Speelhal.klaar({ score: gewonnen ? 1 : 0, tijdMs: Date.now() - begin, zetten: worpen, gewonnen: gewonnen, detail: detail });
  }
  knop.addEventListener("click", beurtSpeler);
  function nieuw() {
    pos.speler = 0; pos.computer = 0; worpen = 0; klaar = false; knop.disabled = false; begin = Date.now();
    Speelhal.bezig(0); melding.textContent = ""; teken();
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
