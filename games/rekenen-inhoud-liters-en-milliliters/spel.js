(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var MODE = "punten";           // "tijd" of "punten"
  var DOEL = 60;             // aantal sommen (tijd) of seconden (punten)

  var kop = document.createElement("p");
  kop.className = "klad";
  vlak.appendChild(kop);
  var vraag = document.createElement("p");
  vraag.style.cssText = "font-size:1.5rem;font-weight:700;text-align:center;min-height:2.4rem;margin:.3rem 0";
  vlak.appendChild(vraag);
  var invoer = document.createElement("input");
  invoer.type = "text"; invoer.setAttribute("inputmode", "numeric"); invoer.autocomplete = "off";
  invoer.style.cssText = "font-size:1.5rem;text-align:center;padding:.4rem;width:min(220px,70vw);" +
    "border:2px solid #c9cdd6;border-radius:10px";
  vlak.appendChild(invoer);
  var melding = document.createElement("p");
  melding.className = "klad";
  melding.style.minHeight = "1.2em";
  vlak.appendChild(melding);
  var klaarknop = document.createElement("button");
  klaarknop.type = "button"; klaarknop.className = "knopje klein";
  klaarknop.textContent = "Klaar";
  klaarknop.style.marginTop = ".4rem";
  vlak.appendChild(klaarknop);
  var toetsen = document.createElement("div");
  toetsen.style.cssText = "display:grid;grid-template-columns:repeat(3,52px);gap:6px;justify-content:center;margin-top:.6rem";
  ["1","2","3","4","5","6","7","8","9","0","Wissen","Klaar"].forEach(function (t) {
    var k = document.createElement("button");
    k.type = "button"; k.className = "knopje klein";
    k.style.cssText = "padding:.55rem;font-weight:700";
    k.textContent = t;
    k.addEventListener("click", function () {
      if (t === "Wissen") invoer.value = invoer.value.slice(0, -1);
      else if (t === "Klaar") keur();
      else invoer.value += t;
    });
    toetsen.appendChild(k);
  });
  vlak.appendChild(toetsen);

  var som, klaar, goed, index, start, rest, timer;

  function maakSom() {
    if (Math.random() < 0.5) {
      var l = 1 + Math.floor(Math.random() * 5);
      return { vraag: "Hoeveel milliliter is " + l + " liter?", antwoord: l * 1000 };
    }
    var l2 = 1 + Math.floor(Math.random() * 2);
    var ml = [100, 200, 250, 500, 750][Math.floor(Math.random() * 5)];
    return { vraag: "Hoeveel milliliter is " + l2 + " liter en " + ml + " ml?", antwoord: l2 * 1000 + ml };
  }

  function toon() {
    invoer.value = "";
    som = maakSom();
    vraag.textContent = som.vraag;
  }

  function keur() {
    if (klaar) return;
    var ant = parseInt((invoer.value || "").replace(/[^0-9-]/g, ""), 10);
    var juist = ant === som.antwoord;
    if (juist) { goed++; melding.textContent = "Goed!"; melding.style.color = "#0f9d58"; }
    else { melding.textContent = "Het antwoord was " + som.antwoord + "."; melding.style.color = "#c0272d"; }
    Speelhal.bezig(MODE === "tijd" ? Math.round((Date.now() - start) / 1000) : goed);
    if (MODE === "punten") { if (rest <= 0) return stop(); toon(); return; }
    index++;
    if (index >= DOEL) return stop();
    toon();
  }

  function stop() {
    klaar = true;
    if (timer) clearInterval(timer);
    var ms = Date.now() - start;
    Speelhal.klaar({
      score: MODE === "punten" ? goed : Math.round(ms / 1000),
      tijdMs: ms, zetten: MODE === "punten" ? goed : DOEL,
      gewonnen: goed > 0, detail: goed + " sommen goed"
    });
  }

  function nieuw() {
    klaar = false; goed = 0; index = 0; start = Date.now();
    melding.textContent = "";
    if (timer) clearInterval(timer);
    if (MODE === "punten") {
      rest = DOEL;
      kop.textContent = "Nog " + rest + " s -- goed: 0";
      timer = setInterval(function () {
        rest--;
        kop.textContent = "Nog " + rest + " s -- goed: " + goed;
        if (rest <= 0) { clearInterval(timer); stop(); }
      }, 1000);
    } else {
      kop.textContent = "Som " + (index + 1) + " van " + DOEL + " -- snel!";
      timer = setInterval(function () {
        if (!klaar) kop.textContent = "Som " + (index + 1) + " van " + DOEL + " -- tijd: " +
          Math.round((Date.now() - start) / 1000) + " s";
      }, 500);
    }
    Speelhal.bezig(0);
    toon();
  }

  klaarknop.addEventListener("click", keur);
  invoer.addEventListener("keydown", function (e) {
    if (e.key === "Enter") { e.preventDefault(); keur(); }
  });
  document.addEventListener("keydown", function (e) {
    if (/^[0-9]$/.test(e.key)) invoer.value += e.key;
    else if (e.key === "Backspace") invoer.value = invoer.value.slice(0, -1);
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
