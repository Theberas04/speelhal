// Kruiswoordpuzzel: klik een vakje of een aanwijzing en typ de letters.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var RIJEN = [".HEKS..", "...R.A.", "...O.P.", ".D.O.P.", "PRINSES", ".A...L.", ".A.....", ".KOETS.", "....R..", "....O..", "....L.."], INGANGEN = [{"n": 1, "r": 0, "c": 1, "d": "H", "w": "HEKS", "c2": "Tovert met een bezem."}, {"n": 2, "r": 0, "c": 3, "d": "D", "w": "KROON", "c2": "Draagt de koning op zijn hoofd."}, {"n": 3, "r": 1, "c": 5, "d": "D", "w": "APPEL", "c2": "Sneeuwitje at ervan."}, {"n": 4, "r": 3, "c": 1, "d": "D", "w": "DRAAK", "c2": "Spuwt vuur."}, {"n": 5, "r": 4, "c": 0, "d": "H", "w": "PRINSES", "c2": "Woont in het kasteel."}, {"n": 6, "r": 7, "c": 1, "d": "H", "w": "KOETS", "c2": "Rijtuig met wielen."}, {"n": 7, "r": 7, "c": 4, "d": "D", "w": "TROL", "c2": "Griezelig wezen onder de brug."}];
  var H = RIJEN.length, B = RIJEN[0].length;
  var invul, gekozen, klaar, begintijd;
  var celDoos = document.createElement("div");
  celDoos.style.cssText = "display:grid;gap:2px;justify-content:start;margin-bottom:10px";
  vlak.appendChild(celDoos);
  var lijst = document.createElement("div");
  lijst.style.cssText = "display:flex;flex-direction:column;gap:4px;max-width:640px;font-size:.9rem";
  vlak.appendChild(lijst);

  function nieuw() {
    invul = {}; gekozen = null; klaar = false; begintijd = 0;
    Speelhal.bezig(0);
    teken(); tekenLijst();
  }

  function cellen(e) {
    var uit = [], dr = e.d === "H" ? 0 : 1, dc = e.d === "H" ? 1 : 0;
    for (var i = 0; i < e.w.length; i++) uit.push([e.r + dr * i, e.c + dc * i]);
    return uit;
  }

  function dek(vak) {
    for (var k = 0; k < INGANGEN.length; k++) {
      var c = cellen(INGANGEN[k]);
      for (var i = 0; i < c.length; i++) if (c[i][0] === vak[0] && c[i][1] === vak[1]) return INGANGEN[k];
    }
    return null;
  }

  function startIn(vak) {
    for (var k = 0; k < INGANGEN.length; k++)
      if (INGANGEN[k].r === vak[0] && INGANGEN[k].c === vak[1]) return INGANGEN[k];
    return null;
  }

  function kiesCel(r, c) {
    if (klaar || RIJEN[r][c] === ".") return;
    if (!begintijd) begintijd = Date.now();
    var s = startIn([r, c]);
    gekozen = s || dek([r, c]);
    if (gekozen && gekozen.r !== r || (gekozen && gekozen.c !== c)) {
      if (gekozen && !(gekozen.r === r && gekozen.c === c)) {
        // zet de cursor op deze cel binnen de gekozen ingang
      }
    }
    gekozen.cursor = [r, c];
    teken();
  }

  function typ(l) {
    if (klaar || !gekozen) return;
    var p = gekozen.cursor || [gekozen.r, gekozen.c];
    invul[p[0] + "," + p[1]] = l;
    // schuif vooruit
    var dr = gekozen.d === "H" ? 0 : 1, dc = gekozen.d === "H" ? 1 : 0;
    var nr = p[0] + dr, nc = p[1] + dc;
    var inGang = false;
    cellen(gekozen).forEach(function (c) { if (c[0] === nr && c[1] === nc) inGang = true; });
    if (inGang) gekozen.cursor = [nr, nc];
    teken();
    controleer();
  }

  function controleer() {
    var vol = true, goed = true;
    for (var r = 0; r < H; r++) for (var c = 0; c < B; c++) {
      if (RIJEN[r][c] === ".") continue;
      var v = invul[r + "," + c];
      if (!v) vol = false;
      if (v && v !== RIJEN[r][c]) goed = false;
    }
    if (vol && goed) {
      klaar = true;
      var ms = begintijd ? Date.now() - begintijd : 0;
      Speelhal.klaar({ score: Math.max(0, 900 - Math.round(ms / 1000)), tijdMs: ms,
        gewonnen: true, detail: "kruiswoord helemaal ingevuld" });
    }
  }

  function teken() {
    celDoos.innerHTML = "";
    celDoos.style.gridTemplateColumns = "repeat(" + B + ", 32px)";
    for (var r = 0; r < H; r++) for (var c = 0; c < B; c++) {
      var vak = document.createElement("div");
      vak.style.cssText = "width:32px;height:32px;border-radius:4px;";
      if (RIJEN[r][c] === ".") {
        vak.style.background = "#eef1f9";
      } else {
        vak.style.background = "#fff"; vak.style.border = "1px solid #c9d0e2";
        vak.style.display = "grid"; vak.style.placeItems = "center";
        vak.style.font = "700 1rem system-ui";
        vak.textContent = invul[r + "," + c] || "";
        if (gekozen && gekozen.cursor && gekozen.cursor[0] === r && gekozen.cursor[1] === c) {
          vak.style.background = "#dbeafe"; vak.style.borderColor = "#2563eb";
        }
        (function (rr, cc) { vak.addEventListener("click", function () { kiesCel(rr, cc); }); })(r, c);
      }
      celDoos.appendChild(vak);
    }
  }

  function tekenLijst() {
    lijst.innerHTML = "";
    INGANGEN.forEach(function (e) {
      var d = document.createElement("div");
      d.textContent = (e.d === "H" ? "→ " : "↓ ") + e.n + ". " + e.c2 + " (" + e.w.length + ")";
      d.style.cursor = "pointer";
      if (gekozen === e) d.style.fontWeight = "700";
      d.addEventListener("click", function () {
        gekozen = e; e.cursor = [e.r, e.c]; if (!begintijd) begintijd = Date.now(); teken();
      });
      lijst.appendChild(d);
    });
  }

  document.addEventListener("keydown", function (e) {
    if (klaar) return;
    var k = e.key;
    if (k === "Backspace") { if (gekozen) { var p = gekozen.cursor || [gekozen.r, gekozen.c]; invul[p[0] + "," + p[1]] = ""; } teken(); return; }
    if (k.length === 1 && /[a-zA-Z]/.test(k)) typ(k.toUpperCase());
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();