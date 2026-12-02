// Raad het woord met plaatjes: muziekinstrumenten — een spel in de Speelhal.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  function maak(tag, klas, tekst) { var e = document.createElement(tag); if (klas) e.className = klas; if (tekst != null) e.textContent = tekst; return e; }
  function schud(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function kies(a) { return a[Math.floor(Math.random() * a.length)]; }
  var D = {"rondes": [{"woord": "piano", "vormen": [{"v": "rect", "x": 6, "y": 30, "w": 88, "h": 54, "k": "#111827"}, {"v": "rect", "x": 8, "y": 60, "w": 84, "h": 22, "k": "#f8fafc"}, {"v": "lijn", "x1": 24, "y1": 60, "x2": 24, "y2": 82, "k": "#9ca3af", "w": 2}, {"v": "lijn", "x1": 41, "y1": 60, "x2": 41, "y2": 82, "k": "#9ca3af", "w": 2}, {"v": "lijn", "x1": 58, "y1": 60, "x2": 58, "y2": 82, "k": "#9ca3af", "w": 2}, {"v": "lijn", "x1": 75, "y1": 60, "x2": 75, "y2": 82, "k": "#9ca3af", "w": 2}, {"v": "rect", "x": 16, "y": 30, "w": 7, "h": 20, "k": "#111"}, {"v": "rect", "x": 33, "y": 30, "w": 7, "h": 20, "k": "#111"}, {"v": "rect", "x": 50, "y": 30, "w": 7, "h": 20, "k": "#111"}, {"v": "rect", "x": 67, "y": 30, "w": 7, "h": 20, "k": "#111"}]}, {"woord": "gitaar", "vormen": [{"v": "rect", "x": 46, "y": 6, "w": 8, "h": 46, "k": "#78350f"}, {"v": "cirkel", "x": 50, "y": 66, "r": 27, "k": "#c2410c"}, {"v": "cirkel", "x": 50, "y": 66, "r": 8, "k": "#111827"}, {"v": "lijn", "x1": 47, "y1": 10, "x2": 47, "y2": 80, "k": "#e5e7eb", "w": 1}, {"v": "lijn", "x1": 50, "y1": 10, "x2": 50, "y2": 80, "k": "#e5e7eb", "w": 1}, {"v": "lijn", "x1": 53, "y1": 10, "x2": 53, "y2": 80, "k": "#e5e7eb", "w": 1}]}, {"woord": "trompet", "vormen": [{"v": "rect", "x": 10, "y": 44, "w": 58, "h": 14, "k": "#f59e0b"}, {"v": "cirkel", "x": 76, "y": 44, "r": 18, "k": "#f59e0b"}, {"v": "rect", "x": 28, "y": 34, "w": 6, "h": 12, "k": "#b45309"}, {"v": "rect", "x": 46, "y": 34, "w": 6, "h": 12, "k": "#b45309"}, {"v": "rect", "x": 64, "y": 34, "w": 6, "h": 12, "k": "#b45309"}, {"v": "rect", "x": 18, "y": 58, "w": 42, "h": 6, "k": "#d97706"}]}, {"woord": "drumstel", "vormen": [{"v": "cirkel", "x": 28, "y": 62, "r": 20, "k": "#dc2626"}, {"v": "cirkel", "x": 72, "y": 62, "r": 20, "k": "#dc2626"}, {"v": "cirkel", "x": 50, "y": 42, "r": 15, "k": "#16a34a"}, {"v": "lijn", "x1": 50, "y1": 42, "x2": 50, "y2": 20, "k": "#9ca3af", "w": 3}, {"v": "cirkel", "x": 50, "y": 16, "r": 11, "k": "#eab308"}]}, {"woord": "harp", "vormen": [{"v": "lijn", "x1": 18, "y1": 84, "x2": 50, "y2": 12, "k": "#92400e", "w": 5}, {"v": "lijn", "x1": 82, "y1": 84, "x2": 50, "y2": 12, "k": "#92400e", "w": 5}, {"v": "lijn", "x1": 18, "y1": 84, "x2": 82, "y2": 84, "k": "#92400e", "w": 5}, {"v": "lijn", "x1": 30, "y1": 74, "x2": 30, "y2": 82, "k": "#f3f4f6", "w": 1}, {"v": "lijn", "x1": 40, "y1": 63, "x2": 40, "y2": 82, "k": "#f3f4f6", "w": 1}, {"v": "lijn", "x1": 50, "y1": 52, "x2": 50, "y2": 82, "k": "#f3f4f6", "w": 1}, {"v": "lijn", "x1": 60, "y1": 38, "x2": 60, "y2": 82, "k": "#f3f4f6", "w": 1}, {"v": "lijn", "x1": 70, "y1": 61, "x2": 70, "y2": 82, "k": "#f3f4f6", "w": 1}]}, {"woord": "viool", "vormen": [{"v": "rect", "x": 47, "y": 10, "w": 6, "h": 38, "k": "#3b2314"}, {"v": "rect", "x": 43, "y": 6, "w": 14, "h": 7, "k": "#1f2937"}, {"v": "cirkel", "x": 50, "y": 64, "r": 26, "k": "#7c2d12"}, {"v": "lijn", "x1": 44, "y1": 58, "x2": 44, "y2": 72, "k": "#f8fafc", "w": 2}, {"v": "lijn", "x1": 56, "y1": 58, "x2": 56, "y2": 72, "k": "#f8fafc", "w": 2}]}], "woorden": ["piano", "gitaar", "viool", "trompet", "dwarsfluit", "drumstel", "harp", "cello", "saxofoon", "klarinet", "accordeon", "banjo", "orgel", "xylofoon", "triangel", "tuba"]};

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
