// Escape room: vind de aanwijzingen en ontsnap uit de kamer.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 520, H = 380;
  var doek = document.createElement("canvas");
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Tik op de voorwerpen om cijfers te vinden. Vul daarna de code in op het toetsenbord.";
  vlak.appendChild(klad);

  var voorwerpen, code, gevonden, ingevoerd, klaar, raf = 0, laatste = 0, beginTijd, melding;

  function nieuw() {
    var cijfers = [1, 2, 3, 4, 5, 6, 7, 8, 9].sort(function () { return Math.random() - 0.5; });
    code = [cijfers[0], cijfers[1], cijfers[2]];
    voorwerpen = [
      { x: 60, y: 60, w: 110, h: 80, naam: "schilderij", cijfer: code[0], gezien: false },
      { x: 200, y: 200, w: 110, h: 70, naam: "la", cijfer: code[1], gezien: false },
      { x: 350, y: 80, w: 100, h: 100, naam: "plant", cijfer: code[2], gezien: false }
    ];
    gevonden = ""; ingevoerd = ""; klaar = false; laatste = 0; beginTijd = performance.now(); melding = "Zoek de drie cijfers.";
    Speelhal.bezig(0); teken();
    cancelAnimationFrame(raf); raf = requestAnimationFrame(loop);
  }

  function loop(ts) {
    if (klaar) return;
    laatste = ts;
    teken();
    raf = requestAnimationFrame(loop);
  }

  function toetsCijfer(c) {
    if (klaar) return;
    ingevoerd += String(c);
    if (ingevoerd.length > 3) ingevoerd = ingevoerd.slice(-3);
    if (ingevoerd.length === 3) {
      if (ingevoerd === code.join("")) {
        klaar = true; cancelAnimationFrame(raf);
        Speelhal.klaar({ score: Math.max(0, 600 - Math.round((performance.now() - beginTijd) / 1000) * 5), gewonnen: true, detail: "ontsnapt in " + Math.round((performance.now() - beginTijd) / 1000) + " seconden" });
      } else { melding = "Die code klopt niet. Probeer opnieuw."; ingevoerd = ""; }
    }
    teken();
  }

  function teken() {
    stift.fillStyle = "#e7dcc6"; stift.fillRect(0, 0, B, H);
    stift.fillStyle = "#c9b48f"; stift.fillRect(0, H - 40, B, 40);
    voorwerpen.forEach(function (v) {
      if (v.naam === "schilderij") { stift.fillStyle = "#8a5a2b"; stift.fillRect(v.x, v.y, v.w, v.h); stift.fillStyle = "#6ea8d8"; stift.fillRect(v.x + 8, v.y + 8, v.w - 16, v.h - 16); }
      else if (v.naam === "la") { stift.fillStyle = "#7a4a1b"; stift.fillRect(v.x, v.y, v.w, v.h); stift.fillStyle = "#3a2a1a"; stift.fillRect(v.x + v.w / 2 - 20, v.y + v.h / 2 - 6, 40, 8); }
      else { stift.fillStyle = "#3fa34d"; stift.fillRect(v.x + v.w / 2 - 6, v.y + 40, 12, 60); stift.beginPath(); stift.arc(v.x + v.w / 2, v.y + 30, 34, 0, Math.PI * 2); stift.fill(); }
      if (v.gezien) { stift.fillStyle = "#fff"; stift.font = "bold 22px system-ui, sans-serif"; stift.fillText(v.cijfer, v.x + v.w / 2 - 8, v.y + v.h / 2 + 8); }
    });
    // deur
    stift.fillStyle = "#7a4a1b"; stift.fillRect(B - 90, 120, 70, 220); stift.fillStyle = "#e2b53b"; stift.beginPath(); stift.arc(B - 36, 240, 6, 0, Math.PI * 2); stift.fill();
    // toetsenbord
    stift.fillStyle = "rgba(255,255,255,0.85)"; stift.fillRect(16, H - 146, 3 * 44 + 6, 3 * 44 + 6);
    for (var n = 1; n <= 9; n++) {
      var kc = (n - 1) % 3, kr = Math.floor((n - 1) / 3);
      stift.fillStyle = "#eef1f7"; stift.fillRect(20 + kc * 44, H - 142 + kr * 44, 40, 40);
      stift.fillStyle = "#1b1f2a"; stift.font = "bold 20px system-ui, sans-serif";
      stift.fillText(n, 34 + kc * 44, H - 114 + kr * 44);
    }
    stift.fillStyle = "#1b1f2a"; stift.font = "bold 18px system-ui, sans-serif";
    stift.fillText("Code: " + (ingevoerd || "___"), B - 150, H - 20);
    stift.fillStyle = "#1b1f2a"; stift.font = "15px system-ui, sans-serif";
    stift.fillText(melding + "   Gevonden: " + voorwerpen.filter(function (v) { return v.gezien; }).map(function (v) { return v.cijfer; }).join(" "), 20, 30);
  }

  doek.addEventListener("pointerdown", function (e) {
    var r = doek.getBoundingClientRect();
    var x = (e.clientX - r.left) * B / r.width, y = (e.clientY - r.top) * H / r.height;
    voorwerpen.forEach(function (v) { if (x > v.x && x < v.x + v.w && y > v.y && y < v.y + v.h) { v.gezien = true; melding = "Je vond het cijfer " + v.cijfer + " bij de " + v.naam + "."; } });
    // cijferknoppen
    if (y > H - 146 && y < H - 146 + 3 * 44 && x > 16 && x < 16 + 3 * 44 + 6) {
      var kc = Math.floor((x - 20) / 44), kr = Math.floor((y - (H - 142)) / 44);
      if (kc >= 0 && kc < 3 && kr >= 0 && kr < 3) toetsCijfer(kr * 3 + kc + 1);
    }
    teken();
  });
  document.addEventListener("keydown", function (e) { if (e.key >= "0" && e.key <= "9") toetsCijfer(e.key); });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
