// Houthakker: hak de boom om en mik op de takken.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 340, H = 520;
  var doek = document.createElement("canvas");
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Hak links of rechts met de pijltjes of door te tikken. Hak nooit in een tak.";
  vlak.appendChild(klad);

  var takken, kant, score, klaar, raf = 0, laatste = 0, klok;

  function nieuw() {
    takken = []; kant = 0; score = 0; klaar = false; laatste = 0; klok = 0;
    for (var i = 0; i < 8; i++) takken.push(Math.random() < 0.5 ? 0 : 1);
    Speelhal.bezig(0); teken();
    cancelAnimationFrame(raf); raf = requestAnimationFrame(loop);
  }

  function loop(ts) {
    if (klaar) return;
    if (!laatste) laatste = ts;
    laatste = ts;
    teken();
    raf = requestAnimationFrame(loop);
  }

  function hak(zijde) {
    if (klaar) return;
    kant = zijde;
    if (takken[0] === zijde) { klaar = true; cancelAnimationFrame(raf); return Speelhal.klaar({ score: score, gewonnen: false, detail: "in een tak gehakt" }); }
    score++; Speelhal.bezig(score);
    takken.shift();
    takken.push(Math.random() < 0.5 ? 0 : 1);
    teken();
  }

  function teken() {
    stift.fillStyle = "#cfeccf"; stift.fillRect(0, 0, B, H);
    stift.fillStyle = "#8a5a2b";
    stift.fillRect(B / 2 - 34, 60, 68, H - 60);
    stift.fillStyle = "#7a4a1b";
    takken.forEach(function (t, i) {
      var y = 90 + i * 55;
      if (t === 0) stift.fillRect(B / 2 - 34 - 40, y, 42, 16);
      else stift.fillRect(B / 2 + 34 - 2, y, 42, 16);
    });
    var px = kant === 0 ? B / 2 - 60 : B / 2 + 60;
    stift.fillStyle = "#2f4f7f";
    stift.beginPath(); stift.arc(px, H - 60, 12, 0, Math.PI * 2); stift.fill();
    stift.fillStyle = "#d9a066"; stift.beginPath(); stift.arc(px, H - 78, 11, 0, Math.PI * 2); stift.fill();
    stift.strokeStyle = "#b9823f"; stift.lineWidth = 4; stift.beginPath();
    stift.moveTo(px + (kant === 0 ? 10 : -10), H - 70); stift.lineTo(px + (kant === 0 ? 4 : -4), H - 96); stift.stroke();
    stift.fillStyle = "#fff"; stift.font = "bold 18px system-ui, sans-serif";
    stift.fillText("Bomen " + score, 14, 30);
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft" || e.key.toLowerCase() === "a") hak(0);
    else if (e.key === "ArrowRight" || e.key.toLowerCase() === "d") hak(1);
  });
  doek.addEventListener("pointerdown", function (e) {
    var r = doek.getBoundingClientRect();
    hak((e.clientX - r.left) * B / r.width < B / 2 ? 0 : 1);
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
