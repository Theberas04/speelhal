// Tegels leggen in tempo: leg het patroon voor de tijd om is.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 3, TIJD = 30;
  var doel, bord, klaar = false, score = 0, ronde = 0, tijd = TIJD, klokLoop = null;
  var kop = document.createElement("p"); kop.className = "klad"; vlak.appendChild(kop);
  var doelvak = document.createElement("div");
  doelvak.style.cssText = "display:grid;grid-template-columns:repeat(3,22px);gap:3px;justify-content:center;margin:.4rem 0";
  vlak.appendChild(doelvak);
  var bordvak = document.createElement("div");
  bordvak.style.cssText = "display:grid;grid-template-columns:repeat(3,74px);grid-template-rows:repeat(3,74px);gap:6px;justify-content:center";
  vlak.appendChild(bordvak);
  var meld = document.createElement("p"); meld.className = "klad"; meld.style.minHeight = "1.2em";
  vlak.appendChild(meld);

  function nieuwDoel() {
    doel = []; for (var i = 0; i < N * N; i++) doel.push(Math.random() < 0.5 ? 1 : 0);
    bord = []; for (var j = 0; j < N * N; j++) bord.push(0);
    tekenDoel(); teken();
  }
  function tekenDoel() {
    doelvak.innerHTML = "";
    doel.forEach(function (d) {
      var v = document.createElement("div");
      v.style.cssText = "width:22px;height:22px;border-radius:4px;background:" + (d ? "#2563eb" : "#eef1f9");
      doelvak.appendChild(v);
    });
  }
  function teken() {
    kop.textContent = "Nog " + tijd + " s -- score " + score + " -- maak het kleine patroon na.";
    bordvak.innerHTML = "";
    bord.forEach(function (w, i) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje";
      b.style.cssText = "background:" + (w ? "#2563eb" : "#eef1f9") + ";border-radius:10px";
      b.addEventListener("click", function () { tik(i); });
      bordvak.appendChild(b);
    });
  }
  function tik(i) {
    if (klaar) return;
    bord[i] = bord[i] ? 0 : 1;
    Speelhal.bezig(score);
    teken();
    if (bord.join("") === doel.join("")) {
      score += 10; ronde++; tijd += 3; meld.textContent = "Goed! Patroon " + ronde + " gehaald (+3 s)."; meld.style.color = "#0f9d58";
      Speelhal.bezig(score); nieuwDoel();
    }
  }
  function einde() {
    klaar = true; clearInterval(klokLoop);
    kop.textContent = "Tijd om! Score " + score + " (" + ronde + " patronen).";
    Speelhal.klaar({ score: score, zetten: ronde, gewonnen: ronde >= 3, detail: ronde + " patronen gelegd" });
  }
  function nieuw() {
    score = 0; ronde = 0; tijd = TIJD; klaar = false; meld.textContent = "";
    Speelhal.bezig(0); nieuwDoel();
    clearInterval(klokLoop);
    klokLoop = setInterval(function () { tijd--; if (tijd <= 0) { einde(); return; } teken(); }, 1000);
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
