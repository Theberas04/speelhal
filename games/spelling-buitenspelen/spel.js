// Spelling: kies de juiste schrijfwijze.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var DATA = [["skateboard", ["skatebord", "skateboord"]], ["trampoline", ["trampolien", "trampeline"]], ["schommel", ["schomel", "sgommel"]], ["glijbaan", ["glijbaen", "glijbaan"]], ["verstoppertje", ["verstopertje", "verstoppertje"]], ["picknick", ["picknik", "picnick"]], ["knikker", ["kniker", "knikkur"]], ["touwtje", ["touwtje", "touwdje"]]];
  var kop = document.createElement("p"); kop.className = "klad";
  var bord = document.createElement("div"); bord.className = "grid"; bord.style.gap = ".5rem"; bord.style.justifyItems = "center";
  vlak.appendChild(kop); vlak.appendChild(bord);
  var lijst, index, score, begin, klaar;
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function nieuw() { lijst = shuffle(DATA).slice(0, 8); index = 0; score = 0; begin = Date.now(); klaar = false; Speelhal.bezig(0); toon(); }
  function toon() {
    if (index >= lijst.length) return eindig();
    bord.innerHTML = "";
    kop.textContent = "Welk woord is goed geschreven? (" + (index + 1) + "/" + lijst.length + ")";
    var it = lijst[index];
    shuffle([it[0]].concat(it[1])).forEach(function (w) {
      var b = document.createElement("button"); b.type = "button"; b.className = "knopje klein"; b.style.fontWeight = "700"; b.textContent = w;
      b.addEventListener("click", function () {
        if (klaar) return;
        if (w === it[0]) { b.style.background = "#d8f5e3"; score += 10; Speelhal.bezig(score); index++; setTimeout(toon, 300); }
        else { b.style.background = "#f8d7da"; b.disabled = true; }
      });
      bord.appendChild(b);
    });
  }
  function eindig() { klaar = true; Speelhal.klaar({ score: score, tijdMs: Date.now() - begin, gewonnen: true, detail: "alle woorden gehad" }); }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
