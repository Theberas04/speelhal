// Memory groot: vlaggen. Zoek de twee kaartjes met dezelfde vlag.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var VLAGGEN = [
    { naam: "Nederland", strepen: ["#ae1c28", "#ffffff", "#21468b"], richting: "h" },
    { naam: "Duitsland", strepen: ["#000000", "#dd0000", "#ffce00"], richting: "h" },
    { naam: "Belgie", strepen: ["#000000", "#ffd90c", "#ff0000"], richting: "v" },
    { naam: "Frankrijk", strepen: ["#0055a4", "#ffffff", "#ef4135"], richting: "v" },
    { naam: "Italie", strepen: ["#009246", "#ffffff", "#ce2b37"], richting: "v" },
    { naam: "Ierland", strepen: ["#169b62", "#ffffff", "#ff883e"], richting: "v" },
    { naam: "Roemenie", strepen: ["#002b7f", "#fcd116", "#ce1126"], richting: "v" },
    { naam: "Rusland", strepen: ["#ffffff", "#0039a6", "#d52b1e"], richting: "h" },
    { naam: "Oostenrijk", strepen: ["#ed2939", "#ffffff", "#ed2939"], richting: "h" },
    { naam: "Polen", strepen: ["#ffffff", "#dc143c"], richting: "h" },
    { naam: "Oekraine", strepen: ["#0057b7", "#ffd700"], richting: "h" },
    { naam: "Colombia", strepen: ["#fcd116", "#003893", "#ce1126"], richting: "h" }
  ];
  var KOLOMMEN = 6, PAREN = 12;
  var kaarten, gevonden, omhoog, zetten, klaar, wacht;

  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.cssText = "grid-template-columns:repeat(" + KOLOMMEN + ",52px);gap:6px;";
  vlak.appendChild(rooster);
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Tik twee kaartjes met dezelfde vlag. Minder zetten is beter.";
  vlak.appendChild(klad);

  function maakVlag(v) {
    var box = document.createElement("div");
    box.style.cssText = "width:100%;height:100%;border:1px solid #c9cee0;border-radius:4px;display:flex;" +
      (v.richting === "v" ? "flex-direction:row;" : "flex-direction:column;");
    v.strepen.forEach(function (c) {
      var s = document.createElement("div");
      s.style.cssText = "flex:1;background:" + c + ";";
      box.appendChild(s);
    });
    return box;
  }

  function nieuw() {
    var rij = [];
    for (var i = 0; i < PAREN; i++) rij.push(i);
    kaarten = rij.concat(rij);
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
        vak.style.cssText = "width:52px;height:52px;border-radius:9px;padding:2px;display:grid;place-items:center;" +
          "background:" + (zicht ? "#ffffff" : "#c9cee0") + ";";
        if (zicht) {
          vak.appendChild(maakVlag(VLAGGEN[kaarten[index]]));
        } else {
          vak.textContent = "?";
          vak.style.fontSize = "1.4rem";
        }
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
      setTimeout(function () { omhoog = []; wacht = false; teken(false); }, 650);
    }
  }

  function eindig() {
    klaar = true;
    Speelhal.klaar({ score: zetten, zetten: zetten, gewonnen: true,
      detail: "alle " + PAREN + " vlaggen in " + zetten + " zetten" });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
