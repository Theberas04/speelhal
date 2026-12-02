// Quiz: techniek: tien meerkeuzevragen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");

  var VRAGEN = [["Wat gebruik je om op de computer te typen?", ["toetsenbord", "beeldscherm", "stekker"], "toetsenbord"], ["Welk onderdeel bewaart elektrische stroom?", ["accu", "schroef", "raam"], "accu"], ["Hoe heet een machine die zelfstandig werk doet?", ["robot", "katrol", "kabel"], "robot"], ["Waar zit de rekenkracht van een computer?", ["processor", "printer", "kabel"], "processor"], ["Wat geeft licht in een moderne fietslamp?", ["led", "moer", "zaag"], "led"], ["Welk netwerk verbindt computers wereldwijd?", ["internet", "balk", "tang"], "internet"], ["Welk rad met tanden drijft een ander rad aan?", ["tandwiel", "lamp", "veil"], "tandwiel"], ["Waarmee soldeer je metaal aan elkaar?", ["soldeerbout", "hamer", "boor"], "soldeerbout"], ["Wat vangt zonlicht op om stroom te maken?", ["zonnepaneel", "accu", "lamp"], "zonnepaneel"], ["Wat voelt beweging en geeft een signaal?", ["sensor", "kabel", "moer"], "sensor"]];
  var idx = 0, punten = 0, klaar = false, r = null;
  var uitleg = document.createElement("p");
  uitleg.className = "klad";
  uitleg.textContent = "Kies het juiste antwoord.";
  var vraagvak = document.createElement("p");
  vraagvak.style.cssText = "font-size:1.1rem;font-weight:700;margin:14px 0;";
  var opties = document.createElement("div");
  opties.className = "row";
  var melding = document.createElement("p");
  melding.className = "klein";
  vlak.appendChild(uitleg); vlak.appendChild(vraagvak); vlak.appendChild(opties); vlak.appendChild(melding);

  function nieuw() { idx = 0; punten = 0; klaar = false; melding.textContent = ""; Speelhal.bezig(0); laad(); }
  function laad() {
    r = VRAGEN[idx]; vraagvak.textContent = (idx + 1) + "/" + VRAGEN.length + ": " + r[0];
    var opties2 = r[1].slice();
    for (var i = opties2.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = opties2[i]; opties2[i] = opties2[j]; opties2[j] = t; }
    opties.innerHTML = "";
    opties2.forEach(function (w) {
      var b = document.createElement("button");
      b.className = "knopje"; b.textContent = w;
      b.addEventListener("click", function () { kies(w); });
      opties.appendChild(b);
    });
  }
  function kies(w) {
    if (klaar) return;
    if (w === r[2]) {
      punten += 10; Speelhal.bezig(punten); melding.style.color = "#0f9d58"; melding.textContent = "Juist!";
      idx++;
      if (idx >= VRAGEN.length) { klaar = true; Speelhal.klaar({ score: punten, zetten: VRAGEN.length, gewonnen: true, detail: punten + " van " + VRAGEN.length + " goed" }); }
      else laad();
    } else { melding.style.color = "#c0272d"; melding.textContent = "Nee, dat is niet juist."; }
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
