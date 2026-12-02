// Memory groot: emoticons. Zoek de twee kaartjes met hetzelfde gezicht.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var GEVOELENS = ["blij", "verdrietig", "boos", "verrast", "moe", "knipoog", "tong", "liefde"];
  var KOLOMMEN = 4, PAREN = 8;
  var kaarten, gevonden, omhoog, zetten, klaar, wacht;

  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.cssText = "grid-template-columns:repeat(" + KOLOMMEN + ",72px);gap:8px;justify-content:center;";
  vlak.appendChild(rooster);
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Tik twee kaartjes met hetzelfde gezicht. Minder zetten is beter.";
  vlak.appendChild(klad);

  function kleinHart(ctx, x, y, r) {
    ctx.beginPath();
    ctx.moveTo(x, y + r * 0.7);
    ctx.bezierCurveTo(x - r * 1.4, y - r * 0.3, x - r * 0.5, y - r * 1.1, x, y - r * 0.35);
    ctx.bezierCurveTo(x + r * 0.5, y - r * 1.1, x + r * 1.4, y - r * 0.3, x, y + r * 0.7);
    ctx.closePath(); ctx.fill();
  }

  function tekenGezicht(ctx, soort) {
    var cx = 34, cy = 34, r = 28;
    ctx.clearRect(0, 0, 68, 68);
    ctx.fillStyle = soort === "boos" ? "#f87171" : "#fcd34d";
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#b45309"; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = "#1f2937"; ctx.strokeStyle = "#1f2937"; ctx.lineWidth = 2.5;
    if (soort === "moe") {
      ctx.beginPath(); ctx.moveTo(cx - 14, cy - 6); ctx.lineTo(cx - 4, cy - 6);
      ctx.moveTo(cx + 4, cy - 6); ctx.lineTo(cx + 14, cy - 6); ctx.stroke();
    } else if (soort === "knipoog") {
      ctx.beginPath(); ctx.arc(cx - 9, cy - 6, 3, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.moveTo(cx + 4, cy - 6); ctx.lineTo(cx + 14, cy - 6); ctx.stroke();
    } else if (soort === "liefde") {
      ctx.fillStyle = "#dc2626";
      kleinHart(ctx, cx - 9, cy - 6, 5);
      kleinHart(ctx, cx + 9, cy - 6, 5);
    } else {
      ctx.beginPath(); ctx.arc(cx - 9, cy - 6, 3, 0, Math.PI * 2); ctx.arc(cx + 9, cy - 6, 3, 0, Math.PI * 2); ctx.fill();
    }
    if (soort === "boos") {
      ctx.beginPath(); ctx.moveTo(cx - 15, cy - 14); ctx.lineTo(cx - 5, cy - 10);
      ctx.moveTo(cx + 15, cy - 14); ctx.lineTo(cx + 5, cy - 10); ctx.stroke();
    }
    ctx.lineWidth = 2.5;
    if (soort === "blij" || soort === "knipoog") { ctx.beginPath(); ctx.arc(cx, cy + 4, 10, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke(); }
    else if (soort === "verdrietig" || soort === "moe") { ctx.beginPath(); ctx.arc(cx, cy + 16, 10, 1.15 * Math.PI, 1.85 * Math.PI); ctx.stroke(); }
    else if (soort === "boos") { ctx.beginPath(); ctx.arc(cx, cy + 18, 10, 1.15 * Math.PI, 1.85 * Math.PI); ctx.stroke(); }
    else if (soort === "tong") {
      ctx.beginPath(); ctx.arc(cx, cy + 4, 10, 0.1 * Math.PI, 0.9 * Math.PI); ctx.stroke();
      ctx.fillStyle = "#ef4444"; ctx.beginPath(); ctx.ellipse(cx, cy + 15, 5, 7, 0, 0, Math.PI * 2); ctx.fill();
    } else { ctx.beginPath(); ctx.arc(cx, cy + 8, 5, 0, Math.PI * 2); ctx.stroke(); }
  }

  function nieuw() {
    kaarten = [];
    for (var i = 0; i < PAREN; i++) { kaarten.push({ sleutel: i }); kaarten.push({ sleutel: i }); }
    for (var k = kaarten.length - 1; k > 0; k--) { var j = Math.floor(Math.random() * (k + 1)); var t = kaarten[k]; kaarten[k] = kaarten[j]; kaarten[j] = t; }
    gevonden = kaarten.map(function () { return false; });
    omhoog = []; zetten = 0; klaar = false; wacht = false;
    Speelhal.bezig(0);
    teken(false);
  }

  function teken(alles) {
    rooster.innerHTML = "";
    for (var i = 0; i < kaarten.length; i++) {
      (function (index, zicht) {
        var vak = document.createElement("button");
        vak.type = "button"; vak.className = "knopje";
        vak.style.cssText = "width:72px;height:72px;border-radius:10px;display:grid;place-items:center;" +
          "background:" + (zicht ? "#ffffff" : "#c9cee0") + ";";
        if (zicht) {
          var c = document.createElement("canvas");
          c.width = 68; c.height = 68;
          tekenGezicht(c.getContext("2d"), GEVOELENS[kaarten[index].sleutel]);
          vak.appendChild(c);
        } else {
          vak.textContent = "?";
          vak.style.fontSize = "1.8rem";
        }
        vak.addEventListener("click", function () { kies(index); });
        rooster.appendChild(vak);
      })(i, alles || gevonden[i] || omhoog.indexOf(i) >= 0);
    }
  }

  function kies(i) {
    if (klaar || wacht || gevonden[i] || omhoog.indexOf(i) >= 0 || omhoog.length >= 2) return;
    omhoog.push(i);
    teken(false);
    if (omhoog.length < 2) return;
    zetten++; Speelhal.bezig(zetten);
    var a = omhoog[0], b = omhoog[1];
    if (kaarten[a].sleutel === kaarten[b].sleutel) {
      gevonden[a] = true; gevonden[b] = true; omhoog = [];
      teken(false);
      if (gevonden.every(Boolean)) eindig();
    } else {
      wacht = true;
      setTimeout(function () { omhoog = []; wacht = false; teken(false); }, 650);
    }
  }

  function eindig() {
    klaar = true;
    Speelhal.klaar({ score: zetten, zetten: zetten, gewonnen: true,
      detail: "alle " + PAREN + " paren in " + zetten + " zetten" });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
