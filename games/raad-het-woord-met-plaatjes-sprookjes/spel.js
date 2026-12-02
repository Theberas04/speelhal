// Raad het woord met plaatjes: bekijk de tekening en typ het woord.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var ITEMS = [["KROON", "kroon"], ["KASTEEL", "kasteel"], ["APPEL", "appel"], ["TOREN", "toren"], ["STER", "ster"], ["SLEUTEL", "sleutel"], ["POMPOEN", "pompoen"]];
  var idx, woord, vorm, score, klaar, begintijd;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:10px;align-items:center;max-width:480px";
  vlak.appendChild(scherm);
  var doek = document.createElement("canvas");
  doek.width = 320; doek.height = 220;
  doek.style.cssText = "background:#f7f8fc;border-radius:14px";
  var invoer = document.createElement("input");
  invoer.type = "text"; invoer.placeholder = "typ het woord";
  invoer.style.cssText = "font:600 1.2rem system-ui;padding:.5rem .8rem;border:1px solid #e6e8f0;border-radius:10px;text-align:center";
  var klad = document.createElement("p"); klad.className = "klad";
  scherm.appendChild(doek); scherm.appendChild(invoer); scherm.appendChild(klad);

  function tekenVorm(ctx, soort, W, H) {
    ctx.clearRect(0, 0, W, H);
    ctx.lineWidth = 4; ctx.lineJoin = "round"; ctx.lineCap = "round";
    ctx.strokeStyle = "#12203a";
    var cx = W / 2, cy = H / 2;
    function pad(fill) { if (fill) { ctx.fillStyle = fill; ctx.fill(); } ctx.stroke(); }
    if (soort === "berg") {
      ctx.beginPath(); ctx.moveTo(30, H - 30); ctx.lineTo(cx - 40, 70); ctx.lineTo(cx + 30, H - 30); ctx.closePath(); pad("#9ec4f2");
      ctx.beginPath(); ctx.moveTo(cx, H - 30); ctx.lineTo(cx + 70, 100); ctx.lineTo(W - 20, H - 30); ctx.closePath(); pad("#6f9fe0");
      ctx.beginPath(); ctx.moveTo(cx - 40, 70); ctx.lineTo(cx - 22, 96); ctx.lineTo(cx - 58, 96); ctx.closePath(); pad("#ffffff");
    } else if (soort === "boot") {
      ctx.beginPath(); ctx.moveTo(40, H - 70); ctx.lineTo(W - 40, H - 70); ctx.lineTo(W - 70, H - 40); ctx.lineTo(70, H - 40); ctx.closePath(); pad("#b07a46");
      ctx.beginPath(); ctx.moveTo(cx, H - 70); ctx.lineTo(cx, 40); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx + 8, 50); ctx.lineTo(cx + 70, H - 70); ctx.lineTo(cx + 8, H - 70); ctx.closePath(); pad("#9ec4f2");
    } else if (soort === "tent") {
      ctx.beginPath(); ctx.moveTo(cx, 50); ctx.lineTo(W - 40, H - 40); ctx.lineTo(40, H - 40); ctx.closePath(); pad("#e37b5a");
      ctx.beginPath(); ctx.moveTo(cx, 90); ctx.lineTo(cx + 34, H - 40); ctx.lineTo(cx - 34, H - 40); ctx.closePath(); pad("#7a3b25");
    } else if (soort === "vliegtuig") {
      ctx.beginPath(); ctx.ellipse(cx, cy, 90, 20, 0, 0, Math.PI * 2); pad("#9ec4f2");
      ctx.beginPath(); ctx.moveTo(cx - 10, cy - 8); ctx.lineTo(cx - 60, cy - 60); ctx.lineTo(cx + 30, cy - 8); ctx.closePath(); pad("#6f9fe0");
      ctx.beginPath(); ctx.moveTo(cx - 10, cy + 8); ctx.lineTo(cx - 60, cy + 60); ctx.lineTo(cx + 30, cy + 8); ctx.closePath(); pad("#6f9fe0");
      ctx.beginPath(); ctx.moveTo(cx + 70, cy); ctx.lineTo(cx + 96, cy - 34); ctx.lineTo(cx + 96, cy + 34); ctx.closePath(); pad("#6f9fe0");
    } else if (soort === "koffer") {
      ctx.beginPath(); ctx.roundRect(50, 70, W - 100, H - 110, 10); pad("#b07a46");
      ctx.beginPath(); ctx.roundRect(W / 2 - 30, 50, 60, 24, 8); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(50, cy + 10); ctx.lineTo(W - 50, cy + 10); ctx.stroke();
    } else if (soort === "anker") {
      ctx.beginPath(); ctx.arc(cx, 60, 16, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx, 76); ctx.lineTo(cx, H - 50); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx - 30, H - 90); ctx.lineTo(cx + 30, H - 90); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx, H - 50, 46, Math.PI * 0.15, Math.PI * 0.85); ctx.stroke();
    } else if (soort === "kroon") {
      ctx.beginPath(); ctx.moveTo(50, H - 50); ctx.lineTo(50, 90); ctx.lineTo(cx - 40, 130); ctx.lineTo(cx, 80);
      ctx.lineTo(cx + 40, 130); ctx.lineTo(W - 50, 90); ctx.lineTo(W - 50, H - 50); ctx.closePath(); pad("#f2c14e");
      ctx.beginPath(); ctx.arc(cx, 70, 8, 0, Math.PI * 2); pad("#c0272d");
    } else if (soort === "kasteel") {
      ctx.beginPath(); ctx.rect(60, 90, W - 120, H - 130); pad("#9aa7c7");
      for (var i = 0; i < 5; i++) { ctx.beginPath(); ctx.rect(60 + i * ((W - 120) / 5), 70, (W - 120) / 10, 20); pad("#9aa7c7"); }
      ctx.beginPath(); ctx.arc(cx, H - 70, 24, Math.PI, 0); ctx.lineTo(cx + 24, H - 40); ctx.lineTo(cx - 24, H - 40); ctx.closePath(); pad("#5a4a2a");
    } else if (soort === "appel") {
      ctx.beginPath(); ctx.arc(cx, cy + 10, 60, 0, Math.PI * 2); pad("#d64545");
      ctx.beginPath(); ctx.moveTo(cx, cy - 50); ctx.lineTo(cx + 6, cy - 80); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(cx + 30, cy - 70, 22, 12, -0.6, 0, Math.PI * 2); pad("#3f9d54");
    } else if (soort === "toren") {
      ctx.beginPath(); ctx.rect(cx - 35, 80, 70, H - 120); pad("#9aa7c7");
      ctx.beginPath(); ctx.moveTo(cx - 45, 80); ctx.lineTo(cx, 30); ctx.lineTo(cx + 45, 80); ctx.closePath(); pad("#c0272d");
      ctx.beginPath(); ctx.arc(cx, cy, 12, 0, Math.PI * 2); pad("#12203a");
    } else if (soort === "ster") {
      ctx.beginPath();
      for (var s = 0; s < 10; s++) {
        var rr = s % 2 ? 34 : 80, an = Math.PI / 5 * s - Math.PI / 2;
        var px = cx + Math.cos(an) * rr, py = cy + Math.sin(an) * rr;
        s ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
      }
      ctx.closePath(); pad("#f2c14e");
    } else if (soort === "sleutel") {
      ctx.beginPath(); ctx.arc(70, cy, 34, 0, Math.PI * 2); pad("#f2c14e");
      ctx.beginPath(); ctx.arc(70, cy, 14, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(104, cy); ctx.lineTo(W - 40, cy); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(W - 70, cy); ctx.lineTo(W - 70, cy + 26); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(W - 48, cy); ctx.lineTo(W - 48, cy + 26); ctx.stroke();
    } else if (soort === "pompoen") {
      ctx.beginPath(); ctx.ellipse(cx, cy + 10, 80, 62, 0, 0, Math.PI * 2); pad("#e8862e");
      ctx.beginPath(); ctx.ellipse(cx - 30, cy + 10, 24, 62, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(cx + 30, cy + 10, 24, 62, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.rect(cx - 8, cy - 66, 16, 26); pad("#4a7a37");
    } else {
      ctx.beginPath(); ctx.arc(cx, cy, 60, 0, Math.PI * 2); pad("#6f9fe0");
    }
  }

  function nieuw() {
    idx = 0; score = 0; klaar = false; begintijd = Date.now();
    Speelhal.bezig(0); volgend();
  }

  function volgend() {
    if (idx >= ITEMS.length) return einde();
    woord = ITEMS[idx][0]; vorm = ITEMS[idx][1];
    tekenVorm(doek.getContext("2d"), vorm, doek.width, doek.height);
    invoer.value = "";
    klad.textContent = "Raad het woord (vraag " + (idx + 1) + " van " + ITEMS.length + ")";
    try { invoer.focus(); } catch (e) {}
  }

  function raad() {
    if (klaar) return;
    var v = invoer.value.trim().toUpperCase();
    if (!v) return;
    if (v === woord) { score += 10; Speelhal.bezig(score); idx++; volgend(); }
    else { invoer.value = ""; klad.textContent = "Nog niet — kijk goed naar de tekening."; }
  }

  function einde() {
    klaar = true;
    var ms = Date.now() - begintijd;
    Speelhal.klaar({ score: score, tijdMs: ms, zetten: ITEMS.length,
      gewonnen: score >= ITEMS.length * 5, detail: score + " punten van " + ITEMS.length * 10 });
  }

  invoer.addEventListener("keydown", function (e) { if (e.key === "Enter") raad(); });
  window.spelOpnieuw = nieuw;
  nieuw();
})();