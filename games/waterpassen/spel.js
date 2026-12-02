// Waterpassen: giet water tussen de kannen tot je precies de juiste hoeveelheid hebt.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 460, H = 380;
  var doek = document.createElement("canvas");
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var meld = document.createElement("p");
  meld.className = "klad";
  vlak.appendChild(meld);

  var CAPS = [5, 3], DOEL = 4, DOELKAN = 0;
  var kannen, klaar, zetten, actief;

  function nieuw() {
    kannen = [0, 0];
    klaar = false; zetten = 0; actief = -1;
    meld.textContent = "Kies een kan en dan een actie; maak precies " + DOEL + " liter in de grote kan.";
    knopRij();
    Speelhal.bezig(0);
    teken();
  }

  function vullen(i) { if (klaar) return; kannen[i] = CAPS[i]; zetten++; na(); }
  function legen(i) { if (klaar) return; kannen[i] = 0; zetten++; na(); }
  function gieten(i) {
    if (klaar) return;
    var j = 1 - i;
    var ruimte = CAPS[j] - kannen[j];
    var hoeveel = Math.min(kannen[i], ruimte);
    kannen[i] -= hoeveel; kannen[j] += hoeveel;
    zetten++; na();
  }

  function na() {
    Speelhal.bezig(kannen[DOELKAN]);
    teken();
    if (kannen[DOELKAN] === DOEL) {
      klaar = true;
      Speelhal.klaar({ score: 0, zetten: zetten, gewonnen: true, detail: "precies " + DOEL + " liter in " + zetten + " zetten" });
    }
  }

  function knopRij() {
    var rij = document.createElement("div");
    rij.style.display = "flex";
    rij.style.gap = "8px";
    rij.style.marginTop = "10px";
    for (var i = 0; i < 2; i++) {
      (function (idx) {
        ["Vullen", "Legen", "Gieten"].forEach(function (naam) {
          var k = document.createElement("button");
          k.className = "knopje klein";
          k.textContent = naam + " kan " + (idx + 1);
          k.addEventListener("click", function () {
            if (naam === "Vullen") vullen(idx);
            else if (naam === "Legen") legen(idx);
            else gieten(idx);
          });
          rij.appendChild(k);
        });
      })(i);
    }
    vlak.appendChild(rij);
  }

  function teken() {
    stift.fillStyle = "#f7f8fc"; stift.fillRect(0, 0, B, H);
    for (var i = 0; i < 2; i++) {
      var breed = 90 + CAPS[i] * 12;
      var hoog = 60 + CAPS[i] * 34;
      var x = 90 + i * 180, y = H - 60 - hoog;
      var vul = kannen[i] / CAPS[i];
      stift.fillStyle = "#e2e8f0";
      stift.fillRect(x, y, breed, hoog);
      stift.fillStyle = "#38bdf8";
      stift.fillRect(x + 3, y + hoog * (1 - vul) + 3, breed - 6, hoog * vul - 6);
      stift.strokeStyle = "#475569"; stift.lineWidth = 3; stift.strokeRect(x, y, breed, hoog);
      stift.fillStyle = "#1b1f2a"; stift.font = "bold 16px system-ui, sans-serif";
      stift.textAlign = "center";
      stift.fillText("kan " + (i + 1) + " (" + CAPS[i] + " L) = " + kannen[i] + " L", x + breed / 2, H - 24);
      stift.textAlign = "left";
    }
    stift.fillStyle = "#1b1f2a"; stift.font = "bold 18px system-ui, sans-serif";
    stift.fillText("Doel: " + DOEL + " liter in kan 1", 16, 30);
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
