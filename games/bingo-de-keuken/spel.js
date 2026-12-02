// Bingo: roep woorden en streep ze af op je kaart.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var POOL = ["BORD", "VORK", "MES", "LEPEL", "PAN", "POT", "KETEL", "OVEN", "GLAS", "KOPJE", "KOM", "ZEEF", "MIXER", "DEKSEL", "SPATEL", "TREKTER", "GARDE", "KANEEL", "PEPER", "SUIKER", "MELK", "BOTER", "BROOD", "KAAS", "TOMAAT", "WORTEL", "AARDAPPEL", "KOELKAST", "FORNUIS"];
  var kop = document.createElement("p"); kop.className = "klad"; kop.style.minHeight = "1.2em";
  var roepvak = document.createElement("p"); roepvak.style.cssText = "font-size:1.4rem;font-weight:700;text-align:center;min-height:1.6em;";
  var roep = document.createElement("button"); roep.type = "button"; roep.className = "knopje klein"; roep.textContent = "Roep een woord";
  var kaartEl = document.createElement("div"); kaartEl.className = "grid"; kaartEl.style.justifyContent = "center"; kaartEl.style.marginTop = ".6rem";
  vlak.appendChild(kop); vlak.appendChild(roepvak); vlak.appendChild(roep); vlak.appendChild(kaartEl);
  var kaart, geroepen, gemarkeerd, klaar, begin, score, rest;
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function nieuw() {
    kaart = shuffle(POOL).slice(0, 9);
    geroepen = []; gemarkeerd = {}; klaar = false; begin = Date.now(); score = 0;
    rest = shuffle(POOL).slice(); Speelhal.bezig(0); roepvak.textContent = "";
    teken();
  }
  function call() {
    if (klaar || !rest.length) return;
    var w = rest.pop();
    geroepen.push(w); roepvak.textContent = w;
    var heeft = kaart.indexOf(w) >= 0;
    kop.textContent = heeft ? "Ja! Streep hem af op je kaart." : "Niet op je kaart. Roep nog een woord.";
  }
  function teken() {
    kaartEl.style.gridTemplateColumns = "repeat(3, 96px)";
    kaartEl.innerHTML = "";
    kaart.forEach(function (w, i) {
      var b = document.createElement("button"); b.type = "button"; b.className = "knopje"; b.style.cssText = "font-weight:700;font-size:.95rem;padding:.3rem;";
      b.textContent = w;
      if (gemarkeerd[i]) { b.style.background = "#d8f5e3"; b.disabled = true; }
      b.addEventListener("click", function () {
        if (klaar || gemarkeerd[i]) return;
        if (geroepen.indexOf(w) >= 0) { gemarkeerd[i] = true; score += 5; Speelhal.bezig(score); teken(); check(); }
        else { b.style.background = "#f8d7da"; setTimeout(function () { b.style.background = ""; }, 300); }
      });
      kaartEl.appendChild(b);
    });
  }
  function check() {
    var lijnen = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
    for (var i = 0; i < lijnen.length; i++) {
      if (lijnen[i].every(function (k) { return gemarkeerd[k]; })) return eindig(true);
    }
    if (!rest.length) eindig(false);
  }
  function eindig(gewonnen) {
    klaar = true;
    Speelhal.klaar({ score: score + (gewonnen ? 50 : 0), tijdMs: Date.now() - begin, gewonnen: gewonnen,
      detail: gewonnen ? "volle kaartrij!" : "kaart niet vol geroepen" });
  }
  roep.addEventListener("click", call);
  window.spelOpnieuw = nieuw;
  nieuw();
})();
