// Brug bouwen: leg een dek over het water en zet op tijd een pijler, anders stort de brug in.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var KOL = 9;
  var dek, pijler, modus, klaar, begin;
  var bord = document.createElement("div");
  bord.style.cssText = "display:flex;flex-direction:column;gap:6px;align-items:center;";
  var knoppen = document.createElement("div");
  knoppen.style.cssText = "display:flex;gap:8px;flex-wrap:wrap;justify-content:center;";
  var meld = document.createElement("p");
  meld.className = "klaar-melding";
  var uitleg = document.createElement("p");
  uitleg.className = "klad";
  vlak.appendChild(knoppen); vlak.appendChild(bord); vlak.appendChild(meld); vlak.appendChild(uitleg);
  var modusKnop;

  function maakModusKnop() {
    knoppen.innerHTML = "";
    [["Dek leggen", "dek"], ["Pijler zetten", "pijler"]].forEach(function (paar) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje klein"; b.textContent = paar[0];
      b.addEventListener("click", function () { modus = paar[1]; markeerModus(); });
      knoppen.appendChild(b);
      if (paar[1] === "dek") modusKnop = b;
    });
    var rij = document.createElement("button");
    rij.type = "button"; rij.className = "knopje klein"; rij.textContent = "Laat auto rijden";
    rij.addEventListener("click", rijden);
    knoppen.appendChild(rij);
  }

  function markeerModus() { uitleg.textContent = modus === "dek" ? "Tik een vak aan om een dekplank te leggen." : "Tik een vak aan om er een pijler onder te zetten."; }

  function nieuw() {
    klaar = false; modus = "dek"; dek = {}; pijler = {}; begin = Date.now();
    maakModusKnop(); markeerModus();
    meld.textContent = "";
    Speelhal.bezig(0);
    teken();
  }

  function klik(c) {
    if (klaar) return;
    if (modus === "dek") { if (dek[c]) delete dek[c]; else dek[c] = true; }
    else { if (pijler[c]) delete pijler[c]; else pijler[c] = true; }
    teken();
  }

  function rijden() {
    if (klaar) return;
    var doorlopend = true;
    for (var c = 1; c < KOL; c++) if (!dek[c]) doorlopend = false;
    if (!doorlopend) { meld.textContent = "Het dek is nog niet overal doorgetrokken."; return; }
    // pijler binnen 2 vakken van elk dekvak?
    for (var c2 = 1; c2 < KOL; c2++) {
      var gesteund = false;
      for (var d = -2; d <= 2; d++) if (pijler[c2 + d]) gesteund = true;
      if (!gesteund) { klaar = true; meld.textContent = "De brug zakte door bij vak " + c2 + ": te ver van een pijler."; Speelhal.klaar({ score: 0, tijdMs: Date.now() - begin, gewonnen: false, detail: "brug stortte in" }); return; }
    }
    klaar = true;
    var gebruikt = Object.keys(dek).length + Object.keys(pijler).length;
    meld.textContent = "De auto reed over!";
    Speelhal.klaar({ score: Math.max(0, 500 - gebruikt * 15), tijdMs: Date.now() - begin, gewonnen: true, detail: "auto over de brug met " + Object.keys(pijler).length + " pijlers" });
  }

  function teken() {
    bord.innerHTML = "";
    var dekRij = document.createElement("div");
    dekRij.style.cssText = "display:flex;gap:3px;";
    for (var c = 0; c < KOL; c++) {
      var v = document.createElement("div");
      v.style.cssText = "width:36px;height:34px;border-radius:6px;cursor:pointer;display:grid;place-items:center;" +
        "background:" + (dek[c] ? "#a97c45" : "#93c5fd") + ";border:2px solid " + (dek[c] ? "#8a6636" : "#60a5fa") + ";";
      (function (cc) { v.addEventListener("click", function () { klik(cc); }); })(c);
      dekRij.appendChild(v);
    }
    var pijlerRij = document.createElement("div");
    pijlerRij.style.cssText = "display:flex;gap:3px;";
    for (var c2 = 0; c2 < KOL; c2++) {
      var p = document.createElement("div");
      p.style.cssText = "width:36px;height:40px;border-radius:6px;cursor:pointer;background:" + (pijler[c2] ? "#4b5563" : "#e2e8f0") + ";";
      (function (cc) { p.addEventListener("click", function () { klik(cc); }); })(c2);
      pijlerRij.appendChild(p);
    }
    bord.appendChild(dekRij); bord.appendChild(pijlerRij);
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
