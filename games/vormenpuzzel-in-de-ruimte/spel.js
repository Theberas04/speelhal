// Vormenpuzzel in de ruimte: pas alle blokken precies in het 4×4-vak.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 4, CEL = 74;
  var BASIS = [
    [[0, 0], [1, 0], [2, 0], [3, 0]],
    [[0, 0], [1, 0], [0, 1], [1, 1]],
    [[0, 0], [0, 1], [0, 2], [1, 2]],
    [[0, 0], [0, 1], [0, 2], [1, 2]]
  ];
  var stukken, bezet, keuze, zetten, klaar, beginTijd;
  var sch = document.createElement("div");
  sch.style.cssText = "display:flex;gap:20px;flex-wrap:wrap;justify-content:center;align-items:flex-start";
  vlak.appendChild(sch);
  var bord = document.createElement("div"); bord.className = "grid"; sch.appendChild(bord);
  var hand = document.createElement("div"); hand.style.cssText = "display:flex;flex-direction:column;gap:8px"; sch.appendChild(hand);
  var meld = document.createElement("p"); meld.className = "klad"; vlak.appendChild(meld);

  function roteer(v) { return v.map(function (p) { return [p[1], -p[0]]; }); }
  function norm(v) { var mx = Math.min.apply(null, v.map(function (p) { return p[0]; })), my = Math.min.apply(null, v.map(function (p) { return p[1]; })); return v.map(function (p) { return [p[0] - mx, p[1] - my]; }); }

  function zoekVulling() {
    var soorten = BASIS.map(function (v) { return norm(v); });
    var rotaties = soorten.map(function (v) {
      var s = {}, cur = v;
      for (var t = 0; t < 4; t++) { s[JSON.stringify(norm(cur))] = norm(cur); cur = roteer(cur); }
      return Object.keys(s).map(function (k) { return s[k]; });
    });
    var raster = new Array(N * N).fill(0);
    var stappen = 0, uitkomst = null;
    function vul(idx, rest) {
      if (stappen++ > 300000) return false;
      if (idx === rest.length) { uitkomst = raster.slice(); return true; }
      var k = rest[idx];
      for (var r = 0; r < rotaties[k].length; r++) {
        var rot = rotaties[k][r];
        for (var y = 0; y < N; y++) for (var x = 0; x < N; x++) {
          var kan = true;
          for (var i = 0; i < rot.length; i++) { var px = x + rot[i][0], py = y + rot[i][1]; if (px < 0 || py < 0 || px >= N || py >= N || raster[py * N + px]) { kan = false; break; } }
          if (!kan) continue;
          rot.forEach(function (p) { raster[(y + p[1]) * N + (x + p[0])] = 1 + idx; });
          if (vul(idx + 1, rest)) return true;
          rot.forEach(function (p) { raster[(y + p[1]) * N + (x + p[0])] = 0; });
        }
      }
      return false;
    }
    if (vul(0, [0, 1, 2, 3])) return uitkomst;
    return null;
  }

  function nieuw() {
    var raster = zoekVulling();
    stukken = [];
    if (raster) {
      var groepen = {};
      for (var i = 0; i < N * N; i++) { var g = raster[i]; if (!groepen[g]) groepen[g] = []; groepen[g].push([i % N, Math.floor(i / N)]); }
      Object.keys(groepen).forEach(function (g) { stukken.push({ vorm: norm(groepen[g]), gelegd: false }); });
    } else {
      BASIS.forEach(function (v) { stukken.push({ vorm: norm(v), gelegd: false }); });
    }
    stukken.sort(function () { return Math.random() - 0.5; });
    bezet = new Array(N * N).fill(null);
    keuze = -1; zetten = 0; klaar = false; beginTijd = Date.now();
    meld.textContent = "Klik een stuk om te kiezen; nog eens klikken draait het. Kies daarna een vakje.";
    Speelhal.bezig(0); teken();
  }

  function past(v, ox, oy) {
    for (var i = 0; i < v.length; i++) {
      var x = ox + v[i][0], y = oy + v[i][1];
      if (x < 0 || y < 0 || x >= N || y >= N) return false;
      if (bezet[y * N + x] !== null) return false;
    }
    return true;
  }
  function plaats(i) {
    var v = stukken[i].vorm;
    for (var y = 0; y < N; y++) for (var x = 0; x < N; x++) {
      if (past(v, x, y)) {
        v.forEach(function (p) { bezet[(y + p[1]) * N + (x + p[0])] = i; });
        stukken[i].gelegd = true; keuze = -1; zetten++;
        Speelhal.bezig(zetten); teken(); controleer();
        return;
      }
    }
    meld.textContent = "Dit stuk past daar niet.";
  }
  function verwijder(i) {
    if (bezet[i] === null) return;
    var id = bezet[i];
    for (var k = 0; k < N * N; k++) if (bezet[k] === id) bezet[k] = null;
    stukken[id].gelegd = false;
    teken();
  }
  function controleer() {
    for (var i = 0; i < N * N; i++) if (bezet[i] === null) return;
    klaar = true;
    meld.textContent = "Alles past! (" + zetten + " plaatsingen)";
    Speelhal.klaar({ score: Math.max(10, 200 - zetten), tijdMs: Date.now() - beginTijd, zetten: zetten, gewonnen: true, detail: zetten + " plaatsingen" });
  }
  function teken() {
    bord.innerHTML = ""; bord.style.gridTemplateColumns = "repeat(" + N + ", " + CEL + "px)"; bord.style.gap = "3px";
    for (var i = 0; i < N * N; i++) {
      var vak = document.createElement("button"); vak.type = "button"; vak.className = "knopje";
      var kleur = bezet[i] === null ? "#ffffff" : ["#c7d7ff", "#b7ecc7", "#ffd9b0", "#f3c0e0"][bezet[i] % 4];
      vak.style.cssText = "width:" + CEL + "px;height:" + CEL + "px;background:" + kleur + ";border-radius:8px";
      (function (index) {
        vak.addEventListener("click", function () {
          if (bezet[index] !== null) verwijder(index);
          else if (keuze >= 0) plaats(keuze);
          else meld.textContent = "Kies eerst een stuk.";
        });
      })(i);
      bord.appendChild(vak);
    }
    hand.innerHTML = "";
    stukken.forEach(function (st, i) {
      var blok = document.createElement("button"); blok.type = "button";
      blok.style.cssText = "background:" + ["#c7d7ff", "#b7ecc7", "#ffd9b0", "#f3c0e0"][i % 4] + ";border:3px solid " + (st.gelegd ? "#94a3b8" : keuze === i ? "#2563eb" : "transparent") + ";border-radius:8px;padding:3px;cursor:pointer";
      var klein = document.createElement("div");
      klein.style.cssText = "display:grid;grid-template-columns:repeat(4, 15px);grid-template-rows:repeat(4, 15px);gap:1px";
      for (var c = 0; c < 16; c++) { var cel = document.createElement("div"); cel.style.cssText = "width:15px;height:15px"; klein.appendChild(cel); }
      st.vorm.forEach(function (p) { var idx = p[1] * 4 + p[0]; if (klein.children[idx]) klein.children[idx].style.background = "#1b1f2a"; });
      blok.appendChild(klein);
      blok.addEventListener("click", function () {
        if (st.gelegd) { meld.textContent = "Dit stuk ligt al. Klik het op het bord om het terug te halen."; return; }
        if (keuze === i) st.vorm = norm(roteer(st.vorm));
        else keuze = i;
        teken();
      });
      hand.appendChild(blok);
    });
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();