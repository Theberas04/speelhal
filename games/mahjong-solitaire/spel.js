// Mahjong solitaire: haal de steentjes in paren van het bord.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 8, H = 4;
  var TEKENS = ["\u4E00", "\u4E8C", "\u4E09", "\u56DB", "\u4E94", "\u516D", "\u4E03", "\u516B",
    "\u4E5D", "\u4E2D", "\u767C", "\u767D", "\u6771", "\u5357", "\u897F", "\u5317"];
  var bord, gekozen, klaar, zetten, begin;
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(" + B + ", 50px)";
  rooster.style.gap = "6px";
  vlak.appendChild(rooster);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  function schud(a) {
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }

  function nieuw() {
    bord = [];
    for (var i = 0; i < TEKENS.length; i++) { bord.push(TEKENS[i], TEKENS[i]); }
    schud(bord);
    gekozen = []; klaar = false; zetten = 0; begin = Date.now();
    klad.textContent = "Klik twee gelijke steentjes. Een steentje mag als er links of rechts een leeg vakje naast zit.";
    Speelhal.bezig(0);
    teken();
  }

  function vrij(i) {
    var rij = Math.floor(i / B), kol = i % B;
    var links = kol > 0 ? bord[rij * B + kol - 1] : "";
    var rechts = kol < B - 1 ? bord[rij * B + kol + 1] : "";
    return !links || !rechts;
  }

  function heeftZet() {
    var vr = [];
    for (var i = 0; i < bord.length; i++) if (bord[i] && vrij(i)) vr.push(i);
    for (var a = 0; a < vr.length; a++) for (var b = a + 1; b < vr.length; b++)
      if (bord[vr[a]] === bord[vr[b]]) return true;
    return false;
  }

  function herschik() {
    var rest = bord.filter(function (t) { return t; }).sort();
    var vulling = [];
    for (var i = 0; i < bord.length; i++) if (bord[i]) vulling.push(i);
    var poging = 0, j, m;
    do {
      for (j = 0; j < vulling.length; j++) bord[vulling[j]] = rest[j];
      if (!heeftZet()) schud(rest);
      poging++;
    } while (!heeftZet() && poging < 60);
    klad.textContent = "Geen zet meer: de steentjes zijn opnieuw geschud.";
  }

  function klik(i) {
    if (klaar || !bord[i] || !vrij(i)) return;
    var p = gekozen.indexOf(i);
    if (p >= 0) { gekozen.splice(p, 1); teken(); return; }
    gekozen.push(i);
    if (gekozen.length === 2) {
      var a = gekozen[0], b = gekozen[1];
      zetten++; Speelhal.bezig(zetten);
      if (bord[a] === bord[b]) { bord[a] = ""; bord[b] = ""; }
      gekozen = [];
    }
    teken();
    if (!bord.some(function (t) { return t; })) {
      klaar = true;
      Speelhal.klaar({ score: zetten, tijdMs: Date.now() - begin, zetten: zetten, gewonnen: true,
        detail: "Bord leeg in " + zetten + " zetten." });
      return;
    }
    if (!heeftZet()) { herschik(); teken(); }
  }

  function teken() {
    rooster.innerHTML = "";
    for (var i = 0; i < bord.length; i++) {
      var knop = document.createElement("button");
      knop.type = "button";
      knop.className = "knopje";
      var gekozenNu = gekozen.indexOf(i) >= 0;
      knop.style.cssText = "width:50px;height:50px;font-size:1.3rem;border-radius:8px;" +
        "background:" + (!bord[i] ? "#f3f4f9" : gekozenNu ? "#dbe6ff" : vrij(i) ? "#fff" : "#e9ebf2") + ";" +
        "opacity:" + (bord[i] ? "1" : "0.35") + ";";
      knop.textContent = bord[i];
      (function (index) { knop.addEventListener("click", function () { klik(index); }); })(i);
      rooster.appendChild(knop);
    }
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
