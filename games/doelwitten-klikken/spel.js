// Doelwitten klikken: raak elk doelwit voor het verdwijnt.
// Elk doelwit is een knopje dat na korte tijd weer weggaat; klik je op tijd,
// dan verdwijnt het meteen en komt het volgende. Hoe verder het spel, hoe
// korter een doelwit blijft staan, dus blijf opletten.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var veld = document.createElement("div");
  veld.style.cssText = "position:relative;width:520px;height:360px;background:#0b1020;" +
    "border-radius:14px;overflow:hidden;";
  vlak.appendChild(veld);
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Klik de rode schijven voordat ze verdwijnen.";
  vlak.appendChild(klad);

  var timer, ronde, score, klaar;

  function nieuw() {
    clearTimeout(timer);
    veld.innerHTML = "";
    ronde = 0; score = 0; klaar = false;
    Speelhal.bezig(0);
    volgende();
  }

  function volgende() {
    if (klaar) return;
    if (ronde >= 16) return einde();
    ronde++;
    var knop = document.createElement("button");
    knop.type = "button";
    knop.className = "knopje klein";
    knop.style.cssText = "position:absolute;width:54px;height:54px;border-radius:50%;" +
      "border:none;background:#ef476f;left:" + Math.floor(Math.random() * 440) + "px;" +
      "top:" + Math.floor(Math.random() * 290) + "px;";
    var geraakt = false;
    knop.addEventListener("click", function () {
      if (geraakt || klaar) return;
      geraakt = true;
      score += 10;
      Speelhal.bezig(score);
      knop.remove();
      volgende();
    });
    veld.appendChild(knop);
    timer = setTimeout(function () {
      knop.remove();
      if (!klaar) volgende();
    }, 950 - Math.min(400, ronde * 25));
  }

  function einde() {
    klaar = true;
    clearTimeout(timer);
    Speelhal.klaar({ score: score, zetten: ronde, gewonnen: score >= 100, detail: score + " punten" });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
