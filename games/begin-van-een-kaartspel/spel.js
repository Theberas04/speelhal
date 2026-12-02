// Begin van een kaartspel: een patience die je uitspeelt naar de vier stapels.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var KOLOMMEN = 6, TREK = 1, ALLES_OPEN = true;
  var stapels, fund, stock, afleg, sel, klaar, zetten, begin;

  var bord = document.createElement("div");
  bord.style.cssText = "display:flex;flex-direction:column;align-items:center;gap:12px;";
  vlak.appendChild(bord);
  var voet = document.createElement("p");
  voet.className = "klein"; voet.style.textAlign = "center";
  vlak.appendChild(voet);

  var SUIT = ["\u2660", "\u2665", "\u2666", "\u2663"];
  function rang(r) { return r === 1 ? "A" : r === 11 ? "B" : r === 12 ? "D" : r === 13 ? "H" : "" + r; }
  function kleur(s) { return (s === 1 || s === 2) ? "r" : "z"; }
  function schud(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  function nieuw() {
    var d = [];
    for (var s = 0; s < 4; s++) for (var r = 1; r <= 13; r++) d.push({ r: r, s: s, open: false });
    schud(d);
    stapels = []; for (var c = 0; c < KOLOMMEN; c++) stapels.push([]);
    var p = 0;
    for (var c2 = 0; c2 < KOLOMMEN; c2++) for (var k = 0; k <= c2; k++) {
      var kaart = d[p++]; kaart.open = ALLES_OPEN ? true : (k === c2); stapels[c2].push(kaart);
    }
    stock = d.slice(p).map(function (kaart) { kaart.open = false; return kaart; });
    afleg = []; fund = [[], [], [], []];
    sel = null; klaar = false; zetten = 0; begin = Date.now();
    Speelhal.bezig(0);
    teken();
  }

  function kaartEl(kaart, cb, isSel) {
    var b = document.createElement("button");
    b.type = "button";
    var rood = kleur(kaart.s) === "r";
    b.style.cssText = "width:44px;height:60px;border-radius:7px;border:1px solid #64748b;font-weight:700;" +
      "font-size:0.72rem;text-align:left;padding:3px;box-sizing:border-box;line-height:1.05;";
    if (kaart.open) { b.style.background = "#fff"; b.style.color = rood ? "#dc2626" : "#111827"; b.textContent = rang(kaart.r) + "\n" + SUIT[kaart.s]; }
    else { b.style.background = "#4f46e5"; }
    if (isSel) b.style.outline = "3px solid #facc15";
    b.addEventListener("click", cb);
    return b;
  }

  function legePlek(klik) {
    var d = document.createElement("div");
    d.style.cssText = "width:44px;height:60px;border:2px dashed #475569;border-radius:7px;box-sizing:border-box;";
    if (klik) d.addEventListener("click", klik);
    return d;
  }

  function teken() {
    bord.innerHTML = "";
    var top = document.createElement("div");
    top.style.cssText = "display:flex;gap:8px;align-items:flex-start;";
    for (var s = 0; s < 4; s++) {
      (function (s2) {
        var el = document.createElement("div");
        el.style.cssText = "display:flex;flex-direction:column;align-items:center;";
        if (fund[s2].length) el.appendChild(kaartEl(fund[s2][fund[s2].length - 1], function () { klikFund(s2); }, false));
        else el.appendChild(legePlek(function () { klikFund(s2); }));
        top.appendChild(el);
      })(s);
    }
    var gap = document.createElement("div"); gap.style.width = "16px"; top.appendChild(gap);
    var st = document.createElement("div");
    st.style.cssText = "display:flex;flex-direction:column;align-items:center;";
    var stEl = stock.length ? legePlek(function () { klikStock(); }) : legePlek(function () { klikStock(); });
    if (stock.length) { stEl.style.background = "#4f46e5"; stEl.style.color = "#fff"; stEl.style.display = "flex"; stEl.style.alignItems = "center"; stEl.style.justifyContent = "center"; stEl.style.fontWeight = "700"; stEl.textContent = stock.length; }
    st.appendChild(stEl);
    top.appendChild(st);
    var af = document.createElement("div");
    af.style.cssText = "display:flex;gap:2px;align-items:flex-start;";
    var teZien = afleg.slice(Math.max(0, afleg.length - TREK));
    if (!teZien.length) af.appendChild(legePlek(null));
    teZien.forEach(function (kaart, i) {
      var topkaart = (i === teZien.length - 1);
      af.appendChild(kaartEl(kaart, function () { if (topkaart) klikAfleg(); }, false));
    });
    top.appendChild(af);
    bord.appendChild(top);

    var rij = document.createElement("div");
    rij.style.cssText = "display:flex;gap:8px;align-items:flex-start;flex-wrap:wrap;justify-content:center;";
    for (var c = 0; c < KOLOMMEN; c++) {
      (function (cc) {
        var kol = document.createElement("div");
        kol.style.cssText = "position:relative;width:46px;height:" + (Math.max(1, stapels[cc].length) * 20 + 60) + "px;";
        stapels[cc].forEach(function (kaart, idx) {
          var el = kaartEl(kaart, function () { klikStapel(cc, idx); }, sel && sel.van === "stapel" && sel.c === cc && idx === sel.i);
          el.style.position = "absolute"; el.style.left = "0"; el.style.top = (idx * 20) + "px"; el.style.zIndex = idx;
          kol.appendChild(el);
        });
        if (!stapels[cc].length) {
          var leeg = legePlek(function () { klikLeeg(cc); });
          leeg.style.position = "absolute"; leeg.style.left = "0"; leeg.style.top = "0";
          kol.appendChild(leeg);
        }
        rij.appendChild(kol);
      })(c);
    }
    bord.appendChild(rij);
    var totaal = fund[0].length + fund[1].length + fund[2].length + fund[3].length;
    voet.textContent = "Op de stapels: " + totaal + " / 52   -   Zetten: " + zetten;
  }

  function topFund(s) { return fund[s].length ? fund[s][fund[s].length - 1].r : 0; }
  function kanNaarFund(kaart) { return kaart.r === topFund(kaart.s) + 1; }
  function kanNaarKolom(kaart, c) {
    if (!stapels[c].length) return kaart.r === 13;
    var t = stapels[c][stapels[c].length - 1];
    return t.open && t.r === kaart.r + 1 && kleur(t.s) !== kleur(kaart.s);
  }
  function geldigeRun(c, i) {
    for (var k = i; k < stapels[c].length; k++) {
      if (!stapels[c][k].open) return false;
      if (k > i) { var a = stapels[c][k - 1], b = stapels[c][k]; if (b.r !== a.r - 1 || kleur(a.s) === kleur(b.s)) return false; }
    }
    return true;
  }
  function selKaart() { return sel.van === "stapel" ? stapels[sel.c][sel.i] : afleg[afleg.length - 1]; }

  function klikStapel(c, i) {
    if (klaar) return;
    if (sel) {
      if (sel.van === "stapel" && sel.c === c) { sel = geldigeRun(c, i) ? { van: "stapel", c: c, i: i } : null; teken(); return; }
      var kaart = selKaart();
      if (kanNaarKolom(kaart, c)) {
        if (sel.van === "stapel") stapels[sel.c].splice(sel.i).forEach(function (k) { stapels[c].push(k); });
        else stapels[c].push(afleg.pop());
        sel = null; zetten++; Speelhal.bezig(zetten); teken(); controleerWin(); return;
      }
      sel = null; teken(); return;
    }
    var hier = stapels[c][i];
    if (!hier.open) { if (i === stapels[c].length - 1) { hier.open = true; zetten++; teken(); } return; }
    if (geldigeRun(c, i)) { sel = { van: "stapel", c: c, i: i }; teken(); }
  }
  function klikLeeg(c) {
    if (klaar || !sel) return;
    var kaart = selKaart();
    if (kanNaarKolom(kaart, c)) {
      if (sel.van === "stapel") stapels[sel.c].splice(sel.i).forEach(function (k) { stapels[c].push(k); });
      else stapels[c].push(afleg.pop());
      sel = null; zetten++; Speelhal.bezig(zetten); teken(); controleerWin();
    } else { sel = null; teken(); }
  }
  function klikAfleg() {
    if (klaar || !afleg.length) return;
    if (sel) { sel = null; teken(); return; }
    sel = { van: "afleg" }; teken();
  }
  function klikStock() {
    if (klaar) return;
    if (!stock.length) { if (!afleg.length) return; stock = afleg.reverse().map(function (k) { k.open = false; return k; }); afleg = []; }
    else { for (var n = 0; n < TREK && stock.length; n++) { var k = stock.pop(); k.open = true; afleg.push(k); } }
    sel = null; zetten++; teken();
  }
  function klikFund(s) {
    if (klaar || !sel) return;
    var kaart = selKaart();
    if (sel.van === "stapel" && sel.i !== stapels[sel.c].length - 1) return;
    if (kanNaarFund(kaart)) {
      fund[kaart.s].push(kaart);
      if (sel.van === "stapel") stapels[sel.c].pop(); else afleg.pop();
      sel = null; zetten++; Speelhal.bezig(zetten); teken(); controleerWin();
    }
  }
  function controleerWin() {
    if (fund[0].length === 13 && fund[1].length === 13 && fund[2].length === 13 && fund[3].length === 13) einde();
  }
  function einde() {
    klaar = true;
    var ms = Date.now() - begin;
    Speelhal.klaar({ score: Math.max(0, 1000 - Math.round(ms / 1000)), tijdMs: ms, zetten: zetten, gewonnen: true, detail: "uitgespeeld in " + zetten + " zetten" });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
