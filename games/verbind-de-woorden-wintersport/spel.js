// Verbind de woorden: koppel elk woord aan de juiste omschrijving.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var PAREN = [["SKI", "Een lat onder je voet om mee te glijden."], ["SLEE", "Glijdt van een besneeuwde helling."], ["SCHAATS", "IJzer onder je schoen op het ijs."], ["PISTE", "De uitgezette baan in de sneeuw."], ["SKILIFT", "Brengt je omhoog de berg op."], ["WANTEN", "Houdt je handen warm in de kou."], ["SNOWBOARD", "Een plank waar je op staat in de sneeuw."], ["MUTS", "Zet je op je hoofd tegen de kou."]];
  var links, rechts, gekozen, klaar, beginTijd, zetten;

  var kop = document.createElement("p"); kop.className = "klad";
  kop.textContent = "Tik een woord en dan de juiste omschrijving.";
  var wrap = document.createElement("div");
  wrap.style.cssText = "display:grid;grid-template-columns:1fr 1.4fr;gap:10px;width:100%;max-width:520px";
  var kolL = document.createElement("div"); kolL.style.cssText = "display:flex;flex-direction:column;gap:8px";
  var kolR = document.createElement("div"); kolR.style.cssText = "display:flex;flex-direction:column;gap:8px";
  wrap.appendChild(kolL); wrap.appendChild(kolR);
  vlak.appendChild(kop); vlak.appendChild(wrap);

  function schud(a) { for (var j = a.length - 1; j > 0; j--) { var r = Math.floor(Math.random() * (j + 1)); var t = a[j]; a[j] = a[r]; a[r] = t; } return a; }

  function nieuw() {
    klaar = false; gekozen = -1; beginTijd = Date.now(); zetten = 0;
    PAREN.forEach(function (p) { p.lgedaan = false; p.rgedaan = false; });
    links = schud(PAREN.map(function (x, i) { return i; }));
    rechts = schud(PAREN.map(function (x, i) { return i; }));
    Speelhal.bezig(0);
    teken();
  }
  function maakKnop(tekst, kant, idx) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "knopje klein";
    var gedaan = kant === "l" ? PAREN[idx].lgedaan : PAREN[idx].rgedaan;
    b.style.cssText = "text-align:left;padding:.6rem;font-size:.92rem;" +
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
    zetten++;
    if (gekozen === idx) {
      PAREN[idx].lgedaan = true; PAREN[idx].rgedaan = true;
      gekozen = -1;
      Speelhal.bezig(PAREN.filter(function (p) { return p.lgedaan; }).length);
      teken();
      if (PAREN.every(function (p) { return p.lgedaan; })) einde();
    } else { gekozen = -1; teken(); }
  }
  function einde() {
    klaar = true;
    var ms = Date.now() - beginTijd;
    Speelhal.klaar({ score: Math.max(0, 1000 - Math.round(ms / 1000)), tijdMs: ms, zetten: zetten, gewonnen: true,
      detail: "alle woorden verbonden" });
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();