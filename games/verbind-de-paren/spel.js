// Verbind de paren: trek lijnen tussen de paren zonder te kruisen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var G = 7, T = 56, B = G * T, H = G * T;
  var doek = document.createElement("canvas");
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Sleep van een gekleurd vakje naar zijn tweelingbroer. Vul alle vakjes zonder te kruisen.";
  vlak.appendChild(klad);

  var KLEUREN = ["#e23b3b", "#2f6ed4", "#4caf50", "#f4a51c", "#8e44ad"];
  var doelen, paden, actief, klaar, raf = 0, laatste = 0, vorige;

  function nieuw() {
    doelen = {}; paden = {};
    var plekken = [];
    for (var i = 0; i < G * G; i++) plekken.push(i);
    plekken.sort(function () { return Math.random() - 0.5; });
    for (var k = 0; k < 5; k++) {
      var a = plekken[k * 2], b = plekken[k * 2 + 1];
      doelen[a] = k; doelen[b] = k;
      paden[k] = [{ i: a, c: a % G, r: Math.floor(a / G) }];
    }
    actief = -1; klaar = false; laatste = 0; vorige = null;
    Speelhal.bezig(0); teken();
    cancelAnimationFrame(raf); raf = requestAnimationFrame(loop);
  }
  function belongs(i) { return doelen[i] !== undefined; }
  function bezet(i, kleur) { for (var k in paden) { if (Number(k) === kleur) continue; for (var j = 0; j < paden[k].length; j++) if (paden[k][j].i === i) return true; } return false; }

  function loop(ts) { if (klaar) return; laatste = ts; teken(); raf = requestAnimationFrame(loop); }

  function teken() {
    stift.fillStyle = "#f7f9fc"; stift.fillRect(0, 0, B, H);
    for (var r = 0; r < G; r++) for (var c = 0; c < G; c++) { stift.strokeStyle = "#e2e7f0"; stift.strokeRect(c * T, r * T, T, T); }
    for (var k in paden) {
      var kleur = KLEUREN[Number(k)];
      stift.strokeStyle = kleur; stift.lineWidth = T * 0.4; stift.lineCap = "round"; stift.lineJoin = "round";
      stift.beginPath();
      paden[k].forEach(function (p, i) { if (i === 0) stift.moveTo(p.c * T + T / 2, p.r * T + T / 2); else stift.lineTo(p.c * T + T / 2, p.r * T + T / 2); });
      stift.stroke();
    }
    for (var i = 0; i < G * G; i++) if (belongs(i)) {
      var c2 = i % G, r2 = Math.floor(i / G);
      stift.fillStyle = KLEUREN[doelen[i]]; stift.beginPath(); stift.arc(c2 * T + T / 2, r2 * T + T / 2, T * 0.3, 0, Math.PI * 2); stift.fill();
    }
    stift.fillStyle = "#1b1f2a"; stift.font = "bold 15px system-ui, sans-serif";
    stift.fillText("Verbind alle paren en vul het bord.", 10, 20);
  }

  function cel(e) {
    var r = doek.getBoundingClientRect();
    var p = e.touches ? e.touches[0] : e;
    return { c: Math.floor((p.clientX - r.left) / r.width * G), r: Math.floor((p.clientY - r.top) / r.height * G) };
  }
  doek.addEventListener("pointerdown", function (e) {
    if (klaar) return;
    var q = cel(e), i = q.r * G + q.c;
    if (belongs(i)) { actief = doelen[i]; paden[actief] = [{ i: i, c: q.c, r: q.r }]; vorige = q; teken(); }
  });
  doek.addEventListener("pointermove", function (e) {
    if (actief < 0) return;
    var q = cel(e);
    if (q.c < 0 || q.r < 0 || q.c >= G || q.r >= G || !vorige) return;
    if (Math.abs(q.c - vorige.c) + Math.abs(q.r - vorige.r) !== 1) return;
    var i = q.r * G + q.c;
    if (belongs(i) && doelen[i] !== actief) return;
    if (bezet(i, actief)) return;
    paden[actief].push({ i: i, c: q.c, r: q.r });
    vorige = q; teken();
    if (belongs(i) && doelen[i] === actief && paden[actief].length > 1) {
      actief = -1;
      if (allesVol()) { klaar = true; cancelAnimationFrame(raf); Speelhal.klaar({ score: 100, gewonnen: true, detail: "alle paren verbonden" }); }
    }
  });
  doek.addEventListener("pointerup", function () { actief = -1; vorige = null; });
  doek.addEventListener("pointercancel", function () { actief = -1; vorige = null; });

  function allesVol() {
    for (var i = 0; i < G * G; i++) { if (belongs(i)) continue; var gevuld = false; for (var k in paden) for (var j = 0; j < paden[k].length; j++) if (paden[k][j].i === i) gevuld = true; if (!gevuld) return false; }
    for (var k2 in paden) if (paden[k2].length < 2) return false;
    return true;
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
