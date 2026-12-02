// Luizenleven: gooi de onderdelen van je kever bij elkaar.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var DELEN = [[6, "lijf", 1], [5, "kop", 1], [4, "ogen", 2], [3, "poten", 6], [2, "voelsprieten", 2], [1, "dekschilden", 2]];
  var MAXWORPEN = 40;
  var heb, worpen, klaar, laatste;
  var kop = document.createElement("p");
  kop.className = "klad";
  vlak.appendChild(kop);
  var lijst = document.createElement("p");
  lijst.style.cssText = "font-size:1.05rem;line-height:1.7;";
  vlak.appendChild(lijst);
  var dobbels = document.createElement("p");
  dobbels.style.cssText = "font-size:2rem;font-weight:700;text-align:center;";
  vlak.appendChild(dobbels);
  var gooiKnop = document.createElement("button");
  gooiKnop.type = "button"; gooiKnop.className = "knopje"; gooiKnop.textContent = "Gooien";
  gooiKnop.addEventListener("click", gooi);
  vlak.appendChild(gooiKnop);

  function nieuw() { heb = {}; DELEN.forEach(function (d) { heb[d[0]] = 0; }); worpen = 0; klaar = false; laatste = "-"; Speelhal.bezig(0); teken(); }

  function teken() {
    var aantal = 0, totaal = 0;
    DELEN.forEach(function (d) { aantal += heb[d[0]]; totaal += d[2]; });
    kop.textContent = "Worp " + worpen + " van " + MAXWORPEN + " -- laatst " + laatste + " -- " + aantal + " van " + totaal + " onderdelen.";
    lijst.innerHTML = DELEN.map(function (d) { return d[1] + ": " + heb[d[0]] + " van " + d[2]; }).join("<br>");
    dobbels.textContent = laatste === "-" ? "" : laatste;
  }

  function gooi() {
    if (klaar) return;
    laatste = 1 + Math.floor(Math.random() * 6);
    var d = DELEN.filter(function (x) { return x[0] === laatste; })[0];
    if (d && heb[d[0]] < d[2]) heb[d[0]]++;
    worpen++;
    var aantal = 0, totaal = 0;
    DELEN.forEach(function (x) { aantal += heb[x[0]]; totaal += x[2]; });
    Speelhal.bezig(aantal * 10);
    teken();
    if (aantal === totaal) { klaar = true; Speelhal.klaar({ score: 120, gewonnen: true, detail: "kever compleet in " + worpen + " worpen" }); }
    else if (worpen >= MAXWORPEN) { klaar = true; Speelhal.klaar({ score: aantal * 10, gewonnen: false, detail: aantal + " van " + totaal + " onderdelen" }); }
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
