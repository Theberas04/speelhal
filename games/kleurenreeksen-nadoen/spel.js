// Kleurenreeksen nadoen: kijk welke kleuren oplichten en doe de reeks precies na.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var KLEUREN = ["#e05353", "#4b7bec", "#0f9d58", "#f59e0b"];
  var reeks = [], invoer = 0, klaar = false, fase = "kijk", beste = 0, knoppen = [];
  var kop = document.createElement("p"); kop.className = "vraag";
  var rooster = document.createElement("div"); rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(2, 120px)"; rooster.style.gap = "12px"; rooster.style.justifyContent = "center";
  vlak.appendChild(kop); vlak.appendChild(rooster);

  function maak() {
    rooster.innerHTML = ""; knoppen = [];
    KLEUREN.forEach(function (k, i) {
      var b = document.createElement("button"); b.type = "button"; b.className = "knopje";
      b.style.cssText = "width:120px;height:90px;border-radius:14px;background:" + k + ";opacity:0.5;padding:0;";
      b.addEventListener("click", function () { klik(i); });
      knoppen.push(b); rooster.appendChild(b);
    });
  }
  function flits(i) {
    return new Promise(function (res) {
      var b = knoppen[i];
      if (!b) return res();
      b.style.opacity = "1"; b.style.transform = "scale(1.06)";
      setTimeout(function () { b.style.opacity = "0.5"; b.style.transform = "scale(1)"; res(); }, 380);
    });
  }
  function nieuw() { reeks = []; beste = 0; klaar = false; maak(); Speelhal.bezig(0); ronde(); }
  function ronde() {
    reeks.push(Math.floor(Math.random() * 4));
    fase = "kijk"; invoer = 0; kop.textContent = "Kijk goed...";
    var i = 0;
    var volgende = function () {
      if (klaar) return;
      if (i >= reeks.length) {
        setTimeout(function () {
          if (!klaar) { fase = "doe"; kop.textContent = "Doe de reeks na (" + reeks.length + ")."; }
        }, 300);
        return;
      }
      flits(reeks[i]).then(function () { i++; setTimeout(volgende, 180); });
    };
    setTimeout(volgende, 500);
  }
  function klik(i) {
    if (klaar || fase !== "doe") return;
    flits(i);
    if (i === reeks[invoer]) {
      invoer++;
      if (invoer === reeks.length) { beste = reeks.length; Speelhal.bezig(beste); setTimeout(function () { if (!klaar) ronde(); }, 500); }
    } else { klaar = true; Speelhal.klaar({ score: beste, zetten: beste, gewonnen: beste >= 5, detail: "reeks van " + beste + " kleuren" }); }
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
