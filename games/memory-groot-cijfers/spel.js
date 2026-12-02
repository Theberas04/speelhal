// Memory groot: cijfers. Koppel het cijfer aan het getal in letters.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = ["EEN", "TWEE", "DRIE", "VIER", "VIJF", "ZES", "ZEVEN", "ACHT", "NEGEN", "TIEN", "ELF", "TWAALF"];
  var KOLOMMEN = 6, PAREN = 12;
  var kaarten, gevonden, omhoog, zetten, klaar, wacht;

  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.cssText = "grid-template-columns:repeat(" + KOLOMMEN + ",58px);gap:6px;";
  vlak.appendChild(rooster);
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Koppel elk cijfer aan het getal in letters. Minder zetten is beter.";
  vlak.appendChild(klad);

  function nieuw() {
    kaarten = [];
    for (var i = 0; i < PAREN; i++) {
      kaarten.push({ sleutel: i, tekst: String(i + 1), klein: false });
      kaarten.push({ sleutel: i, tekst: WOORDEN[i], klein: true });
    }
    for (var k = kaarten.length - 1; k > 0; k--) { var j = Math.floor(Math.random() * (k + 1)); var t = kaarten[k]; kaarten[k] = kaarten[j]; kaarten[j] = t; }
    gevonden = kaarten.map(function () { return false; });
    omhoog = []; zetten = 0; klaar = false; wacht = false;
    Speelhal.bezig(0);
    teken(false);
  }

  function teken(alles) {
    rooster.innerHTML = "";
    for (var i = 0; i < kaarten.length; i++) {
      (function (index, zicht) {
        var vak = document.createElement("button");
        vak.type = "button"; vak.className = "knopje";
        var kaart = kaarten[index];
        vak.style.cssText = "width:58px;height:58px;border-radius:9px;display:grid;place-items:center;padding:2px;" +
          "font-weight:700;background:" + (zicht ? "#ffffff" : "#c9cee0") + ";" +
          "font-size:" + (zicht ? (kaart.klein ? ".62rem" : "1.5rem") : "1.5rem") + ";";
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
      setTimeout(function () { omhoog = []; wacht = false; teken(false); }, 650);
    }
  }

  function eindig() {
    klaar = true;
    Speelhal.klaar({ score: zetten, zetten: zetten, gewonnen: true,
      detail: "alle " + PAREN + " paren in " + zetten + " zetten" });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
