// Woordzoeker: zoek de woorden in het letterrooster.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = ["RUIMTESCHIP", "PLANEET", "JUPITER", "METEOR", "GRAVITATIE", "ZONNESTELSEL", "HEELAL", "SATURNUS", "TELESCOOP", "VENUS"];
  var N = 15;
  var GEHEIM = null;
  var kop = document.createElement("p"); kop.className = "klad"; kop.style.minHeight = "1.2em";
  var roosterEl = document.createElement("div"); roosterEl.className = "grid"; roosterEl.style.justifyContent = "center";
  var lijst = document.createElement("p"); lijst.className = "klad";
  vlak.appendChild(kop); vlak.appendChild(roosterEl); vlak.appendChild(lijst);
  var grid, vondsten, begin, klaar, start, score, ontdekt;
  function nieuw() {
    grid = bouw(); vondsten = []; begin = Date.now(); klaar = false; start = null; score = 0;
    ontdekt = []; Speelhal.bezig(0); teken();
  }
  function leeg() { var g = []; for (var i = 0; i < N * N; i++) g.push(""); return g; }
  function bouw() {
    for (var probeer = 0; probeer < 300; probeer++) {
      var g = leeg(); var ok = true; var ws = WOORDEN.slice();
      for (var k = 0; k < ws.length; k++) { if (!plaats(g, ws[k])) { ok = false; break; } }
      if (ok) { for (var i = 0; i < N * N; i++) if (g[i] === "") g[i] = String.fromCharCode(65 + Math.floor(Math.random() * 26)); return g; }
    }
    var g2 = leeg(); for (var j = 0; j < N * N; j++) g2[j] = String.fromCharCode(65 + Math.floor(Math.random() * 26)); return g2;
  }
  function plaats(g, w) {
    var dirs = [[0,1],[1,0],[1,1],[1,-1],[0,-1],[-1,0],[-1,-1],[-1,1]];
    var opties = [];
    for (var di = 0; di < dirs.length; di++) {
      var dr = dirs[di][0], dc = dirs[di][1];
      for (var r = 0; r < N; r++) for (var c = 0; c < N; c++) {
        if (r + dr * (w.length - 1) < 0 || r + dr * (w.length - 1) >= N) continue;
        if (c + dc * (w.length - 1) < 0 || c + dc * (w.length - 1) >= N) continue;
        var goed = true;
        for (var i = 0; i < w.length; i++) { var cel = g[(r + dr * i) * N + (c + dc * i)]; if (cel !== "" && cel !== w.charAt(i)) { goed = false; break; } }
        if (goed) opties.push([r, c, dr, dc]);
      }
    }
    if (!opties.length) return false;
    var keus = opties[Math.floor(Math.random() * opties.length)];
    for (var k = 0; k < w.length; k++) g[(keus[0] + keus[2] * k) * N + (keus[1] + keus[3] * k)] = w.charAt(k);
    return true;
  }
  function isGevonden(i) { return vondsten.some(function (v) { return v.cellen.indexOf(i) >= 0; }); }
  function teken() {
    roosterEl.style.gridTemplateColumns = "repeat(" + N + ", 30px)";
    roosterEl.innerHTML = "";
    for (var i = 0; i < N * N; i++) {
      var b = document.createElement("button"); b.type = "button"; b.className = "knopje";
      b.style.cssText = "font-size:.8rem;font-weight:700;padding:0;width:30px;height:30px;";
      b.textContent = grid[i];
      if (isGevonden(i)) b.style.background = "#d8f5e3";
      (function (ix) { b.addEventListener("click", function () { klik(ix); }); })(i);
      roosterEl.appendChild(b);
    }
    kop.textContent = "Zoek de woorden. Tik het eerste en het laatste vakje van een woord.";
    var tekst = WOORDEN.map(function (w) {
      var g = vondsten.some(function (v) { return v.woord === w; });
      return g ? "<span style='color:#0f9d58;text-decoration:line-through;'>" + w + "</span>" : w;
    }).join("   ");
    if (GEHEIM) {
      var deel = "";
      for (var p = 0; p < GEHEIM.length; p++) deel += (p < ontdekt.length ? GEHEIM.charAt(p) : "_") + " ";
      lijst.innerHTML = "Geheim: " + deel + "    |    " + tekst;
    } else lijst.innerHTML = tekst;
  }
  function klik(i) {
    if (klaar) return;
    if (start === null) { start = i; return; }
    var r0 = Math.floor(start / N), c0 = start % N, r1 = Math.floor(i / N), c1 = i % N;
    var dr = Math.sign(r1 - r0), dc = Math.sign(c1 - c0);
    var stappen = Math.max(Math.abs(r1 - r0), Math.abs(c1 - c0));
    if (stappen < 1 || !(dr === 0 || dc === 0 || Math.abs(r1 - r0) === Math.abs(c1 - c0))) { start = i; return; }
    var cellen = [], woord = "";
    for (var s = 0; s <= stappen; s++) { var rr = r0 + dr * s, cc = c0 + dc * s; cellen.push(rr * N + cc); woord += grid[rr * N + cc]; }
    var omgekeerd = woord.split("").reverse().join("");
    var gevondenWoord = WOORDEN.indexOf(woord) >= 0 ? woord : (WOORDEN.indexOf(omgekeerd) >= 0 ? omgekeerd : null);
    start = null;
    if (gevondenWoord && !vondsten.some(function (v) { return v.woord === gevondenWoord; })) {
      vondsten.push({ woord: gevondenWoord, cellen: cellen }); score += 10; Speelhal.bezig(score);
      if (onsetdekt(gevondenWoord)) {}
      teken();
      if (vondsten.length >= WOORDEN.length) eindig();
    } else teken();
  }
  function onsetdekt(w) {
    if (GEHEIM && ontdekt.length < GEHEIM.length) { ontdekt.push(GEHEIM.charAt(ontdekt.length)); return true; }
    return false;
  }
  function eindig() { klaar = true; Speelhal.klaar({ score: score, tijdMs: Date.now() - begin, gewonnen: true, detail: vondsten.length + " woorden gevonden" + (GEHEIM ? ", geheim: " + GEHEIM : "") }); }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
