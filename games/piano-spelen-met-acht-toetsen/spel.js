// Piano spelen met acht toetsen: volg het liedje dat knippert.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 8, MAX = 12;
  var reeks, invoer, bezig, score, klaar, tijden = [];
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:.8rem;align-items:center;max-width:560px;text-align:center";
  var toetsEl = document.createElement("div");
  toetsEl.style.cssText = "display:flex;gap:.4rem;flex-wrap:wrap;justify-content:center";
  var klad = document.createElement("p"); klad.className = "klad";
  scherm.appendChild(toetsEl); scherm.appendChild(klad);
  vlak.appendChild(scherm);
  var toetsen = [];

  for (var i = 0; i < N; i++) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "knopje klein";
    b.style.cssText = "width:52px;height:84px;background:#fff;border:1px solid #c9cede;border-radius:8px;";
    b.textContent = "";
    (function (index) { b.addEventListener("click", function () { klik(index); }); })(i);
    toetsEl.appendChild(b);
    toetsen.push(b);
  }

  function nieuw() {
    clearTijden();
    tijden = [];
    reeks = []; invoer = []; bezig = false; score = 0; klaar = false;
    klad.textContent = "Kijk goed en speel het liedje na.";
    Speelhal.bezig(0);
    naVolgende();
  }
  function clearTijden() { for (var i = 0; i < tijden.length; i++) clearTimeout(tijden[i]); }
  function naVolgende() {
    if (klaar) return;
    reeks.push(Math.floor(Math.random() * N));
    score = reeks.length;
    Speelhal.bezig(score);
    klad.textContent = "Liedje " + reeks.length + " van " + MAX + ". Kijk goed...";
    speel();
  }
  function speel() {
    bezig = true;
    var i = 0;
    function flits() {
      if (klaar) return;
      if (i >= reeks.length) { bezig = false; invoer = []; klad.textContent = "Jouw beurt: speel het liedje na."; return; }
      var k = reeks[i]; i += 1;
      licht(k);
      tijden.push(setTimeout(flits, 460));
    }
    flits();
  }
  function licht(k) {
    var b = toetsen[k];
    b.style.background = "#2563eb"; b.style.color = "#fff";
    tijden.push(setTimeout(function () { b.style.background = "#fff"; b.style.color = "#1b1f2a"; }, 280));
  }
  function klik(k) {
    if (bezig || klaar) return;
    invoer.push(k);
    if (k !== reeks[invoer.length - 1]) return einde(false);
    if (invoer.length === reeks.length) {
      score = reeks.length; Speelhal.bezig(score);
      klad.textContent = "Goed! Score " + score + ".";
      if (reeks.length >= MAX) return einde(true);
      tijden.push(setTimeout(naVolgende, 650));
    }
  }
  function einde(gewonnen) {
    klaar = true; clearTijden();
    klad.textContent = gewonnen ? "Alle " + MAX + " liedjes goed!" : "Fout. Je kwam tot " + score + ".";
    Speelhal.klaar({ score: score, gewonnen: gewonnen || score >= 5, detail: score + " liedjes" });
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
