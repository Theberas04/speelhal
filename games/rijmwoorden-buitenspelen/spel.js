// Rijmwoorden: koppel de woorden die op elkaar rijmen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var PAREN = [["BALLON", "KANON"], ["TOUWJE", "VROUWTJE"], ["KNIKKER", "KIKKER"], ["STEP", "SCHEP"], ["KRIJT", "KWIJT"]];
  var kop = document.createElement("p"); kop.className = "klad";
  var bord = document.createElement("div"); bord.style.display = "flex"; bord.style.gap = "1.4rem"; bord.style.justifyContent = "center";
  vlak.appendChild(kop); vlak.appendChild(bord);
  var links, rechts, gekozenL, score, begin, klaar;
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function nieuw() {
    var paren = shuffle(PAREN);
    links = shuffle(paren.map(function (p, i) { return { t: p[0], paar: i, gedaan: false }; }));
    rechts = shuffle(paren.map(function (p, i) { return { t: p[1], paar: i, gedaan: false }; }));
    gekozenL = null; score = 0; begin = Date.now(); klaar = false; Speelhal.bezig(0); teken();
  }
  function maakKolom(items, isLinks) {
    var k = document.createElement("div"); k.className = "grid"; k.style.gap = ".4rem";
    items.forEach(function (it) {
      var b = document.createElement("button"); b.type = "button"; b.className = "knopje klein"; b.style.fontWeight = "700"; b.textContent = it.t;
      if (it.gedaan) { b.style.background = "#d8f5e3"; b.disabled = true; }
      if (isLinks && gekozenL === it) { b.style.background = "#2563eb"; b.style.color = "#fff"; }
      b.addEventListener("click", function () {
        if (klaar || it.gedaan) return;
        if (isLinks) { gekozenL = it; teken(); } else { kies(it); }
      });
      k.appendChild(b);
    });
    return k;
  }
  function teken() { bord.innerHTML = ""; bord.appendChild(maakKolom(links, true)); bord.appendChild(maakKolom(rechts, false)); kop.textContent = "Koppel elk woord met een woord dat erop rijmt."; }
  function kies(r) {
    if (!gekozenL) return;
    if (r.paar === gekozenL.paar) { gekozenL.gedaan = true; r.gedaan = true; score += 10; Speelhal.bezig(score); gekozenL = null; teken(); if (links.every(function (x) { return x.gedaan; })) eindig(); }
    else { gekozenL = null; teken(); }
  }
  function eindig() { klaar = true; Speelhal.klaar({ score: score, tijdMs: Date.now() - begin, gewonnen: true, detail: "alle rijmwoorden gevonden" }); }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
