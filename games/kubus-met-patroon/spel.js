// Kubuspuzzel: draai de lagen tot elke kant één geheel is.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 3, MODUS = "patroon";
  var KLEUR = ["#f4f4f4", "#ffd500", "#2fa05a", "#2f6ee0", "#e08b3b", "#e2504a"];
  var staat, doelstaat, zetten, klaar, beginTijd;
  var sch = document.createElement("div");
  sch.style.cssText = "display:flex;flex-direction:column;gap:12px;align-items:center";
  vlak.appendChild(sch);
  var net = document.createElement("div");
  net.style.cssText = "display:grid;grid-template-columns:repeat(4,auto);gap:6px;justify-content:center";
  sch.appendChild(net);
  var knoppen = document.createElement("div");
  knoppen.style.cssText = "display:flex;gap:6px;flex-wrap:wrap;justify-content:center";
  sch.appendChild(knoppen);
  var meld = document.createElement("p"); meld.className = "klad";
  meld.textContent = "Draai de lagen tot elke kant één geheel vormt.";
  vlak.appendChild(meld);

  function index(f, r, c) { return (f * N + r) * N + c; }
  function maakDoel() {
    doelstaat = [];
    for (var i = 0; i < 6 * N * N; i++) doelstaat.push(i);
    if (MODUS === "patroon") {
      for (var f = 0; f < 6; f++) for (var r = 0; r < N; r++) for (var c = 0; c < N; c++)
        doelstaat[index(f, r, c)] = (r + c + f) % 6;
    }
  }
  function draaiVlak(f, teken) {
    var oud = staat.slice();
    for (var r = 0; r < N; r++) for (var c = 0; c < N; c++) {
      if (teken > 0) staat[index(f, r, c)] = oud[index(f, N - 1 - c, r)];
      else staat[index(f, r, c)] = oud[index(f, c, N - 1 - r)];
    }
  }
  function lijn(cellen, stap) {
    var oud = cellen.map(function (i) { return staat[i]; });
    for (var i = 0; i < cellen.length; i++) staat[cellen[i]] = oud[(i - stap + cellen.length) % cellen.length];
  }
  function rij(f, r) { var u = []; for (var c = 0; c < N; c++) u.push(index(f, r, c)); return u; }
  function kol(f, c) { var u = []; for (var r = 0; r < N; r++) u.push(index(f, r, c)); return u; }

  function zet(soort) {
    if (klaar) return;
    var F = 2, B = 3, U = 0, D = 1, L = 4, R = 5;
    if (soort === "U") { lijn(rij(F, 0).concat(rij(R, 0), rij(B, 0), rij(L, 0)), N); draaiVlak(U, 1); }
    else if (soort === "D") { lijn(rij(F, N - 1).concat(rij(R, N - 1), rij(B, N - 1), rij(L, N - 1)), -N); draaiVlak(D, -1); }
    else if (soort === "R") { lijn(kol(F, N - 1).concat(kol(U, N - 1), kol(B, 0), kol(D, N - 1)), N); draaiVlak(R, 1); }
    else if (soort === "L") { lijn(kol(F, 0).concat(kol(U, 0), kol(B, N - 1), kol(D, 0)), -N); draaiVlak(L, -1); }
    else if (soort === "F") { lijn(rij(U, N - 1).concat(kol(R, 0), rij(D, 0), kol(L, N - 1)), N); draaiVlak(F, 1); }
    else if (soort === "B") { lijn(rij(U, 0).concat(kol(L, 0), rij(D, N - 1), kol(R, N - 1)), -N); draaiVlak(B, -1); }
    zetten++;
    Speelhal.bezig(zetten);
    teken();
    controleer();
  }

  function nieuw() {
    maakDoel();
    staat = doelstaat.slice();
    var soorten = ["U", "D", "L", "R", "F", "B"];
    var aantal = N === 3 ? 24 : N === 4 ? 40 : 55;
    for (var i = 0; i < aantal; i++) {
      var s = soorten[Math.floor(Math.random() * soorten.length)];
      if (s === "U") { lijn(rij(2, 0).concat(rij(5, 0), rij(3, 0), rij(4, 0)), N); draaiVlak(0, 1); }
      else if (s === "D") { lijn(rij(2, N - 1).concat(rij(5, N - 1), rij(3, N - 1), rij(4, N - 1)), -N); draaiVlak(1, -1); }
      else if (s === "R") { lijn(kol(2, N - 1).concat(kol(0, N - 1), kol(3, 0), kol(1, N - 1)), N); draaiVlak(5, 1); }
      else if (s === "L") { lijn(kol(2, 0).concat(kol(0, 0), kol(3, N - 1), kol(1, 0)), -N); draaiVlak(4, -1); }
      else if (s === "F") { lijn(rij(0, N - 1).concat(kol(5, 0), rij(1, 0), kol(4, N - 1)), N); draaiVlak(2, 1); }
      else { lijn(rij(0, 0).concat(kol(4, 0), rij(1, N - 1), kol(5, N - 1)), -N); draaiVlak(3, -1); }
    }
    zetten = 0; klaar = false; beginTijd = Date.now();
    meld.textContent = "Draai de lagen tot elke kant één geheel vormt.";
    Speelhal.bezig(0);
    teken();
  }

  function controleer() {
    for (var i = 0; i < staat.length; i++) if (staat[i] !== doelstaat[i]) return;
    klaar = true;
    meld.textContent = "Opgelost! (" + zetten + " draaien)";
    Speelhal.klaar({ score: Math.max(10, 2000 - zetten), tijdMs: Date.now() - beginTijd, zetten: zetten, gewonnen: true, detail: zetten + " draaien" });
  }

  function maakFace(f, maat) {
    var houder = document.createElement("div");
    houder.style.cssText = "display:grid;grid-template-columns:repeat(" + N + ", " + maat + "px);gap:1px;border:1px solid #cbd2e0;padding:2px;border-radius:5px;background:#fff";
    for (var r = 0; r < N; r++) for (var c = 0; c < N; c++) {
      var cel = document.createElement("div");
      cel.style.cssText = "width:" + maat + "px;height:" + maat + "px;border-radius:2px;background:" + KLEUR[staat[index(f, r, c)]];
      houder.appendChild(cel);
    }
    return houder;
  }
  function leeg() { var d = document.createElement("div"); d.style.cssText = "width:1px;height:1px"; return d; }
  function teken() {
    net.innerHTML = "";
    var maat = N >= 5 ? 14 : N === 4 ? 18 : 26;
    net.appendChild(leeg()); net.appendChild(maakFace(0, maat)); net.appendChild(leeg()); net.appendChild(leeg());
    net.appendChild(maakFace(4, maat)); net.appendChild(maakFace(2, maat)); net.appendChild(maakFace(5, maat)); net.appendChild(maakFace(3, maat));
    net.appendChild(leeg()); net.appendChild(maakFace(1, maat)); net.appendChild(leeg()); net.appendChild(leeg());
  }

  function knop(label, soort) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "knopje klein"; b.textContent = label;
    b.addEventListener("click", function () { zet(soort); });
    knoppen.appendChild(b);
  }

  knop("Boven", "U"); knop("Beneden", "D"); knop("Links", "L"); knop("Rechts", "R"); knop("Voor", "F"); knop("Achter", "B");
  window.spelOpnieuw = nieuw;
  nieuw();
})();