// // Sokoban groot: Meer kisten, meer hoeken.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var CFG = {"cel": 46, "niveau": ["##########", "#        #", "#  $  $  #", "#  .  .  #", "#   @    #", "#  $  $  #", "#  .  .  #", "#        #", "##########"]};
  var cel = CFG.cel || 46;
  var muren, dozen, doelen, speler, B, H, afgelopen, startTijd, zetten;

  var houder = document.createElement("div");
  houder.style.cssText = "display:inline-block;";
  vlak.appendChild(houder);
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Beweeg met de pijltjes of WASD. Duw alle kisten op een stip.";
  vlak.appendChild(klad);
  var meld = document.createElement("p");
  meld.className = "klaar-melding";
  vlak.appendChild(meld);

  function laad() {
    var niveau = CFG.niveau;
    H = niveau.length; B = 0;
    muren = []; dozen = []; doelen = [];
    for (var r = 0; r < H; r++) {
      var rij = niveau[r]; B = Math.max(B, rij.length);
      muren.push([]); dozen.push([]); doelen.push([]);
      for (var c = 0; c < rij.length; c++) {
        var ch = rij[c];
        muren[r].push(ch === "#");
        dozen[r].push(ch === "$" || ch === "*");
        doelen[r].push(ch === "." || ch === "*" || ch === "+");
        if (ch === "@" || ch === "+") speler = [r, c];
      }
      while (muren[r].length < B) { muren[r].push(true); dozen[r].push(false); doelen[r].push(false); }
    }
  }

  function idx(r, c) { return r * B + c; }
  function vakVrij(r, c) { return r >= 0 && c >= 0 && r < H && c < B && !muren[r][c]; }
  function heeftDoos(r, c) { return dozen[r][c]; }

  function beweeg(dr, dc) {
    if (afgelopen) return;
    var nr = speler[0] + dr, nc = speler[1] + dc;
    if (!vakVrij(nr, nc)) return;
    if (heeftDoos(nr, nc)) {
      var br = nr + dr, bc = nc + dc;
      if (!vakVrij(br, bc) || heeftDoos(br, bc)) return;
      dozen[nr][nc] = false; dozen[br][bc] = true;
    }
    speler = [nr, nc]; zetten++;
    Speelhal.bezig(zetten);
    teken();
    if (gewonnen()) {
      afgelopen = true;
      meld.textContent = "Alle kisten staan op een stip!";
      Speelhal.klaar({ score: Math.max(0, B * H * 6 - zetten), tijdMs: Date.now() - startTijd, zetten: zetten, gewonnen: true, detail: "sokoban opgelost" });
    }
  }
  function gewonnen() {
    for (var r = 0; r < H; r++) for (var c = 0; c < B; c++) if (doelen[r][c] && !dozen[r][c]) return false;
    return true;
  }

  function teken() {
    houder.innerHTML = "";
    var blok = document.createElement("div");
    blok.style.cssText = "display:grid;grid-template-columns:repeat(" + B + "," + cel + "px);";
    houder.appendChild(blok);
    for (var r = 0; r < H; r++) for (var c = 0; c < B; c++) {
      var vak = document.createElement("div");
      var bg = "#fff";
      if (muren[r][c]) bg = "#334155";
      else if (doelen[r][c]) bg = "#fde68a";
      vak.style.cssText = "box-sizing:border-box;width:" + cel + "px;height:" + cel + "px;border:1px solid #e2e8f0;display:grid;place-items:center;background:" + bg + ";";
      if (dozen[r][c]) {
        var d = document.createElement("div");
        d.style.cssText = "width:70%;height:70%;border-radius:6px;background:" + (doelen[r][c] ? "#0f9d58" : "#b45309") + ";";
        vak.appendChild(d);
      }
      if (speler[0] === r && speler[1] === c) {
        var p = document.createElement("div");
        p.style.cssText = "width:52%;height:52%;border-radius:50%;background:#2563eb;border:2px solid #1e3a8a;";
        vak.appendChild(p);
      }
      blok.appendChild(vak);
    }
  }

  document.addEventListener("keydown", function (e) {
    var k = e.key.toLowerCase();
    if (k === "arrowup" || k === "w") beweeg(-1, 0);
    else if (k === "arrowdown" || k === "s") beweeg(1, 0);
    else if (k === "arrowleft" || k === "a") beweeg(0, -1);
    else if (k === "arrowright" || k === "d") beweeg(0, 1);
  });
  // veegbesturing op een telefoon
  var ts = null;
  houder.addEventListener("touchstart", function (e) { ts = e.touches[0]; }, { passive: true });
  houder.addEventListener("touchend", function (e) {
    if (!ts) return;
    var t = e.changedTouches[0], dx = t.clientX - ts.clientX, dy = t.clientY - ts.clientY;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 24) return;
    if (Math.abs(dx) > Math.abs(dy)) beweeg(0, dx > 0 ? 1 : -1); else beweeg(dy > 0 ? 1 : -1, 0);
    ts = null;
  }, { passive: true });

  function nieuw() {
    afgelopen = false; startTijd = Date.now(); zetten = 0; meld.textContent = "";
    laad();
    Speelhal.bezig(0); teken();
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
