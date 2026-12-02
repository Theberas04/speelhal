// Rekenen: zoveel mogelijk sommen goed in een minuut.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var maakVraag = function () {
  var a = 10 + Math.floor(Math.random() * 90);
  var b = 10 + Math.floor(Math.random() * 90);
  var c = 10 + Math.floor(Math.random() * 90);
  if (Math.random() < 0.6) return { vraag: a + " + " + b + " + " + c, antwoord: a + b + c };
  return { vraag: a + " + " + b + " - " + c, antwoord: a + b - c };
};
  var vraag, antwoord, score, goed, fout, rest, klaar, klokLoop;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:12px;align-items:center;max-width:560px";
  vlak.appendChild(scherm);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);
  var invoer = document.createElement("input");
  invoer.type = "text";
  invoer.inputMode = "numeric";
  invoer.style.cssText = "font:700 1.5rem system-ui;padding:.5rem .9rem;border:1px solid #e6e8f0;border-radius:10px;width:180px;text-align:center";

  function nieuweVraag() {
    var q = maakVraag();
    vraag = q.vraag;
    antwoord = q.antwoord;
    invoer.value = "";
    teken();
  }
  function nieuw() {
    score = 0; goed = 0; fout = 0; rest = 60; klaar = false;
    Speelhal.bezig(0);
    nieuweVraag();
    clearInterval(klokLoop);
    klokLoop = setInterval(function () {
      if (klaar) return;
      rest--;
      klad.textContent = "Nog " + rest + " seconden -- " + goed + " goed";
      if (rest <= 0) einde();
    }, 1000);
  }
  function geef() {
    if (klaar || invoer.value.trim() === "") return;
    if (Number(invoer.value.trim()) === antwoord) { goed++; score += 10; Speelhal.bezig(score); }
    else { fout++; score = Math.max(0, score - 2); Speelhal.bezig(score); }
    nieuweVraag();
  }
  function einde() {
    klaar = true;
    clearInterval(klokLoop);
    scherm.innerHTML = "";
    klad.textContent = "Klaar: " + goed + " goed, " + fout + " fout (" + score + " punten).";
    Speelhal.klaar({ score: score, gewonnen: goed > fout, detail: goed + " goed, " + fout + " fout" });
  }
  function teken() {
    scherm.innerHTML = "";
    var v = document.createElement("div");
    v.style.cssText = "font:700 2rem system-ui";
    v.textContent = vraag;
    scherm.appendChild(v);
    scherm.appendChild(invoer);
    var k = document.createElement("button");
    k.type = "button"; k.className = "knopje klein"; k.textContent = "Antwoorden";
    k.addEventListener("click", geef);
    scherm.appendChild(k);
    invoer.focus();
  }
  invoer.addEventListener("keydown", function (e) { if (e.key === "Enter") geef(); });
  window.spelOpnieuw = nieuw;
  nieuw();
})();