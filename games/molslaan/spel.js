// Mollen slaan: dertig seconden, drie bij drie.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 3, gaten, score, tijd, loop, klokLoop, klaar, huidige;
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(" + N + ", 104px)";
  rooster.style.gap = "8px";
  vlak.appendChild(rooster);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);
  var vakken = [];

  for (var i = 0; i < N * N; i++) {
    var vak = document.createElement("button");
    vak.type = "button";
    vak.className = "knopje";
    vak.style.cssText = "width:104px;height:104px;border-radius:16px;font-size:2.4rem;background:#eef1f9";
    (function (index) { vak.addEventListener("click", function () { sla(index); }); })(i);
    rooster.appendChild(vak);
    vakken.push(vak);
  }

  function nieuw() {
    score = 0; tijd = 30; klaar = false; huidige = -1;
    Speelhal.bezig(0);
    klad.textContent = "Nog " + tijd + " seconden.";
    vakken.forEach(function (v) { v.textContent = ""; v.style.background = "#eef1f9"; });
    clearInterval(loop); clearInterval(klokLoop);
    loop = setInterval(function () { laatZien(); }, 900);
    klokLoop = setInterval(function () {
      tijd--;
      klad.textContent = "Nog " + tijd + " seconden -- score " + score;
      if (tijd <= 0) einde();
    }, 1000);
  }

  function laatZien() {
    if (klaar) return;
    if (huidige >= 0) vakken[huidige].textContent = "";
    huidige = Math.floor(Math.random() * N * N);
    vakken[huidige].textContent = "\U0001F9A6";
  }

  function sla(i) {
    if (klaar) return;
    if (i === huidige) {
      score += 10;
      Speelhal.bezig(score);
      vakken[i].textContent = "\U0001F4A5";
      huidige = -1;
      setTimeout(function () { vakken[i].textContent = ""; }, 180);
    } else {
      score = Math.max(0, score - 3);
      Speelhal.bezig(score);
      vakken[i].style.background = "#fde8e8";
      setTimeout(function () { vakken[i].style.background = "#eef1f9"; }, 150);
    }
  }

  function einde() {
    klaar = true;
    clearInterval(loop); clearInterval(klokLoop);
    vakken.forEach(function (v) { v.textContent = ""; });
    klad.textContent = "Afgelopen met " + score + " punten.";
    Speelhal.klaar({ score: score, gewonnen: true, detail: score + " punten in 30 seconden" });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
