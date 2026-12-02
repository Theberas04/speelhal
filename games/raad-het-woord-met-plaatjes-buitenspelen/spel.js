// Raad het woord met plaatjes: buitenspelen — een spel in de Speelhal.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  function maak(tag, klas, tekst) { var e = document.createElement(tag); if (klas) e.className = klas; if (tekst != null) e.textContent = tekst; return e; }
  function schud(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function kies(a) { return a[Math.floor(Math.random() * a.length)]; }
  var D = {"rondes": [{"woord": "voetballen", "vormen": [{"v": "cirkel", "x": 50, "y": 50, "r": 34, "k": "#ffffff", "lijn": "#333"}, {"v": "cirkel", "x": 50, "y": 26, "r": 9, "k": "#111827"}, {"v": "cirkel", "x": 27, "y": 58, "r": 8, "k": "#111827"}, {"v": "cirkel", "x": 73, "y": 58, "r": 8, "k": "#111827"}, {"v": "cirkel", "x": 50, "y": 72, "r": 8, "k": "#111827"}, {"v": "lijn", "x1": 50, "y1": 50, "x2": 50, "y2": 26, "k": "#333", "w": 2}]}, {"woord": "hoelahoep", "vormen": [{"v": "cirkel", "x": 50, "y": 50, "r": 33, "k": "#e11d48"}, {"v": "cirkel", "x": 50, "y": 50, "r": 23, "k": "#f7f8fc"}]}, {"woord": "katapult", "vormen": [{"v": "lijn", "x1": 38, "y1": 84, "x2": 46, "y2": 34, "k": "#92400e", "w": 6}, {"v": "lijn", "x1": 62, "y1": 84, "x2": 54, "y2": 34, "k": "#92400e", "w": 6}, {"v": "lijn", "x1": 46, "y1": 34, "x2": 54, "y2": 34, "k": "#b91c1c", "w": 4}, {"v": "cirkel", "x": 50, "y": 22, "r": 7, "k": "#6b7280"}]}, {"woord": "badminton", "vormen": [{"v": "cirkel", "x": 50, "y": 68, "r": 12, "k": "#f59e0b"}, {"v": "lijn", "x1": 50, "y1": 56, "x2": 30, "y2": 16, "k": "#94a3b8", "w": 3}, {"v": "lijn", "x1": 50, "y1": 56, "x2": 50, "y2": 10, "k": "#94a3b8", "w": 3}, {"v": "lijn", "x1": 50, "y1": 56, "x2": 70, "y2": 16, "k": "#94a3b8", "w": 3}]}, {"woord": "knikkeren", "vormen": [{"v": "rect", "x": 0, "y": 72, "w": 100, "h": 12, "k": "#8b5e3c"}, {"v": "cirkel", "x": 50, "y": 70, "r": 10, "k": "#4b2e17"}, {"v": "cirkel", "x": 30, "y": 58, "r": 7, "k": "#3b82f6"}, {"v": "cirkel", "x": 70, "y": 58, "r": 7, "k": "#ef4444"}, {"v": "cirkel", "x": 50, "y": 54, "r": 7, "k": "#22c55e"}]}, {"woord": "touwtjespringen", "vormen": [{"v": "cirkel", "x": 16, "y": 18, "r": 6, "k": "#fcd34d"}, {"v": "cirkel", "x": 84, "y": 18, "r": 6, "k": "#fcd34d"}, {"v": "lijn", "x1": 16, "y1": 24, "x2": 12, "y2": 52, "k": "#b91c1c", "w": 3}, {"v": "lijn", "x1": 12, "y1": 52, "x2": 24, "y2": 76, "k": "#b91c1c", "w": 3}, {"v": "lijn", "x1": 24, "y1": 76, "x2": 50, "y2": 84, "k": "#b91c1c", "w": 3}, {"v": "lijn", "x1": 50, "y1": 84, "x2": 76, "y2": 76, "k": "#b91c1c", "w": 3}, {"v": "lijn", "x1": 76, "y1": 76, "x2": 88, "y2": 52, "k": "#b91c1c", "w": 3}, {"v": "lijn", "x1": 88, "y1": 52, "x2": 84, "y2": 24, "k": "#b91c1c", "w": 3}]}], "woorden": ["tikkertje", "verstoppertje", "knikkeren", "touwtjespringen", "hoelahoep", "badminton", "voetballen", "basketbal", "volleybal", "skelteren", "katapult", "huttenbouwen"]};

  var i, goed, klaar;
  var kop = maak("p", "klein", "");
  var doek = document.createElement("canvas");
  doek.width = 240; doek.height = 240;
  doek.style.borderRadius = "12px"; doek.style.background = "#f7f8fc";
  var ctx = doek.getContext("2d");
  var opties = maak("div", "grid", "");
  opties.style.gridTemplateColumns = "repeat(2, 1fr)";
  opties.style.gap = "8px";
  vlak.appendChild(kop); vlak.appendChild(doek); vlak.appendChild(opties);
  function tekenPlaatje(vormen) {
    ctx.clearRect(0, 0, 240, 240);
    vormen.forEach(function (s) {
      ctx.beginPath();
      if (s.v === "cirkel") { ctx.arc(s.x * 2.4, s.y * 2.4, s.r * 2.4, 0, Math.PI * 2); ctx.fillStyle = s.k; ctx.fill(); if (s.lijn) { ctx.strokeStyle = s.lijn; ctx.lineWidth = 2; ctx.stroke(); } }
      else if (s.v === "rect") { ctx.rect(s.x * 2.4, s.y * 2.4, s.w * 2.4, s.h * 2.4); ctx.fillStyle = s.k; ctx.fill(); }
      else if (s.v === "driehoek") { ctx.moveTo(s.x1 * 2.4, s.y1 * 2.4); ctx.lineTo(s.x2 * 2.4, s.y2 * 2.4); ctx.lineTo(s.x3 * 2.4, s.y3 * 2.4); ctx.closePath(); ctx.fillStyle = s.k; ctx.fill(); }
      else if (s.v === "lijn") { ctx.moveTo(s.x1 * 2.4, s.y1 * 2.4); ctx.lineTo(s.x2 * 2.4, s.y2 * 2.4); ctx.strokeStyle = s.k; ctx.lineWidth = (s.w || 3) * 2.4; ctx.lineCap = "round"; ctx.stroke(); }
    });
  }
  function nieuw() { i = 0; goed = 0; klaar = false; Speelhal.bezig(0); toon(); }
  function toon() {
    if (i >= D.rondes.length) return einde();
    var r = D.rondes[i];
    kop.textContent = "Raad het woord (" + (i + 1) + " van " + D.rondes.length + ")  \u00b7  goed: " + goed;
    tekenPlaatje(r.vormen);
    var rest = schud(D.woorden).filter(function (w) { return w !== r.woord; }).slice(0, 3);
    var alle = schud([r.woord].concat(rest));
    opties.innerHTML = "";
    alle.forEach(function (w) {
      var b = maak("button", "knopje klein", w); b.type = "button";
      b.addEventListener("click", function () {
        if (klaar) return;
        klaar = true;
        Array.prototype.forEach.call(opties.children, function (x) { x.disabled = true; });
        if (w === r.woord) { goed++; Speelhal.bezig(goed); b.style.background = "#bbf7d0"; }
        else { b.style.background = "#fecaca"; }
        setTimeout(function () { klaar = false; i++; toon(); }, 550);
      });
      opties.appendChild(b);
    });
  }
  function einde() { Speelhal.klaar({ score: goed, zetten: D.rondes.length, gewonnen: goed >= 5, detail: goed + " van " + D.rondes.length + " goed geraden" }); }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
