// Patience: piramide - haal paren weg die samen dertien zijn.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WAARDE = ["", "aas", "2", "3", "4", "5", "6", "7", "8", "9", "10", "boer", "vrouw", "heer"];
  var KLEUR = ["harten", "ruiten", "klaveren", "schoppen"];
  var rijen, voorraad, afleg, keuze, begin, klaarVlag, zetten;
  var klad = document.createElement("p"); klad.className = "klad";
  var bord = document.createElement("div");
  bord.style.cssText = "display:flex;flex-direction:column;gap:10px;align-items:center;";
  var melding = document.createElement("p"); melding.className = "klad";
  vlak.appendChild(klad); vlak.appendChild(bord); vlak.appendChild(melding);

  function rood(c) { return c.k === 0 || c.k === 1; }
  function naam(c) { return WAARDE[c.w] + " " + KLEUR[c.k].slice(0, 3); }
  function schud(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  function nieuw() {
    var dek = [];
    for (var k = 0; k < 4; k++) for (var w = 1; w <= 13; w++) dek.push({ k: k, w: w });
    schud(dek);
    rijen = [];
    for (var r = 0; r < 7; r++) { rijen.push([]); for (var p = 0; p <= r; p++) rijen[r].push(dek.pop()); }
    voorraad = dek; afleg = []; keuze = null;
    begin = Date.now(); klaarVlag = false; zetten = 0;
    Speelhal.bezig(0);
    teken();
  }

  function vrij(r, p) {
    if (r >= 6) return true;
    return !rijen[r + 1][p] && !rijen[r + 1][p + 1];
  }

  function leeg() { for (var r = 0; r < 7; r++) for (var p = 0; p <= r; p++) if (rijen[r][p]) return false; return true; }

  function zelfde(a, b) { return a && b && a.soort === b.soort && a.r === b.r && a.p === b.p; }

  function klikPyr(r, p) {
    if (klaarVlag || !rijen[r][p] || !vrij(r, p)) return;
    var kaart = rijen[r][p];
    if (!keuze) {
      if (kaart.w === 13) { rijen[r][p] = null; naWeg(); return; }
      keuze = { soort: "pyr", r: r, p: p, w: kaart.w }; teken(); return;
    }
    if (zelfde(keuze, { soort: "pyr", r: r, p: p })) { keuze = null; teken(); return; }
    if (keuze.w + kaart.w === 13) { rijen[r][p] = null; keuze = null; naWeg(); return; }
    if (kaart.w === 13) { rijen[r][p] = null; keuze = null; naWeg(); return; }
    keuze = { soort: "pyr", r: r, p: p, w: kaart.w }; teken();
  }

  function klikVoorraad() {
    if (klaarVlag) return;
    if (voorraad.length) { afleg.push(voorraad.pop()); keuze = null; teken(); }
  }

  function klikWaste() {
    if (klaarVlag || !afleg.length) return;
    var kaart = afleg[afleg.length - 1];
    if (kaart.w === 13) { afleg.pop(); naWeg(); return; }
    if (keuze && keuze.soort === "waste") { keuze = null; teken(); return; }
    if (keuze && keuze.w && keuze.w + kaart.w === 13) { afleg.pop(); keuze = null; naWeg(); return; }
    keuze = { soort: "waste", w: kaart.w }; teken();
  }

  function naWeg() {
    zetten++; Speelhal.bezig(zetten); teken();
    if (leeg()) { klaarVlag = true; Speelhal.klaar({ score: zetten, tijdMs: Date.now() - begin, zetten: zetten, gewonnen: true, detail: "piramide leeg" }); }
  }

  function kaartVak(kaart, r, p) {
    var b = document.createElement("button");
    b.type = "button";
    var gekozen = keuze && ((keuze.soort === "pyr" && keuze.r === r && keuze.p === p));
    b.style.cssText = "min-width:62px;height:34px;font-size:.74rem;border:1px solid #e6e8f0;border-radius:6px;" +
      "background:" + (gekozen ? "#dbe6ff" : "#fff") + ";color:" + (rood(kaart) ? "#c0272d" : "#1b1f2a") + ";" +
      (vrij(r, p) ? "" : "opacity:.45;");
    b.textContent = naam(kaart);
    b.addEventListener("click", function () { klikPyr(r, p); });
    return b;
  }

  function teken() {
    bord.innerHTML = "";
    for (var r = 0; r < 7; r++) {
      var rij = document.createElement("div");
      rij.style.cssText = "display:flex;gap:6px;justify-content:center;";
      var leegVak = document.createElement("div");
      leegVak.style.cssText = "width:" + ((6 - r) * 34) + "px;";
      rij.appendChild(leegVak);
      for (var p = 0; p <= r; p++) {
        if (rijen[r][p]) rij.appendChild(kaartVak(rijen[r][p], r, p));
        else { var g = document.createElement("div"); g.style.cssText = "min-width:62px;height:34px;"; rij.appendChild(g); }
      }
      bord.appendChild(rij);
    }
    var fase = document.createElement("div");
    fase.style.cssText = "display:flex;gap:8px;justify-content:center;align-items:center;margin-top:6px;";
    var st = document.createElement("button");
    st.type = "button"; st.className = "knopje klein";
    st.textContent = voorraad.length ? "Stapel (" + voorraad.length + ")" : "Stapel leeg";
    st.addEventListener("click", klikVoorraad);
    fase.appendChild(st);
    if (afleg.length) {
      var w = document.createElement("button");
      w.type = "button"; w.className = "knopje klein";
      var gekozen2 = keuze && keuze.soort === "waste";
      w.style.cssText = "background:" + (gekozen2 ? "#dbe6ff" : "#fff") + ";";
      w.textContent = naam(afleg[afleg.length - 1]);
      w.addEventListener("click", klikWaste);
      fase.appendChild(w);
    }
    bord.appendChild(fase);
    klad.textContent = "Kies twee vrije kaarten die samen 13 zijn (heer alleen). De stapel geeft één kaart.";
    melding.textContent = "Weggehaald: " + zetten + " keer - dek: " + voorraad.length + " kaarten.";
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
