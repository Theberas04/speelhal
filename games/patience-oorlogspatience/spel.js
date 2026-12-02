// Patience: ruim alle kaarten op naar de fundamenten.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var KLEUR = ["harten", "ruiten", "klaveren", "schoppen"];
  var WAARDE = ["", "aas", "2", "3", "4", "5", "6", "7", "8", "9", "10", "boer", "vrouw", "heer"];
  var P = {"kolommen": 10, "per": [10, 10, 10, 10, 8, 8, 8, 8, 8, 8], "open": [10, 10, 10, 10, 8, 8, 8, 8, 8, 8], "bouw": "vrij", "rij": true, "leegAlleenHeer": false, "trek": 1, "hergebruik": -1, "dekken": 2, "naam": "Patience: Oorlogspatience"};
  var kolommen, fund, voorraad, afleg, klaarVlag, zetten, begin, hergebruik, totaal;

  var klad = document.createElement("p"); klad.className = "klad";
  var bord = document.createElement("div");
  bord.style.cssText = "display:flex;flex-direction:column;gap:10px;align-items:center;";
  var melding = document.createElement("p"); melding.className = "klad";
  vlak.appendChild(klad); vlak.appendChild(bord); vlak.appendChild(melding);

  function rood(c) { return c.k === 0 || c.k === 1; }
  function naam(c) { return c.j ? "joker" : WAARDE[c.w] + " " + KLEUR[c.k].slice(0, 3); }

  function schud(dek) { for (var i = dek.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = dek[i]; dek[i] = dek[j]; dek[j] = t; } return dek; }

  function maakDek() {
    var dek = [];
    var d, k, w, j;
    for (d = 0; d < (P.dekken || 1); d++) for (k = 0; k < 4; k++) for (w = 1; w <= 13; w++) dek.push({ k: k, w: w, open: false });
    for (j = 0; j < (P.jokers || 0); j++) dek.push({ j: true, open: true });
    return schud(dek);
  }

  function nieuw() {
    var dek = maakDek();
    totaal = dek.length;
    kolommen = [];
    var c;
    for (c = 0; c < P.kolommen; c++) kolommen.push([]);
    for (c = 0; c < P.kolommen; c++) {
      var n = P.per[c] || 0;
      for (var r = 0; r < n && dek.length; r++) {
        var kaart = dek.pop();
        kaart.open = r >= n - (P.open[c] || 0);
        kolommen[c].push(kaart);
      }
    }
    voorraad = dek; afleg = []; fund = [0, 0, 0, 0];
    hergebruik = (P.hergebruik === undefined) ? -1 : P.hergebruik;
    zetten = 0; klaarVlag = false; begin = Date.now();
    Speelhal.bezig(0);
    teken();
  }

  function fundSum() { return fund[0] + fund[1] + fund[2] + fund[3]; }

  function naarFundament(kaart) {
    if (kaart.j) {
      for (var k = 0; k < 4; k++) if (fund[k] < (P.dekken || 1) * 13) { fund[k]++; return true; }
      return false;
    }
    var volgend = (fund[kaart.k] % 13) + 1;
    if (kaart.w === volgend) { fund[kaart.k]++; return true; }
    return false;
  }

  function pastOpKaart(onder, boven) {
    if (onder.j || boven.j) return false;
    if (onder.w !== boven.w - 1) return false;
    if (P.bouw === "kleur") return rood(onder) !== rood(boven);
    if (P.bouw === "soort") return onder.k === boven.k;
    return true;
  }

  function pastOpKolom(kaart, j) {
    var kol = kolommen[j];
    if (!kol.length) return !P.leegAlleenHeer || (kaart.w === 13 && !kaart.j);
    return pastOpKaart(kaart, kol[kol.length - 1]);
  }

  function klikKaart(ci, kj) {
    if (klaarVlag) return;
    var kol = kolommen[ci];
    var kaart = kol[kj];
    if (!kaart) return;
    if (!kaart.open) { if (kj === kol.length - 1) { kaart.open = true; zetten++; Speelhal.bezig(zetten); teken(); } return; }
    var run = kol.slice(kj);
    if (!P.rij && run.length > 1) return;
    var i;
    if (P.rij) for (i = 0; i + 1 < run.length; i++) if (!pastOpKaart(run[i + 1], run[i])) return;
    if (run.length === 1 && naarFundament(kaart)) { kol.pop(); naZet(); return; }
    for (var j = 0; j < P.kolommen; j++) {
      if (j === ci) continue;
      if (pastOpKolom(run[0], j)) { kol.splice(kj); for (var t = 0; t < run.length; t++) kolommen[j].push(run[t]); naZet(); return; }
    }
  }

  function klikVoorraad() {
    if (klaarVlag) return;
    if (voorraad.length) { for (var i = 0; i < (P.trek || 1) && voorraad.length; i++) { var c = voorraad.pop(); c.open = true; afleg.push(c); } }
    else if (afleg.length && hergebruik !== 0) {
      voorraad = afleg.reverse(); afleg = [];
      if (hergebruik > 0) hergebruik--;
    }
    zetten++; Speelhal.bezig(zetten); teken();
  }

  function klikAfleg() {
    if (klaarVlag || !afleg.length) return;
    var kaart = afleg[afleg.length - 1];
    if (naarFundament(kaart)) { afleg.pop(); naZet(); return; }
    for (var j = 0; j < P.kolommen; j++) {
      if (pastOpKolom(kaart, j)) { afleg.pop(); kolommen[j].push(kaart); naZet(); return; }
    }
  }

  function naZet() {
    for (var c = 0; c < P.kolommen; c++) { var kol = kolommen[c]; if (kol.length && !kol[kol.length - 1].open) kol[kol.length - 1].open = true; }
    zetten++; Speelhal.bezig(zetten); teken();
    if (fundSum() === totaal) { klaarVlag = true; Speelhal.klaar({ score: zetten, tijdMs: Date.now() - begin, zetten: zetten, gewonnen: true, detail: "alle kaarten op het fundament" }); }
  }

  function kaartKnop(c, cb) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "knopje klein";
    b.style.cssText = "min-width:70px;font-size:.8rem;padding:.25rem .35rem;background:#fff;color:" +
      (c.j ? "#7c3aed" : (rood(c) ? "#c0272d" : "#1b1f2a")) + ";";
    b.textContent = naam(c);
    if (cb) b.addEventListener("click", cb);
    return b;
  }

  function teken() {
    bord.innerHTML = "";
    var fundRij = document.createElement("div");
    fundRij.style.cssText = "display:flex;gap:8px;justify-content:center;";
    for (var k = 0; k < 4; k++) {
      var f = document.createElement("div");
      f.style.cssText = "width:74px;height:44px;border:2px dashed #c4cde0;border-radius:8px;display:flex;" +
        "align-items:center;justify-content:center;font-size:.78rem;color:#5b6478;";
      var top = fund[k] % 13; if (top === 0 && fund[k] > 0) top = 13;
      f.textContent = fund[k] ? WAARDE[top] + " " + KLEUR[k].slice(0, 3) : "-";
      fundRij.appendChild(f);
    }
    bord.appendChild(fundRij);

    var fase = document.createElement("div");
    fase.style.cssText = "display:flex;gap:8px;justify-content:center;align-items:center;";
    var st = document.createElement("button");
    st.type = "button"; st.className = "knopje klein";
    st.textContent = voorraad.length ? "Stapel (" + voorraad.length + ")" : (hergebruik === 0 ? "Stapel leeg" : "Hergebruik");
    st.addEventListener("click", klikVoorraad);
    fase.appendChild(st);
    if (afleg.length) fase.appendChild(kaartKnop(afleg[afleg.length - 1], klikAfleg));
    bord.appendChild(fase);

    var veld = document.createElement("div");
    veld.style.cssText = "display:flex;gap:8px;justify-content:center;align-items:flex-start;flex-wrap:wrap;";
    for (var ci = 0; ci < P.kolommen; ci++) {
      var kol = document.createElement("div");
      kol.style.cssText = "display:flex;flex-direction:column;gap:4px;min-height:56px;min-width:74px;";
      if (!kolommen[ci].length) {
        var leeg = document.createElement("div");
        leeg.style.cssText = "width:74px;height:40px;border:2px dashed #c4cde0;border-radius:8px;";
        kol.appendChild(leeg);
      }
      (function (cc) {
        for (var t = 0; t < kolommen[cc].length; t++) {
          var kaart = kolommen[cc][t];
          if (!kaart.open) {
            var rug = document.createElement("div");
            rug.style.cssText = "width:74px;height:34px;border-radius:8px;background:repeating-linear-gradient(45deg,#94a3b8,#94a3b8 4px,#c4cde0 4px,#c4cde0 8px);cursor:pointer;";
            (function (idx, kk) { rug.addEventListener("click", function () { klikKaart(idx, kk); }); })(cc, t);
            kol.appendChild(rug);
          } else {
            var cb = (function (idx, kk) { return function () { klikKaart(idx, kk); }; })(cc, t);
            kol.appendChild(kaartKnop(kaart, cb));
          }
        }
      })(ci);
      veld.appendChild(kol);
    }
    bord.appendChild(veld);
    klad.textContent = "Klik een kaart naar het fundament of op een kaart één hoger. Stapel: klik om te draaien. Zetten: " + zetten;
    melding.textContent = P.naam + " - kaarten op de fundamenten: " + fundSum() + " van " + totaal;
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
