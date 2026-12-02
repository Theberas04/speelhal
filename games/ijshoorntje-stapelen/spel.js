// IJshoorntje stapelen: laat elk bolletje precies op de stapel vallen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var W = 340, H = 420;
  var canvas = document.createElement("canvas");
  canvas.width = W; canvas.height = H;
  canvas.style.touchAction = "none";
  var ctx = canvas.getContext("2d");
  var uitleg = document.createElement("p");
  uitleg.className = "klad";
  vlak.appendChild(canvas); vlak.appendChild(uitleg);

  var KLEUREN = ["#f472b6", "#fb923c", "#facc15", "#4ade80", "#60a5fa", "#c084fc"];
  var stapel, bewegend, richting, teller, score, klaar, gedaald, anim = null, begin, vorige;

  function nieuw() {
    if (anim) cancelAnimationFrame(anim);
    stapel = []; bewegend = 0; richting = 1; teller = 0; score = 0; klaar = false; gedaald = false;
    begin = Date.now(); vorige = 0;
    uitleg.textContent = "Tik of druk op de spatie om het bolletje te laten vallen. Raak de stapel precies.";
    Speelhal.bezig(0);
    anim = requestAnimationFrame(loop);
  }

  function loop(t) {
    if (klaar) return;
    if (!vorige) vorige = t;
    var dt = Math.min(2, (t - vorige) / 16); vorige = t;
    bewegend += richting * (2 + score / 200) * dt;
    if (bewegend > W - 60) { bewegend = W - 60; richting = -1; }
    if (bewegend < 60) { bewegend = 60; richting = 1; }
    teken();
    anim = requestAnimationFrame(loop);
  }

  function laatVallen() {
    if (klaar) return;
    var breedte = Math.max(20, 60 - stapel.length * 4);
    if (stapel.length) {
      var boven = stapel[stapel.length - 1];
      var overlap = Math.min(boven.x + boven.b / 2, bewegend + breedte / 2) - Math.max(boven.x - boven.b / 2, bewegend - breedte / 2);
      if (overlap <= 6) return einde();
      var midden = (Math.max(boven.x - boven.b / 2, bewegend - breedte / 2) + Math.min(boven.x + boven.b / 2, bewegend + breedte / 2)) / 2;
      stapel.push({ x: midden, b: overlap, kleur: KLEUREN[stapel.length % KLEUREN.length] });
    } else {
      stapel.push({ x: bewegend, b: breedte, kleur: KLEUREN[0] });
    }
    score += 50;
    Speelhal.bezig(score);
    if (stapel.length >= 10) return einde();
    bewegend = 60 + Math.random() * (W - 120);
  }

  function einde() {
    klaar = true;
    var hoogte = stapel.length;
    Speelhal.klaar({ score: score, tijdMs: Date.now() - begin, gewonnen: hoogte >= 5, detail: "hoorntje met " + hoogte + " bolletjes" });
    uitleg.textContent = "De stapel viel om met " + hoogte + " bolletjes. Score " + score + ".";
    teken();
  }

  function teken() {
    ctx.fillStyle = "#fff7ed"; ctx.fillRect(0, 0, W, H);
    // hoorntje
    ctx.fillStyle = "#d97706";
    ctx.beginPath(); ctx.moveTo(W / 2 - 34, H - 20); ctx.lineTo(W / 2 + 34, H - 20); ctx.lineTo(W / 2, H - 110); ctx.closePath(); ctx.fill();
    var y = H - 120;
    stapel.forEach(function (s) {
      ctx.fillStyle = s.kleur;
      ctx.beginPath(); ctx.ellipse(s.x, y, s.b / 2, 13, 0, 0, Math.PI * 2); ctx.fill();
      y -= 24;
    });
    if (!klaar) {
      var breedte = Math.max(20, 60 - stapel.length * 4);
      ctx.fillStyle = KLEUREN[stapel.length % KLEUREN.length];
      ctx.beginPath(); ctx.ellipse(bewegend, 50, breedte / 2, 13, 0, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = "#334155"; ctx.font = "14px sans-serif";
    ctx.fillText("hoogte " + stapel.length + "   score " + score, 12, 22);
  }

  document.addEventListener("keydown", function (e) { if (e.key === " ") laatVallen(); });
  canvas.addEventListener("pointerdown", laatVallen);

  window.spelOpnieuw = nieuw;
  nieuw();
})();
