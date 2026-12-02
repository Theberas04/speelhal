// Anagrammen: techniek: zet de letters in de goede volgorde.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");

  var WOORDEN = ["antenne", "radar", "stekker", "processor", "machine", "katrol"];
  var idx = 0, gebouwd = [], klaar = false, beginTijd = 0;
  var uitleg = document.createElement("p");
  uitleg.className = "klad";
  uitleg.textContent = "Klik de letters in de juiste volgorde.";
  var doelvak = document.createElement("p");
  doelvak.className = "klein";
  doelvak.textContent = "Hussel de letters weer goed.";
  var uitvak = document.createElement("p");
  uitvak.style.cssText = "font-size:1.8rem;letter-spacing:8px;font-weight:700;margin:14px 0;min-height:40px;";
  var letters = document.createElement("div");
  letters.className = "row";
  letters.style.marginTop = "8px";
  var melding = document.createElement("p");
  melding.className = "klein";
  vlak.appendChild(uitleg); vlak.appendChild(uitvak); vlak.appendChild(letters); vlak.appendChild(melding);

  function nieuw() { idx = 0; klaar = false; beginTijd = Date.now(); Speelhal.bezig(0); laad(); }
  function laad() {
    gebouwd = []; melding.textContent = "";
    uitvak.textContent = "";
    var w = WOORDEN[idx], ls = w.split("");
    for (var i = ls.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = ls[i]; ls[i] = ls[j]; ls[j] = t; }
    letters.innerHTML = "";
    ls.forEach(function (ch, k) {
      var b = document.createElement("button");
      b.className = "knopje"; b.textContent = ch.toUpperCase();
      b.style.cssText = "width:38px;height:44px;padding:0;";
      b.dataset.k = k;
      b.addEventListener("click", function () { kies(ch, b); });
      letters.appendChild(b);
    });
  }
  function kies(ch, b) {
    if (klaar || b.disabled) return;
    b.disabled = true; gebouwd.push(ch);
    uitvak.textContent = gebouwd.join(" ").toUpperCase();
    var w = WOORDEN[idx];
    if (gebouwd.length === w.length) {
      var goed = gebouwd.join("") === w;
      if (goed) {
        melding.style.color = "#0f9d58"; melding.textContent = "Goed!";
        idx++; Speelhal.bezig(idx);
        if (idx >= WOORDEN.length) { klaar = true; var ms = Date.now() - beginTijd; Speelhal.klaar({ score: Math.round(ms / 1000), tijdMs: ms, zetten: WOORDEN.length, gewonnen: true, detail: "alle anagrammen" }); }
        else setTimeout(laad, 500);
      } else {
        melding.style.color = "#c0272d"; melding.textContent = "Niet goed, probeer opnieuw.";
        gebouwd = []; uitvak.textContent = "";
        laad();
      }
    }
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
