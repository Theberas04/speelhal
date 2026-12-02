(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 8;
  var METSLEUTEL = false;
  var KLEUR = {"wand": "#4e342e", "weg": "#f3ece7", "speler": "#ffb300", "sleutel": "#ffd54f", "uit": "#3e2723"};
  var CS = Math.floor(360 / N);
  var maat = CS * N;
  var canvas = document.createElement("canvas");
  canvas.width = maat; canvas.height = maat;
  canvas.style.touchAction = "none";
  var ctx = canvas.getContext("2d");
  var stuur = document.createElement("div");
  stuur.className = "grid";
  stuur.style.cssText = "grid-template-columns:repeat(3,64px);grid-template-rows:repeat(2,54px);gap:8px;margin-top:10px;";
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = METSLEUTEL ? "Zoek eerst de sleutel, dan de uitgang. Pijltjes, vegen of de knoppen." :
    "Vind de uitgang. Pijltjes, vegen over het doolhof of de knoppen.";
  vlak.appendChild(canvas);
  vlak.appendChild(stuur);
  vlak.appendChild(klad);

  var cellen, speler, sleutel, heeftSleutel, klaar, stappen, begintijd;

  function maakKnop(teken, d, kol, rij) {
    var k = document.createElement("button");
    k.type = "button";
    k.className = "knopje klein";
    k.textContent = teken;
    k.style.cssText = "min-height:52px;font-size:1.3rem;grid-column:" + kol + ";grid-row:" + rij + ";";
    k.addEventListener("click", function () { stap(d); });
    stuur.appendChild(k);
  }
  maakKnop("\u25b2", 0, 2, 1);
  maakKnop("\u25c4", 3, 1, 2);
  maakKnop("\u25bc", 2, 2, 2);
  maakKnop("\u25ba", 1, 3, 2);

  function nieuw() {
    cellen = [];
    for (var y = 0; y < N; y++) for (var x = 0; x < N; x++) {
      cellen.push({ x: x, y: y, muren: [true, true, true, true], b: false });
    }
    var stapel = [cellen[0]];
    cellen[0].b = true;
    var teller = 0, budget = N * N * 10;
    var richtingen = [[0, 0, -1], [1, 1, 0], [2, 0, 1], [3, -1, 0]];
    while (stapel.length && teller < budget) {
      teller++;
      var c = stapel[stapel.length - 1];
      var opties = [];
      for (var i = 0; i < 4; i++) {
        var d = richtingen[i];
        var nx = c.x + d[1], ny = c.y + d[2];
        if (nx >= 0 && ny >= 0 && nx < N && ny < N && !cellen[ny * N + nx].b) opties.push(d[0]);
      }
      if (opties.length) {
        var g = opties[Math.floor(Math.random() * opties.length)];
        var dx = [0, 1, 0, -1][g], dy = [-1, 0, 1, 0][g];
        var n = cellen[(c.y + dy) * N + (c.x + dx)];
        c.muren[g] = false;
        n.muren[(g + 2) % 4] = false;
        n.b = true;
        stapel.push(n);
      } else {
        stapel.pop();
      }
    }
    speler = { x: 0, y: 0 };
    heeftSleutel = !METSLEUTEL;
    sleutel = { x: 0, y: 0 };
    if (METSLEUTEL) {
      var sx = 0, sy = 0, poging = 0;
      while (poging < 80 && (sx + sy < N || (sx === 0 && sy === 0))) {
        sx = Math.floor(Math.random() * N);
        sy = Math.floor(Math.random() * N);
        poging++;
      }
      sleutel = { x: sx, y: sy };
    }
    stappen = 0; klaar = false; begintijd = Date.now();
    Speelhal.bezig(0);
    teken();
  }

  function stap(d) {
    if (klaar) return;
    var c = cellen[speler.y * N + speler.x];
    if (c.muren[d]) return;
    var dx = [0, 1, 0, -1][d], dy = [-1, 0, 1, 0][d];
    speler = { x: speler.x + dx, y: speler.y + dy };
    stappen++;
    Speelhal.bezig(stappen);
    if (METSLEUTEL && !heeftSleutel && speler.x === sleutel.x && speler.y === sleutel.y) {
      heeftSleutel = true;
      klad.textContent = "Sleutel gevonden! Nu naar de uitgang.";
    }
    teken();
    if (speler.x === N - 1 && speler.y === N - 1 && heeftSleutel) einde();
  }

  function einde() {
    if (klaar) return;
    klaar = true;
    var t = Date.now() - begintijd;
    Speelhal.klaar({
      score: Math.max(0, 1000 - stappen * 3), tijdMs: t, zetten: stappen,
      gewonnen: true, detail: "uitgang gevonden in " + stappen + " stappen"
    });
  }

  function sleutelVorm(cx, cy) {
    ctx.fillStyle = KLEUR.sleutel;
    ctx.beginPath();
    ctx.arc(cx - CS * 0.14, cy, CS * 0.13, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(cx - CS * 0.02, cy - CS * 0.035, CS * 0.26, CS * 0.07);
    ctx.fillRect(cx + CS * 0.16, cy, CS * 0.05, CS * 0.12);
    ctx.fillRect(cx + CS * 0.07, cy, CS * 0.05, CS * 0.12);
  }

  function teken() {
    ctx.fillStyle = KLEUR.weg;
    ctx.fillRect(0, 0, maat, maat);
    ctx.fillStyle = KLEUR.uit;
    ctx.fillRect((N - 1) * CS + 2, (N - 1) * CS + 2, CS - 4, CS - 4);
    if (METSLEUTEL && !heeftSleutel) sleutelVorm(sleutel.x * CS + CS / 2, sleutel.y * CS + CS / 2);
    ctx.strokeStyle = KLEUR.wand;
    ctx.lineWidth = 3;
    ctx.lineCap = "round";
    for (var i = 0; i < cellen.length; i++) {
      var c = cellen[i], px = c.x * CS, py = c.y * CS;
      ctx.beginPath();
      if (c.muren[0]) { ctx.moveTo(px, py); ctx.lineTo(px + CS, py); }
      if (c.muren[1]) { ctx.moveTo(px + CS, py); ctx.lineTo(px + CS, py + CS); }
      if (c.muren[2]) { ctx.moveTo(px, py + CS); ctx.lineTo(px + CS, py + CS); }
      if (c.muren[3]) { ctx.moveTo(px, py); ctx.lineTo(px, py + CS); }
      ctx.stroke();
    }
    ctx.fillStyle = KLEUR.speler;
    ctx.beginPath();
    ctx.arc(speler.x * CS + CS / 2, speler.y * CS + CS / 2, CS * 0.3, 0, Math.PI * 2);
    ctx.fill();
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "ArrowUp") stap(0);
    else if (e.key === "ArrowRight") stap(1);
    else if (e.key === "ArrowDown") stap(2);
    else if (e.key === "ArrowLeft") stap(3);
  });

  var start = null;
  canvas.addEventListener("touchstart", function (e) { start = e.touches[0]; }, { passive: true });
  canvas.addEventListener("touchend", function (e) {
    if (!start) return;
    var t = e.changedTouches[0];
    var dx = t.clientX - start.clientX, dy = t.clientY - start.clientY;
    start = null;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 24) return;
    if (Math.abs(dx) > Math.abs(dy)) stap(dx > 0 ? 1 : 3);
    else stap(dy > 0 ? 2 : 0);
  }, { passive: true });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
