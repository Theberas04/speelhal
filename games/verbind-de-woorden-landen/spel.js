// Verbind de woorden: landen: verbind elk land met de juiste hoofdstad.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var PAAREN = [["Nederland", "Amsterdam"], ["Frankrijk", "Parijs"], ["Duitsland", "Berlijn"], ["Spanje", "Madrid"], ["Italie", "Rome"], ["Belgie", "Brussel"], ["Portugal", "Lissabon"], ["Griekenland", "Athene"]];
  var links = [], rechts = [], gekozen = -1, gevonden = 0, pogingen = 0, klaar = false, begin = 0;

  var bord = document.createElement("div");
  bord.style.cssText = "display:flex;gap:16px;justify-content:center;flex-wrap:wrap;";
  vlak.appendChild(bord);
  var kolL = document.createElement("div");
  kolL.style.cssText = "display:flex;flex-direction:column;gap:10px;";
  bord.appendChild(kolL);
  var kolR = document.createElement("div");
  kolR.style.cssText = "display:flex;flex-direction:column;gap:10px;";
  bord.appendChild(kolR);
  var voet = document.createElement("p");
  voet.className = "klein"; voet.style.textAlign = "center";
  vlak.appendChild(voet);

  function schud(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  function nieuw() {
    klaar = false; gekozen = -1; gevonden = 0; pogingen = 0; begin = Date.now();
    var idx = PAAREN.map(function (_, i) { return i; });
    links = schud(idx.slice());
    rechts = schud(idx.slice());
    Speelhal.bezig(0);
    teken();
  }

  function teken() {
    kolL.innerHTML = ""; kolR.innerHTML = "";
    links.forEach(function (pid, pos) {
      var b = maak(PAAREN[pid][0], pid, "L", pos);
      kolL.appendChild(b);
    });
    rechts.forEach(function (pid, pos) {
      var b = maak(PAAREN[pid][1], pid, "R", pos);
      kolR.appendChild(b);
    });
    voet.textContent = "Gevonden: " + gevonden + " / " + PAAREN.length;
  }

  function maak(tekst, pid, kant, pos) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "knopje";
    b.style.cssText = "padding:14px 16px;min-width:140px;font-size:1rem;text-align:left;";
    b.textContent = tekst;
    b.dataset.kant = kant;
    b.dataset.pid = pid;
    b.dataset.pos = pos;
    b.addEventListener("click", function () { klik(b); });
    return b;
  }

  function klik(b) {
    if (klaar || b.dataset.kant === "klaar") return;
    if (b.dataset.kant === "L") {
      gekozen = parseInt(b.dataset.pid, 10);
      [].forEach.call(kolL.children, function (x) { x.style.outline = ""; });
      b.style.outline = "3px solid #4f46e5";
      return;
    }
    if (gekozen < 0) return;
    pogingen++;
    if (parseInt(b.dataset.pid, 10) === gekozen) {
      b.style.outline = "3px solid #16a34a";
      var lk = links.indexOf(gekozen);
      if (lk >= 0) { kolL.children[lk].dataset.kant = "klaar"; kolL.children[lk].style.background = "#bbf7d0"; kolL.children[lk].style.outline = ""; }
      b.dataset.kant = "klaar"; b.style.background = "#bbf7d0";
      gevonden++;
      Speelhal.bezig(gevonden * 100);
      gekozen = -1;
      if (gevonden === PAAREN.length) einde();
    } else {
      b.style.background = "#fecaca";
      setTimeout(function () { b.style.background = ""; }, 350);
      gekozen = -1;
      [].forEach.call(kolL.children, function (x) { x.style.outline = ""; });
    }
  }

  function einde() {
    klaar = true;
    var ms = Date.now() - begin;
    Speelhal.klaar({ score: Math.max(0, 900 - Math.round(ms / 1000)), tijdMs: ms, zetten: pogingen, gewonnen: true, detail: "alle " + PAAREN.length + " paren verbonden" });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
