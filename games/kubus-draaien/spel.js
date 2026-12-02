// Kubus draaien: draai de vlakken tot elke zijde één kleur heeft.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 420, H = 420;
  var doek = document.createElement("canvas");
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Klik een gekleurd vlak om het een kwartslag te draaien.";
  vlak.appendChild(klad);

  var KLEUR = { "1,0,0": "#dc2626", "-1,0,0": "#f97316", "0,1,0": "#e2e8f0", "0,-1,0": "#fde047", "0,0,1": "#16a34a", "0,0,-1": "#2563eb" };
  var NAMEN = { "1,0,0": "Rood", "-1,0,0": "Oranje", "0,1,0": "Wit", "0,-1,0": "Geel", "0,0,1": "Groen", "0,0,-1": "Blauw" };
  var kubussen, zetten, klaar, richtingKubus;

  function draai90(v, as, dir) {
    var x = v[0], y = v[1], z = v[2];
    if (as === 0) return dir > 0 ? [x, -z, y] : [x, z, -y];
    if (as === 1) return dir > 0 ? [z, y, -x] : [-z, y, x];
    return dir > 0 ? [-y, x, z] : [y, -x, z];
  }

  function tekenAls(n) { return KLEUR[n[0] + "," + n[1] + "," + n[2]]; }

  function maak() {
    var uit = [];
    [-1, 1].forEach(function (x) { [-1, 1].forEach(function (y) { [-1, 1].forEach(function (z) {
      uit.push({
        p: [x, y, z],
        st: [[x, 0, 0], [0, y, 0], [0, 0, z]].map(function (n) { return { n: n, kleur: tekenAls(n) }; })
      });
    }); }); });
    return uit;
  }

  function verdraai(as, s, dir) {
    kubussen.forEach(function (kb) {
      if (kb.p[as] !== s) return;
      kb.p = draai90(kb.p, as, dir);
      kb.st.forEach(function (st) { st.n = draai90(st.n, as, dir); });
    });
  }

  function opgelost() {
    var eerste = {};
    for (var i = 0; i < kubussen.length; i++) {
      var kb = kubussen[i];
      for (var j = 0; j < kb.st.length; j++) {
        var sleutel = kb.st[j].n.join(",");
        if (eerste[sleutel] === undefined) eerste[sleutel] = kb.st[j].kleur;
        else if (eerste[sleutel] !== kb.st[j].kleur) return false;
      }
    }
    return true;
  }

  function nieuw() {
    kubussen = maak();
    zetten = 0; klaar = false;
    var richtingen = [0, 1, 2], tekens = [-1, 1], dirs = [-1, 1];
    var budget = 14;
    while (budget-- > 0) {
      verdraai(richtingen[Math.floor(Math.random() * 3)], tekens[Math.floor(Math.random() * 2)], dirs[Math.floor(Math.random() * 2)]);
    }
    if (opgelost()) verdraai(2, 1, 1);
    Speelhal.bezig(0);
    richtingKubus = 0;
    teken();
  }

  function project(v) {
    var k = 68;
    return [B / 2 + (v[0] - v[2]) * 0.866 * k, H / 2 + ((v[0] + v[2]) * 0.5 - v[1]) * k];
  }

  function teken() {
    stift.fillStyle = "#0b1020"; stift.fillRect(0, 0, B, H);
    var zicht = [1, 1, 1];
    kubussen.forEach(function (kb) {
      kb.st.forEach(function (st) {
        var n = st.n;
        if (n[0] * zicht[0] + n[1] * zicht[1] + n[2] * zicht[2] <= 0) return;
        var midden = [kb.p[0] + n[0] * 0.5, kb.p[1] + n[1] * 0.5, kb.p[2] + n[2] * 0.5];
        var assen = n[0] ? [[0, 1, 0], [0, 0, 1]] : n[1] ? [[1, 0, 0], [0, 0, 1]] : [[1, 0, 0], [0, 1, 0]];
        var t1 = assen[0], t2 = assen[1], hoekpunten = [];
        for (var a = -1; a <= 1; a += 2) for (var b = -1; b <= 1; b += 2) {
          hoekpunten.push(project([midden[0] + a * 0.5 * t1[0] + b * 0.5 * t2[0],
            midden[1] + a * 0.5 * t1[1] + b * 0.5 * t2[1], midden[2] + a * 0.5 * t1[2] + b * 0.5 * t2[2]]));
        }
        stift.fillStyle = st.kleur;
        stift.beginPath(); stift.moveTo(hoekpunten[0][0], hoekpunten[0][1]);
        for (var h = 1; h < hoekpunten.length; h++) stift.lineTo(hoekpunten[h][0], hoekpunten[h][1]);
        stift.closePath(); stift.fill();
        stift.strokeStyle = "rgba(0,0,0,0.35)"; stift.lineWidth = 1; stift.stroke();
      });
    });
    stift.fillStyle = "#f8fafc"; stift.font = "bold 16px system-ui, sans-serif";
    stift.fillText("Zetten " + zetten, 16, 28);
  }

  function draaiVlak(as, s, dir) {
    if (klaar) return;
    verdraai(as, s, dir);
    zetten++;
    Speelhal.bezig(0);
    teken();
    if (opgelost()) {
      klaar = true;
      Speelhal.klaar({ score: 0, zetten: zetten, gewonnen: true, detail: "kubus opgelost in " + zetten + " zetten" });
    }
  }

  var FACES = [
    [0, 1, 1, "1,0,0"], [0, -1, -1, "-1,0,0"],
    [1, 1, 1, "0,1,0"], [1, -1, -1, "0,-1,0"],
    [2, 1, 1, "0,0,1"], [2, -1, -1, "0,0,-1"]
  ];
  var balk = document.createElement("div");
  balk.className = "grid";
  balk.style.gridTemplateColumns = "repeat(3, 1fr)";
  FACES.forEach(function (f) {
    var knop = document.createElement("button");
    knop.className = "knopje klein";
    knop.textContent = NAMEN[f[3]] + " rond";
    knop.addEventListener("click", function () { draaiVlak(f[0], f[1], f[2]); });
    balk.appendChild(knop);
  });
  vlak.appendChild(balk);

  window.spelOpnieuw = nieuw;
  nieuw();
})();
