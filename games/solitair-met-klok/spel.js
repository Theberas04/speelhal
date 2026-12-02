(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var RANK = ["", "A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];
  var TEKENS = ["\u2660", "\u2665", "\u2666", "\u2663"];
  var tableau, fond, stapel, afval, sel, klaar, begintijd, zetten;

  var bord = document.createElement("div");
  bord.style.cssText = "display:flex;gap:8px;flex-wrap:wrap;justify-content:center;align-items:flex-start;";
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(bord);
  vlak.appendChild(klad);

  function kleur(c) { return (c.suit === 1 || c.suit === 2) ? 1 : 0; }

  function maakDeck() {
    var uit = [];
    for (var s = 0; s < 4; s++) for (var r = 1; r <= 13; r++) uit.push({ suit: s, rank: r, open: false });
    for (var i = uit.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = uit[i]; uit[i] = uit[j]; uit[j] = t; }
    return uit;
  }

  function nieuw() {
    var deck = maakDeck();
    tableau = [[], [], [], [], [], [], []];
    for (var col = 0; col < 7; col++) for (var k = 0; k <= col; k++) { var c = deck.pop(); c.open = (k === col); tableau[col].push(c); }
    stapel = deck;
    afval = [];
    fond = [[], [], [], []];
    sel = null; klaar = false; begintijd = Date.now(); zetten = 0;
    Speelhal.bezig(0);
    teken();
  }

  function kaartDiv(c, klein) {
    var d = document.createElement("div");
    d.style.cssText = "width:" + (klein ? 36 : 40) + "px;height:" + (klein ? 48 : 54) + "px;border-radius:7px;" +
      "display:flex;flex-direction:column;align-items:center;justify-content:center;font-weight:700;font-size:.95rem;" +
      "border:1px solid #e6e8f0;background:" + (c.open === false ? "#2563eb" : "#fff") + ";" +
      "color:" + (c.open === false ? "#2563eb" : (kleur(c) ? "#c0272d" : "#111827")) + ";cursor:pointer;user-select:none;";
    d.textContent = c.open === false ? "" : (RANK[c.rank] + " " + TEKENS[c.suit]);
    return d;
  }

  function klikStapel() {
    if (klaar) return;
    sel = null;
    if (stapel.length) { var c = stapel.pop(); c.open = true; afval.push(c); }
    else if (afval.length) { stapel = afval.reverse(); afval = []; stapel.forEach(function (c2) { c2.open = false; }); }
    zetten++;
    teken();
  }

  function klikAfval() {
    if (klaar || !afval.length) return;
    if (sel && sel.soort === "afval") { sel = null; teken(); return; }
    sel = { soort: "afval" };
    teken();
  }

  function klikKaart(soort, kol, idx) {
    if (klaar) return;
    if (sel) {
      if (sel.soort === soort && sel.kol === kol) { sel = null; teken(); return; }
      tryMove(sel, { soort: soort, kol: kol });
      return;
    }
    if (soort === "tableau") {
      var c = tableau[kol][idx];
      if (c && c.open) { sel = { soort: "tableau", kol: kol, idx: idx }; teken(); }
    }
  }

  function klikFond(f) {
    if (klaar) return;
    if (sel) { tryMove(sel, { soort: "fond", kol: f }); return; }
  }

  function kanFond(f, c) {
    if (fond[f].length === 0) return c.rank === 1;
    return c.rank === fond[f].length + 1 && fond[f][0].suit === c.suit;
  }
  function kanTab(kol, c) {
    var t = tableau[kol];
    if (!t.length) return c.rank === 13;
    var top = t[t.length - 1];
    return top.open && c.rank === top.rank - 1 && kleur(c) !== kleur(top);
  }
  function geldigeRun(run) {
    for (var i = 0; i < run.length; i++) if (!run[i].open) return false;
    for (var j = 1; j < run.length; j++) {
      if (run[j].rank !== run[j - 1].rank - 1 || kleur(run[j]) === kleur(run[j - 1])) return false;
    }
    return true;
  }

  function pakRun(s) {
    return s.soort === "afval" ? [afval[afval.length - 1]] : tableau[s.kol].slice(s.idx);
  }
  function haalRun(s) {
    if (s.soort === "afval") { afval.pop(); return; }
    tableau[s.kol] = tableau[s.kol].slice(0, s.idx);
    var t = tableau[s.kol];
    if (t.length && !t[t.length - 1].open) t[t.length - 1].open = true;
  }

  function tryMove(s, doel) {
    var run = pakRun(s);
    if (!run.length || !run[0]) { sel = null; teken(); return; }
    var kaart = run[0];
    if (doel.soort === "fond") {
      if (run.length !== 1 || !kanFond(doel.kol, kaart)) { sel = null; teken(); return; }
      haalRun(s); fond[doel.kol].push(kaart);
    } else {
      if (!geldigeRun(run) || !kanTab(doel.kol, kaart)) { sel = null; teken(); return; }
      haalRun(s);
      run.forEach(function (c) { tableau[doel.kol].push(c); });
    }
    zetten++;
    sel = null;
    teken();
    var totaal = fond[0].length + fond[1].length + fond[2].length + fond[3].length;
    if (totaal === 52) einde();
  }

  function einde() {
    klaar = true;
    Speelhal.klaar({
      score: 100, tijdMs: Date.now() - begintijd, zetten: zetten, gewonnen: true,
      detail: "alle kaarten op de stapels in " + zetten + " zetten"
    });
  }

  function teken() {
    bord.innerHTML = "";
    var boven = document.createElement("div");
    boven.style.cssText = "display:flex;gap:8px;";
    var stap = document.createElement("div");
    stap.style.cssText = "width:40px;height:54px;border-radius:7px;border:1px dashed #9aa1b3;background:#f1f2f7;" +
      "display:flex;align-items:center;justify-content:center;color:#6b7280;font-weight:700;cursor:pointer;";
    stap.textContent = stapel.length || "\u21bb";
    stap.addEventListener("click", klikStapel);
    boven.appendChild(stap);
    if (afval.length) {
      var ad = kaartDiv(afval[afval.length - 1]);
      ad.addEventListener("click", klikAfval);
      boven.appendChild(ad);
    } else {
      var leeg = document.createElement("div");
      leeg.style.cssText = "width:40px;height:54px;";
      boven.appendChild(leeg);
    }
    fond.forEach(function (f, fi) {
      var p = document.createElement("div");
      p.style.cssText = "width:40px;height:54px;border-radius:7px;border:1px dashed #9aa1b3;background:#f1f2f7;" +
        "display:flex;align-items:center;justify-content:center;font-weight:700;color:#6b7280;cursor:pointer;";
      p.textContent = f.length ? "" : "\u2661";
      p.addEventListener("click", function () { klikFond(fi); });
      boven.appendChild(p);
      if (f.length) {
        var cd = kaartDiv(f[f.length - 1], true);
        cd.style.marginLeft = "-40px";
        cd.addEventListener("click", function () { klikFond(fi); });
        boven.appendChild(cd);
      }
    });
    bord.appendChild(boven);

    var kolommen = document.createElement("div");
    kolommen.style.cssText = "display:flex;gap:8px;width:100%;justify-content:center;";
    tableau.forEach(function (kol, ki) {
      var kolom = document.createElement("div");
      kolom.style.cssText = "min-width:40px;display:flex;flex-direction:column;align-items:center;";
      var plek = document.createElement("div");
      plek.style.cssText = "width:40px;height:20px;cursor:pointer;";
      plek.addEventListener("click", function () { if (sel) klikKaart("tableau", ki, -1); });
      kolom.appendChild(plek);
      kol.forEach(function (c, ci) {
        var d = kaartDiv(c);
        if (ci > 0) d.style.marginTop = "-34px";
        d.addEventListener("click", function (e) { e.stopPropagation(); klikKaart("tableau", ki, ci); });
        kolom.appendChild(d);
      });
      kolommen.appendChild(kolom);
    });
    bord.appendChild(kolommen);
    klad.textContent = klaar ? "" : "Sleep de kaarten naar de vier stapels rechtsboven. Stapel en lege plekken zijn ook aanklikbaar.";
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
