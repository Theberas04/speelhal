// Puzzel met het touw: reken de lengte uit met het toetsenbord.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var AANTAL = 4, ronde = 0, zetten = 0, goed = 0, klaarVlag = false, invoer = "";
  var vraag = document.createElement("p"); vraag.className = "klad"; vraag.style.fontSize = "1rem";
  var scherm = document.createElement("div");
  scherm.style.cssText = "min-width:120px;text-align:center;font-size:1.6rem;font-weight:700;" +
    "border:1px solid #e6e8f0;border-radius:10px;padding:.3rem .8rem;background:#fff;margin:0 auto;";
  var pad = document.createElement("div");
  pad.style.cssText = "display:grid;grid-template-columns:repeat(3,64px);gap:8px;justify-content:center;margin-top:10px;";
  var telling = document.createElement("p"); telling.className = "klad";
  vlak.appendChild(vraag); vlak.appendChild(scherm); vlak.appendChild(pad); vlak.appendChild(telling);

  var TOUW = [
    ["Een touw wordt in 6 gelijke stukken van 4 meter geknipt. Hoe lang was het touw?", 24],
    ["Twee touwen van 7 en 9 meter worden aan elkaar geknoopt. Hoe lang zijn ze samen?", 16],
    ["Een touw van 40 meter wordt in stukken van 8 meter geknipt. Hoeveel stukken krijg je?", 5],
    ["De helft van een touw is 12 meter. Hoe lang is het hele touw?", 24],
    ["Een touw van 30 meter wordt in 5 gelijke stukken geknipt. Hoe lang is elk stuk?", 6],
    ["Knoop drie touwen van 5, 6 en 7 meter aaneen; knip er 3 meter af. Hoe lang blijft er over?", 15]
  ];

  function schud(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  function nieuweVraag() {
    if (ronde >= AANTAL) { einde(); return; }
    invoer = "";
    scherm.textContent = "_";
    vraag.textContent = TOUW[ronde][0];
    pad.innerHTML = "";
    var toetsen = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "\u232b", "0", "ok"];
    toetsen.forEach(function (t) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje klein"; b.textContent = t === "ok" ? "Klaar" : t;
      b.style.minHeight = "48px"; b.style.fontSize = "1.1rem";
      b.addEventListener("click", function () { druk(t); });
      pad.appendChild(b);
    });
    telling.textContent = "Som " + (ronde + 1) + " van " + AANTAL + " - goed: " + goed + " - missers: " + zetten;
  }

  function druk(t) {
    if (klaarVlag) return;
    if (t === "ok") { controleer(); return; }
    if (t === "\u232b") { invoer = invoer.slice(0, -1); }
    else if (invoer.length < 5) invoer += t;
    scherm.textContent = invoer || "_";
  }

  function controleer() {
    if (!invoer) return;
    if (Number(invoer) === TOUW[ronde][1]) { goed++; } else { zetten++; }
    Speelhal.bezig(goed);
    ronde++;
    if (ronde >= AANTAL) einde(); else nieuweVraag();
  }

  function einde() {
    klaarVlag = true; pad.innerHTML = "";
    scherm.textContent = goed + "/" + AANTAL;
    telling.textContent = "Klaar. Goed: " + goed + " van " + AANTAL + " - missers: " + zetten;
    Speelhal.klaar({ score: goed, zetten: zetten, gewonnen: goed >= 2, detail: goed + " van " + AANTAL + " touwsommen goed" });
  }

  document.addEventListener("keydown", function (e) {
    if (klaarVlag) return;
    if (e.key >= "0" && e.key <= "9") druk(e.key);
    else if (e.key === "Backspace") druk("\u232b");
    else if (e.key === "Enter") druk("ok");
  });

  function nieuw() { ronde = 0; zetten = 0; goed = 0; klaarVlag = false; Speelhal.bezig(0); nieuweVraag(); }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
