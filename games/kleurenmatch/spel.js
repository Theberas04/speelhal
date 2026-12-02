// Kleurenmatch: verbind elk stel gekleurde stippen met een lijn zonder de andere te kruisen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 5, H = 5, CEL = 52;
  var KLEUREN = { 0: "#2563eb", 1: "#0f9d58", 2: "#c0272d", 3: "#f59e0b" };
  var puzzels = [
    { 0: [[0, 0], [0, 4]], 1: [[2, 0], [2, 4]], 2: [[4, 0], [4, 4]], 3: [[0, 2], [4, 2]] },
    { 0: [[0, 0], [4, 0]], 1: [[1, 1], [1, 4]], 2: [[4, 4], [2, 4]], 3: [[3, 1], [4, 2]] }
  ];
  var paren, paden, bezig, beginPunt, klaar, zetten, begin;
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(" + B + ", " + CEL + "px)";
  rooster.style.gap = "2px";
  rooster.style.touchAction = "none";
  var uitleg = document.createElement("p");
  uitleg.className = "klad";
  vlak.appendChild(rooster); vlak.appendChild(uitleg);

  function nieuw() {
    klaar = false; zetten = 0; begin = Date.now(); bezig = null; beginPunt = null; paden = {};
    paren = JSON.parse(JSON.stringify(puzzels[Math.floor(Math.random() * puzzels.length)]));
    Object.keys(paren).forEach(function (k) { paden[k] = []; });
    uitleg.textContent = "Sleep (of tik) van de ene stip naar de andere van dezelfde kleur. Lijnen mogen elkaar niet kruisen.";
    Speelhal.bezig(0);
    teken();
  }

  function stipOp(r, c) {
    var uit = null;
    Object.keys(paren).forEach(function (k) {
      paren[k].forEach(function (p, idx) { if (p[0] === r && p[1] === c) uit = { kleur: +k, idx: idx, r: r, c: c }; });
    });
    return uit;
  }
  function celOp(r, c) {
    var s = stipOp(r, c);
    if (s) return s.kleur;
    var uit = null;
    Object.keys(paden).forEach(function (k) {
      if (paden[k].some(function (p) { return p[0] === r && p[1] === c; })) uit = +k;
    });
    return uit;
  }

  function mag(r, c, kleur) {
    if (r < 0 || c < 0 || r >= H || c >= B) return false;
    var s = stipOp(r, c);
    if (s && s.kleur !== kleur) return false;
    var bezet = celOp(r, c);
    if (bezet !== null && bezet !== kleur) return false;
    return true;
  }

  function start(r, c) {
    var s = stipOp(r, c);
    if (s) { bezig = s.kleur; beginPunt = s.idx; paden[bezig] = [[r, c]]; teken(); return; }
    var k = celOp(r, c);
    if (k !== null) {
      var pad = paden[k];
      var i = pad.findIndex(function (p) { return p[0] === r && p[1] === c; });
      paden[k] = pad.slice(0, i + 1);
      bezig = k; teken();
    }
  }

  function sleep(r, c) {
    if (bezig === null) return;
    var pad = paden[bezig];
    var laatste = pad[pad.length - 1];
    if ((laatste[0] === r && laatste[1] === c)) return;
    // alleen aangrenzend
    if (Math.abs(laatste[0] - r) + Math.abs(laatste[1] - c) !== 1) return;
    // terugstappen
    if (pad.length >= 2) {
      var vorige = pad[pad.length - 2];
      if (vorige[0] === r && vorige[1] === c) { pad.pop(); teken(); return; }
    }
    if (!mag(r, c, bezig)) return;
    var s = stipOp(r, c);
    if (s && s.kleur === bezig) {
      pad.push([r, c]); zetten++; bezig = null; teken(); controleer(); return;
    }
    pad.push([r, c]); teken();
  }

  function los() {
    if (bezig !== null) {
      var pad = paden[bezig];
      var eind = stipOp(pad[pad.length - 1][0], pad[pad.length - 1][1]);
      if (!eind || eind.kleur !== bezig) paden[bezig] = [];
    }
    bezig = null; teken();
  }

  function controleer() {
    var alles = Object.keys(paren).every(function (k) {
      var pad = paden[k];
      if (pad.length < 2) return false;
      var e = pad[pad.length - 1];
      return paren[k].some(function (p) { return p[0] === e[0] && p[1] === e[1]; });
    });
    if (alles) einde();
  }

  function einde() {
    klaar = true;
    var tijd = Date.now() - begin;
    Speelhal.klaar({ score: Math.max(0, 800 - zetten * 5 - Math.floor(tijd / 1000) * 2), tijdMs: tijd, zetten: zetten, gewonnen: true, detail: "alle stippen verbonden" });
  }

  function teken() {
    rooster.innerHTML = "";
    for (var r = 0; r < H; r++) for (var c = 0; c < B; c++) {
      var vak = document.createElement("div");
      var k = celOp(r, c);
      var s = stipOp(r, c);
      vak.style.cssText = "width:" + CEL + "px;height:" + CEL + "px;border-radius:8px;background:" +
        (k !== null ? KLEUREN[k] : "#f1f2f7") + ";display:grid;place-items:center;cursor:pointer;";
      if (s) {
        var stip = document.createElement("div");
        stip.style.cssText = "width:26px;height:26px;border-radius:50%;background:" + KLEUREN[s.kleur] + ";border:3px solid #fff;";
        vak.appendChild(stip);
      }
      (function (rr, cc) {
        vak.addEventListener("pointerdown", function (e) { e.preventDefault(); start(rr, cc); });
        vak.addEventListener("pointerenter", function () { if (bezig !== null) sleep(rr, cc); });
      })(r, c);
      rooster.appendChild(vak);
    }
    document.onpointerup = function () { if (!klaar) los(); };
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
