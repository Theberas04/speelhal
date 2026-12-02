// Geluksrad met sommen: draai het rad en reken de som uit.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:12px;align-items:center;max-width:520px";
  vlak.appendChild(scherm);
  var rad = document.createElement("div");
  rad.style.cssText = "width:150px;height:150px;border-radius:50%;display:grid;place-items:center;font:800 3rem system-ui;" +
    "background:#eef1f9;border:4px solid #2563eb;color:#2563eb";
  rad.textContent = "?";
  var vraagVak = document.createElement("div");
  vraagVak.style.cssText = "font:700 1.6rem system-ui;min-height:2rem";
  var invoer = document.createElement("input");
  invoer.type = "text";
  invoer.inputMode = "numeric";
  invoer.style.cssText = "font:700 1.5rem system-ui;padding:.5rem .9rem;border:1px solid #e6e8f0;border-radius:10px;width:160px;text-align:center";
  var draaiKnop = document.createElement("button");
  draaiKnop.type = "button";
  draaiKnop.className = "knopje klein";
  draaiKnop.textContent = "Draai het rad";
  var antwoordKnop = document.createElement("button");
  antwoordKnop.type = "button";
  antwoordKnop.className = "knopje klein";
  antwoordKnop.textContent = "Antwoorden";
  var klad = document.createElement("p");
  klad.className = "klad";
  scherm.appendChild(rad);
  scherm.appendChild(vraagVak);
  scherm.appendChild(invoer);
  scherm.appendChild(draaiKnop);
  scherm.appendChild(antwoordKnop);
  scherm.appendChild(klad);
  var n, antwoord, ronde, score, klaar, bezig, beurt, spinLoop;

  function nieuw() {
    ronde = 0; score = 0; klaar = false; bezig = false; beurt = false;
    clearInterval(spinLoop);
    rad.textContent = "?";
    vraagVak.textContent = "";
    invoer.value = "";
    invoer.style.display = "none";
    antwoordKnop.style.display = "none";
    draaiKnop.style.display = "";
    klad.textContent = "Draai het rad voor een som.";
    Speelhal.bezig(0);
  }

  function draai() {
    if (klaar || bezig || beurt) return;
    bezig = true;
    draaiKnop.style.display = "none";
    var t = 0;
    clearInterval(spinLoop);
    spinLoop = setInterval(function () {
      rad.textContent = String(1 + Math.floor(Math.random() * 9));
      t++;
      if (t > 14) { clearInterval(spinLoop); stop(); }
    }, 80);
  }

  function stop() {
    if (klaar) return;
    bezig = false;
    n = 1 + Math.floor(Math.random() * 9);
    rad.textContent = String(n);
    var k = 1 + Math.floor(Math.random() * 9);
    if (Math.random() < 0.5) { vraagVak.textContent = n + " + " + k + " = ?"; antwoord = n + k; }
    else { vraagVak.textContent = n + " x " + k + " = ?"; antwoord = n * k; }
    invoer.value = "";
    invoer.style.display = "";
    antwoordKnop.style.display = "";
    beurt = true;
    invoer.focus();
  }

  function geef() {
    if (klaar || !beurt || invoer.value.trim() === "") return;
    if (Number(invoer.value.trim()) === antwoord) {
      score += 10; ronde++;
      Speelhal.bezig(score);
      if (ronde >= 10) { einde(); return; }
      beurt = false;
      invoer.style.display = "none";
      antwoordKnop.style.display = "none";
      draaiKnop.style.display = "";
      vraagVak.textContent = "";
      rad.textContent = "?";
      klad.textContent = "Goed! Score " + score + ". Draai opnieuw.";
    } else {
      invoer.value = "";
      invoer.placeholder = "nog niet...";
    }
  }

  function einde() {
    klaar = true;
    clearInterval(spinLoop);
    klad.textContent = "Klaar: " + score + " punten uit " + ronde + " sommen.";
    Speelhal.klaar({ score: score, gewonnen: true, detail: ronde + " sommen goed" });
  }

  draaiKnop.addEventListener("click", draai);
  antwoordKnop.addEventListener("click", geef);
  invoer.addEventListener("keydown", function (e) { if (e.key === "Enter") geef(); });
  window.spelOpnieuw = nieuw;
  nieuw();
})();