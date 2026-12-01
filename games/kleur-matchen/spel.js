// Kleur matchen: klik de kleur die gevraagd wordt.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var vraag = document.createElement("p");
  vraag.style.cssText = "font-size:1.2rem;font-weight:700;text-align:center;";
  vraag.textContent = "Klik op: rood";
  vlak.appendChild(vraag);
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(3, 92px)";
  rooster.style.gap = "10px";
  vlak.appendChild(rooster);

  var KLEUREN = [
    { naam: "rood", css: "#ef4444" }, { naam: "groen", css: "#22c55e" },
    { naam: "blauw", css: "#3b82f6" }, { naam: "geel", css: "#facc15" },
    { naam: "paars", css: "#a855f7" }, { naam: "oranje", css: "#f97316" }
  ];
  var score = 0, ronde = 0, doel = null, klaar = false, timer;

  function nieuw() {
    score = 0; ronde = 0; klaar = false;
    clearTimeout(timer);
    Speelhal.bezig(0);
    tekenRooster();
    nieuweVraag();
  }

  function tekenRooster() {
    rooster.innerHTML = "";
    var orde = KLEUREN.slice().sort(function () { return Math.random() - 0.5; });
    orde.forEach(function (k) {
      var vak = document.createElement("button");
      vak.type = "button";
      vak.className = "knopje";
      vak.style.cssText = "width:92px;height:92px;border-radius:14px;background:" + k.css + ";";
      vak.addEventListener("click", function () {
        if (klaar) return;
        if (k.naam === doel.naam) {
          score += 10; ronde++;
          Speelhal.bezig(score);
          if (ronde >= 10) return einde();
          nieuweVraag();
        } else {
          score = Math.max(0, score - 5);
          Speelhal.bezig(score);
        }
      });
      rooster.appendChild(vak);
    });
  }

  function nieuweVraag() {
    doel = KLEUREN[Math.floor(Math.random() * KLEUREN.length)];
    vraag.textContent = "Klik op: " + doel.naam;
  }

  function einde() {
    klaar = true;
    clearTimeout(timer);
    Speelhal.klaar({ score: score, zetten: ronde, gewonnen: true, detail: ronde + " kleuren goed" });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
