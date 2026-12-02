// Simon zegt: vlaggen. Onthoud de reeks en tik hem na.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var VLAGGEN = [
    { naam: "Nederland", strepen: ["#ae1c28", "#ffffff", "#21468b"], richting: "h" },
    { naam: "Duitsland", strepen: ["#000000", "#dd0000", "#ffce00"], richting: "h" },
    { naam: "Frankrijk", strepen: ["#0055a4", "#ffffff", "#ef4135"], richting: "v" },
    { naam: "Italie", strepen: ["#009246", "#ffffff", "#ce2b37"], richting: "v" }
  ];
  var reeks, invoer, score, klaar, aanHetTonen;
  var knoppen = [];

  var rij = document.createElement("div");
  rij.className = "grid";
  rij.style.cssText = "grid-template-columns:repeat(2,120px);gap:10px;";
  for (var i = 0; i < 4; i++) {
    (function (k) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje";
      b.style.cssText = "width:120px;height:120px;border-radius:14px;padding:8px;display:grid;place-items:center;gap:4px;";
      var box = document.createElement("div");
      box.style.cssText = "width:90px;height:58px;border:1px solid #c9cee0;border-radius:5px;display:flex;" +
        (VLAGGEN[k].richting === "v" ? "flex-direction:row;" : "flex-direction:column;");
      VLAGGEN[k].strepen.forEach(function (c) { var s = document.createElement("div"); s.style.cssText = "flex:1;background:" + c + ";"; box.appendChild(s); });
      b.appendChild(box);
      var naam = document.createElement("span");
      naam.style.cssText = "font-size:.8rem;font-weight:700;";
      naam.textContent = VLAGGEN[k].naam;
      b.appendChild(naam);
      b.addEventListener("click", function () { klik(k); });
      knoppen.push(b);
      rij.appendChild(b);
    })(i);
  }
  vlak.appendChild(rij);
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Kijk goed naar de reeks en tik hem daarna in dezelfde volgorde na.";
  vlak.appendChild(klad);

  function nieuw() {
    reeks = []; invoer = 0; score = 0; klaar = false; aanHetTonen = false;
    Speelhal.bezig(0);
    volgende();
  }

  function volgende() {
    reeks.push(Math.floor(Math.random() * 4));
    toonReeks();
  }

  function toonReeks() {
    aanHetTonen = true;
    var i = 0;
    function stap() {
      if (klaar) { aanHetTonen = false; return; }
      if (i >= reeks.length) { aanHetTonen = false; invoer = 0; return; }
      var k = reeks[i];
      knoppen[k].style.filter = "brightness(1.7)";
      setTimeout(function () {
        knoppen[k].style.filter = "";
        i++;
        setTimeout(stap, 200);
      }, 420);
    }
    setTimeout(stap, 450);
  }

  function knipper(k) {
    knoppen[k].style.filter = "brightness(1.7)";
    setTimeout(function () { knoppen[k].style.filter = ""; }, 180);
  }

  function klik(k) {
    if (klaar || aanHetTonen) return;
    knipper(k);
    if (k === reeks[invoer]) {
      invoer++;
      if (invoer === reeks.length) {
        score = reeks.length;
        Speelhal.bezig(score);
        aanHetTonen = true;
        setTimeout(function () { if (!klaar) volgende(); }, 650);
      }
    } else {
      einde();
    }
  }

  function einde() {
    if (klaar) return;
    klaar = true;
    Speelhal.klaar({ score: score, zetten: score, gewonnen: score > 0,
      detail: score ? "reeks van " + score + " onthouden" : "meteen mis" });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
