// Memory groot: vormen. Zoek de twee kaartjes met dezelfde vorm en kleur.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var SOORTEN = ["cirkel", "vierkant", "driehoek", "ster", "ruit", "hart"];
  var KLEUREN = ["#2563eb", "#dc2626", "#16a34a", "#f59e0b", "#7c3aed", "#0891b2"];
  var KOLOMMEN = 6;
  var kaarten, gevonden, omhoog, zetten, klaar, wacht;

  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.cssText = "grid-template-columns:repeat(" + KOLOMMEN + ",56px);gap:6px;";
  vlak.appendChild(rooster);
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Tik twee kaartjes met dezelfde vorm en kleur. Minder zetten is beter.";
  vlak.appendChild(klad);

  function tekenVorm(ctx, soort, kleur) {
    var cx = 26, cy = 26, r = 17;
    ctx.clearRect(0, 0, 52, 52);
    ctx.fillStyle = kleur; ctx.strokeStyle = "#1f2937"; ctx.lineWidth = 2;
    ctx.beginPath();
    if (soort === "cirkel") { ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); return; }
    if (soort === "vierkant") { ctx.rect(cx - r, cy - r, 2 * r, 2 * r); ctx.fill(); ctx.stroke(); return; }
    if (soort === "driehoek") { ctx.moveTo(cx, cy - r); ctx.lineTo(cx + r, cy + r); ctx.lineTo(cx - r, cy + r); ctx.closePath(); ctx.fill(); ctx.stroke(); return; }
    if (soort === "ruit") { ctx.moveTo(cx, cy - r); ctx.lineTo(cx + r, cy); ctx.lineTo(cx, cy + r); ctx.lineTo(cx - r, cy); ctx.closePath(); ctx.fill(); ctx.stroke(); return; }
    if (soort === "ster") {
      for (var i = 0; i < 10; i++) {
        var rr = i % 2 === 0 ? r : r * 0.45;
        var a = -Math.PI / 2 + i * Math.PI / 5;
        var x = cx + Math.cos(a) * rr, y = cy + Math.sin(a) * rr;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.closePath(); ctx.fill(); ctx.stroke(); return;
    }
    ctx.moveTo(cx, cy + r * 0.75);
    ctx.bezierCurveTo(cx - r * 1.4, cy - r * 0.3, cx - r * 0.5, cy - r * 1.1, cx, cy - r * 0.35);
    ctx.bezierCurveTo(cx + r * 0.5, cy - r * 1.1, cx + r * 1.4, cy - r * 0.3, cx, cy + r * 0.75);
    ctx.closePath(); ctx.fill(); ctx.stroke();
  }

  function vulKaart(canvas, item) {
    tekenVorm(canvas.getContext("2d"), SOORTEN[item.s], KLEUREN[item.k]);
  }

  function nieuw() {
    kaarten = [];
    for (var s = 0; s < SOORTEN.length; s++) {
      kaarten.push({ s: s, k: s });
      kaarten.push({ s: s, k: (s + 3) % SOORTEN.length });
    }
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
        vak.style.cssText = "width:56px;height:56px;border-radius:9px;display:grid;place-items:center;" +
          "background:" + (zicht ? "#ffffff" : "#c9cee0") + ";";
        if (zicht) {
          var c = document.createElement("canvas");
          c.width = 52; c.height = 52;
          vulKaart(c, kaarten[index]);
          vak.appendChild(c);
        } else {
          vak.textContent = "?";
          vak.style.fontSize = "1.5rem";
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
    if (kaarten[a].s === kaarten[b].s && kaarten[a].k === kaarten[b].k) {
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
      detail: "alle paren in " + zetten + " zetten" });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
