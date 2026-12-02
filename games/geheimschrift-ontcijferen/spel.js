// Geheimschrift ontcijferen: Los de boodschap op.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var CIPHER = "ITZ OL CQFRQQU DGGO VTTK";
  var DECODE = {"Q": "A", "W": "B", "E": "C", "R": "D", "T": "E", "Y": "F", "U": "G", "I": "H", "O": "I", "P": "J", "A": "K", "S": "L", "D": "M", "F": "N", "G": "O", "H": "P", "J": "Q", "K": "R", "L": "S", "Z": "T", "X": "U", "C": "V", "V": "W", "B": "X", "N": "Y", "M": "Z"};
  var pogingen = 0, fout = 0, klaar = false;
  var kop = document.createElement("p"); kop.className = "klad";
  kop.textContent = "Ontcijfer de boodschap met de sleutel hieronder.";
  var geheimvak = document.createElement("p"); geheimvak.className = "vraag";
  geheimvak.style.cssText = "font:700 1.4rem monospace;letter-spacing:4px;";
  geheimvak.textContent = CIPHER;
  var tabel = document.createElement("div");
  tabel.style.cssText = "display:grid;grid-template-columns:repeat(7,1fr);gap:4px;max-width:520px;margin:10px auto;font:.85rem monospace;";
  vlak.appendChild(kop); vlak.appendChild(geheimvak); vlak.appendChild(tabel);
  var invoer = document.createElement("input"); invoer.type = "text"; invoer.autocomplete = "off";
  invoer.placeholder = "typ de echte boodschap";
  invoer.style.cssText = "font:700 1rem system-ui;padding:.6rem .9rem;border:1px solid #e6e8f0;border-radius:10px;width:320px;text-align:center;";
  vlak.appendChild(invoer);
  var knop = document.createElement("button"); knop.type = "button"; knop.className = "knopje klein";
  knop.textContent = "Controleer"; knop.style.marginTop = "8px";
  vlak.appendChild(knop);

  function tekenTabel() {
    tabel.innerHTML = "";
    "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").forEach(function (ch) {
      var cel = document.createElement("div");
      cel.style.cssText = "text-align:center;padding:3px;border:1px solid #e6e8f0;border-radius:6px;background:#f7f8fc;";
      cel.textContent = ch + " \u2192 " + DECODE[ch];
      tabel.appendChild(cel);
    });
  }
  function nieuw() {
    pogingen = 0; fout = 0; klaar = false; invoer.value = ""; Speelhal.bezig(0); tekenTabel();
  }
  function norm(s) { return String(s).toUpperCase().replace(/[^A-Z ]/g, "").replace(/\s+/g, " ").trim(); }
  function controleer() {
    if (klaar) return;
    var ruw = norm(invoer.value);
    if (ruw === "") return;
    pogingen++; Speelhal.bezig(pogingen);
    if (ruw === "HET IS VANDAAG MOOI WEER") {
      klaar = true;
      kop.textContent = "Goed! De boodschap is ontcijferd.";
      Speelhal.klaar({ score: Math.max(0, 50 - (pogingen - 1) * 10), zetten: pogingen, gewonnen: true, detail: "in " + pogingen + " pogingen" });
    } else { fout++; kop.textContent = "Nog niet goed. Lees de sleutel nog eens goed en probeer opnieuw."; }
  }
  invoer.addEventListener("keydown", function (e) { if (e.key === "Enter") controleer(); });
  knop.addEventListener("click", controleer);
  window.spelOpnieuw = nieuw; nieuw();
})();
