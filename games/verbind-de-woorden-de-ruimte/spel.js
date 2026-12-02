// Verbind de woorden: koppel elk woord aan de juiste omschrijving.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var PAREN = [["RAKET", "Hiermee reis je de ruimte in."], ["TELESCOOP", "Hiermee kijk je naar de sterren."], ["ASTRONAUT", "Een ruimtereiziger."], ["MAAN", "Draait rond de aarde."], ["KOMEET", "IJs en steen met een staart."], ["SATELLIET", "Zweeft rond de aarde en stuurt signaal."]];
  var kop = document.createElement("p"); kop.className = "klad";
  var bord = document.createElement("div"); bord.style.display = "flex"; bord.style.gap = "1.2rem"; bord.style.justifyContent = "center";
  vlak.appendChild(kop); vlak.appendChild(bord);
  var links, rechts, gekozenL, score, begin, klaar;
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function nieuw() {
    var paren = shuffle(PAREN);
    links = shuffle(paren.map(function (p, i) { return { t: p[0], paar: i, gedaan: false }; }));
    rechts = shuffle(paren.map(function (p, i) { return { t: p[1], paar: i, gedaan: false }; }));
    gekozenL = null; score = 0; begin = Date.now(); klaar = false; Speelhal.bezig(0); teken();
  }
  function kolom(items, isLinks) {
    var k = document.createElement("div"); k.className = "grid"; k.style.gap = ".4rem"; k.style.maxWidth = "240px";
    items.forEach(function (it) {
      var b = document.createElement("button"); b.type = "button"; b.className = "knopje klein"; b.style.textAlign = "left"; b.textContent = it.t;
      if (it.gedaan) { b.style.background = "#d8f5e3"; b.disabled = true; }
      if (isLinks && gekozenL === it) { b.style.background = "#2563eb"; b.style.color = "#fff"; }
      b.addEventListener("click", function () { if (klaar || it.gedaan) return; if (isLinks) { gekozenL = it; teken(); } else { kies(it); } });
      k.appendChild(b);
    });
    return k;
  }
  function teken() { bord.innerHTML = ""; bord.appendChild(kolom(links, true)); bord.appendChild(kolom(rechts, false)); kop.textContent = "Tik een woord, tik dan de omschrijving die erbij hoort."; }
  function kies(r) {
    if (!gekozenL) return;
    if (r.paar === gekozenL.paar) { gekozenL.gedaan = true; r.gedaan = true; score += 10; Speelhal.bezig(score); gekozenL = null; teken(); if (links.every(function (x) { return x.gedaan; })) eindig(); }
    else { gekozenL = null; teken(); }
  }
  function eindig() { klaar = true; Speelhal.klaar({ score: score, tijdMs: Date.now() - begin, gewonnen: true, detail: "alles verbonden" }); }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
