// Bingo met sommen: reken uit en maak een rij vol.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 5;
  var waarden, mark, antwoord, score, goed, klaar;
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(" + N + ", 62px)";
  vlak.appendChild(rooster);
  var vraagVak = document.createElement("div");
  vraagVak.style.cssText = "font:700 1.8rem system-ui;min-height:2.2rem";
  vlak.appendChild(vraagVak);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  function unieke() {
    var uit = [];
    for (var i = 0; i < waarden.length; i++) if (uit.indexOf(waarden[i]) < 0) uit.push(waarden[i]);
    return uit;
  }

  function nieuw() {
    waarden = [];
    for (var i = 0; i < N * N; i++) waarden.push(2 + Math.floor(Math.random() * 23));
    mark = waarden.map(function () { return false; });
    score = 0; goed = 0; klaar = false;
    Speelhal.bezig(0);
    volgende();
    teken();
  }

  function volgende() {
    var opties = unieke();
    var v = opties[Math.floor(Math.random() * opties.length)];
    var a = 1 + Math.floor(Math.random() * (v - 1));
    antwoord = v;
    vraagVak.textContent = a + " + " + (v - a) + " = ?";
    klad.textContent = "Tik het vakje met de uitkomst aan.";
  }

  function lijn() {
    for (var y = 0; y < N; y++) {
      var rij = true, kol = true;
      for (var x = 0; x < N; x++) {
        if (!mark[y * N + x]) rij = false;
        if (!mark[x * N + y]) kol = false;
      }
      if (rij || kol) return true;
    }
    var d1 = true, d2 = true;
    for (var i = 0; i < N; i++) {
      if (!mark[i * N + i]) d1 = false;
      if (!mark[i * N + (N - 1 - i)]) d2 = false;
    }
    return d1 || d2;
  }

  function klik(i) {
    if (klaar || mark[i]) return;
    if (waarden[i] === antwoord) {
      mark[i] = true;
      goed++; score += 10;
      Speelhal.bezig(score);
      if (lijn()) { einde(); return; }
      volgende(); teken();
    } else {
      score = Math.max(0, score - 2);
      Speelhal.bezig(score);
      klad.textContent = "Dat is niet de uitkomst (" + antwoord + ").";
    }
  }

  function einde() {
    klaar = true;
    teken();
    klad.textContent = "Bingo! " + goed + " goed.";
    Speelhal.klaar({ score: score + 100, zetten: goed, gewonnen: true, detail: "bingo na " + goed + " vakjes" });
  }

  function teken() {
    rooster.innerHTML = "";
    for (var i = 0; i < N * N; i++) {
      var k = document.createElement("button");
      k.type = "button";
      k.className = "knopje";
      k.style.cssText = "width:62px;height:62px;font-weight:700;font-size:1rem;";
      k.textContent = waarden[i];
      if (mark[i]) { k.style.background = "#e6f4ec"; k.style.color = "#0f9d58"; }
      k.addEventListener("click", function (ii) { return function () { klik(ii); }; }(i));
      rooster.appendChild(k);
    }
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();