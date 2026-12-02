// Bingo Bingo: reptielen: markeer de geroepen woorden en maak een volle rij.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var POOL = ["slang", "adder", "gekko", "cobra", "skink", "python", "hagedis", "leguaan", "krokodil", "alligator", "schildpad", "varan", "mamba", "anolis", "basilisk", "tuatara", "ringslang", "zeekrokodil", "moerasschildpad", "kameleon", "reuzenschildpad", "gifslang", "rattenslang", "brilslang", "koningspython", "luipaardgekko", "doornstaartagame", "zeilhagedis", "zandhagedis", "boskameleon"];
  var kaart = [], gemarkeerd = [], geroepen = [], huidig = null, klaar = false;
  var kop = document.createElement("p"); kop.className = "klad";
  kop.style.fontSize = "1.1rem";
  var roepEl = document.createElement("p"); roepEl.className = "klad";
  roepEl.style.cssText = "font-size:1.3rem;font-weight:700;color:#2563eb;min-height:1.6em";
  var rooster = document.createElement("div"); rooster.className = "grid";
  rooster.style.cssText = "grid-template-columns:repeat(5, minmax(70px, 110px));gap:6px;justify-content:center";
  var knop = document.createElement("button"); knop.type = "button"; knop.className = "knopje";
  knop.textContent = "Volgend woord"; knop.style.marginTop = "12px";
  vlak.appendChild(kop); vlak.appendChild(roepEl); vlak.appendChild(rooster); vlak.appendChild(knop);

  function schud(a) { return a.slice().sort(function () { return Math.random() - 0.5; }); }
  function nieuw() {
    kaart = schud(POOL.slice()).slice(0, 25);
    gemarkeerd = new Array(25).fill(false); geroepen = []; huidig = null; klaar = false;
    Speelhal.bezig(0);
    kop.textContent = "Tik het geroepen woord op je kaart aan. Volle rij, kolom of diagonaal is bingo!";
    roepEl.textContent = "Tik op Volgend woord om te beginnen.";
    teken();
  }
  function teken() {
    rooster.innerHTML = "";
    kaart.forEach(function (w, i) {
      var b = document.createElement("button"); b.type = "button"; b.className = "knopje";
      b.style.cssText = "padding:10px 4px;font-size:.85rem;width:100%;min-height:44px;word-break:break-word;" +
        (gemarkeerd[i] ? "background:#bcf0cf;" : "");
      b.textContent = w;
      b.addEventListener("click", function () { tik(i); });
      rooster.appendChild(b);
    });
  }
  function roep() {
    if (klaar) return;
    var over = schud(kaart.map(function (w, i) { return { w: w, i: i }; }).filter(function (o) { return !gemarkeerd[o.i] && geroepen.indexOf(o.w) < 0; }));
    if (!over.length) { klaar = true; return Speelhal.klaar({ zetten: geroepen.length, gewonnen: false, detail: "geen bingo deze kaart" }); }
    huidig = over[0].w; geroepen.push(huidig);
    roepEl.textContent = "Roep: " + huidig;
  }
  function tik(i) {
    if (klaar || gemarkeerd[i] || !huidig) return;
    if (kaart[i] === huidig) {
      gemarkeerd[i] = true; Speelhal.bezig(geroepen.length); teken();
      if (bingo()) { klaar = true; return Speelhal.klaar({ zetten: geroepen.length, gewonnen: true, detail: "bingo na " + geroepen.length + " woorden" }); }
      roepEl.textContent = "Goed! Tik op Volgend woord.";
    } else { roepEl.textContent = "Dat is niet het geroepen woord."; }
  }
  function bingo() {
    for (var r = 0; r < 5; r++) {
      var ok = true; for (var c = 0; c < 5; c++) if (!gemarkeerd[r * 5 + c]) ok = false; if (ok) return true;
    }
    for (var c2 = 0; c2 < 5; c2++) {
      var ok2 = true; for (var r2 = 0; r2 < 5; r2++) if (!gemarkeerd[r2 * 5 + c2]) ok2 = false; if (ok2) return true;
    }
    var d1 = true, d2 = true;
    for (var k = 0; k < 5; k++) { if (!gemarkeerd[k * 5 + k]) d1 = false; if (!gemarkeerd[k * 5 + (4 - k)]) d2 = false; }
    return d1 || d2;
  }
  knop.addEventListener("click", roep);
  window.spelOpnieuw = nieuw;
  nieuw();
})();