// Wat hoort er niet bij? Wijs het vreemde woord aan.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var DATA = [["MAAN", "ZON", "STER", "LEPEL"], ["RAKET", "SATELLIET", "ASTRONAUT", "PAN"], ["MARS", "VENUS", "JUPITER", "BORD"], ["KOMEET", "METEOR", "PLANEET", "KAAS"], ["TELESCOOP", "KRATER", "NEVEL", "VORK"], ["AARDE", "SATURNUS", "ALIEN", "MELK"]];
  var kop = document.createElement("p"); kop.className = "klad";
  var bord = document.createElement("div"); bord.className = "grid"; bord.style.gap = ".5rem"; bord.style.justifyItems = "center";
  vlak.appendChild(kop); vlak.appendChild(bord);
  var lijst, index, score, begin, klaar;
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function nieuw() { lijst = shuffle(DATA); index = 0; score = 0; begin = Date.now(); klaar = false; Speelhal.bezig(0); toon(); }
  function toon() {
    if (index >= lijst.length) return eindig();
    bord.innerHTML = "";
    var it = lijst[index];
    kop.textContent = "Welk woord hoort er niet bij? (" + (index + 1) + "/" + lijst.length + ")";
    shuffle(it).forEach(function (w) {
      var b = document.createElement("button"); b.type = "button"; b.className = "knopje klein"; b.style.minWidth = "160px"; b.textContent = w;
      b.addEventListener("click", function () {
        if (klaar) return;
        if (w === it[3]) { b.style.background = "#d8f5e3"; score += 10; Speelhal.bezig(score); index++; setTimeout(toon, 300); }
        else { b.style.background = "#f8d7da"; b.disabled = true; }
      });
      bord.appendChild(b);
    });
  }
  function eindig() { klaar = true; Speelhal.klaar({ score: score, tijdMs: Date.now() - begin, gewonnen: true, detail: "alles aangewezen" }); }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
