// Vangen en ontwijken: vang de groene en laat de rode liggen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var W = 480, Ho = 420;
  var doek = document.createElement("canvas");
  doek.width = W; doek.height = Ho;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var mand, dingen, score, geboren, loop, klaar, links, rechts;

  function nieuw() {
    mand = { x: W / 2, breed: 76 };
    dingen = []; score = 0; geboren = 0; klaar = false;
    links = false; rechts = false;
    Speelhal.bezig(0);
    teken();
    clearInterval(loop);
    loop = setInterval(stap, 33);
  }

  function stap() {
    if (klaar) return;
    if (links) mand.x -= 8;
    if (rechts) mand.x += 8;
    if (mand.x < 40) mand.x = 40;
    if (mand.x > W - 40) mand.x = W - 40;
    if (geboren < 24 && Math.random() < 0.05) {
      geboren++;
      dingen.push({ x: 30 + Math.random() * (W - 60), y: -20, v: 2.4 + Math.random() * 1.8,
        goed: Math.random() < 0.65, r: 14 });
    }
    dingen.forEach(function (d) { d.y += d.v; });
    dingen = dingen.filter(function (d) {
      if (d.y > Ho - 62 && d.y < Ho - 26 && Math.abs(d.x - mand.x) < mand.breed / 2 + d.r) {
        if (d.goed) { score += 10; } else { score = Math.max(0, score - 5); }
        Speelhal.bezig(score);
        return false;
      }
      return d.y < Ho + 20;
    });
    if (geboren >= 24 && dingen.length === 0) return einde();
    teken();
  }

  function einde() {
    klaar = true;
    clearInterval(loop);
    Speelhal.klaar({ score: score, zetten: geboren, gewonnen: score >= 100, detail: score + " punten" });
  }

  function teken() {
    var lucht = stift.createLinearGradient(0, 0, 0, Ho);
    lucht.addColorStop(0, "#0f172a");
    lucht.addColorStop(1, "#1e293b");
    stift.fillStyle = lucht;
    stift.fillRect(0, 0, W, Ho);
    dingen.forEach(function (d) {
      stift.fillStyle = d.goed ? "#22c55e" : "#ef4444";
      stift.beginPath(); stift.arc(d.x, d.y, d.r, 0, Math.PI * 2); stift.fill();
    });
    stift.fillStyle = "#f59e0b";
    stift.fillRect(mand.x - mand.breed / 2, Ho - 54, mand.breed, 26);
    stift.fillStyle = "#b45309";
    stift.fillRect(mand.x - mand.breed / 2, Ho - 54, mand.breed, 6);
  }

  document.addEventListener("keydown", function (e) {
    var k = e.key.toLowerCase();
    if (k === "arrowleft" || k === "a") links = true;
    if (k === "arrowright" || k === "d") rechts = true;
  });
  document.addEventListener("keyup", function (e) {
    var k = e.key.toLowerCase();
    if (k === "arrowleft" || k === "a") links = false;
    if (k === "arrowright" || k === "d") rechts = false;
  });
  doek.addEventListener("mousemove", function (e) {
    var r = doek.getBoundingClientRect();
    mand.x = Math.max(40, Math.min(W - 40, e.clientX - r.left));
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
