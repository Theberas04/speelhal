// Kaartpuzzel: haal alle kaarten weg; paren zijn samen 13, een heer (H) alleen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var RIJEN = 7, CW = 46, CH = 60, RH = 30;
  var piramide, weg, stock, afleg, sel, klaar, zetten, begin;

  var bord = document.createElement("div");
  bord.style.cssText = "position:relative;width:" + (RIJEN * CW) + "px;margin:0 auto;";
  vlak.appendChild(bord);
  var onder = document.createElement("div");
  onder.style.cssText = "display:flex;gap:10px;justify-content:center;margin-top:14px;align-items:center;";
  vlak.appendChild(onder);
  var voet = document.createElement("p");
  voet.className = "klein"; voet.style.textAlign = "center";
  vlak.appendChild(voet);

  var SUIT = ["\u2660", "\u2665", "\u2666", "\u2663"];
  function rang(r) { return r === 1 ? "A" : r === 11 ? "B" : r === 12 ? "D" : r === 13 ? "H" : "" + r; }
  function rood(s) { return s === 1 || s === 2; }
  function schud(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  function nieuw() {
    var d = [];
    for (var s = 0; s < 4; s++) for (var r = 1; r <= 13; r++) d.push({ r: r, s: s });
    schud(d);
    piramide = []; weg = [];
    var p = 0;
    for (var r2 = 0; r2 < RIJEN; r2++) {
      piramide.push([]); weg.push([]);
      for (var c = 0; c <= r2; c++) { piramide[r2].push(d[p++]); weg[r2].push(false); }
    }
    stock = d.slice(p); afleg = [];
    sel = []; klaar = false; zetten = 0; begin = Date.now();
    Speelhal.bezig(0);
    teken();
  }

  function vrij(r, c) {
    if (weg[r][c]) return false;
    if (r === RIJEN - 1) return true;
    return weg[r + 1][c] && weg[r + 1][c + 1];
  }
  function kaartEl(kaart, cb, isSel) {
    var b = document.createElement("button");
    b.type = "button";
    b.style.cssText = "width:" + (CW - 2) + "px;height:" + (CH - 2) + "px;border-radius:7px;border:1px solid #64748b;" +
      "background:#fff;font-weight:700;font-size:0.72rem;text-align:left;padding:3px;box-sizing:border-box;line-height:1.05;" +
      "color:" + (rood(kaart.s) ? "#dc2626" : "#111827") + ";" + (isSel ? "outline:3px solid #facc15;" : "");
    b.textContent = rang(kaart.r) + "\n" + SUIT[kaart.s];
    b.addEventListener("click", cb);
    return b;
  }
  function teken() {
    bord.innerHTML = "";
    for (var r = 0; r < RIJEN; r++) for (var c = 0; c <= r; c++) {
      if (weg[r][c]) continue;
      (function (rr, cc) {
        var el = kaartEl(piramide[rr][cc], function () { klikPyr(rr, cc); }, gekozen(rr, cc));
        el.style.position = "absolute";
        el.style.left = ((RIJEN - 1 - rr) * (CW / 2) + cc * CW) + "px";
        el.style.top = (rr * RH) + "px";
        el.style.zIndex = rr;
        bord.appendChild(el);
      })(r, c);
    }
    onder.innerHTML = "";
    if (stock.length) {
      var sd = document.createElement("button");
      sd.type = "button";
      sd.style.cssText = "width:46px;height:60px;border-radius:7px;background:#4f46e5;color:#fff;font-weight:700;border:none;";
      sd.textContent = stock.length;
      sd.addEventListener("click", klikStock);
      onder.appendChild(sd);
    }
    if (afleg.length) onder.appendChild(kaartEl(afleg[afleg.length - 1], function () { klikAfleg(); }, gekozenAfl()));
    voet.textContent = "Laatste kaart: " + (afleg.length ? rang(afleg[afleg.length - 1].r) + SUIT[afleg[afleg.length - 1].s] : "-") +
      "   -   Over: " + over();
  }
  function gekozen(r, c) { return sel.some(function (x) { return x.bron === "pyr" && x.r === r && x.c === c; }); }
  function gekozenAfl() { return sel.some(function (x) { return x.bron === "afleg"; }); }
  function over() { var n = 0; weg.forEach(function (rij) { rij.forEach(function (w) { if (!w) n++; }); }); return n; }

  function klikPyr(r, c) {
    if (klaar || !vrij(r, c)) return;
    if (gekozen(r, c)) { sel = sel.filter(function (x) { return !(x.bron === "pyr" && x.r === r && x.c === c); }); teken(); return; }
    sel.push({ bron: "pyr", r: r, c: c });
    verwerk();
  }
  function klikAfleg() {
    if (klaar || !afleg.length) return;
    if (gekozenAfl()) { sel = sel.filter(function (x) { return x.bron !== "afleg"; }); teken(); return; }
    sel.push({ bron: "afleg" });
    verwerk();
  }
  function waarde(x) { return x.bron === "pyr" ? piramide[x.r][x.c].r : afleg[afleg.length - 1].r; }
  function verwijderSel() {
    sel.forEach(function (x) {
      if (x.bron === "pyr") weg[x.r][x.c] = true;
    });
    if (sel.some(function (x) { return x.bron === "afleg"; })) afleg.pop();
    sel = [];
  }
  function verwerk() {
    if (sel.length === 1 && waarde(sel[0]) === 13) { verwijderSel(); zetten++; Speelhal.bezig(over()); teken(); check(); return; }
    if (sel.length === 2) {
      if (waarde(sel[0]) + waarde(sel[1]) === 13) { verwijderSel(); zetten++; Speelhal.bezig(over()); teken(); check(); return; }
      sel = [sel[1]]; teken();
      return;
    }
    teken();
  }
  function klikStock() {
    if (klaar) return;
    if (!stock.length) return;
    afleg.push(stock.pop());
    sel = []; zetten++; teken();
  }
  function check() {
    if (over() === 0 && !stock.length && !afleg.length) einde();
    else if (over() === 0) einde();
  }
  function einde() {
    klaar = true;
    var ms = Date.now() - begin;
    Speelhal.klaar({ score: Math.max(0, 1000 - Math.round(ms / 1000)), tijdMs: ms, zetten: zetten, gewonnen: true, detail: "de piramide leeggemaakt" });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
