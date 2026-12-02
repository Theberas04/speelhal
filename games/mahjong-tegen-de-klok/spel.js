// Mahjong: haal telkens twee vrije steentjes met hetzelfde beeld weg.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var P = {"limiet": 300};
  var B = 10, H = 6;
  var SYMB = "ABCDEFGHIJKLMNOPQRSTUVWXYZ1234".split("");
  var BEZET = [], KEUZE, klaarVlag, begin, rest, seconde;
  var klad = document.createElement("p"); klad.className = "klad";
  var rooster = document.createElement("div");
  rooster.style.cssText = "display:grid;gap:3px;margin:0 auto;width:max-content;";
  var knoppen = document.createElement("p"); knoppen.style.cssText = "display:flex;gap:8px;justify-content:center;margin:8px 0;";
  var melding = document.createElement("p"); melding.className = "klad";
  var klok = document.createElement("p"); klok.className = "klad";
  vlak.appendChild(klad); vlak.appendChild(rooster); vlak.appendChild(knoppen); vlak.appendChild(melding); vlak.appendChild(klok);

  function idx(r, c) { return r * B + c; }
  function bezet(r, c) { return r >= 0 && c >= 0 && r < H && c < B && BEZET[idx(r, c)]; }
  function vrij(r, c) { return !bezet(r - 1, c - 1) && !bezet(r - 1, c) && !bezet(r - 1, c + 1); }

  function nieuw() {
    var symbolen = [];
    for (var i = 0; i < 28; i++) { symbolen.push(i); symbolen.push(i); }
    for (var s = 0; s < 4; s++) symbolen.push(100);
    for (var i2 = symbolen.length - 1; i2 > 0; i2--) { var j = Math.floor(Math.random() * (i2 + 1)); var t = symbolen[i2]; symbolen[i2] = symbolen[j]; symbolen[j] = t; }
    BEZET = [];
    for (var n = 0; n < B * H; n++) BEZET.push(symbolen[n]);
    KEUZE = null; klaarVlag = false; begin = Date.now(); seconde = P.limiet || 0;
    rest = B * H;
    Speelhal.bezig(0);
    teken();
    if (P.limiet) startKlok();
  }

  function startKlok() {
    var t = setInterval(function () {
      if (klaarVlag) { clearInterval(t); return; }
      seconde--;
      klok.textContent = "Tijd over: " + seconde + " s";
      if (seconde <= 0) { clearInterval(t); klaarVlag = true; teken(); Speelhal.klaar({ score: 0, tijdMs: Date.now() - begin, gewonnen: false, detail: "de tijd was om" }); }
    }, 1000);
  }

  function klik(r, c) {
    if (klaarVlag || !bezet(r, c) || !vrij(r, c)) return;
    var sym = BEZET[idx(r, c)];
    if (!KEUZE) { KEUZE = { r: r, c: c, sym: sym }; teken(); return; }
    if (KEUZE.r === r && KEUZE.c === c) { KEUZE = null; teken(); return; }
    if (KEUZE.sym === sym) {
      BEZET[idx(KEUZE.r, KEUZE.c)] = -1; BEZET[idx(r, c)] = -1; KEUZE = null; rest -= 2;
      Speelhal.bezig((B * H - rest) / 2);
      teken();
      if (rest === 0) { klaarVlag = true; Speelhal.klaar({ score: 0, tijdMs: Date.now() - begin, gewonnen: true, detail: "alle steentjes weg" }); }
      return;
    }
    KEUZE = { r: r, c: c, sym: sym }; teken();
  }

  function schud() {
    if (klaarVlag) return;
    var over = [];
    for (var i = 0; i < BEZET.length; i++) if (BEZET[i] >= 0) over.push(BEZET[i]);
    for (var i2 = over.length - 1; i2 > 0; i2--) { var j = Math.floor(Math.random() * (i2 + 1)); var t = over[i2]; over[i2] = over[j]; over[j] = t; }
    var p = 0;
    for (var n = 0; n < BEZET.length; n++) if (BEZET[n] >= 0) BEZET[n] = over[p++];
    KEUZE = null; teken();
  }

  function teken() {
    rooster.style.gridTemplateColumns = "repeat(" + B + ",40px)";
    rooster.innerHTML = "";
    for (var r = 0; r < H; r++) for (var c = 0; c < B; c++) {
      var sym = BEZET[idx(r, c)];
      var d;
      if (sym < 0) { d = document.createElement("div"); d.style.cssText = "width:40px;height:40px;"; rooster.appendChild(d); continue; }
      d = document.createElement("button");
      d.type = "button"; d.className = "knopje";
      var gekozen = KEUZE && KEUZE.r === r && KEUZE.c === c;
      var isVrij = vrij(r, c);
      d.style.cssText = "width:40px;height:40px;font-size:.9rem;font-weight:700;border-radius:6px;" +
        "background:" + (gekozen ? "#dbe6ff" : (isVrij ? "#fff" : "#eef1f9")) + ";color:" + (isVrij ? "#1b1f2a" : "#94a3b8") + ";" +
        "border:1px solid " + (gekozen ? "#2563eb" : "#e6e8f0") + ";";
      d.textContent = sym === 100 ? "\u2605" : SYMB[sym];
      (function (rr, cc) { d.addEventListener("click", function () { klik(rr, cc); }); })(r, c);
      rooster.appendChild(d);
    }
    knoppen.innerHTML = "";
    var sv = document.createElement("button");
    sv.type = "button"; sv.className = "knopje klein"; sv.textContent = "Schudden";
    sv.addEventListener("click", schud);
    knoppen.appendChild(sv);
    klad.textContent = "Kies twee steentjes met hetzelfde beeld die aan de bovenkant vrij liggen. De sterren (seizoenen) horen bij elkaar.";
    melding.textContent = "Steentjes over: " + rest + ".";
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
