
// Patience van de dag: klik kaarten naar het fundament of op een kaart één hoger.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var KLEUR = ["harten", "ruiten", "klaveren", "schoppen"];
  var WAARDE = ["", "aas", "2", "3", "4", "5", "6", "7", "8", "9", "10", "boer", "vrouw", "heer"];
  var KOLOMMEN = 7, PERKOLOM = 3, DEEL = 1, SEED = 20261202;
  var kolommen, fundamenten, voorraad, afleg, zetten, klaarVlag, zaad;

  function rnd() { if (SEED) { zaad = (zaad * 1103515245 + 12345) & 0x7fffffff; return zaad / 0x7fffffff; } return Math.random(); }

  function schud() {
    var dek = [];
    for (var k = 0; k < 4; k++) for (var w = 1; w <= 13; w++) dek.push({ k: k, w: w });
    for (var i = dek.length - 1; i > 0; i--) { var j = Math.floor(rnd() * (i + 1)); var t = dek[i]; dek[i] = dek[j]; dek[j] = t; }
    return dek;
  }

  var bord = document.createElement("div");
  bord.className = "grid"; bord.style.gap = "8px";
  var klad = document.createElement("p"); klad.className = "klad";
  vlak.appendChild(klad); vlak.appendChild(bord);

  function rood(c) { return c.k === 0 || c.k === 1; }
  function naam(c) { return WAARDE[c.w] + " " + KLEUR[c.k].slice(0, 3); }

  function nieuw() {
    zaad = SEED || 1;
    var dek = schud();
    kolommen = [];
    for (var i = 0; i < KOLOMMEN; i++) kolommen.push([]);
    for (var r = 0; r < PERKOLOM; r++) for (var c = 0; c < KOLOMMEN; c++) if (dek.length) kolommen[c].push(dek.pop());
    voorraad = dek; afleg = [];
    fundamenten = [0, 0, 0, 0];
    zetten = 0; klaarVlag = false;
    Speelhal.bezig(0);
    teken();
  }

  function win() { return fundamenten[0] + fundamenten[1] + fundamenten[2] + fundamenten[3] === 52; }

  function naarFundament(c, bron) {
    if (c.w !== fundamenten[c.k] + 1) return false;
    fundamenten[c.k] = c.w; bron.pop(); return true;
  }

  function klikVoorraad() {
    if (klaarVlag) return;
    if (voorraad.length) { for (var i = 0; i < DEEL && voorraad.length; i++) afleg.push(voorraad.pop()); }
    else if (afleg.length) { voorraad = afleg.reverse(); afleg = []; }
    zetten++; Speelhal.bezig(zetten); teken();
  }

  function probeer(c, bron, ci) {
    if (naarFundament(c, bron)) { naZet(); return; }
    for (var j = 0; j < KOLOMMEN; j++) {
      if (j === ci) continue;
      var doel = kolommen[j];
      if (doel.length ? doel[doel.length - 1].w === c.w + 1 : true) { doel.push(bron.pop()); naZet(); return; }
    }
  }

  function klikKolom(ci) {
    if (klaarVlag) return;
    var kol = kolommen[ci];
    if (!kol.length) return;
    probeer(kol[kol.length - 1], kol, ci);
  }
  function klikAfleg() { if (!klaarVlag && afleg.length) probeer(afleg[afleg.length - 1], afleg, -1); }

  function naZet() {
    zetten++; Speelhal.bezig(zetten); teken();
    if (win()) { klaarVlag = true; Speelhal.klaar({ score: zetten, zetten: zetten, gewonnen: true, detail: "opgelost in " + zetten + " zetten" }); }
  }

  function kaartKnop(c, cb, dof) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "knopje klein";
    b.style.cssText = "min-width:74px;background:" + (dof ? "#eef3ff" : "#fff") + ";color:" + (rood(c) ? "#c0272d" : "#1b1f2a") + ";";
    b.textContent = naam(c);
    if (cb) b.addEventListener("click", cb);
    return b;
  }

  function teken() {
    bord.innerHTML = "";
    var fund = document.createElement("div");
    fund.style.cssText = "display:flex;gap:8px;justify-content:center;";
    for (var k = 0; k < 4; k++) {
      var f = document.createElement("div");
      f.style.cssText = "width:78px;height:42px;border:2px dashed #c4cde0;border-radius:8px;display:flex;" +
        "align-items:center;justify-content:center;font-size:.8rem;color:#5b6478;";
      f.textContent = fundamenten[k] ? WAARDE[fundamenten[k]] + " " + KLEUR[k].slice(0, 3) : "-";
      fund.appendChild(f);
    }
    bord.appendChild(fund);
    var fase = document.createElement("div");
    fase.style.cssText = "display:flex;gap:8px;justify-content:center;";
    var st = document.createElement("button");
    st.type = "button"; st.className = "knopje klein";
    st.textContent = voorraad.length ? "Stapel (" + voorraad.length + ")" : "Hergebruik";
    st.addEventListener("click", klikVoorraad);
    fase.appendChild(st);
    if (afleg.length) fase.appendChild(kaartKnop(afleg[afleg.length - 1], klikAfleg));
    bord.appendChild(fase);
    var veld = document.createElement("div");
    veld.style.cssText = "display:flex;gap:8px;justify-content:center;align-items:flex-start;";
    for (var ci = 0; ci < KOLOMMEN; ci++) {
      var kol = document.createElement("div");
      kol.style.cssText = "display:flex;flex-direction:column;gap:4px;min-height:60px;min-width:78px;";
      if (!kolommen[ci].length) {
        var leegVak = document.createElement("div");
        leegVak.style.cssText = "width:78px;height:40px;border:2px dashed #c4cde0;border-radius:8px;";
        kol.appendChild(leegVak);
      }
      (function (cc) {
        for (var t = 0; t < kolommen[cc].length; t++) {
          var top = t === kolommen[cc].length - 1;
          var cb = top ? function () { klikKolom(cc); } : null;
          kol.appendChild(kaartKnop(kolommen[cc][t], cb, !top));
        }
      })(ci);
      veld.appendChild(kol);
    }
    bord.appendChild(veld);
    klad.textContent = "Klik een kaart: naar het fundament of op een kaart één hoger leggen. Zetten: " + zetten;
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();


