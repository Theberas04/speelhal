// Kruisend verkeer: schuif de auto's tot de rode auto vrij baan heeft.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 6;
  var KLEUREN = ["#e63946", "#457b9d", "#f4a261", "#2a9d8f", "#9b5de5"];
  var voertuigen;
  var zetten = 0, afgelopen = false;

  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(" + N + ", 54px)";
  rooster.style.gap = "4px";
  rooster.style.background = "#333";
  rooster.style.padding = "8px";
  rooster.style.borderRadius = "10px";
  vlak.appendChild(rooster);

  var regel = document.createElement("p");
  regel.className = "klad";
  vlak.appendChild(regel);

  function start() {
    return [
      { r: 2, c: 2, l: 2, h: true, rood: true },
      { r: 0, c: 4, l: 3, h: false, rood: false },
      { r: 0, c: 0, l: 3, h: false, rood: false },
      { r: 5, c: 1, l: 1, h: false, rood: false },
      { r: 2, c: 0, l: 1, h: true, rood: false }
    ];
  }

  function cellen(v) {
    var uit = [];
    for (var i = 0; i < v.l; i++) uit.push(v.h ? [v.r, v.c + i] : [v.r + i, v.c]);
    return uit;
  }
  function bezet(st, behalve) {
    var m = {};
    st.forEach(function (v, i) { if (i === behalve) return; cellen(v).forEach(function (c) { m[c[0] + "-" + c[1]] = true; }); });
    return m;
  }
  function kan(st, i, d) {
    var v = st[i], m = bezet(st, i);
    if (v.h) {
      var nc = v.c + d;
      if (nc < 0 || nc + v.l - 1 >= N) return false;
      for (var k = 0; k < v.l; k++) if (m[v.r + "-" + (nc + k)]) return false;
      return true;
    }
    var nr = v.r + d;
    if (nr < 0 || nr + v.l - 1 >= N) return false;
    for (var j = 0; j < v.l; j++) if (m[(nr + j) + "-" + v.c]) return false;
    return true;
  }
  function schuif(st, i) {
    for (var k = 0; k < 2; k++) {
      var d = k === 0 ? 1 : -1;
      if (kan(st, i, d)) {
        if (st[i].h) st[i].c += d; else st[i].r += d;
        return true;
      }
    }
    return false;
  }
  function gewonnen(st) { var r = st[0]; return r.c + r.l - 1 === N - 1; }

  function kleurVan(st, r, c) {
    for (var i = 0; i < st.length; i++) {
      var v = st[i], cs = cellen(v);
      for (var k = 0; k < cs.length; k++) if (cs[k][0] === r && cs[k][1] === c) return { kleur: KLEUREN[i % KLEUREN.length], rood: v.rood };
    }
    return null;
  }

  function nieuw() { voertuigen = start(); zetten = 0; afgelopen = false; Speelhal.bezig(0); teken(); }

  function teken() {
    rooster.innerHTML = "";
    for (var r = 0; r < N; r++) for (var c = 0; c < N; c++) {
      var cel = document.createElement("button");
      cel.type = "button";
      cel.style.cssText = "width:54px;height:54px;border-radius:8px;border:none;padding:0;";
      var v = kleurVan(voertuigen, r, c);
      if (v) {
        cel.style.background = v.kleur;
        if (v.rood) cel.style.boxShadow = "inset 0 0 0 3px #fff";
      } else {
        cel.style.background = "#5a5f6b";
      }
      (function (rr, cc) { cel.addEventListener("click", function () { klik(rr, cc); }); })(r, c);
      rooster.appendChild(cel);
    }
    regel.textContent = "Zetten: " + zetten + " -- laat de rode auto rechts wegrijden.";
  }

  function klik(r, c) {
    if (afgelopen) return;
    for (var i = 0; i < voertuigen.length; i++) {
      var cs = cellen(voertuigen[i]);
      for (var k = 0; k < cs.length; k++) if (cs[k][0] === r && cs[k][1] === c) {
        if (schuif(voertuigen, i)) {
          zetten += 1;
          Speelhal.bezig(zetten);
          teken();
          if (gewonnen(voertuigen)) {
            afgelopen = true;
            Speelhal.klaar({ score: zetten, tijdMs: null, zetten: zetten, gewonnen: true,
              detail: "de rode auto is vrij in " + zetten + " zetten" });
          }
        }
        return;
      }
    }
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
