// Snelklikken: klik zo vaak mogelijk in tien seconden.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var knop = document.createElement("button");
  knop.type = "button";
  knop.className = "knopje klein";
  knop.style.cssText = "width:220px;height:220px;border-radius:50%;font-size:1.3rem;font-weight:700;" +
    "background:#2563eb;color:#fff;border:none;cursor:pointer;";
  knop.textContent = "KLIK!";
  vlak.appendChild(knop);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);
  var uitleg = document.createElement("p");
  uitleg.className = "klad";
  uitleg.textContent = "Klik zo vaak als je kunt; na tien seconden stopt de klok vanzelf.";
  vlak.appendChild(uitleg);
  var kliks, klaar, beginTijd, teller, tikker, vorigeKlik, tussen;

  function nieuw() {
    if (tikker) clearInterval(tikker);
    kliks = 0; klaar = false; beginTijd = 0; teller = 10; vorigeKlik = 0; tussen = 0;
    knop.textContent = "KLIK!"; knop.disabled = false;
    klad.textContent = "Klaar? De klok start bij de eerste klik.";
    Speelhal.bezig(0);
  }

  function gestart() {
    tikker = setInterval(function () {
      if (klaar) return;
      teller = Math.max(0, 10 - (Date.now() - beginTijd) / 1000);
      klad.textContent = "kliks " + kliks + "  -  nog " + teller.toFixed(1) + "s";
      if (teller <= 0) stop();
    }, 100);
  }

  function klik() {
    if (klaar) return;
    if (!beginTijd) { beginTijd = Date.now(); vorigeKlik = beginTijd; gestart(); }
    var nu = Date.now();
    tussen = nu - vorigeKlik;
    vorigeKlik = nu;
    kliks++;
    Speelhal.bezig(kliks);
    if (tussen > 0 && tussen < 80) knop.style.background = "#16a34a";
    else knop.style.background = "#2563eb";
  }

  function stop() {
    klaar = true;
    if (tikker) clearInterval(tikker);
    knop.disabled = true;
    knop.textContent = kliks + "!";
    klad.textContent = "Klaar! Je klikte " + kliks + " keer.";
    Speelhal.klaar({ score: kliks, tijdMs: Date.now() - beginTijd, zetten: kliks,
      gewonnen: kliks >= 60, detail: kliks + " kliks in 10 seconden" });
  }

  knop.addEventListener("click", klik);
  window.spelOpnieuw = nieuw;
  nieuw();
})();
