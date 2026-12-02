// Rebus raden: raad het woord dat de twee plaatjes samen voorstellen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 460, H = 260;
  var doek = document.createElement("canvas");
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var meld = document.createElement("p");
  meld.className = "klad";
  vlak.appendChild(meld);

  var REBUS = [
    { woord: "VOETBAL", delen: ["voet", "bal"], hint: "een sport met een ronde bal" },
    { woord: "ZONNEBLOEM", delen: ["zon", "bloem"], hint: "een grote gele bloem" },
    { woord: "REGENBOOG", delen: ["regen", "boog"], hint: "kleuren aan de hemel na een bui" }
  ];
  var beurt, score, klaar, invoer, ronde;

  function tekenVoet(x, y) {
    stift.fillStyle = "#f5c9a0";
    stift.beginPath(); stift.ellipse(x, y + 30, 26, 42, 0, 0, Math.PI * 2); stift.fill();
    for (var i = 0; i < 5; i++) { stift.beginPath(); stift.arc(x - 20 + i * 10, y - 20, 6, 0, Math.PI * 2); stift.fill(); }
  }
  function tekenBal(x, y) {
    stift.fillStyle = "#f8fafc";
    stift.beginPath(); stift.arc(x, y, 42, 0, Math.PI * 2); stift.fill();
    stift.strokeStyle = "#111827"; stift.lineWidth = 3; stift.stroke();
    stift.fillStyle = "#111827";
    stift.beginPath(); stift.arc(x, y, 14, 0, Math.PI * 2); stift.fill();
    for (var i = 0; i < 5; i++) {
      var a = (i / 5) * Math.PI * 2;
      stift.beginPath(); stift.arc(x + Math.cos(a) * 34, y + Math.sin(a) * 34, 8, 0, Math.PI * 2); stift.fill();
    }
  }
  function tekenZon(x, y) {
    stift.fillStyle = "#facc15";
    stift.beginPath(); stift.arc(x, y, 32, 0, Math.PI * 2); stift.fill();
    stift.strokeStyle = "#facc15"; stift.lineWidth = 5;
    for (var i = 0; i < 10; i++) {
      var a = (i / 10) * Math.PI * 2;
      stift.beginPath(); stift.moveTo(x + Math.cos(a) * 40, y + Math.sin(a) * 40);
      stift.lineTo(x + Math.cos(a) * 56, y + Math.sin(a) * 56); stift.stroke();
    }
  }
  function tekenBloem(x, y) {
    stift.fillStyle = "#ec4899";
    for (var i = 0; i < 6; i++) {
      var a = (i / 6) * Math.PI * 2;
      stift.beginPath(); stift.ellipse(x + Math.cos(a) * 30, y + Math.sin(a) * 30, 18, 11, a, 0, Math.PI * 2); stift.fill();
    }
    stift.fillStyle = "#fbbf24"; stift.beginPath(); stift.arc(x, y, 16, 0, Math.PI * 2); stift.fill();
  }
  function tekenRegen(x, y) {
    stift.fillStyle = "#94a3b8";
    stift.beginPath(); stift.arc(x - 20, y - 10, 22, 0, Math.PI * 2); stift.arc(x + 20, y - 10, 24, 0, Math.PI * 2); stift.fill();
    stift.fillRect(x - 40, y - 6, 80, 24);
    stift.fillStyle = "#38bdf8";
    for (var i = 0; i < 4; i++) { stift.beginPath(); stift.ellipse(x - 30 + i * 20, y + 40, 5, 12, 0, 0, Math.PI * 2); stift.fill(); }
  }
  function tekenBoog(x, y) {
    var kleuren = ["#dc2626", "#f59e0b", "#facc15", "#0f9d58", "#2563eb", "#7c3aed"];
    kleuren.forEach(function (k, i) {
      stift.strokeStyle = k; stift.lineWidth = 8;
      stift.beginPath(); stift.arc(x, y + 40, 60 - i * 9, Math.PI, 0); stift.stroke();
    });
  }
  var TEKENAARS = { voet: tekenVoet, bal: tekenBal, zon: tekenZon, bloem: tekenBloem, regen: tekenRegen, boog: tekenBoog };

  function teken() {
    stift.fillStyle = "#f7f8fc"; stift.fillRect(0, 0, B, H);
    var b = REBUS[beurt];
    TEKENAARS[b.delen[0]](B / 2 - 110, H / 2 - 10);
    TEKENAARS[b.delen[1]](B / 2 + 110, H / 2 - 10);
    stift.fillStyle = "#6b7280"; stift.font = "16px system-ui, sans-serif";
    stift.textAlign = "center";
    stift.fillText("+" , B / 2, H / 2);
    stift.fillText(b.hint + "  (" + b.woord.length + " letters)", B / 2, H - 20);
    stift.textAlign = "left";
  }

  function opzetInvoer() {
    var houder = document.createElement("div");
    houder.style.marginTop = "14px";
    invoer = document.createElement("input");
    invoer.placeholder = "typ het woord";
    invoer.style.cssText = "padding:.4rem .6rem;border:1px solid #cbd5e1;border-radius:8px;font:inherit;text-transform:uppercase;";
    invoer.addEventListener("keydown", function (e) { if (e.key === "Enter") controleer(); });
    var knop = document.createElement("button");
    knop.className = "knopje klein";
    knop.textContent = "Controleer";
    knop.style.marginLeft = "8px";
    knop.addEventListener("click", controleer);
    houder.appendChild(invoer);
    houder.appendChild(knop);
    vlak.appendChild(houder);
    meld.textContent = "Raad het woord uit de twee plaatjes.";
  }

  function controleer() {
    if (klaar) return;
    var antwoord = invoer.value.toUpperCase().replace(/[^A-Z]/g, "");
    if (antwoord === REBUS[beurt].woord) {
      score += 40; beurt++; invoer.value = "";
      Speelhal.bezig(score);
      if (beurt >= REBUS.length) {
        klaar = true;
        meld.textContent = "Alle rebussen geraden!";
        Speelhal.klaar({ score: score, zetten: REBUS.length, gewonnen: true, detail: "alle rebussen geraden" });
        return;
      }
      teken();
      meld.textContent = "Goed! Volgende rebus.";
    } else {
      meld.textContent = "Nog niet goed, probeer opnieuw.";
    }
  }

  function nieuw() {
    beurt = 0; score = 0; klaar = false;
    vlak.innerHTML = "";
    vlak.appendChild(doek);
    meld = document.createElement("p");
    meld.className = "klad";
    vlak.appendChild(meld);
    opzetInvoer();
    teken();
    Speelhal.bezig(0);
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
