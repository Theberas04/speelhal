// Getallenvriendjes zoeken: tik twee getallen aan die samen 10 zijn.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 5, H = 4;
  var waarden, weg, keuze, score, klaar;
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(" + B + ", 64px)";
  vlak.appendChild(rooster);
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Tik twee getallen aan die samen 10 zijn.";
  vlak.appendChild(klad);

  function nieuw() {
    waarden = [];
    for (var i = 0; i < (B * H) / 2; i++) {
      var a = 1 + Math.floor(Math.random() * 9);
      waarden.push(a);
      waarden.push(10 - a);
    }
    for (var j = waarden.length - 1; j > 0; j--) {
      var r = Math.floor(Math.random() * (j + 1));
      var t = waarden[j]; waarden[j] = waarden[r]; waarden[r] = t;
    }
    weg = waarden.map(function () { return false; });
    keuze = null; score = 0; klaar = false;
    Speelhal.bezig(0);
    teken();
  }

  function alles() {
    for (var i = 0; i < weg.length; i++) if (!weg[i]) return false;
    return true;
  }

  function klik(i) {
    if (klaar || weg[i]) return;
    if (keuze === null) { keuze = i; teken(); return; }
    if (keuze === i) { keuze = null; teken(); return; }
    if (waarden[keuze] + waarden[i] === 10) {
      weg[keuze] = true; weg[i] = true; keuze = null;
      score += 10; Speelhal.bezig(score); teken();
      if (alles()) einde();
    } else {
      keuze = i; teken();
    }
  }

  function einde() {
    klaar = true;
    Speelhal.klaar({ score: score, gewonnen: true, detail: "alle vriendjes gevonden" });
  }

  function teken() {
    rooster.innerHTML = "";
    for (var i = 0; i < B * H; i++) {
      var k = document.createElement("button");
      k.type = "button";
      k.className = "knopje";
      k.style.cssText = "width:64px;height:64px;font-weight:700;font-size:1.4rem;";
      if (weg[i]) {
        k.textContent = "";
        k.style.background = "#eef1f9";
      } else {
        k.textContent = waarden[i];
        k.style.background = i === keuze ? "#2563eb" : "#fff";
        k.style.color = i === keuze ? "#fff" : "#1b1f2a";
      }
      k.addEventListener("click", function (ii) { return function () { klik(ii); }; }(i));
      rooster.appendChild(k);
    }
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();