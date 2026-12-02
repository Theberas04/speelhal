// Memory in het donker: cijfers. De kaartjes zijn eerst even te zien.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var KOLOMMEN = 4, PAREN = 8;
  var kaarten, gevonden, omhoog, zetten, klaar, wacht;

  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.cssText = "grid-template-columns:repeat(" + KOLOMMEN + ",72px);gap:8px;";
  vlak.appendChild(rooster);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  function nieuw() {
    kaarten = [];
    for (var i = 1; i <= PAREN; i++) {
      kaarten.push({ sleutel: i, tekst: String(i), klein: false });
      kaarten.push({ sleutel: i, tekst: "●".repeat(i), klein: true });
    }
    for (var k = kaarten.length - 1; k > 0; k--) { var j = Math.floor(Math.random() * (k + 1)); var t = kaarten[k]; kaarten[k] = kaarten[j]; kaarten[j] = t; }
    gevonden = kaarten.map(function () { return false; });
    omhoog = []; zetten = 0; klaar = false; wacht = true;
    klad.textContent = "Even goed kijken... onthoud de kaartjes!";
    Speelhal.bezig(0);
    teken(true);
    setTimeout(function () {
      if (klaar) return;
      klad.textContent = "Koppel elk cijfer aan het kaartje met evenveel stippen.";
      wacht = false;
      teken(false);
    }, 1600);
  }

  function teken(alles) {
    rooster.innerHTML = "";
    for (var i = 0; i < kaarten.length; i++) {
      (function (index, zicht) {
        var vak = document.createElement("button");
        vak.type = "button"; vak.className = "knopje";
        var kaart = kaarten[index];
        vak.style.cssText = "width:72px;height:72px;border-radius:10px;display:grid;place-items:center;padding:2px;" +
          "font-weight:700;background:" + (zicht ? "#ffffff" : "#c9cee0") + ";" +
          "font-size:" + (zicht ? (kaart.klein ? "1rem" : "1.8rem") : "1.8rem") + ";";
        vak.textContent = zicht ? kaart.tekst : "?";
        vak.addEventListener("click", function () { kies(index); });
        rooster.appendChild(vak);
      })(i, alles || gevonden[i] || omhoog.indexOf(i) >= 0);
    }
  }

  function kies(i) {
    if (klaar || wacht || gevonden[i] || omhoog.indexOf(i) >= 0 || omhoog.length >= 2) return;
    omhoog.push(i);
    teken(false);
    if (omhoog.length < 2) return;
    zetten++; Speelhal.bezig(zetten);
    var a = omhoog[0], b = omhoog[1];
    if (kaarten[a].sleutel === kaarten[b].sleutel) {
      gevonden[a] = true; gevonden[b] = true; omhoog = [];
      teken(false);
      if (gevonden.every(Boolean)) eindig();
    } else {
      wacht = true;
      setTimeout(function () { omhoog = []; wacht = false; teken(false); }, 700);
    }
  }

  function eindig() {
    klaar = true;
    klad.textContent = "Alle paren gevonden in " + zetten + " zetten!";
    Speelhal.klaar({ score: zetten, zetten: zetten, gewonnen: true,
      detail: "alle " + PAREN + " paren in " + zetten + " zetten" });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
