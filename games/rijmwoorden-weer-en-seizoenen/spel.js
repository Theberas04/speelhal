// Rijmwoorden: weer en seizoenen: Koppel woorden uit het thema weer en seizoenen die op elkaar rijmen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var PAREN = [["ZON", "BRON"], ["MIST", "TWIST"], ["WIND", "KIND"], ["STORM", "WORM"], ["DOOI", "MOOI"], ["REGEN", "ZEGEN"], ["DONDER", "WONDER"], ["BLAD", "PAD"]];
  var links, rechts, gekozen, klaar, score, beginTijd, fout;
  var kop = document.createElement("p"); kop.className = "klad";
  kop.textContent = "Tik een woord en dan het woord dat erop rijmt.";
  var wrap = document.createElement("div");
  wrap.style.cssText = "display:grid;grid-template-columns:1fr 1fr;gap:10px;width:100%;max-width:460px";
  var kolL = document.createElement("div"); kolL.style.cssText = "display:flex;flex-direction:column;gap:8px";
  var kolR = document.createElement("div"); kolR.style.cssText = "display:flex;flex-direction:column;gap:8px";
  wrap.appendChild(kolL); wrap.appendChild(kolR); vlak.appendChild(kop); vlak.appendChild(wrap);

  function schud(a) { for (var j = a.length - 1; j > 0; j--) { var r = Math.floor(Math.random() * (j + 1)); var t = a[j]; a[j] = a[r]; a[r] = t; } return a; }
  function nieuw() {
    klaar = false; gekozen = -1; beginTijd = Date.now(); score = 0; fout = 0;
    PAREN.forEach(function (p) { p.lgedaan = false; p.rgedaan = false; });
    links = schud(PAREN.map(function (x, i) { return i; }));
    rechts = schud(PAREN.map(function (x, i) { return i; }));
    Speelhal.bezig(0); teken();
  }
  function maakKnop(tekst, kant, idx) {
    var b = document.createElement("button"); b.type = "button"; b.className = "knopje klein";
    var gedaan = kant === "l" ? PAREN[idx].lgedaan : PAREN[idx].rgedaan;
    b.style.cssText = "padding:.7rem;font-size:1rem;font-weight:600;" +
      "background:" + (gedaan ? "#dcfce7" : (kant === "l" && gekozen === idx ? "#dbeafe" : "#fff")) + ";" +
      "border-color:" + (gedaan ? "#16a34a" : (kant === "l" && gekozen === idx ? "#2563eb" : "#e6e8f0"));
    b.textContent = tekst;
    if (!gedaan) b.addEventListener("click", function () { klik(kant, idx); });
    return b;
  }
  function teken() {
    kolL.innerHTML = ""; kolR.innerHTML = "";
    links.forEach(function (idx) { kolL.appendChild(maakKnop(PAREN[idx][0], "l", idx)); });
    rechts.forEach(function (idx) { kolR.appendChild(maakKnop(PAREN[idx][1], "r", idx)); });
  }
  function klik(kant, idx) {
    if (klaar) return;
    if (kant === "l") { gekozen = idx; teken(); return; }
    if (gekozen < 0) return;
    if (gekozen === idx) {
      PAREN[idx].lgedaan = true; PAREN[idx].rgedaan = true; gekozen = -1; score += 10;
      Speelhal.bezig(score); teken();
      if (PAREN.every(function (p) { return p.lgedaan; })) einde();
    } else { fout++; score = Math.max(0, score - 3); gekozen = -1; Speelhal.bezig(score); teken(); }
  }
  function einde() {
    klaar = true;
    Speelhal.klaar({ score: score, tijdMs: Date.now() - beginTijd, zetten: fout, gewonnen: true, detail: PAREN.length + " rijmwoorden" });
  }
  window.spelOpnieuw = nieuw; nieuw();
})();
