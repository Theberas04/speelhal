// Memory in het donker: vlaggen. De kaartjes zijn eerst even te zien.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var VLAGGEN = [
    { naam: "Nederland", strepen: ["#ae1c28", "#ffffff", "#21468b"], richting: "h" },
    { naam: "Duitsland", strepen: ["#000000", "#dd0000", "#ffce00"], richting: "h" },
    { naam: "Belgie", strepen: ["#000000", "#ffd90c", "#ff0000"], richting: "v" },
    { naam: "Frankrijk", strepen: ["#0055a4", "#ffffff", "#ef4135"], richting: "v" },
    { naam: "Italie", strepen: ["#009246", "#ffffff", "#ce2b37"], richting: "v" },
    { naam: "Ierland", strepen: ["#169b62", "#ffffff", "#ff883e"], richting: "v" }
  ];
  var KOLOMMEN = 4, PAREN = 6;
  var kaarten, gevonden, omhoog, zetten, klaar, wacht;

  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.cssText = "grid-template-columns:repeat(" + KOLOMMEN + ",72px);gap:8px;";
  vlak.appendChild(rooster);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  function maakVlag(v, groot) {
    var box = document.createElement("div");
    box.style.cssText = "width:" + (groot ? "100%" : "100%") + ";height:100%;border:1px solid #c9cee0;border-radius:4px;display:flex;" +
      (v.richting === "v" ? "flex-direction:row;" : "flex-direction:column;");
    v.strepen.forEach(function (c) {
      var s = document.createElement("div");
      s.style.cssText = "flex:1;background:" + c + ";";
      box.appendChild(s);
    });
    return box;
  }

  function nieuw() {
    zetten = 0; klaar = false; omhoog = []; wacht = true;
    var rij = [];
    for (var i = 0; i < PAREN; i++) rij.push(i);
    kaarten = rij.concat(rij);
    for (var k = kaarten.length - 1; k > 0; k--) { var j = Math.floor(Math.random() * (k + 1)); var t = kaarten[k]; kaarten[k] = kaarten[j]; kaarten[j] = t; }
    gevonden = kaarten.map(function () { return false; });
    klad.textContent = "Even goed kijken... onthoud de vlaggen!";
    Speelhal.bezig(0);
    teken(true);
    setTimeout(function () {
      if (klaar) return;
      klad.textContent = "Tik twee kaartjes met dezelfde vlag.";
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
        vak.style.cssText = "width:72px;height:72px;border-radius:10px;padding:3px;display:grid;place-items:center;" +
          "background:" + (zicht ? "#ffffff" : "#c9cee0") + ";";
        if (zicht) vak.appendChild(maakVlag(VLAGGEN[kaarten[index]]));
        else { vak.textContent = "?"; vak.style.fontSize = "1.8rem"; }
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
    if (kaarten[a] === kaarten[b]) {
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
    klad.textContent = "Alle vlaggen gevonden in " + zetten + " zetten!";
    Speelhal.klaar({ score: zetten, zetten: zetten, gewonnen: true,
      detail: "alle " + PAREN + " vlaggen in " + zetten + " zetten" });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
