// Memory: Memory in het donker: vruchten van de zomer
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var SYMBOLEN = ["🍒", "🍓", "🍇", "🍑", "🍉", "🍊", "🍋", "🍍", "🥝", "🫐", "🍈", "🥭"];
  var KOLOMMEN = 4;
  var PAREN = 8;
  var DONKER = true;
  var kaarten, gevonden, omhoog, zetten, klaar, wacht;
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(" + KOLOMMEN + ", 56px)";
  rooster.style.gap = "6px";
  vlak.appendChild(rooster);
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "De kaartjes zijn even te zien; onthoud ze goed. Tik daarna twee dezelfde. Minder zetten is beter.";
  vlak.appendChild(klad);

  function nieuw() {
    var rij = [];
    for (var i = 0; i < PAREN; i++) rij.push(i);
    kaarten = rij.concat(rij);
    for (var i = kaarten.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = kaarten[i]; kaarten[i] = kaarten[j]; kaarten[j] = t;
    }
    gevonden = kaarten.map(function () { return false; });
    omhoog = []; zetten = 0; klaar = false; wacht = false;
    Speelhal.bezig(0);
    teken(DONKER);
    if (DONKER) setTimeout(function () { if (!klaar) teken(false); }, 1300);
  }

  function teken(alles) {
    rooster.innerHTML = "";
    for (var i = 0; i < kaarten.length; i++) {
      var zicht = alles || gevonden[i] || omhoog.indexOf(i) >= 0;
      (function (index, zichtbaar) {
        var vak = document.createElement("button");
        vak.type = "button";
        vak.className = "knopje";
        vak.style.cssText = "width:56px;height:56px;font-size:1.5rem;line-height:1;border-radius:9px;" +
          "background:" + (zichtbaar ? "#ffffff" : "#c9cee0") + ";";
        vak.textContent = zichtbaar ? SYMBOLEN[kaarten[index]] : "";
        vak.addEventListener("click", function () { kies(index); });
        rooster.appendChild(vak);
      })(i, zicht);
    }
  }

  function kies(i) {
    if (klaar || wacht || gevonden[i] || omhoog.indexOf(i) >= 0 || omhoog.length >= 2) return;
    omhoog.push(i);
    teken(false);
    if (omhoog.length < 2) return;
    zetten++;
    Speelhal.bezig(zetten);
    var a = omhoog[0], b = omhoog[1];
    if (kaarten[a] === kaarten[b]) {
      gevonden[a] = true; gevonden[b] = true; omhoog = [];
      teken(false);
      if (gevonden.every(Boolean)) eindig();
    } else {
      wacht = true;
      setTimeout(function () { omhoog = []; wacht = false; teken(false); }, 650);
    }
  }

  function eindig() {
    klaar = true;
    Speelhal.klaar({
      score: zetten,
      zetten: zetten,
      gewonnen: true,
      detail: "alle " + PAREN + " paren in " + zetten + " zetten"
    });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
