
// Puzzelreeks: los tien kleine sommen en raadsels achter elkaar op.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var ronde, score, klaarVlag, antwoord, begin;
  var klad = document.createElement("p"); klad.className = "klad";
  var vraag = document.createElement("p");
  vraag.style.cssText = "font-size:1.6rem;color:#1b1f2a;";
  var invoer = document.createElement("input");
  invoer.type = "text"; invoer.inputMode = "numeric";
  invoer.style.cssText = "font-size:1.4rem;padding:.4rem .8rem;border-radius:10px;border:2px solid #d7deee;width:130px;text-align:center;";
  var knop = document.createElement("button");
  knop.type = "button"; knop.className = "knopje klein"; knop.textContent = "Controleer";
  var rij = document.createElement("p"); rij.appendChild(invoer); rij.appendChild(knop);
  vlak.appendChild(klad); vlak.appendChild(vraag); vlak.appendChild(rij);

  function maakVraag() {
    var t = Math.floor(Math.random() * 4);
    var a = 2 + Math.floor(Math.random() * 20), b = 2 + Math.floor(Math.random() * 20);
    if (t === 0) return { tekst: a + " + " + b + " = ?", antw: a + b };
    if (t === 1) return { tekst: a + " x " + b + " = ?", antw: a * b };
    if (t === 2) {
      var s = 2 + Math.floor(Math.random() * 5), st = 1 + Math.floor(Math.random() * 5);
      var reeks = [s, s + st, s + 2 * st, s + 3 * st].join(", ");
      return { tekst: "Wat volgt? " + reeks + ", ?", antw: s + 4 * st };
    }
    var start = 30 + Math.floor(Math.random() * 40);
    return { tekst: "Er zijn " + a + " vogels; " + b + " vliegen weg. Hoeveel blijven er?", antw: Math.abs(a - b) };
  }

  function nieuw() {
    ronde = 0; score = 0; klaarVlag = false;
    begin = Date.now();
    Speelhal.bezig(0);
    nieuweRonde();
  }

  function nieuweRonde() {
    var v = maakVraag();
    antwoord = v.antw;
    vraag.textContent = v.tekst;
    klad.textContent = "Vraag " + (ronde + 1) + " van 10 - goed: " + score;
    invoer.value = "";
    invoer.focus();
  }

  function controleer() {
    if (klaarVlag) return;
    var n = Number(invoer.value);
    ronde++;
    if (n === antwoord) { score++; Speelhal.bezig(score); }
    if (ronde >= 10) {
      klaarVlag = true;
      Speelhal.klaar({ score: score, tijdMs: Date.now() - begin, zetten: 10,
        gewonnen: score >= 6, detail: score + " van 10 goed" });
      return;
    }
    nieuweRonde();
  }

  knop.addEventListener("click", controleer);
  invoer.addEventListener("keydown", function (e) { if (e.key === "Enter") controleer(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Enter" && document.activeElement !== invoer) controleer(); });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
