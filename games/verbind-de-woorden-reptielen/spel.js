// Verbind de woorden Verbind de woorden: reptielen: koppel elk woord aan de juiste omschrijving.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var PAREN = [["slang", "kruipt zonder poten en sist"], ["adder", "een giftige slang uit Nederland"], ["gekko", "klimt met kleefpoten tegen muren"], ["krokodil", "ligt in het water met scherpe tanden"], ["schildpad", "draagt een hard schild op zijn rug"], ["hagedis", "laat zijn staart los als gevaar dreigt"], ["kameleon", "verandert van kleur"], ["leguaan", "grote hagedis met een stekelige rug"], ["python", "wurgt zijn prooi en heeft geen gif"], ["cobra", "zet zijn nek breed uit als hij dreigt"]];
  var links = [], rechts = [], gekozen = -1, gevonden = 0, klaar = false, begintijd = 0;
  var klad = document.createElement("p"); klad.className = "klad";
  var kolommen = document.createElement("div");
  kolommen.style.cssText = "display:flex;gap:14px;flex-wrap:wrap;justify-content:center;";
  var linksvak = document.createElement("div"); linksvak.className = "grid"; linksvak.style.gap = "8px";
  var rechtsvak = document.createElement("div"); rechtsvak.className = "grid"; rechtsvak.style.gap = "8px";
  kolommen.appendChild(linksvak); kolommen.appendChild(rechtsvak);
  vlak.appendChild(klad); vlak.appendChild(kolommen);

  function nieuw() {
    links = PAREN.map(function (p, i) { return { tekst: p[0], paar: i, weg: false }; });
    rechts = PAREN.map(function (p, i) { return { tekst: p[1], paar: i, weg: false }; });
    links.sort(function () { return Math.random() - 0.5; });
    rechts.sort(function () { return Math.random() - 0.5; });
    gekozen = -1; gevonden = 0; klaar = false; begintijd = Date.now();
    Speelhal.bezig(0); teken();
  }
  function knop(item, isLinks) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "knopje klein";
    b.style.cssText = "min-height:46px;max-width:240px;text-align:left;padding:.5rem .7rem;";
    b.textContent = item.weg ? "" : item.tekst;
    if (item.weg) b.style.visibility = "hidden";
    if (isLinks && !item.weg && item.paar === gekozen) b.style.background = "#fde9c9";
    b.addEventListener("click", function () {
      if (klaar || item.weg) return;
      if (isLinks) { gekozen = item.paar; teken(); }
      else if (gekozen >= 0) {
        if (item.paar === gekozen) {
          gevonden++;
          links.forEach(function (l) { if (l.paar === gekozen) l.weg = true; });
          item.weg = true;
          Speelhal.bezig(gevonden * 10);
          gekozen = -1; teken();
          if (gevonden === PAREN.length) einde();
        } else { gekozen = -1; teken(); }
      }
    });
    return b;
  }
  function teken() {
    linksvak.innerHTML = ""; rechtsvak.innerHTML = "";
    links.forEach(function (it) { linksvak.appendChild(knop(it, true)); });
    rechts.forEach(function (it) { rechtsvak.appendChild(knop(it, false)); });
    klad.textContent = "Koppel elk woord aan de juiste omschrijving. Gevonden: " + gevonden + "/" + PAREN.length;
  }
  function einde() {
    klaar = true;
    Speelhal.klaar({ score: PAREN.length * 10, tijdMs: Date.now() - begintijd, zetten: PAREN.length, gewonnen: true, detail: "alle " + PAREN.length + " paren gekoppeld" });
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();