// Woordzoeker groot: weer en seizoenen: Een groot letterrooster met woorden over weer en seizoenen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var G = 13;
  var WOORDEN = ["REGENBOOG", "SNEEUW", "KUIKEN", "VLINDER", "PARAPLU", "SCHAATS", "ZOMERZON", "WINTER", "HERFST", "BLIKSEM", "DONDER", "LENTEBUI"];
  var GEHEIM = "";
  var letters = [], gevonden = [], gevondenCellen = {}, klaar = false, eersteZet = true, startTijd = 0, EERST = null;
  var kop = document.createElement("p"); kop.className = "klad";
  kop.textContent = "Tik op de eerste letter en dan op de laatste letter van een woord.";
  var lijst = document.createElement("p"); lijst.className = "vraag"; lijst.style.fontSize = "1.05rem";
  var geheimEl = document.createElement("p"); geheimEl.className = "klad"; geheimEl.style.letterSpacing = "4px";
  var rooster = document.createElement("div"); rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(" + G + ", 30px)"; rooster.style.gap = "3px";
  rooster.style.justifyContent = "center";
  vlak.appendChild(kop); vlak.appendChild(lijst);
  if (GEHEIM) vlak.appendChild(geheimEl);
  vlak.appendChild(rooster);

  function leg() {
    letters = []; var i, r, c;
    for (r = 0; r < G; r++) { letters.push([]); for (c = 0; c < G; c++) letters[r].push(""); }
    var richtingen = [[0, 1], [1, 0], [1, 1], [-1, 1], [0, -1], [-1, 0]];
    WOORDEN.forEach(function (w) {
      var poging = 0, gezet = false;
      while (!gezet && poging < 300) {
        poging++;
        var d = richtingen[Math.floor(Math.random() * richtingen.length)];
        var br = Math.floor(Math.random() * G), bc = Math.floor(Math.random() * G), ok = true;
        for (var k = 0; k < w.length; k++) {
          var rr = br + d[0] * k, cc = bc + d[1] * k;
          if (rr < 0 || cc < 0 || rr >= G || cc >= G) { ok = false; break; }
          if (letters[rr][cc] && letters[rr][cc] !== w[k]) { ok = false; break; }
        }
        if (!ok) continue;
        for (var m = 0; m < w.length; m++) letters[br + d[0] * m][bc + d[1] * m] = w[m];
        gezet = true;
      }
    });
    var ALF = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    for (r = 0; r < G; r++) for (c = 0; c < G; c++)
      if (!letters[r][c]) letters[r][c] = ALF[Math.floor(Math.random() * 26)];
  }
  function nieuw() {
    gevonden = []; gevondenCellen = {}; klaar = false; eersteZet = true; EERST = null;
    leg(); Speelhal.bezig(0); teken(); toonLijst();
  }
  function toonLijst() {
    var over = WOORDEN.filter(function (w) { return gevonden.indexOf(w) < 0; });
    lijst.textContent = "Te vinden: " + over.join(", ");
  }
  function toonGeheim() {
    if (!GEHEIM) return;
    geheimEl.textContent = "Geheim: " + GEHEIM.split("").map(function (ch, i) { return gevonden.indexOf(WOORDEN[i]) >= 0 ? ch : "_"; }).join(" ");
  }
  function teken() {
    rooster.innerHTML = "";
    for (var r = 0; r < G; r++) for (var c = 0; c < G; c++) {
      var b = document.createElement("button"); b.type = "button"; b.className = "knopje";
      b.style.cssText = "width:30px;height:30px;font-weight:700;font-size:0.9rem;border-radius:6px;padding:0;";
      b.textContent = letters[r][c];
      if (gevondenCellen[r + "," + c]) { b.style.background = "#bcf0cf"; b.style.color = "#135c33"; }
      if (EERST && EERST[0] === r && EERST[1] === c) b.style.background = "#ffe9a8";
      (function (rr, cc) { b.addEventListener("click", function () { tik(rr, cc); }); })(r, c);
      rooster.appendChild(b);
    }
    toonGeheim();
  }
  function tik(r, c) {
    if (klaar) return;
    if (eersteZet) { eersteZet = false; startTijd = Date.now(); }
    if (!EERST) { EERST = [r, c]; teken(); return; }
    if (EERST[0] === r && EERST[1] === c) { EERST = null; teken(); return; }
    var lijn = rechteLijn(EERST, [r, c]);
    EERST = null;
    if (!lijn) { teken(); return; }
    var tekst = lijn.map(function (p) { return letters[p[0]][p[1]]; }).join("");
    var om = tekst.split("").reverse().join("");
    var m = WOORDEN.find(function (w) { return gevonden.indexOf(w) < 0 && (w === tekst || w === om); });
    if (m) {
      gevonden.push(m);
      lijn.forEach(function (p) { gevondenCellen[p[0] + "," + p[1]] = true; });
      Speelhal.bezig(gevonden.length); toonLijst();
      if (gevonden.length === WOORDEN.length) klaar = true;
    }
    teken();
    if (klaar) Speelhal.klaar({ tijdMs: Date.now() - startTijd, zetten: gevonden.length, gewonnen: true, detail: "alle woorden gevonden" });
  }
  function rechteLijn(a, b) {
    var dr = b[0] - a[0], dc = b[1] - a[1];
    if (dr === 0 && dc === 0) return null;
    if (dr !== 0 && dc !== 0 && Math.abs(dr) !== Math.abs(dc)) return null;
    var n = Math.max(Math.abs(dr), Math.abs(dc));
    var sr = dr === 0 ? 0 : dr / Math.abs(dr), sc = dc === 0 ? 0 : dc / Math.abs(dc);
    var uit = [];
    for (var k = 0; k <= n; k++) uit.push([a[0] + sr * k, a[1] + sc * k]);
    return uit;
  }
  window.spelOpnieuw = nieuw; nieuw();
})();
