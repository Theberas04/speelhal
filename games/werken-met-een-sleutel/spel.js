// Werken met een sleutel: Lees de boodschap met het juiste alfabet.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var CIPHER = "KL GVU ZJOPQUA CLSK";
  var DOEL = "DE ZON SCHIJNT VELD";
  var shift = 0, wijzigingen = 0, fout = 0, klaar = false;
  var kop = document.createElement("p"); kop.className = "klad";
  kop.textContent = "De boodschap is met een geheime sleutel verschoven. Draai aan de sleutel tot het weer leesbaar is.";
  var codevak = document.createElement("p"); codevak.className = "vraag"; codevak.style.cssText = "font:700 1.3rem monospace;letter-spacing:3px;";
  codevak.textContent = CIPHER;
  var leesvak = document.createElement("p"); leesvak.className = "vraag"; leesvak.style.cssText = "font:700 1.3rem monospace;letter-spacing:3px;color:#2563eb;min-height:1.6rem;";
  vlak.appendChild(kop); vlak.appendChild(codevak); vlak.appendChild(leesvak);
  var rij = document.createElement("div"); rij.style.cssText = "display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:10px;";
  vlak.appendChild(rij);

  function decodeer(k) {
    return CIPHER.split("").map(function (ch) {
      var c = ch.charCodeAt(0);
      if (c >= 65 && c <= 90) return String.fromCharCode(((c - 65 - k + 2600) % 26) + 65);
      return ch;
    }).join("");
  }
  function knop(tekst, fn) { var b = document.createElement("button"); b.type = "button"; b.className = "knopje"; b.textContent = tekst; b.style.height = "44px"; b.addEventListener("click", fn); return b; }
  function teken() {
    leesvak.textContent = decodeer(shift);
    rij.innerHTML = "";
    rij.appendChild(knop("sleutel -1", function () { shift = (shift + 25) % 26; wijzigingen++; Speelhal.bezig(wijzigingen); teken(); }));
    rij.appendChild(knop("sleutel +1", function () { shift = (shift + 1) % 26; wijzigingen++; Speelhal.bezig(wijzigingen); teken(); }));
    var b = knop("Dit lees ik", proef); rij.appendChild(b);
  }
  function proef() {
    if (klaar) return;
    if (decodeer(shift) === DOEL) {
      klaar = true;
      kop.textContent = "Goed! De sleutel was " + shift + ".";
      Speelhal.klaar({ score: Math.max(0, 50 - wijzigingen), zetten: wijzigingen, gewonnen: true, detail: "sleutel " + shift + " in " + wijzigingen + " draaien" });
    } else { fout++; kop.textContent = "Dat leest nog niet goed. Blijf draaien aan de sleutel."; }
  }
  function nieuw() { shift = 0; wijzigingen = 0; fout = 0; klaar = false; Speelhal.bezig(0); teken(); }
  window.spelOpnieuw = nieuw; nieuw();
})();
