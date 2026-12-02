// Zwaardvechten: vecht met je zwaard tegen de tegenstander.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 480, H = 340;
  var doek = document.createElement("canvas");
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Spatie of J is aanvallen, K of omlaag is blokkeren. Val aan als de tegenstander open staat.";
  vlak.appendChild(klad);

  var ik, vijand, fase, timer, klaar, raf = 0, laatste = 0, geblokt, aanvalAnim, vijandAnim;

  function nieuw() {
    ik = { hp: 100 }; vijand = { hp: 100 };
    fase = "rust"; timer = 60; klaar = false; laatste = 0; geblokt = false; aanvalAnim = 0; vijandAnim = 0;
    Speelhal.bezig(0); teken();
    cancelAnimationFrame(raf); raf = requestAnimationFrame(loop);
  }

  function loop(ts) {
    if (klaar) return;
    if (!laatste) laatste = ts;
    var dt = Math.min(40, ts - laatste) / 16.67; laatste = ts;
    stap(dt);
    if (klaar) return;
    teken();
    raf = requestAnimationFrame(loop);
  }

  function stap(dt) {
    timer -= dt;
    if (aanvalAnim > 0) aanvalAnim -= dt;
    if (vijandAnim > 0) vijandAnim -= dt;
    if (fase === "rust" && timer <= 0) { fase = "waarschuw"; timer = 34; }
    else if (fase === "waarschuw" && timer <= 0) {
      vijandAnim = 12;
      if (!geblokt) ik.hp -= 14;
      fase = "herstel"; timer = 34;
    } else if (fase === "herstel" && timer <= 0) { fase = "rust"; timer = 55 + Math.random() * 40; }
    if (ik.hp <= 0) einde(false);
    if (vijand.hp <= 0) einde(true);
  }
  function einde(gewonnen) {
    klaar = true; cancelAnimationFrame(raf);
    Speelhal.klaar({ score: Math.max(0, 100 - vijand.hp), gewonnen: gewonnen, detail: gewonnen ? "tegenstander verslagen" : "verloren" });
  }
  function aanval() {
    if (klaar) return;
    aanvalAnim = 12;
    if (fase === "rust") { vijand.hp -= 20; Speelhal.bezig(Math.max(0, 100 - vijand.hp)); }
  }

  function teken() {
    stift.fillStyle = "#2a2233"; stift.fillRect(0, 0, B, H);
    stift.fillStyle = "#3a2f45"; stift.fillRect(0, H - 50, B, 50);
    stift.fillStyle = "#e23b3b"; stift.fillRect(30, 24, 180, 16);
    stift.fillStyle = "#0f9d58"; stift.fillRect(30, 24, Math.max(0, ik.hp) / 100 * 180, 16);
    stift.fillStyle = "#e23b3b"; stift.fillRect(B - 210, 24, 180, 16);
    stift.fillStyle = "#0f9d58"; stift.fillRect(B - 210, 24, Math.max(0, vijand.hp) / 100 * 180, 16);
    // ik
    var ix = 130, iy = H - 90;
    stift.fillStyle = "#4aa3df"; stift.fillRect(ix - 12, iy - 30, 24, 50);
    stift.beginPath(); stift.arc(ix, iy - 40, 12, 0, Math.PI * 2); stift.fill();
    stift.strokeStyle = "#dfe6ee"; stift.lineWidth = 5; stift.beginPath();
    var hoek = aanvalAnim > 0 ? -1.1 : -0.3;
    stift.moveTo(ix + 12, iy - 10); stift.lineTo(ix + 12 + Math.cos(hoek) * 46, iy - 10 + Math.sin(hoek) * 46); stift.stroke();
    // vijand
    var vx = B - 130, vy = H - 90;
    stift.fillStyle = "#c0392b"; stift.fillRect(vx - 12, vy - 30, 24, 50);
    stift.beginPath(); stift.arc(vx, vy - 40, 12, 0, Math.PI * 2); stift.fill();
    stift.strokeStyle = "#dfe6ee"; stift.beginPath();
    var vh = vijandAnim > 0 ? 2.2 : fase === "waarschuw" ? 0.6 : 2.8;
    stift.moveTo(vx - 12, vy - 10); stift.lineTo(vx - 12 + Math.cos(vh) * 46, vy - 10 + Math.sin(vh) * 46); stift.stroke();
    stift.fillStyle = "#fff"; stift.font = "15px system-ui, sans-serif";
    stift.fillText(fase === "waarschuw" ? "De tegenstander haalt uit — blokkeer!" : "Val aan als hij open staat", 140, 70);
    stift.fillStyle = "#fff"; stift.fillText("Blokkeer met K of omlaag", 140, 92);
  }

  document.addEventListener("keydown", function (e) {
    var k = e.key.toLowerCase();
    if (k === " " || k === "j") aanval();
    if (k === "k" || k === "arrowdown") geblokt = true;
  });
  document.addEventListener("keyup", function (e) {
    var k = e.key.toLowerCase();
    if (k === "k" || k === "arrowdown") geblokt = false;
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
