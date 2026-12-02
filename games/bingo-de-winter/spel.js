// Bingo: markeer de geroepen woorden en maak een volle rij.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var POOL = ["sneeuw", "ijs", "muts", "sjaal", "vorst", "schaats", "want", "koud", "jas", "haard", "vuur", "kerst", "deken", "sneeuwpop", "winter", "ijsbaan"];
  var N = 4;
  var kaart = [], gemarkeerd = [], geroepen = [], huidig = null, klaar = false, start = Date.now();
  var kop = document.createElement("p"); kop.className = "vraag"; kop.style.fontSize = "1.4rem";
  var roepEl = document.createElement("p"); roepEl.className = "vraag"; roepEl.style.fontSize = "1.3rem";
  var rooster = document.createElement("div"); rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(" + N + ", minmax(70px, 120px))"; rooster.style.gap = "6px"; rooster.style.justifyContent = "center";
  var knop = document.createElement("button"); knop.type = "button"; knop.className = "knopje"; knop.textContent = "Volgend woord"; knop.style.marginTop = "12px";
  vlak.appendChild(kop); vlak.appendChild(roepEl); vlak.appendChild(rooster); vlak.appendChild(knop);
  function schud(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var tm = a[i]; a[i] = a[j]; a[j] = tm; } return a; }
  function nieuw() {
    kaart = schud(POOL.slice()).slice(0, N * N);
    gemarkeerd = new Array(N * N).fill(false); geroepen = []; huidig = null; klaar = false; start = Date.now();
    Speelhal.bezig(0);
    kop.textContent = "Tik het geroepen woord op je kaart aan. Volle rij of kolom is bingo!";
    roepEl.textContent = "Tik op Volgend woord om te beginnen.";
    teken();
  }
  function teken() {
    rooster.innerHTML = "";
    kaart.forEach(function (w, i) {
      var b = document.createElement("button"); b.type = "button"; b.className = "knopje";
      b.style.cssText = "padding:10px 4px;font-size:0.9rem;width:100%;"; b.textContent = w;
      if (gemarkeerd[i]) b.style.background = "#bcf0cf";
      b.addEventListener("click", function () { tik(i); });
      rooster.appendChild(b);
    });
  }
  function roep() {
    if (klaar) return;
    var over = schud(kaart.map(function (w, i) { return { w: w, i: i }; }).filter(function (o) { return !gemarkeerd[o.i] && geroepen.indexOf(o.w) < 0; }));
    if (!over.length) { klaar = true; return Speelhal.klaar({ tijdMs: Date.now() - start, zetten: geroepen.length, gewonnen: false, detail: "geen bingo deze kaart" }); }
    huidig = over[0].w; geroepen.push(huidig); roepEl.textContent = "Roep: " + huidig;
  }
  function tik(i) {
    if (klaar || gemarkeerd[i] || !huidig) return;
    if (kaart[i] === huidig) {
      gemarkeerd[i] = true; Speelhal.bezig(geroepen.length); teken();
      if (bingo()) { klaar = true; return Speelhal.klaar({ tijdMs: Date.now() - start, zetten: geroepen.length, gewonnen: true, detail: "bingo na " + geroepen.length + " woorden" }); }
      roepEl.textContent = "Goed! Tik op Volgend woord.";
    } else { roepEl.textContent = "Dat is niet het geroepen woord."; }
  }
  function bingo() {
    for (var r = 0; r < N; r++) { var ok = true; for (var c = 0; c < N; c++) if (!gemarkeerd[r * N + c]) ok = false; if (ok) return true; }
    for (var c2 = 0; c2 < N; c2++) { var ok2 = true; for (var r2 = 0; r2 < N; r2++) if (!gemarkeerd[r2 * N + c2]) ok2 = false; if (ok2) return true; }
    var d1 = true, d2 = true;
    for (var k = 0; k < N; k++) { if (!gemarkeerd[k * N + k]) d1 = false; if (!gemarkeerd[k * N + (N - 1 - k)]) d2 = false; }
    return d1 || d2;
  }
  knop.addEventListener("click", roep);
  window.spelOpnieuw = nieuw;
  nieuw();
})();