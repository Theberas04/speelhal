// Kleuren zonder buren: kleur de kaart met zo min mogelijk kleuren
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var REGIO = [[[0, 0], [0, 1], [1, 0]], [[0, 2], [1, 2], [2, 2]], [[1, 1], [2, 1], [2, 0]]];
  var KLEUREN = ["#eef1f9", "#2764a8", "#1f8a4c", "#d35400"];
  var kleuren, klaar, begonnen, startTijd;
  var tabel = document.createElement("div");
  tabel.className = "grid";
  tabel.style.gridTemplateColumns = "repeat(3, 60px)";
  tabel.style.gap = "4px";
  vlak.appendChild(tabel);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  function celRegio(r, c) {
    for (var i = 0; i < REGIO.length; i++) if (REGIO[i].some(function (d) { return d[0] === r && d[1] === c; })) return i;
    return -1;
  }
  function buren(a, b) {
    return REGIO[a].some(function (d) {
      return REGIO[b].some(function (e) {
        return (Math.abs(d[0] - e[0]) + Math.abs(d[1] - e[1])) === 1;
      });
    });
  }
  function nieuw() {
    kleuren = new Array(REGIO.length).fill(0);
    klaar = false; begonnen = false; startTijd = 0;
    Speelhal.bezig(0);
    klad.textContent = "Tik een gebied om de kleur te wisselen. Geburen mogen niet dezelfde kleur hebben.";
    teken();
  }
  function teken() {
    tabel.innerHTML = "";
    for (var r = 0; r < 3; r++) {
      for (var c = 0; c < 3; c++) {
        var reg = celRegio(r, c);
        var d = document.createElement("button");
        d.type = "button";
        d.className = "knopje";
        d.style.cssText = "width:60px;height:60px;border-radius:6px;padding:0;background:" + KLEUREN[kleuren[reg]] + ";";
        d.addEventListener("click", function () { klik(reg); });
        tabel.appendChild(d);
      }
    }
  }
  function klik(reg) {
    if (klaar) return;
    if (!begonnen) { begonnen = true; startTijd = Date.now(); }
    kleuren[reg] = (kleuren[reg] + 1) % KLEUREN.length;
    Speelhal.bezig(Math.max.apply(null, kleuren));
    teken();
    if (goed()) einde();
  }
  function goed() {
    for (var a = 0; a < REGIO.length; a++) for (var b = a + 1; b < REGIO.length; b++) {
      if (buren(a, b) && kleuren[a] === kleuren[b]) return false;
      if (buren(a, b) && (kleuren[a] === 0 || kleuren[b] === 0)) return false;
    }
    return true;
  }
  function einde() {
    if (klaar) return;
    klaar = true;
    Speelhal.klaar({ score: 4 - Math.max.apply(null, kleuren), tijdMs: Date.now() - startTijd, gewonnen: true,
      detail: "kaart gekleurd met " + Math.max.apply(null, kleuren) + " kleuren" });
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
