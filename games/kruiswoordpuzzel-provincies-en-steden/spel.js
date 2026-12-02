// Kruiswoordpuzzel: provincies en steden. Vul de woorden in met de aanwijzingen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var BRON = [{"w": "HOORN", "clue": "Noord-Hollandse stad aan het IJsselmeer"}, {"w": "EDAM", "clue": "stadje van de kaas"}, {"w": "DELFT", "clue": "stad van blauw aardewerk"}, {"w": "GOUDA", "clue": "stad van kaas en stroopwafels"}, {"w": "LEIDEN", "clue": "oude universiteitsstad"}, {"w": "BREDA", "clue": "stad in Brabant"}, {"w": "DEVENTER", "clue": "Hanzestad aan de IJssel"}, {"w": "ZWOLLE", "clue": "hoofdstad van Overijssel"}];
  var invoer = [], klaar = false, start = Date.now();
  var puzzel = maakPuzzel(BRON);
  var N = puzzel.N, grid = puzzel.grid, gelegd = puzzel.woorden;
  var kop = document.createElement("p"); kop.className = "vraag";
  kop.textContent = "Vul de woorden in met de aanwijzingen hieronder.";
  var rooster = document.createElement("div"); rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(" + N + ", 34px)"; rooster.style.gap = "3px"; rooster.style.justifyContent = "center";
  var aanwijzingen = document.createElement("div");
  aanwijzingen.style.cssText = "max-width:540px;margin:12px auto 0;text-align:left;font-size:0.9rem;";
  var knop = document.createElement("button"); knop.type = "button"; knop.className = "knopje";
  knop.textContent = "Nakijken"; knop.style.marginTop = "12px";
  vlak.appendChild(kop); vlak.appendChild(rooster); vlak.appendChild(knop); vlak.appendChild(aanwijzingen);

  function schud(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function maakPuzzel(bron) {
    var beste = null;
    for (var t = 0; t < 1500; t++) {
      var p = bouwEen(bron);
      if (!beste || p.woorden.length > beste.woorden.length) beste = p;
      if (beste.woorden.length === bron.length) break;
    }
    return beste;
  }
  function bouwEen(bron) {
    var N = 15;
    var grid = new Array(N * N).fill("");
    var gelegd = [];
    var lijst = schud(bron.slice()).sort(function (a, b) { return b.w.length - a.w.length; });
    var e = lijst[0];
    var r0 = Math.floor(N / 2), c0 = Math.floor((N - e.w.length) / 2);
    if (Math.random() < 0.5) { for (var i = 0; i < e.w.length; i++) grid[r0 * N + c0 + i] = e.w[i]; gelegd.push({ w: e.w, r: r0, c: c0, dir: "H", clue: e.clue }); }
    else { for (var j = 0; j < e.w.length; j++) grid[(r0 + j) * N + c0] = e.w[j]; gelegd.push({ w: e.w, r: r0, c: c0, dir: "V", clue: e.clue }); }
    for (var k = 1; k < lijst.length; k++) {
      var w = lijst[k].w, kandidaten = [], besteTel = 0;
      for (var g = 0; g < gelegd.length; g++) {
        var pl = gelegd[g];
        for (var wi = 0; wi < w.length; wi++) {
          for (var si = 0; si < pl.w.length; si++) {
            if (w[wi] !== pl.w[si]) continue;
            var dir = pl.dir === "H" ? "V" : "H";
            var rr, cc;
            if (dir === "H") { rr = pl.r + si; cc = pl.c - wi; }
            else { rr = pl.r - wi; cc = pl.c + si; }
            var tel = telPlaats(grid, N, { w: w, r: rr, c: cc, dir: dir });
            if (tel >= 1) {
              if (tel > besteTel) { besteTel = tel; kandidaten = [{ r: rr, c: cc, dir: dir }]; }
              else if (tel === besteTel) kandidaten.push({ r: rr, c: cc, dir: dir });
            }
          }
        }
      }
      if (kandidaten.length) {
        var keus = kandidaten[Math.floor(Math.random() * kandidaten.length)];
        var pw = { w: w, r: keus.r, c: keus.c, dir: keus.dir, clue: lijst[k].clue };
        for (var q = 0; q < w.length; q++) grid[(pw.r + (pw.dir === "V" ? q : 0)) * N + (pw.c + (pw.dir === "H" ? q : 0))] = w[q];
        gelegd.push(pw);
      }
    }
    return { N: N, grid: grid, woorden: gelegd };
  }
  function cel(grid, N, r, c) { if (r < 0 || c < 0 || r >= N || c >= N) return null; return grid[r * N + c]; }
  function telPlaats(grid, N, cand) {
    var w = cand.w, tel = 0;
    var dr = cand.dir === "V" ? 1 : 0, dc = cand.dir === "H" ? 1 : 0;
    if (cel(grid, N, cand.r - dr, cand.c - dc)) return -1;
    if (cel(grid, N, cand.r + dr * w.length, cand.c + dc * w.length)) return -1;
    for (var i = 0; i < w.length; i++) {
      var rr = cand.r + dr * i, cc = cand.c + dc * i;
      var c = cel(grid, N, rr, cc);
      if (c === null) return -1;
      if (c === "") {
        var p1 = cand.dir === "H" ? cel(grid, N, rr - 1, cc) : cel(grid, N, rr, cc - 1);
        var p2 = cand.dir === "H" ? cel(grid, N, rr + 1, cc) : cel(grid, N, rr, cc + 1);
        if (p1 || p2) return -1;
      } else if (c !== w[i]) return -1;
      else tel++;
    }
    return tel;
  }
  function nieuw() {
    klaar = false; start = Date.now(); invoer = []; Speelhal.bezig(0);
    rooster.innerHTML = "";
    for (var r = 0; r < N; r++) for (var c = 0; c < N; c++) {
      if (!grid[r * N + c]) {
        var blok = document.createElement("div");
        blok.style.cssText = "width:34px;height:34px;background:#2b3550;border-radius:5px;";
        rooster.appendChild(blok);
      } else {
        var i = document.createElement("input");
        i.type = "text"; i.maxLength = 1; i.autocomplete = "off";
        i.style.cssText = "width:34px;height:34px;font-size:1rem;font-weight:700;text-align:center;text-transform:uppercase;border:1px solid #cbd2e0;border-radius:5px;padding:0;";
        invoer.push({ r: r, c: c, el: i });
        rooster.appendChild(i);
      }
    }
    aanwijzingen.innerHTML = "";
    var h = gelegd.filter(function (w) { return w.dir === "H"; });
    var v = gelegd.filter(function (w) { return w.dir === "V"; });
    [["Horizontaal", h], ["Verticaal", v]].forEach(function (paar) {
      var blok = document.createElement("p"); blok.style.margin = "6px 0";
      blok.textContent = paar[0] + ": " + paar[1].map(function (w) { return w.w.length + " letters \u2014 " + w.clue; }).join("; ");
      aanwijzingen.appendChild(blok);
    });
  }
  knop.addEventListener("click", function () {
    if (klaar) return;
    var goed = 0, totaal = 0;
    invoer.forEach(function (v) {
      totaal++;
      var juist = String(v.el.value).toUpperCase() === grid[v.r * N + v.c];
      if (juist) goed++;
      v.el.style.background = juist ? "#d7f5e0" : "#fde0e0";
    });
    Speelhal.bezig(goed);
    if (goed === totaal) {
      klaar = true;
      Speelhal.klaar({ tijdMs: Date.now() - start, zetten: totaal - goed, gewonnen: true, detail: "kruiswoord helemaal goed" });
    } else kop.textContent = goed + " van " + totaal + " letters goed. Vul de rode vakjes opnieuw.";
  });
  window.spelOpnieuw = nieuw;
  nieuw();
})();
