// Tafelrace: los de tafelsommen zo snel mogelijk op.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var TIJD = 60;
  var goed, fout, klaar, resterend, timer;
  var a, b, antwoorden;

  var kader = document.createElement("div");
  kader.style.cssText = "max-width:460px;width:100%;display:flex;flex-direction:column;gap:.8rem;align-items:center;";
  vlak.appendChild(kader);
  var klokVak = document.createElement("p");
  klokVak.style.cssText = "margin:0;font-weight:700;font-size:1.1rem;";
  kader.appendChild(klokVak);
  var som = document.createElement("p");
  som.style.cssText = "margin:0;font-size:2.2rem;font-weight:700;letter-spacing:.05em;";
  kader.appendChild(som);
  var opties = document.createElement("div");
  opties.className = "grid"; opties.style.gridTemplateColumns = "1fr 1fr"; opties.style.width = "100%";
  kader.appendChild(opties);
  var tussen = document.createElement("p");
  tussen.className = "klad"; tussen.style.margin = "0"; tussen.style.minHeight = "1.2em";
  kader.appendChild(tussen);

  function schud(a){ for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;} return a; }
  function nieuweSom() {
    a = 1 + Math.floor(Math.random() * 9);
    b = 1 + Math.floor(Math.random() * 9);
    som.textContent = a + " × " + b + " = ?";
    var juist = a * b;
    var set = [juist];
    while (set.length < 4) {
      var k = juist + (Math.floor(Math.random() * 13) - 6);
      if (!(k > 0) || set.indexOf(k) >= 0) k = juist + (set.length + 1);
      if (set.indexOf(k) < 0) set.push(k);
    }
    antwoorden = schud(set);
    opties.innerHTML = "";
    antwoorden.forEach(function (waarde) {
      var knop = document.createElement("button");
      knop.type = "button"; knop.className = "knopje klein"; knop.textContent = waarde;
      knop.style.cssText = "aspect-ratio:auto;padding:.7rem;min-height:52px;font-size:1.2rem;";
      knop.addEventListener("click", function () { kies(waarde, knop); });
      opties.appendChild(knop);
    });
  }
  function kies(waarde, knop) {
    if (klaar) return;
    if (waarde === a * b) { goed++; tussen.textContent = "Goed!"; }
    else { fout++; tussen.textContent = "Helaas, " + a + " × " + b + " = " + (a * b) + "."; }
    Speelhal.bezig(goed);
    nieuweSom();
  }
  function nieuw() {
    goed = 0; fout = 0; klaar = false; resterend = TIJD;
    if (timer) clearInterval(timer);
    klokVak.textContent = "Tijd: " + resterend + " s";
    tussen.textContent = "";
    Speelhal.bezig(0);
    nieuweSom();
    timer = setInterval(function () {
      if (klaar) return;
      resterend--;
      klokVak.textContent = "Tijd: " + resterend + " s";
      if (resterend <= 0) einde();
    }, 1000);
  }
  function einde() {
    klaar = true; clearInterval(timer);
    som.textContent = "Klaar!";
    opties.innerHTML = "";
    tussen.textContent = goed + " goed en " + fout + " fout.";
    Speelhal.klaar({ score: goed, tijdMs: TIJD * 1000, zetten: goed + fout, gewonnen: goed > fout, detail: goed + " sommen goed" });
  }

  window.spelOpnieuw = nieuw; nieuw();
})();