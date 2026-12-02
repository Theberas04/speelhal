// Lingo in twee teams: om de beurt raden; welk team wint?
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = ["bakker", "gitaar", "school", "zuster", "straat", "dokter", "koning", "vriend",
    "herfst", "tulpen", "poster", "muziek", "kussen", "lampen", "banken", "kamers", "kasten",
    "borden", "tafels", "boeken", "sokken", "vissen", "jongen", "zanger", "buiten", "binnen"];
  var LENGTE = 6, TOEREN = 8;
  var woord, score, beurt, toer, klaar, vorige;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:10px;align-items:center";
  vlak.appendChild(scherm);
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);
  var invoer = document.createElement("input");
  invoer.type = "text"; invoer.autocapitalize = "off"; invoer.maxLength = LENGTE;
  invoer.style.cssText = "font:600 1.3rem system-ui;padding:.5rem .8rem;border:1px solid #e6e8f0;border-radius:10px;text-align:center;text-transform:uppercase;width:250px";
  invoer.placeholder = "zes letters";

  function nieuw() {
    score = [0, 0]; beurt = 0; toer = 0; klaar = false; vorige = null;
    invoer.value = ""; invoer.disabled = false;
    nieuweWoord();
    Speelhal.bezig(0); teken();
    setTimeout(function () { invoer.focus(); }, 50);
  }
  function nieuweWoord() { woord = WOORDEN[Math.floor(Math.random() * WOORDEN.length)]; }
  function raad() {
    if (klaar) return;
    var g = invoer.value.trim().toLowerCase();
    if (g.length !== LENGTE) { klad.textContent = "Typ precies zes letters."; return; }
    invoer.value = "";
    var goed = g === woord;
    if (goed) score[beurt] += 100;
    vorige = { team: beurt, goed: goed, woord: woord, gok: g };
    Speelhal.bezig(score[0] * 100 + score[1]);
    toer++;
    invoer.disabled = true;
    teken();
    setTimeout(function () {
      if (toer >= TOEREN) return einde();
      beurt = 1 - beurt; nieuweWoord(); invoer.disabled = false; teken();
      setTimeout(function () { invoer.focus(); }, 40);
    }, 1100);
  }
  function einde() {
    klaar = true; invoer.disabled = true;
    teken();
    var win = score[0] >= score[1];
    klad.textContent = "Klaar! Jouw team " + score[0] + ", team 2 " + score[1] + ".";
    Speelhal.klaar({ score: score[0], zetten: TOEREN, gewonnen: win, detail: score[0] + " tegen " + score[1] });
  }
  function teken() {
    scherm.innerHTML = "";
    var kop = document.createElement("div");
    kop.style.cssText = "font:700 1.1rem system-ui";
    kop.textContent = "Team 1 (jij): " + score[0] + "    Team 2: " + score[1];
    scherm.appendChild(kop);
    if (vorige) {
      var v = document.createElement("div");
      v.style.cssText = "font:600 .95rem system-ui;color:" + (vorige.goed ? "#0f9d58" : "#c0272d");
      v.textContent = "Team " + (vorige.team + 1) + " raadde " + vorige.gok + ": " + (vorige.goed ? "goed!" : "fout (het was " + vorige.woord + ")");
      scherm.appendChild(v);
    }
    if (!klaar) {
      var w = document.createElement("div");
      w.style.cssText = "font:700 1.4rem system-ui;letter-spacing:.2rem";
      w.textContent = "Team " + (beurt + 1) + " aan zet \u2013 begint met " + woord[0].toUpperCase();
      scherm.appendChild(w);
      scherm.appendChild(invoer);
      var knop = document.createElement("button"); knop.type = "button"; knop.className = "knopje"; knop.textContent = "Raden";
      knop.addEventListener("click", raad); scherm.appendChild(knop);
    }
  }
  invoer.addEventListener("keydown", function (e) { if (e.key === "Enter") raad(); });
  window.spelOpnieuw = nieuw; nieuw();
})();