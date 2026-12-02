// Verbind de woorden: planten
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var PAREN = [["WORTEL", "Ondergronds deel dat water opneemt"], ["BLAD", "Groen deel dat licht opvangt"], ["BLOEM", "Kleurig deel met stuifmeel"], ["ZAAD", "Waaruit een nieuwe plant groeit"], ["STENGEL", "Draagt de bladeren omhoog"], ["VRUCHT", "Bevat vaak de zaden"]];
  var gekozenLinks, gevonden, klaar, begonnen, startTijd;
  var kolommen = document.createElement("div");
  kolommen.style.cssText = "display:flex;gap:16px;flex-wrap:wrap;align-items:flex-start;";
  var linksVak = document.createElement("div");
  linksVak.className = "grid";
  linksVak.style.gridTemplateColumns = "1fr";
  linksVak.style.gap = "8px";
  var rechtsVak = document.createElement("div");
  rechtsVak.className = "grid";
  rechtsVak.style.gridTemplateColumns = "1fr";
  rechtsVak.style.gap = "8px";
  kolommen.appendChild(linksVak);
  kolommen.appendChild(rechtsVak);
  vlak.appendChild(kolommen);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  function rnd(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function schud(arr) {
    for (var i = arr.length - 1; i > 0; i--) { var j = rnd(0, i); var t = arr[i]; arr[i] = arr[j]; arr[j] = t; }
    return arr;
  }

  function nieuw() {
    gekozenLinks = -1; gevonden = 0; klaar = false; begonnen = false; startTijd = 0;
    Speelhal.bezig(0);
    klad.textContent = "Tik eerst links een woord en dan rechts de juiste omschrijving.";
    linksVak.innerHTML = ""; rechtsVak.innerHTML = "";
    var ordeL = schud(PAREN.map(function (p, i) { return i; }));
    var ordeR = schud(PAREN.map(function (p, i) { return i; }));
    ordeL.forEach(function (i) {
      linksVak.appendChild(maakKnop(PAREN[i][0], function () { kiesLinks(i); }, "#eef1f9"));
    });
    ordeR.forEach(function (i) {
      rechtsVak.appendChild(maakKnop(PAREN[i][1], function () { kiesRechts(i); }, "#eef1f9"));
    });
  }
  function maakKnop(tekst, fn, kleur) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "knopje";
    b.style.cssText = "text-align:left;padding:12px;max-width:260px;background:" + kleur + ";";
    b.textContent = tekst;
    b.addEventListener("click", fn);
    return b;
  }
  function kiesLinks(i) {
    if (klaar) return;
    if (!begonnen) { begonnen = true; startTijd = Date.now(); }
    if (gevondenLeden(i)) return;
    gekozenLinks = i;
    linksVak.innerHTML = "";
    PAREN.forEach(function (p, j) {
      if (gevondenLeden(j)) {
        linksVak.appendChild(maakKnop(p[0], function () {}, "#0f9d58"));
      } else {
        var b = maakKnop(p[0], function () { kiesLinks(j); }, j === i ? "#f6c945" : "#eef1f9");
        linksVak.appendChild(b);
      }
    });
  }
  function kiesRechts(i) {
    if (klaar || gekozenLinks < 0) return;
    if (i === gekozenLinks) {
      gevonden++;
      Speelhal.bezig(gevonden);
      klad.textContent = "Goed: " + PAREN[i][0] + ".";
      gekozenLinks = -1;
      tekenAlles();
      if (gevonden === PAREN.length) einde();
    } else {
      klad.textContent = "Dat hoort er niet bij. Probeer opnieuw.";
    }
  }
  var gemarkeerd = {};
  function gevondenLeden(i) { return !!gemarkeerd[i]; }
  function tekenAlles() {
    linksVak.innerHTML = ""; rechtsVak.innerHTML = "";
    PAREN.forEach(function (p, j) {
      var k = gevondenLeden(j);
      var bl = maakKnop(p[0], function () { kiesLinks(j); }, k ? "#0f9d58" : "#eef1f9");
      if (k) bl.style.color = "#fff";
      linksVak.appendChild(bl);
      var br = maakKnop(p[1], function () { kiesRechts(j); }, k ? "#0f9d58" : "#eef1f9");
      if (k) br.style.color = "#fff";
      rechtsVak.appendChild(br);
    });
  }
  function einde() {
    if (klaar) return;
    klaar = true;
    Speelhal.klaar({ score: 0, tijdMs: begonnen ? Date.now() - startTijd : 0, gewonnen: true,
      detail: "alle " + PAREN.length + " paren verbonden" });
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
