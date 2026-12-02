// Plaatsen onthouden op een kaart: onthoud waar de steden liggen en tik ze daarna aan.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var PLAATSEN = [
    { naam: "Groningen", x: 205, y: 40 },
    { naam: "Amsterdam", x: 115, y: 78 },
    { naam: "Utrecht", x: 140, y: 118 },
    { naam: "Rotterdam", x: 105, y: 158 },
    { naam: "Maastricht", x: 168, y: 235 }
  ];
  var ronde = 0, RONDES = 4, klaar = false, fase = "toon", gevraagd = null;
  var kop = document.createElement("p"); kop.className = "vraag";
  var kaart = document.createElement("div");
  kaart.style.cssText = "position:relative;width:300px;height:280px;background:#eef4ea;border:1px solid #cbd2e0;border-radius:14px;margin:0 auto;";
  vlak.appendChild(kop); vlak.appendChild(kaart);

  function teken() {
    kaart.innerHTML = "";
    PLAATSEN.forEach(function (p) {
      var d = document.createElement("div");
      var zichtbaar = fase === "toon" ? p.naam : "";
      d.style.cssText = "position:absolute;left:" + p.x + "px;top:" + p.y + "px;transform:translate(-50%,-50%);" +
        "display:flex;flex-direction:column;align-items:center;cursor:pointer;";
      var stip = document.createElement("div");
      stip.style.cssText = "width:16px;height:16px;border-radius:50%;background:#c0272d;border:2px solid #fff;";
      var lab = document.createElement("div");
      lab.textContent = zichtbaar;
      lab.style.cssText = "font-size:0.8rem;font-weight:600;background:#fff;border-radius:6px;padding:1px 4px;margin-top:2px;";
      d.appendChild(stip); d.appendChild(lab);
      if (fase === "kies") d.addEventListener("click", function () { tik(p); });
      kaart.appendChild(d);
    });
  }
  function nieuw() {
    ronde = 0; klaar = false; fase = "toon"; Speelhal.bezig(0);
    kop.textContent = "Onthoud waar de steden liggen...";
    teken();
    setTimeout(function () { if (!klaar) { fase = "kies"; quiz(); } }, 4500);
  }
  function quiz() {
    if (ronde >= RONDES) return einde();
    gevraagd = PLAATSEN[Math.floor(Math.random() * PLAATSEN.length)];
    kop.textContent = "Waar ligt " + gevraagd.naam + "?";
    teken();
  }
  function tik(p) {
    if (klaar || fase !== "kies") return;
    if (p.naam === gevraagd.naam) ronde++;
    Speelhal.bezig(ronde * 25);
    quiz();
  }
  function einde() { klaar = true; Speelhal.klaar({ score: ronde, zetten: RONDES, gewonnen: ronde === RONDES,
    detail: ronde + " van " + RONDES + " plaatsen goed" }); }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
