// Kaartlezen uit je hoofd: onthoud waar elke provincie op het kaartje ligt.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var PROV = ["Groningen", "Friesland", "Drenthe", "Overijssel", "Noord-Holland", "Utrecht", "Gelderland", "Noord-Brabant", "Limburg"];
  var ronde = 0, RONDES = 4, klaar = false, fase = "toon", gevraagd = null;
  var kop = document.createElement("p"); kop.className = "vraag";
  var kaart = document.createElement("div"); kaart.className = "grid";
  kaart.style.gridTemplateColumns = "repeat(3, 96px)"; kaart.style.gap = "6px"; kaart.style.justifyContent = "center";
  vlak.appendChild(kop); vlak.appendChild(kaart);

  function teken() {
    kaart.innerHTML = "";
    PROV.forEach(function (p) {
      var d = document.createElement("button"); d.type = "button"; d.className = "knopje";
      d.style.cssText = "height:70px;border-radius:10px;font-size:0.82rem;font-weight:600;padding:4px;background:#eef4ea;";
      d.textContent = fase === "toon" ? p : "";
      if (fase === "kies") d.addEventListener("click", function () { tik(p); });
      kaart.appendChild(d);
    });
  }
  function nieuw() {
    ronde = 0; klaar = false; fase = "toon"; Speelhal.bezig(0);
    kop.textContent = "Onthoud waar elke provincie ligt...";
    teken();
    setTimeout(function () { if (!klaar) { fase = "kies"; quiz(); } }, 5000);
  }
  function quiz() {
    if (ronde >= RONDES) return einde();
    gevraagd = PROV[Math.floor(Math.random() * PROV.length)];
    kop.textContent = "Waar ligt " + gevraagd + "?";
    teken();
  }
  function tik(p) {
    if (klaar || fase !== "kies") return;
    if (p === gevraagd) ronde++;
    Speelhal.bezig(ronde * 25);
    quiz();
  }
  function einde() { klaar = true; Speelhal.klaar({ score: ronde, zetten: RONDES, gewonnen: ronde === RONDES,
    detail: ronde + " van " + RONDES + " provincies goed" }); }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
