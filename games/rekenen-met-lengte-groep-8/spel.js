// Rekenen met lengte (groep 8): Oefenen met mm, cm, m en km.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var MODUS = "oefen", AANTAL = 10;
  var kader = document.createElement("div");
  kader.style.cssText = "display:flex;flex-direction:column;gap:12px;align-items:center;max-width:520px;width:100%";
  vlak.appendChild(kader);
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);
  var vraagEl, invoer, tellerEl;
  var score = 0, nr = 0, goed = 0, klaar = false, start = 0, resterend = 0, klok = 0, vraag = null;

  function rnd(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function kies(l) { return l[Math.floor(Math.random() * l.length)]; }
  function p(m) { return (m < 10 ? "0" : "") + m; }

  function maakVraag() {
    var n;
    var k = rnd(1, 6), r = kies([100, 150, 250, 300, 400, 500, 750]);
    if (Math.random() < 0.5) return { t: "Hoeveel meter is " + k + " km en " + r + " m?", a: k * 1000 + r };
    var m2 = rnd(1, 6), c = kies([5, 15, 25, 35, 45, 75]);
    return { t: "Hoeveel centimeter is " + m2 + " m en " + c + " cm?", a: m2 * 100 + c };
  }

  function nieuw() {
    clearInterval(klok); klaar = false; score = 0; nr = 0; goed = 0; start = Date.now();
    kader.innerHTML = ""; klad.textContent = "";
    vraagEl = document.createElement("div");
    vraagEl.style.cssText = "font:600 1.35rem system-ui;text-align:center;min-height:3.4rem;display:flex;align-items:center;justify-content:center;padding:0 .4rem";
    kader.appendChild(vraagEl);
    invoer = document.createElement("input");
    invoer.type = "text"; invoer.inputMode = "numeric"; invoer.autocapitalize = "off";
    invoer.style.cssText = "font:600 1.5rem system-ui;padding:.5rem .7rem;border:1px solid #e6e8f0;border-radius:10px;text-align:center;width:9rem";
    kader.appendChild(invoer);
    invoer.addEventListener("keydown", function (e) { if (e.key === "Enter") beantwoord(); });
    var knop = document.createElement("button"); knop.className = "knopje klein"; knop.textContent = "Antwoord";
    knop.addEventListener("click", beantwoord); kader.appendChild(knop);
    tellerEl = document.createElement("div"); tellerEl.className = "klad"; kader.appendChild(tellerEl);
    if (MODUS === "race") {
      resterend = 60;
      klok = setInterval(function () {
        resterend--; klad.textContent = "Nog " + resterend + " seconden";
        if (resterend <= 0) einde();
      }, 1000);
      klad.textContent = "Nog 60 seconden";
    }
    Speelhal.bezig(0);
    volgende();
  }

  function volgende() {
    if (MODUS !== "race" && nr >= AANTAL) return einde();
    nr++; vraag = maakVraag(); invoer.value = "";
    vraagEl.textContent = vraag.t;
    tellerEl.textContent = MODUS === "race"
      ? ("goed: " + goed)
      : ("vraag " + nr + " van " + AANTAL + " -- goed: " + goed);
    if (invoer.focus) { try { invoer.focus(); } catch (e) {} }
  }

  function beantwoord() {
    if (klaar || !vraag) return;
    var gegeven = parseFloat(String(invoer.value).replace(",", ".").trim());
    if (!isNaN(gegeven) && Math.abs(gegeven - vraag.a) < 1e-6) {
      goed++; score += 10; Speelhal.bezig(score); klad.textContent = "Goed!";
    } else {
      klad.textContent = "Helaas, het antwoord is " + vraag.a + ".";
    }
    volgende();
  }

  function einde() {
    if (klaar) return;
    klaar = true; clearInterval(klok);
    kader.innerHTML = "";
    klad.textContent = "Klaar: " + goed + " goed.";
    Speelhal.klaar({
      score: score, tijdMs: Date.now() - start, zetten: nr, gewonnen: goed >= 6,
      detail: goed + " sommen goed"
    });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();