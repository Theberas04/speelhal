// Mastermind: raad de kleurencode in tien beurten.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var KLEUREN = ["#ef5350", "#4a90e2", "#34c37a", "#f7c948", "#a855f7", "#f97316"];
  var LENGTE = 4, BEURTEN = 10;
  var code, gok, beurt, klaar;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:6px;align-items:center";
  vlak.appendChild(scherm);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  function rij(inhoud, puntjes) {
    var div = document.createElement("div");
    div.style.cssText = "display:flex;gap:6px;align-items:center";
    inhoud.forEach(function (kleur) {
      var bol = document.createElement("span");
      bol.style.cssText = "width:30px;height:30px;border-radius:50%;display:inline-block;background:" + (kleur || "#eef1f9") +
        ";border:1px solid #d8dced";
      div.appendChild(bol);
    });
    if (puntjes) {
      var t = document.createElement("span");
      t.style.cssText = "margin-left:8px;font-family:monospace;letter-spacing:1px";
      t.textContent = puntjes;
      div.appendChild(t);
    }
    return div;
  }

  function nieuw() {
    code = [];
    for (var i = 0; i < LENGTE; i++) code.push(KLEUREN[Math.floor(Math.random() * KLEUREN.length)]);
    gok = []; beurt = 0; klaar = false;
    klad.textContent = "Kies vier kleuren en druk op Raden. Je hebt " + BEURTEN + " beurten.";
    Speelhal.bezig(0);
    teken();
  }

  function teken(geschiedenis) {
    scherm.innerHTML = "";
    (geschiedenis || []).forEach(function (r) { scherm.appendChild(rij(r.gok, r.puntjes)); });
    if (klaar) return;
    var keuze = rij(gok, "");
    KLEUREN.forEach(function (kleur) {
      var knop = document.createElement("button");
      knop.type = "button";
      knop.className = "knopje";
      knop.style.cssText = "width:30px;height:30px;border-radius:50%;background:" + kleur + ";border:1px solid #d8dced;aspect-ratio:auto";
      knop.addEventListener("click", function () {
        if (gok.length < LENGTE) { gok.push(kleur); teken(geschiedenis); }
      });
      keuze.appendChild(knop);
    });
    var raad = document.createElement("button");
    raad.className = "knopje klein";
    raad.textContent = "Raden";
    raad.addEventListener("click", function () { raadBeurt(geschiedenis); });
    keuze.appendChild(raad);
    var wis = document.createElement("button");
    wis.className = "knopje klein";
    wis.textContent = "Wissen";
    wis.addEventListener("click", function () { gok = []; teken(geschiedenis); });
    keuze.appendChild(wis);
    scherm.appendChild(keuze);
  }

  function raadBeurt(geschiedenis) {
    if (klaar || gok.length !== LENGTE) return;
    geschiedenis = geschiedenis || [];
    beurt++;
    var goed = 0, half = 0, restCode = [], restGok = [];
    for (var i = 0; i < LENGTE; i++) {
      if (gok[i] === code[i]) goed++;
      else { restCode.push(code[i]); restGok.push(gok[i]); }
    }
    restGok.forEach(function (kleur) {
      var i = restCode.indexOf(kleur);
      if (i >= 0) { half++; restCode.splice(i, 1); }
    });
    geschiedenis.push({ gok: gok.slice(), puntjes: "\u25CF".repeat(goed) + "\u25CB".repeat(half) });
    var geraden = goed === LENGTE;
    var op = beurt >= BEURTEN;
    gok = [];
    if (geraden || op) {
      klaar = true;
      klad.textContent = geraden ? "Geraden in " + beurt + " beurten!" : "Op. De code was " + code.map(function (k) { return KLEUREN.indexOf(k) + 1; }).join("-") + ".";
      teken(geschiedenis);
      Speelhal.klaar({ score: geraden ? (BEURTEN - beurt + 1) * 10 : 0, zetten: beurt, gewonnen: geraden,
        detail: geraden ? "in " + beurt + " beurten" : "niet geraden" });
      return;
    }
    teken(geschiedenis);
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
