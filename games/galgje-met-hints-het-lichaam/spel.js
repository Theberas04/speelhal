// Galgje met hints: het lichaam
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = ["HOOFD", "HART", "LONGEN", "MAAG", "LEVER", "NIEREN", "SPIEREN", "HERSENEN", "KEEL", "TAND"];
  var HINTS = {"HOOFD": "bovenop je lichaam", "HART": "pompt bloed rond", "LONGEN": "waarmee je ademt", "MAAG": "verteert je eten", "LEVER": "zuivert je bloed", "NIEREN": "maken vocht schoon", "SPIEREN": "maak je sterk", "HERSENEN": "waarmee je denkt", "KEEL": "waar eten langs gaat", "TAND": "waarmee je bijt"};
  var MAXFOUT = 8;
  var woord, geraden, fout, klaar;
  var canvas = document.createElement("canvas");
  canvas.width = 220; canvas.height = 200;
  canvas.style.cssText = "display:block;background:#f7f8fc;border-radius:10px;margin-bottom:8px;";
  var ctx = canvas.getContext("2d");
  var woordvak = document.createElement("p");
  woordvak.style.cssText = "font-size:1.5rem;letter-spacing:8px;font-weight:700;margin:6px 0;";
  var hintvak = document.createElement("p");
  hintvak.className = "klad";
  var knoppen = document.createElement("div");
  knoppen.className = "grid";
  knoppen.style.gridTemplateColumns = "repeat(7, 40px)";
  knoppen.style.gap = "5px";
  vlak.appendChild(canvas);
  vlak.appendChild(woordvak);
  vlak.appendChild(hintvak);
  vlak.appendChild(knoppen);

  function nieuw() {
    woord = WOORDEN[Math.floor(Math.random() * WOORDEN.length)];
    geraden = []; fout = 0; klaar = false;
    Speelhal.bezig(0);
    hintvak.textContent = "";
    teken();
  }
  function teken() {
    woordvak.textContent = woord.split("").map(function (c) { return geraden.indexOf(c) >= 0 ? c : "_"; }).join(" ");
    knoppen.innerHTML = "";
    for (var i = 0; i < 26; i++) {
      (function (ch) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "knopje";
        b.style.cssText = "width:40px;height:40px;padding:0;font-weight:700;";
        b.textContent = ch;
        if (geraden.indexOf(ch) >= 0) {
          b.style.background = "#0f9d58"; b.style.color = "#fff";
        } else {
          b.addEventListener("click", function () { gok(ch); });
        }
        knoppen.appendChild(b);
      })("ABCDEFGHIJKLMNOPQRSTUVWXYZ"[i]);
    }
    galg();
  }
  function gok(ch) {
    if (klaar || geraden.indexOf(ch) >= 0) return;
    geraden.push(ch);
    if (woord.indexOf(ch) < 0) {
      fout++;
      if (HINTS && fout >= 2) hintvak.textContent = "Hint: " + (HINTS[woord] || "");
    }
    Speelhal.bezig(woord.split("").filter(function (c) { return geraden.indexOf(c) >= 0; }).length);
    teken();
    if (woord.split("").every(function (c) { return geraden.indexOf(c) >= 0; })) einde(true);
    else if (fout >= MAXFOUT) einde(false);
  }
  function galg() {
    ctx.clearRect(0, 0, 220, 200);
    ctx.strokeStyle = "#1c2536";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(30, 185); ctx.lineTo(150, 185);
    ctx.moveTo(70, 185); ctx.lineTo(70, 25);
    ctx.moveTo(70, 25); ctx.lineTo(150, 25);
    ctx.moveTo(150, 25); ctx.lineTo(150, 45);
    ctx.stroke();
    var delen = Math.min(fout, MAXFOUT);
    ctx.lineWidth = 3;
    if (delen >= 1) { ctx.beginPath(); ctx.arc(150, 60, 15, 0, Math.PI * 2); ctx.stroke(); }
    if (delen >= 2) { ctx.beginPath(); ctx.moveTo(150, 75); ctx.lineTo(150, 125); ctx.stroke(); }
    if (delen >= 3) { ctx.beginPath(); ctx.moveTo(150, 90); ctx.lineTo(125, 110); ctx.stroke(); }
    if (delen >= 4) { ctx.beginPath(); ctx.moveTo(150, 90); ctx.lineTo(175, 110); ctx.stroke(); }
    if (delen >= 5) { ctx.beginPath(); ctx.moveTo(150, 125); ctx.lineTo(128, 160); ctx.stroke(); }
    if (delen >= 6) { ctx.beginPath(); ctx.moveTo(150, 125); ctx.lineTo(172, 160); ctx.stroke(); }
  }
  function einde(gewonnen) {
    if (klaar) return;
    klaar = true;
    Speelhal.klaar({ score: gewonnen ? 1 : 0, zetten: geraden.length, gewonnen: gewonnen,
      detail: gewonnen ? "het woord was " + woord : "het woord was " + woord + "; te veel fouten" });
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
