// Zoek het verschil in gezichten: twee bijna gelijke gezichten, tik het verschil aan.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var ronde = 0, RONDES = 3, klaar = false, zetten = 0, verschil = null;
  var doek = document.createElement("canvas"); doek.width = 360; doek.height = 200;
  doek.style.cssText = "background:#f7f8fc;border-radius:12px;cursor:pointer;";
  var ctx = doek.getContext("2d");
  var kop = document.createElement("p"); kop.className = "vraag";
  vlak.appendChild(kop); vlak.appendChild(doek);
  var LI = 100, RE = 260, MID = 100;

  function gezicht(cx, opties) {
    ctx.fillStyle = "#f1c9a5"; ctx.beginPath(); ctx.arc(cx, MID, 48, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#78350f"; ctx.beginPath(); ctx.arc(cx, MID - 22, 48, Math.PI, 0); ctx.fill();
    if (!opties.geenOog) { ctx.fillStyle = "#111827"; ctx.beginPath(); ctx.arc(cx - 16, MID - 6, 4, 0, Math.PI * 2); ctx.fill(); }
    ctx.fillStyle = "#111827"; ctx.beginPath(); ctx.arc(cx + 16, MID - 6, 4, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#a86a4a"; ctx.lineWidth = 3; ctx.beginPath();
    if (opties.mond === "frons") ctx.arc(cx, MID + 30, 12, 1.15 * Math.PI, 1.85 * Math.PI);
    else ctx.arc(cx, MID + 18, 12, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();
    if (opties.moeder) { ctx.fillStyle = "#8b5e3c"; ctx.beginPath(); ctx.arc(cx + 26, MID + 8, 4, 0, Math.PI * 2); ctx.fill(); }
    if (opties.brow) { ctx.strokeStyle = "#111827"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(cx - 24, MID - 18); ctx.lineTo(cx - 10, MID - 24); ctx.stroke(); }
  }
  function teken() {
    ctx.clearRect(0, 0, 360, 200);
    gezicht(LI, {});
    if (ronde === 0) { gezicht(RE, { geenOog: true }); verschil = { punten: [[RE - 16, MID - 6], [LI - 16, MID - 6]] }; }
    else if (ronde === 1) { gezicht(RE, { mond: "frons" }); verschil = { punten: [[RE, MID + 22], [LI, MID + 22]] }; }
    else { gezicht(RE, { moeder: true }); verschil = { punten: [[RE + 26, MID + 8], [LI + 26, MID + 8]] }; }
  }
  function nieuw() { ronde = 0; zetten = 0; klaar = false; Speelhal.bezig(0); kop.textContent = "Tik het verschil tussen de twee gezichten aan."; teken(); }
  doek.addEventListener("click", function (e) {
    if (klaar || !verschil) return;
    var r = doek.getBoundingClientRect();
    var x = (e.clientX - r.left) * doek.width / r.width, y = (e.clientY - r.top) * doek.height / r.height;
    zetten++;
    var raak = verschil.punten.some(function (p) { return Math.hypot(p[0] - x, p[1] - y) < 26; });
    Speelhal.bezig(ronde);
    if (raak) {
      ronde++;
      if (ronde >= RONDES) { klaar = true; return Speelhal.klaar({ zetten: zetten, gewonnen: true, detail: "alle verschillen gevonden in " + zetten + " tikken" }); }
      kop.textContent = "Gevonden! Nu het volgende paar.";
      teken();
    } else { kop.textContent = "Daar zit het niet. Zoek verder."; }
  });
  window.spelOpnieuw = nieuw;
  nieuw();
})();
