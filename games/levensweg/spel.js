// Levensweg: reis over de weg en eindig met het beste leven.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var EIND = 30;
  var NAMEN = ["Start","Salaris","Trouwen","Kind","Nieuwe baan","Beurs","Auto","Vakantie","Huis","Kind",
    "Loterij","Promotie","Tweede auto","Beurs","Kind","Vakantie","Salaris","Verbouwing","Nieuwe baan","Kind",
    "Loterij","Auto","Beurs","Kind","Trouwen","Salaris","Huis","Vakantie","Baan","Finish"];
  var EFF = [[0,0,0],[1000,0,0],[0,0,0],[0,0,1],[500,0,0],[-500,0,0],[0,1,0],[-300,0,0],[0,0,2],[0,0,1],
    [2000,0,0],[400,0,0],[0,1,0],[600,0,0],[0,0,1],[-400,0,0],[1000,0,0],[0,0,2],[400,0,0],[0,0,1],
    [1500,0,0],[0,1,0],[-600,0,0],[0,0,1],[0,0,1],[800,0,0],[0,0,2],[-500,0,0],[500,0,0],[0,0,0]];
  var pos, geld, autos, kinderen, worpen, klaar, begin, log;
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(6, 112px)";
  rooster.style.gap = "5px";
  vlak.appendChild(rooster);
  var bediening = document.createElement("p"); bediening.className = "klad"; vlak.appendChild(bediening);
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);

  function waarde() { return Math.max(0, geld + autos * 3000 + kinderen * 2500); }
  function nieuw() {
    pos = 0; geld = 1000; autos = 0; kinderen = 0; worpen = 0; klaar = false; begin = Date.now();
    log = ["Je begint met 1000 euro."];
    klad.textContent = "Klik Draai en reis naar de finish. Hoe rijker en voller je leven, hoe hoger de score.";
    Speelhal.bezig(waarde());
    teken();
  }
  function einde() {
    klaar = true;
    Speelhal.klaar({ score: waarde(), zetten: worpen, gewonnen: waarde() > 1000, tijdMs: Date.now() - begin,
      detail: geld + " euro, " + autos + " auto's, " + kinderen + " kinderen." });
    teken();
  }
  function draai() {
    if (klaar) return;
    var ogen = 1 + Math.floor(Math.random() * 6);
    pos = Math.min(EIND, pos + ogen); worpen++;
    var e = EFF[pos];
    geld += e[0]; autos += e[1]; kinderen += e[2];
    log.unshift("Worp " + worpen + ": " + ogen + " naar " + NAMEN[pos] +
      (e[0] ? " (" + (e[0] > 0 ? "+" : "") + e[0] + " euro)" : "") + (e[1] ? " (+auto)" : "") + (e[2] ? " (+kind)" : ""));
    Speelhal.bezig(waarde());
    if (pos >= EIND) return einde();
    teken();
  }
  function teken() {
    rooster.innerHTML = "";
    for (var i = 0; i < EIND; i++) {
      var vak = document.createElement("div");
      vak.className = "knopje klein";
      vak.style.cssText = "width:112px;height:52px;display:flex;flex-direction:column;align-items:center;justify-content:center;" +
        "font:.7rem system-ui;background:" + (i === pos ? "#c7d7ff" : i === EIND - 1 ? "#ffe7a3" : "#eef1f8") + ";";
      vak.textContent = NAMEN[i] + (i === pos ? " \u25CF" : "");
      rooster.appendChild(vak);
    }
    bediening.innerHTML = "";
    var b = document.createElement("button");
    b.type = "button"; b.className = "knopje klein"; b.textContent = "Draai";
    b.disabled = klaar; b.addEventListener("click", draai);
    bediening.appendChild(b);
    klad.textContent = "Vak " + pos + "/" + EIND + ". Geld " + geld + ", auto's " + autos + ", kinderen " + kinderen +
      ". Eindscore " + waarde() + ". " + log.slice(0, 4).join(" | ");
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();