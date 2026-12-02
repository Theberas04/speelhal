// Bingo: het lichaam. Markeer het vakje dat wordt omgeroepen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var POOL = ["hoofd", "haar", "oog", "neus", "mond", "oor", "tand", "tong",
    "nek", "schouder", "arm", "hand", "buik", "rug", "been", "knie", "voet", "teen"];
  var kaart = [], volgorde = [], i = 0, markeer = [], geroepen = "", klaar = false, begin = Date.now();

  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.cssText = "grid-template-columns:repeat(3,minmax(80px,120px));gap:.4rem;";
  var oproep = document.createElement("p");
  oproep.style.cssText = "font:700 1.4rem system-ui;text-align:center;min-height:1.6rem;margin:.5rem 0";
  var knop = document.createElement("button");
  knop.type = "button"; knop.className = "knopje klein"; knop.textContent = "Volgend woord";
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(oproep); vlak.appendChild(rooster); vlak.appendChild(knop); vlak.appendChild(klad);

  function schud(a) { for (var k = a.length - 1; k > 0; k--) { var j = Math.floor(Math.random() * (k + 1)); var t = a[k]; a[k] = a[j]; a[j] = t; } return a; }

  function nieuw() {
    kaart = schud(POOL.slice()).slice(0, 9);
    volgorde = schud(kaart.slice());
    i = 0; markeer = kaart.map(function () { return false; });
    geroepen = ""; klaar = false; begin = Date.now();
    oproep.textContent = "Klaar om te bingo\u00ebn";
    klad.textContent = "Druk op Volgend woord en markeer het vakje met dat woord.";
    Speelhal.bezig(0);
    teken();
  }

  function roep() {
    if (klaar) return;
    if (i >= volgorde.length) { i = 0; volgorde = schud(volgorde); }
    geroepen = volgorde[i]; i++;
    oproep.textContent = "Omgeroepen: " + geroepen;
  }

  function klik(index) {
    if (klaar || !geroepen) return;
    if (kaart[index] === geroepen) {
      markeer[index] = true;
      Speelhal.bezig(markeer.filter(Boolean).length);
      teken();
      if (heeftLijn()) return einde();
    }
  }

  function heeftLijn() {
    var L = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
    return L.some(function (l) { return l.every(function (k) { return markeer[k]; }); });
  }

  function einde() {
    klaar = true;
    oproep.textContent = "Bingo!";
    klad.textContent = "Je had een volle rij in " + i + " oproepen.";
    Speelhal.klaar({ score: i, zetten: i, gewonnen: true, tijdMs: Date.now() - begin,
      detail: "bingo met " + i + " oproepen" });
  }

  function teken() {
    rooster.innerHTML = "";
    kaart.forEach(function (w, index) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje klein";
      b.style.cssText = "min-height:56px;font-size:1rem;" + (markeer[index] ? "background:#d8f3e2;color:#0f9d58;font-weight:700;" : "");
      b.textContent = w;
      b.addEventListener("click", function () { klik(index); });
      rooster.appendChild(b);
    });
  }

  knop.addEventListener("click", roep);
  window.spelOpnieuw = nieuw;
  nieuw();
})();
