// Vang de muis: tik de muis voordat hij wegduikt.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var veld = document.createElement("div");
  veld.style.cssText = "position:relative;width:340px;height:340px;background:#eaf2ff;" +
    "border-radius:14px;overflow:hidden;";
  vlak.appendChild(veld);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);
  var muis = document.createElement("button");
  muis.type = "button";
  muis.style.cssText = "position:absolute;width:54px;height:54px;border-radius:50%;border:none;" +
    "background:#8b5cf6;display:none;cursor:pointer;";
  veld.appendChild(muis);
  var score, klaar, beginTijd, doel = 12, teller, tikker, verstopTimer, staTijd;

  function nieuw() {
    if (tikker) clearInterval(tikker);
    if (verstopTimer) clearTimeout(verstopTimer);
    score = 0; klaar = false; beginTijd = 0; staTijd = 900;
    muis.style.display = "none";
    klad.textContent = "De klok start bij de eerste muis. Raak " + doel + " muizen.";
    Speelhal.bezig(0);
    teken();
  }

  function start() {
    var rest = 30;
    if (!beginTijd) beginTijd = Date.now();
    tikker = setInterval(function () {
      if (klaar) return;
      rest = 30 - (Date.now() - beginTijd) / 1000;
      klad.textContent = "muizen " + score + "/" + doel + "  -  tijd " + Math.max(0, rest).toFixed(0) + "s";
      if (rest <= 0) stop(false);
    }, 100);
    laatZien();
  }

  function laatZien() {
    if (klaar) return;
    muis.style.display = "block";
    muis.style.left = (10 + Math.random() * (veld.clientWidth - 64)) + "px";
    muis.style.top = (10 + Math.random() * (veld.clientHeight - 64)) + "px";
    verstopTimer = setTimeout(function () {
      if (klaar) return;
      muis.style.display = "none";
      verstopTimer = setTimeout(laatZien, 350);
    }, staTijd);
  }

  function vang() {
    if (klaar || muis.style.display === "none") return;
    if (!beginTijd) return start();
    score++; Speelhal.bezig(score);
    clearTimeout(verstopTimer);
    if (score >= doel) return stop(true);
    staTijd = Math.max(420, staTijd - 40);
    muis.style.display = "none";
    verstopTimer = setTimeout(laatZien, 250);
    klad.textContent = "muizen " + score + "/" + doel;
  }

  function stop(gewonnen) {
    klaar = true;
    if (tikker) clearInterval(tikker);
    if (verstopTimer) clearTimeout(verstopTimer);
    muis.style.display = "none";
    Speelhal.klaar({ score: score, tijdMs: Date.now() - beginTijd, gewonnen: gewonnen,
      detail: score + " muizen gevangen" });
  }

  muis.addEventListener("click", vang);
  function teken() { klad.textContent = "Tik op de muis!"; }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
