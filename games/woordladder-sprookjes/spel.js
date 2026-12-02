// Woordladder: verander steeds een letter tot je het doelwoord hebt.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var STARTW = "LAST", DOEL = "RIJK", BK = ["BANK", "BAND", "BOND", "BONT", "MOND", "MUNT", "WIND", "WAND", "LAND", "HAND", "ZAND", "LIJN", "RIJN", "ZIJN", "WIJN", "WIJD", "WILD", "VELD", "GELD", "KUST", "KOST", "POST", "PONT", "PINT", "PUNT", "PAND", "KAST", "LAST", "LUST", "LIST", "REST", "BEST", "BEET", "BOET", "BOOT", "MAST", "MIST", "MOST", "ROST", "TROS", "REIS", "REIK", "RIJK", "ZIJK", "ZEEK", "ZEEF", "ZEIL", "ZEUR", "HEKS", "HELP", "HULP", "BOLK", "BALK", "BAL", "KOLF", "WOLF", "WOUD", "WOUT", "DOUT", "DORT"];
  var huidig, stap, padWoorden, klaar, begintijd, gekozenI;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:10px;align-items:center;max-width:560px";
  vlak.appendChild(scherm);
  var kop = document.createElement("p");
  kop.className = "klad";
  var vak = document.createElement("div");
  vak.style.cssText = "display:flex;gap:6px;font:700 1.7rem system-ui;letter-spacing:.2rem";
  var alfa = document.createElement("div");
  alfa.className = "grid";
  alfa.style.gridTemplateColumns = "repeat(7, 40px)";
  alfa.style.gap = "5px";
  var klad = document.createElement("p");
  klad.className = "klad";
  scherm.appendChild(kop); scherm.appendChild(vak); scherm.appendChild(alfa); scherm.appendChild(klad);
  var ALFA = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

  function nieuw() {
    huidig = STARTW; padWoorden = [STARTW]; stap = 0; klaar = false;
    begintijd = Date.now(); gekozenI = -1;
    Speelhal.bezig(0);
    tekenAlfa(); teken();
  }

  function kiesI(i) { gekozenI = i; teken(); }

  function probeer(l) {
    if (klaar || gekozenI < 0) return;
    var arr = huidig.split("");
    arr[gekozenI] = l;
    var nieuwWoord = arr.join("");
    if (nieuwWoord === huidig) return;
    var geldig = BK.indexOf(nieuwWoord) >= 0 && padWoorden.indexOf(nieuwWoord) < 0;
    if (!geldig) { klad.textContent = "'" + nieuwWoord + "' bestaat niet hier."; return; }
    huidig = nieuwWoord; padWoorden.push(huidig); stap++; gekozenI = -1;
    Speelhal.bezig(stap * 10);
    teken();
    if (huidig === DOEL) einde();
  }

  function einde() {
    klaar = true;
    var ms = Date.now() - begintijd;
    Speelhal.klaar({ score: Math.max(0, 500 - stap * 20), tijdMs: ms, zetten: stap,
      gewonnen: true, detail: "in " + stap + " stappen van " + STARTW + " naar " + DOEL });
  }

  function tekenAlfa() {
    alfa.innerHTML = "";
    ALFA.forEach(function (l) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje klein"; b.textContent = l;
      b.addEventListener("click", function () { probeer(l); });
      alfa.appendChild(b);
    });
  }

  function teken() {
    kop.textContent = "Van " + STARTW + " naar " + DOEL + " — kies een letter en verander hem.";
    vak.innerHTML = "";
    huidig.split("").forEach(function (ch, i) {
      var s = document.createElement("span");
      s.textContent = ch;
      s.style.cssText = "padding:.2rem .5rem;border-radius:7px;cursor:pointer;border:2px solid transparent;background:" +
        (i === gekozenI ? "#dbeafe" : "#f7f8fc") + ";";
      if (i === gekozenI) s.style.borderColor = "#2563eb";
      (function (k) { s.addEventListener("click", function () { kiesI(k); }); })(i);
      vak.appendChild(s);
    });
    klad.textContent = padWoorden.length > 1 ? "Pad: " + padWoorden.join(" → ") : "Kies eerst een letter.";
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();