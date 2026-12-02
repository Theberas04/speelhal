// Doolhof: vind de uitweg. Eerst de sleutel, dan de uitgang.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 13, H = 13, MAAT = 24, SLEUTEL = true;
  var ACHTER = "#f1f8ee", MUUR = "#2f5d3a";
  var muren, pos, sleutelPos, hebtSleutel, beginTijd, klaar;
  var grid = document.createElement("div");
  grid.className = "grid";
  grid.style.gridTemplateColumns = "repeat(" + B + ", " + MAAT + "px)";
  grid.style.gap = "0";
  grid.style.justifyContent = "center";
  vlak.appendChild(grid);
  var klad = document.createElement("p");
  klad.className = "klein";
  klad.textContent = SLEUTEL ? "Pijltjestoetsen of tik op een vak. Raap eerst de sleutel (S) op en ga dan naar de uitgang (U)." : "Pijltjestoetsen of tik op een vak naast je. Bereik de uitgang (U).";
  vlak.appendChild(klad);

  function maakDoolhof() {
    muren = [];
    for (var i = 0; i < B * H; i++) muren.push({ n: true, e: true, s: true, w: true });
    var bezocht = new Array(B * H).fill(false);
    var stapel = [0]; bezocht[0] = true;
    var budget = B * H * 8, richtingen = [[0, -1, "n", "s"], [1, 0, "e", "w"], [0, 1, "s", "n"], [-1, 0, "w", "e"]];
    while (stapel.length && budget-- > 0) {
      var cur = stapel[stapel.length - 1], cx = cur % B, cy = Math.floor(cur / B), nb = [];
      richtingen.forEach(function (r) {
        var nx = cx + r[0], ny = cy + r[1];
        if (nx >= 0 && ny >= 0 && nx < B && ny < H && !bezocht[ny * B + nx]) nb.push([nx, ny, r[2], r[3]]);
      });
      if (!nb.length) { stapel.pop(); continue; }
      var k = nb[Math.floor(Math.random() * nb.length)];
      muren[cy * B + cx][k[2]] = false;
      muren[k[1] * B + k[0]][k[3]] = false;
      bezocht[k[1] * B + k[0]] = true;
      stapel.push(k[1] * B + k[0]);
    }
  }

  function nieuw() {
    maakDoolhof();
    pos = 0; hebtSleutel = !SLEUTEL; klaar = false; beginTijd = Date.now();
    sleutelPos = SLEUTEL ? (Math.floor(Math.random() * (B * H - 2)) + 1) : -1;
    if (sleutelPos === B * H - 1) sleutelPos = B * H - 2;
    Speelhal.bezig(0);
    teken();
  }

  function teken() {
    grid.innerHTML = "";
    for (var i = 0; i < B * H; i++) {
      var m = muren[i];
      var d = document.createElement("button");
      d.type = "button";
      var rand = "solid " + MUUR + " 3px";
      d.style.cssText = "width:" + MAAT + "px;height:" + MAAT + "px;padding:0;border-radius:0;" +
        "background:" + ACHTER + ";" +
        "border-top:" + (m.n ? rand : "none") + ";border-right:" + (m.e ? rand : "none") + ";" +
        "border-bottom:" + (m.s ? rand : "none") + ";border-left:" + (m.w ? rand : "none") + ";";
      d.style.boxSizing = "border-box";
      if (i === pos) { d.style.background = "#2563eb"; }
      else if (i === B * H - 1) { d.style.background = "#d7f5e0"; d.textContent = "U"; d.style.fontWeight = "700"; }
      else if (i === sleutelPos && !hebtSleutel) { d.style.background = "#fde68a"; d.textContent = "S"; d.style.fontWeight = "700"; }
      (function (idx) { d.addEventListener("click", function () { tik(idx); }); })(i);
      grid.appendChild(d);
    }
  }

  function stapel(idx) {
    if (klaar) return;
    var x = idx % B, y = Math.floor(idx / B), px = pos % B, py = Math.floor(pos / B);
    if (Math.abs(x - px) + Math.abs(y - py) !== 1) return;
    var richting = x > px ? "e" : (x < px ? "w" : (y > py ? "s" : "n"));
    var tegen = { e: "w", w: "e", s: "n", n: "s" }[richting];
    if (muren[pos][richting]) return;
    pos = idx;
    if (pos === sleutelPos) hebtSleutel = true;
    teken();
    if (pos === B * H - 1 && hebtSleutel) eindig();
  }

  function stap(richting) {
    if (klaar || muren[pos][richting]) return;
    var x = pos % B, y = Math.floor(pos / B);
    if (richting === "n") y--; else if (richting === "s") y++; else if (richting === "e") x++; else x--;
    stapel(y * B + x);
  }
  function tik(idx) { stapel(idx); }

  function eindig() {
    klaar = true;
    Speelhal.klaar({ score: 1000 - Math.min(999, Math.round((Date.now() - beginTijd) / 1000)), gewonnen: true, detail: "uitweg gevonden" });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "ArrowUp") stap("n"); else if (e.key === "ArrowDown") stap("s");
    else if (e.key === "ArrowLeft") stap("w"); else if (e.key === "ArrowRight") stap("e");
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
