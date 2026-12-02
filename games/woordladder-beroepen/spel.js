// Woordladder: verander steeds een letter tot je het doelwoord hebt.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var LADDERS = [
    ["BOER", "BOOR", "BOOM", "BOOT"],
    ["BAAS", "BAAR", "BOOR", "DOOR"],
    ["KOK", "KOM", "ROM", "RAM", "RAT"],
    ["KAT", "KAP", "KOP", "DOP", "DOT"]
  ];

  var kop = document.createElement("p");
  kop.className = "klad";
  vlak.appendChild(kop);
  var stapvak = document.createElement("p");
  stapvak.style.cssText = "font-size:1.6rem;font-weight:700;letter-spacing:.25em;text-align:center";
  vlak.appendChild(stapvak);
  var invoer = document.createElement("input");
  invoer.type = "text";
  invoer.autocomplete = "off";
  invoer.setAttribute("inputmode", "text");
  invoer.style.cssText = "font-size:1.3rem;letter-spacing:.15em;text-align:center;text-transform:uppercase;" +
    "padding:.5rem;width:min(300px,80vw);border:2px solid #c9cdd6;border-radius:10px";
  vlak.appendChild(invoer);
  var knop = document.createElement("button");
  knop.type = "button"; knop.className = "knopje klein";
  knop.textContent = "Probeer";
  knop.style.cssText = "margin-top:.5rem";
  vlak.appendChild(knop);
  var melding = document.createElement("p");
  melding.className = "klad";
  melding.style.minHeight = "1.2em";
  vlak.appendChild(melding);

  var ladder, woordenboek, huidig, doel, zetten, klaar, start;

  function verschil(a, b) {
    if (a.length !== b.length) return 99;
    var n = 0;
    for (var i = 0; i < a.length; i++) if (a[i] !== b[i]) n++;
    return n;
  }

  function beeld() {
    kop.textContent = "Doel: " + doel + "  --  zetten: " + zetten;
    stapvak.textContent = huidig;
  }

  function probeer() {
    if (klaar) return;
    var ant = (invoer.value || "").toUpperCase().replace(/[^A-Z]/g, "");
    invoer.value = "";
    if (ant === huidig) { melding.textContent = "Dat is hetzelfde woord."; return; }
    if (verschil(ant, huidig) !== 1) {
      melding.textContent = "Verander precies een letter."; return;
    }
    if (woordenboek.indexOf(ant) < 0) {
      melding.textContent = "Dat is hier geen bekend woord."; return;
    }
    huidig = ant; zetten++;
    melding.textContent = "Goed!";
    Speelhal.bezig(zetten);
    beeld();
    if (huidig === doel) stop();
  }

  function stop() {
    klaar = true;
    Speelhal.klaar({ score: zetten, tijdMs: Date.now() - start, zetten: zetten, gewonnen: true,
      detail: "van " + ladder[0] + " naar " + doel + " in " + zetten + " zetten" });
  }

  function nieuw() {
    var k = LADDERS[Math.floor(Math.random() * LADDERS.length)];
    ladder = (Math.random() < 0.5 ? k : k.slice().reverse());
    woordenboek = [].concat.apply([], LADDERS);
    huidig = ladder[0]; doel = ladder[ladder.length - 1];
    zetten = 0; klaar = false; start = Date.now();
    melding.textContent = "Tik een woord dat een letter verschilt.";
    Speelhal.bezig(0);
    beeld();
  }

  knop.addEventListener("click", probeer);
  invoer.addEventListener("keydown", function (e) { if (e.key === "Enter") probeer(); });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
