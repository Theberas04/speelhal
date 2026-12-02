// Rekenen met gemiddelden (groep 8): Oefen gemiddelden op het niveau van groep 8: zoveel mogelijk sommen goed.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var TOPIC = "gemiddelden", SCALE = 100, DELEN = 4, MODUS = "punten";
  var score = 0, goed = 0, fout = 0, klaar = false, tijd = 60, klok = null, begin = Date.now();
  var vraag = "", antwoord = 0;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:12px;align-items:center;max-width:560px";
  vlak.appendChild(scherm);
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);
  var invoer = document.createElement("input");
  invoer.type = "text"; invoer.inputMode = "numeric"; invoer.autocomplete = "off";
  invoer.style.cssText = "font:700 1.5rem system-ui;padding:.5rem .9rem;border:1px solid #e6e8f0;border-radius:10px;width:240px;text-align:center";

  function rnd(n) { return 1 + Math.floor(Math.random() * n); }

  function maakSom() {
    if (TOPIC === "gemiddelden") {
      var getallen = [], som = 0, i;
      for (i = 0; i < DELEN; i++) { var x = rnd(SCALE); getallen.push(x); som += x; }
      var rest = som % DELEN;
      if (rest !== 0) { getallen[DELEN - 1] += (DELEN - rest); som += (DELEN - rest); }
      return { vraag: "Wat is het gemiddelde van " + getallen.join(", ") + "?", antwoord: som / DELEN };
    }
    if (TOPIC === "oppervlakte") {
      var l = rnd(SCALE), b = rnd(SCALE);
      return { vraag: "Een rechthoek is " + l + " cm bij " + b + " cm. Wat is de oppervlakte? (cm\u00b2)", antwoord: l * b };
    }
    if (TOPIC === "omtrek") {
      var l2 = rnd(SCALE), b2 = rnd(SCALE);
      return { vraag: "Een rechthoek is " + l2 + " cm bij " + b2 + " cm. Wat is de omtrek? (cm)", antwoord: 2 * (l2 + b2) };
    }
    var t = Math.floor(Math.random() * 3);
    if (t === 0) { var a = rnd(SCALE), c = rnd(SCALE); return { vraag: a + " + " + c + " = ?", antwoord: a + c }; }
    if (t === 1) { var d = rnd(SCALE), e = rnd(SCALE), g = Math.max(d, e), k = Math.min(d, e); return { vraag: g + " - " + k + " = ?", antwoord: g - k }; }
    var m = rnd(12), n = rnd(12); return { vraag: m + " \u00d7 " + n + " = ?", antwoord: m * n };
  }

  function nieuweVraag() {
    var s = maakSom(); vraag = s.vraag; antwoord = s.antwoord;
    invoer.value = ""; invoer.placeholder = "typ je antwoord"; teken(); invoer.focus();
  }

  function nieuw() {
    score = 0; goed = 0; fout = 0; klaar = false; tijd = 60; begin = Date.now();
    Speelhal.bezig(0); nieuweVraag(); toonKlad();
    clearInterval(klok);
    if (MODUS === "punten" || MODUS === "druk") {
      klok = setInterval(function () { tijd--; toonKlad(); if (tijd <= 0) einde(); }, 1000);
    }
  }
  function toonKlad() {
    if (MODUS === "punten" || MODUS === "druk") klad.textContent = "Nog " + Math.max(0, tijd) + " s \u2014 " + goed + " goed, " + fout + " fout.";
    else klad.textContent = "Som " + (goed + fout + 1) + " van " + DELEN + " \u2014 " + goed + " goed.";
  }
  function geefAntwoord() {
    if (klaar) return;
    var ruw = invoer.value.trim().replace(",", ".");
    if (ruw === "") return;
    var x = Number(ruw);
    if (isFinite(x) && Math.abs(x - antwoord) < 0.011) { goed++; score += 10; }
    else { fout++; score = Math.max(0, score - 3); invoer.value = ""; }
    Speelhal.bezig(score);
    if (MODUS === "druk" && tijd <= 0) return einde();
    if (MODUS !== "punten" && goed + fout >= DELEN) return einde();
    nieuweVraag();
  }
  function einde() {
    if (klaar) return;
    klaar = true; clearInterval(klok);
    var ms = Date.now() - begin;
    if (MODUS === "tijd") {
      var sec = Math.round(ms / 1000);
      klad.textContent = "Alle " + DELEN + " sommen in " + sec + " seconden (" + fout + " fout).";
      Speelhal.klaar({ score: sec, tijdMs: ms, zetten: DELEN, gewonnen: true, detail: DELEN + " sommen in " + sec + " s" });
    } else if (MODUS === "toets") {
      klad.textContent = "Klaar: " + goed + " van " + DELEN + " goed.";
      Speelhal.klaar({ score: goed * 10, tijdMs: ms, zetten: DELEN, gewonnen: goed >= Math.ceil(DELEN * 0.8), detail: goed + " van " + DELEN + " goed" });
    } else if (MODUS === "druk") {
      klad.textContent = "De tijd is om: " + goed + " goed, " + fout + " fout.";
      Speelhal.klaar({ score: goed * 10, tijdMs: ms, zetten: fout, gewonnen: goed > fout, detail: goed + " goed, " + fout + " fout" });
    } else {
      klad.textContent = "Klaar: " + score + " punten (" + goed + " goed, " + fout + " fout).";
      Speelhal.klaar({ score: score, tijdMs: ms, zetten: goed + fout, gewonnen: goed > fout, detail: goed + " goed, " + fout + " fout" });
    }
    scherm.innerHTML = "";
  }
  function teken() {
    scherm.innerHTML = "";
    var vraagvak = document.createElement("div");
    vraagvak.style.cssText = "font:700 1.9rem system-ui;text-align:center";
    vraagvak.textContent = vraag;
    scherm.appendChild(vraagvak);
    scherm.appendChild(invoer);
    var knop = document.createElement("button"); knop.type = "button"; knop.className = "knopje klein"; knop.textContent = "Antwoorden";
    knop.addEventListener("click", geefAntwoord); scherm.appendChild(knop);
  }
  invoer.addEventListener("keydown", function (e) { if (e.key === "Enter") geefAntwoord(); });
  window.spelOpnieuw = nieuw;
  nieuw();
})();
