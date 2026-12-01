// Snel klikken: zoveel klikken als je kunt in tien seconden.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var bord = document.createElement("div");
  bord.className = "grid";
  bord.style.gap = "10px";
  bord.style.justifyItems = "center";
  vlak.appendChild(bord);

  var knop = document.createElement("button");
  knop.type = "button";
  knop.className = "knopje klein";
  knop.style.cssText = "width:360px;height:230px;font-size:1.6rem;font-weight:800;" +
    "border-radius:18px;background:#2563eb;color:#fff;";
  knop.textContent = "KLIK!";
  bord.appendChild(knop);
  var klokvak = document.createElement("p");
  klokvak.style.cssText = "font-size:1.4rem;font-weight:700;margin:0;";
  klokvak.textContent = "10 s";
  bord.appendChild(klokvak);
  var tip = document.createElement("p");
  tip.className = "klad";
  tip.textContent = "De klok start bij je eerste klik.";
  bord.appendChild(tip);

  var teller, bezig, klaar, timer, over;

  function nieuw() {
    clearInterval(timer);
    teller = 0; bezig = false; klaar = false; over = 10;
    klokvak.textContent = "10 s";
    knop.textContent = "KLIK!";
    Speelhal.bezig(0);
  }

  function klik() {
    if (klaar) return;
    if (!bezig) {
      bezig = true; over = 10;
      timer = setInterval(function () {
        over--;
        klokvak.textContent = over + " s";
        if (over <= 0) einde();
      }, 1000);
    }
    teller++;
    Speelhal.bezig(teller);
    knop.textContent = teller + "";
  }

  function einde() {
    klaar = true;
    clearInterval(timer);
    knop.textContent = "Klaar!";
    klokvak.textContent = "0 s";
    Speelhal.klaar({ score: teller, tijdMs: 10000, zetten: teller, gewonnen: true, detail: teller + " klikken" });
  }

  knop.addEventListener("click", klik);
  document.addEventListener("keydown", function (e) {
    if (e.key === " " || e.key === "Enter") klik();
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
