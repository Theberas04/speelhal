// Mahjong verbinden: verbind gelijke steentjes met hoogstens twee bochten.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 8, H = 6;
  var WAARDEN = ["\u4E00", "\u4E8C", "\u4E09", "\u56DB", "\u4E94", "\u516D", "\u4E03", "\u516B", "\u4E2D", "\u767C", "\u767D", "\u6771"];
  var bord, gekozen, klaar, zetten, begin, resterend;
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(" + B + ", 46px)";
  rooster.style.gap = "4px";
  vlak.appendChild(rooster);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  function nieuw() {
    var stenen = [], n = B * H;
    for (var p = 0; p < n / 2; p++) { stenen.push(WAARDEN[p % WAARDEN.length], WAARDEN[p % WAARDEN.length]); }
    for (var i = stenen.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = stenen[i]; stenen[i] = stenen[j]; stenen[j] = t; }
    bord = stenen;
    gekozen = []; klaar = false; zetten = 0; begin = Date.now(); resterend = n;
    klad.textContent = "Verbind twee gelijke steentjes met een pad van hoogstens twee bochten.";
    Speelhal.bezig(0);
    teken();
  }

  function leeg(x, y) {
    if (x < -1 || x > B || y < -1 || y > H) return false;
    if (x < 0 || x >= B || y < 0 || y >= H) return true;
    return !bord[y * B + x];
  }

  function recht(a, b) {
    var i;
    if (a.x === b.x) {
      var y1 = Math.min(a.y, b.y) + 1, y2 = Math.max(a.y, b.y);
      for (i = y1; i < y2; i++) if (!leeg(a.x, i)) return false;
      return true;
    }
    if (a.y === b.y) {
      var x1 = Math.min(a.x, b.x) + 1, x2 = Math.max(a.x, b.x);
      for (i = x1; i < x2; i++) if (!leeg(i, a.y)) return false;
      return true;
    }
    return false;
  }

  function een(a, b) {
    var c1 = { x: a.x, y: b.y }, c2 = { x: b.x, y: a.y };
    if (leeg(c1.x, c1.y) && recht(a, c1) && recht(c1, b)) return true;
    if (leeg(c2.x, c2.y) && recht(a, c2) && recht(c2, b)) return true;
    return false;
  }

  function verbonden(a, b) {
    if (recht(a, b)) return true;
    if (een(a, b)) return true;
    for (var y = 0; y < H; y++) for (var x = 0; x < B; x++) {
      if (!leeg(x, y)) continue;
      var c = { x: x, y: y };
      if (recht(a, c) && een(c, b)) return true;
    }
    return false;
  }

  function pos(i) { return { x: i % B, y: Math.floor(i / B) }; }

  function nogEenZet() {
    var vr = [];
    for (var i = 0; i < bord.length; i++) if (bord[i]) vr.push(i);
    for (var a = 0; a < vr.length; a++) for (var b = a + 1; b < vr.length; b++)
      if (bord[vr[a]] === bord[vr[b]] && verbonden(pos(vr[a]), pos(vr[b]))) return true;
    return false;
  }

  function herschik() {
    var rest = bord.filter(function (t) { return t; });
    var vulling = [];
    for (var i = 0; i < bord.length; i++) if (bord[i]) vulling.push(i);
    var poging = 0, j, k, t, m;
    do {
      for (j = rest.length - 1; j > 0; j--) { k = Math.floor(Math.random() * (j + 1)); t = rest[j]; rest[j] = rest[k]; rest[k] = t; }
      for (m = 0; m < vulling.length; m++) bord[vulling[m]] = rest[m];
      poging++;
    } while (!nogEenZet() && poging < 80);
    klad.textContent = "Geen zet meer: de steentjes zijn opnieuw geschud.";
    teken();
  }

  function klik(i) {
    if (klaar || !bord[i]) return;
    var p = gekozen.indexOf(i);
    if (p >= 0) { gekozen.splice(p, 1); teken(); return; }
    gekozen.push(i);
    if (gekozen.length === 2) {
      var i1 = gekozen[0], i2 = gekozen[1];
      zetten++; Speelhal.bezig(zetten);
      if (bord[i1] === bord[i2] && verbonden(pos(i1), pos(i2))) { bord[i1] = ""; bord[i2] = ""; resterend -= 2; }
      gekozen = [];
    }
    teken();
    if (resterend <= 0) {
      klaar = true;
      Speelhal.klaar({ score: zetten, tijdMs: Date.now() - begin, zetten: zetten, gewonnen: true,
        detail: "Alle steentjes weg in " + zetten + " zetten." });
      return;
    }
    if (!nogEenZet()) herschik();
  }

  function teken() {
    rooster.innerHTML = "";
    for (var i = 0; i < bord.length; i++) {
      var knop = document.createElement("button");
      knop.type = "button";
      knop.className = "knopje";
      var gekozenNu = gekozen.indexOf(i) >= 0;
      knop.style.cssText = "width:46px;height:46px;font-size:1.15rem;border-radius:7px;" +
        "background:" + (!bord[i] ? "#f3f4f9" : gekozenNu ? "#dbe6ff" : "#fff") + ";" +
        "opacity:" + (bord[i] ? "1" : "0.3") + ";";
      knop.textContent = bord[i];
      (function (index) { knop.addEventListener("click", function () { klik(index); }); })(i);
      rooster.appendChild(knop);
    }
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
