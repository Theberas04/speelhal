// Dierenblokjes: leg de stukken zo dat elk leeg vakje precies gevuld is.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 5, CEL = 52;
  var bezet, stukken, gekozen, zetten, klaar, begin;
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(" + N + ", " + CEL + "px)";
  rooster.style.gap = "3px";
  var lade = document.createElement("div");
  lade.style.cssText = "display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-top:12px;";
  var uitleg = document.createElement("p");
  uitleg.className = "klad";
  vlak.appendChild(rooster); vlak.appendChild(lade); vlak.appendChild(uitleg);

  function maakBlokjes() {
    var obstakels = {};
    var aantal = 3 + Math.floor(Math.random() * 3);
    while (Object.keys(obstakels).length < aantal) {
      obstakels[Math.floor(Math.random() * N) + "," + Math.floor(Math.random() * N)] = true;
    }
    var vrij = {};
    for (var r = 0; r < N; r++) for (var c = 0; c < N; c++) if (!obstakels[r + "," + c]) vrij[r + "," + c] = true;
    var uit = [];
    var budget = 200;
    while (Object.keys(vrij).length && budget-- > 0) {
      var sleutels = Object.keys(vrij);
      var s = sleutels[Math.floor(Math.random() * sleutels.length)];
      var rc = s.split(",").map(Number);
      var stuk = [[rc[0], rc[1]]];
      delete vrij[s];
      var doel = 1 + Math.floor(Math.random() * 3);
      while (stuk.length < doel) {
        var groeiopties = [];
        stuk.forEach(function (p) {
          [[-1, 0], [1, 0], [0, -1], [0, 1]].forEach(function (d) {
            var nr = p[0] + d[0], nc = p[1] + d[1];
            if (vrij[nr + "," + nc]) groeiopties.push([nr, nc]);
          });
        });
        if (!groeiopties.length) break;
        var g = groeiopties[Math.floor(Math.random() * groeiopties.length)];
        stuk.push(g); delete vrij[g[0] + "," + g[1]];
      }
      uit.push(stuk);
    }
    return { obstakels: obstakels, stukken: uit };
  }

  function normaliseer(stuk) {
    var minr = Math.min.apply(null, stuk.map(function (p) { return p[0]; }));
    var minc = Math.min.apply(null, stuk.map(function (p) { return p[1]; }));
    return stuk.map(function (p) { return [p[0] - minr, p[1] - minc]; });
  }

  function nieuw() {
    klaar = false; zetten = 0; gekozen = null; begin = Date.now();
    var d = maakBlokjes();
    stukken = d.stukken.map(function (s, i) { return { cellen: normaliseer(s), id: i, geplaatst: false, kleur: KLEUR(i) }; });
    bezet = {};
    Object.keys(d.obstakels).forEach(function (k) { bezet[k] = "muur"; });
    uitleg.textContent = "Kies een stukje onderaan en tik op een leeg vakje. Alle lege vakjes moeten gevuld raken.";
    Speelhal.bezig(0);
    teken();
  }

  function KLEUR(i) { return ["#f59e0b", "#0f9d58", "#2563eb", "#c0272d", "#7c3aed", "#0e7490"][i % 6]; }

  function kanPlaatsen(stuk, r, c) {
    return stuk.cellen.every(function (p) {
      var nr = r + p[0], nc = c + p[1];
      return nr >= 0 && nc >= 0 && nr < N && nc < N && !bezet[nr + "," + nc];
    });
  }

  function plaats(r, c) {
    if (klaar || !gekozen) return;
    if (!kanPlaatsen(gekozen, r, c)) { uitleg.textContent = "Daar past dit stukje niet."; return; }
    gekozen.cellen.forEach(function (p) { bezet[(r + p[0]) + "," + (c + p[1])] = gekozen; });
    gekozen.geplaatst = true;
    gekozen = null; zetten++;
    Speelhal.bezig(zetten * 20);
    teken();
    if (Object.keys(bezet).length === N * N) einde();
  }

  function einde() {
    klaar = true;
    Speelhal.klaar({ score: Math.max(0, 400 - zetten * 3), tijdMs: Date.now() - begin, zetten: zetten, gewonnen: true, detail: "alles past" });
  }

  function teken() {
    rooster.innerHTML = "";
    for (var r = 0; r < N; r++) for (var c = 0; c < N; c++) {
      var vak = document.createElement("div");
      var b = bezet[r + "," + c];
      vak.style.cssText = "width:" + CEL + "px;height:" + CEL + "px;border-radius:8px;background:" +
        (b === "muur" ? "#b7c0d4" : (b ? b.kleur : "#f1f2f7")) + ";border:1px solid #e6e8f0;";
      if (b === "muur") vak.textContent = "";
      (function (rr, cc) { vak.addEventListener("click", function () { plaats(rr, cc); }); })(r, c);
      rooster.appendChild(vak);
    }
    lade.innerHTML = "";
    stukken.forEach(function (st) {
      if (st.geplaatst) return;
      var mini = document.createElement("div");
      mini.style.cssText = "display:grid;gap:2px;padding:5px;border-radius:8px;cursor:pointer;background:" +
        (gekozen === st ? "#2563eb" : "#fff") + ";border:1px solid #e6e8f0;";
      var maxr = Math.max.apply(null, st.cellen.map(function (p) { return p[0]; }));
      var maxc = Math.max.apply(null, st.cellen.map(function (p) { return p[1]; }));
      mini.style.gridTemplateColumns = "repeat(" + (maxc + 1) + ",18px)";
      var heb = {};
      st.cellen.forEach(function (p) { heb[p[0] + "," + p[1]] = true; });
      for (var rr = 0; rr <= maxr; rr++) for (var cc = 0; cc <= maxc; cc++) {
        var cel = document.createElement("div");
        cel.style.cssText = "width:18px;height:18px;border-radius:4px;background:" + (heb[rr + "," + cc] ? st.kleur : "transparent") + ";";
        mini.appendChild(cel);
      }
      mini.addEventListener("click", function () { if (!klaar) { gekozen = st; teken(); } });
      lade.appendChild(mini);
    });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
