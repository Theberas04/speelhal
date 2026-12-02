// Klok onthouden: Onthoud hoe laat de klok stond.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var AANTAL = 3, n = 0, goed = 0, fout = 0, uur = 12, minuut = 0, doel = null, tonen = true, generatie = 0;
  var doek = document.createElement("canvas");
  doek.width = 220; doek.height = 220;
  doek.style.cssText = "background:#fff;border-radius:50%;border:2px solid #e6e8f0;";
  vlak.appendChild(doek);
  var ctx = doek.getContext("2d");
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);
  var knoppen = document.createElement("div");
  knoppen.style.cssText = "display:flex;gap:8px;flex-wrap:wrap;justify-content:center;"; vlak.appendChild(knoppen);

  function tekenWijzer(hoek, lengte, dik, kleur) {
    var cx = 110, cy = 110;
    var x = cx + Math.sin(hoek) * lengte, y = cy - Math.cos(hoek) * lengte;
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(x, y); ctx.lineWidth = dik; ctx.strokeStyle = kleur; ctx.lineCap = "round"; ctx.stroke();
  }
  function teken() {
    ctx.clearRect(0, 0, 220, 220);
    ctx.beginPath(); ctx.arc(110, 110, 100, 0, Math.PI * 2); ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 3; ctx.stroke();
    for (var i = 0; i < 12; i++) {
      var a = i * Math.PI / 6;
      ctx.beginPath();
      ctx.moveTo(110 + Math.sin(a) * 86, 110 - Math.cos(a) * 86);
      ctx.lineTo(110 + Math.sin(a) * 96, 110 - Math.cos(a) * 96);
      ctx.lineWidth = 2; ctx.strokeStyle = "#94a3b8"; ctx.stroke();
    }
    var h = tonen ? doel.h : uur, m = tonen ? doel.m : minuut;
    tekenWijzer(((h % 12) + m / 60) * Math.PI / 6, 52, 6, "#1f2937");
    tekenWijzer(m * Math.PI / 30, 78, 3, "#2563eb");
    ctx.beginPath(); ctx.arc(110, 110, 5, 0, Math.PI * 2); ctx.fillStyle = "#1f2937"; ctx.fill();
    klad.textContent = tonen ? ("Onthoud de tijd\u2026 (klok " + (n + 1) + " van " + AANTAL + ")")
      : ("Zet de wijzers op dezelfde tijd. (" + (n + 1) + " van " + AANTAL + ")");
  }
  function knop(tekst, fn) { var b = document.createElement("button"); b.type = "button"; b.className = "knopje"; b.textContent = tekst; b.style.height = "44px"; b.addEventListener("click", fn); return b; }
  function nieuwKnoppen() {
    knoppen.innerHTML = "";
    knoppen.appendChild(knop("uur +", function () { uur = uur % 12 + 1; teken(); }));
    knoppen.appendChild(knop("uur -", function () { uur = (uur + 10) % 12 + 1; teken(); }));
    knoppen.appendChild(knop("kwartier +", function () { minuut = (minuut + 15) % 60; teken(); }));
    knoppen.appendChild(knop("kwartier -", function () { minuut = (minuut + 45) % 60; teken(); }));
    knoppen.appendChild(knop("Klaar", proef));
  }
  function ronde() {
    generatie++;
    var mijnGen = generatie;
    doel = { h: 1 + Math.floor(Math.random() * 12), m: [0, 15, 30, 45][Math.floor(Math.random() * 4)] };
    uur = 12; minuut = 0; tonen = true; teken();
    setTimeout(function () {
      if (mijnGen !== generatie) return;
      tonen = false; teken();
    }, 3000);
  }
  function nieuw() { n = 0; goed = 0; fout = 0; Speelhal.bezig(0); nieuwKnoppen(); ronde(); }
  function proef() {
    if (tonen) return;
    if (uur % 12 === doel.h % 12 && minuut === doel.m) goed++; else fout++;
    Speelhal.bezig(goed * 10);
    n++;
    if (n >= AANTAL) {
      klad.textContent = "Klaar: " + goed + " van " + AANTAL + " klokken goed.";
      Speelhal.klaar({ score: goed * 10, zetten: fout, gewonnen: goed >= 2, detail: goed + " van " + AANTAL + " goed" });
      return;
    }
    ronde();
  }
  window.spelOpnieuw = nieuw; nieuw();
})();
