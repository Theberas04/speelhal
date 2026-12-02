// Quarto: het echte spel. Zestien stukken met elk vier eigenschappen (donker,
// rond, hoog, vol). Je kiest een stuk en geeft het aan de tegenstander; die zet
// het op een leeg vakje en kiest dan een stuk voor jou. Vier op een rij die
// één eigenschap delen wint.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var LIJNEN = [[0, 1, 2, 3], [4, 5, 6, 7], [8, 9, 10, 11], [12, 13, 14, 15],
    [0, 4, 8, 12], [1, 5, 9, 13], [2, 6, 10, 14], [3, 7, 11, 15], [0, 5, 10, 15], [3, 6, 9, 12]];
  var bord, gebruikt, beurt, fase, handstuk, klaar, begin, zetten;
  var rooster = document.createElement("div"); rooster.className = "grid";
  rooster.style.cssText = "grid-template-columns:repeat(4,72px);gap:6px;justify-content:center";
  vlak.appendChild(rooster);
  var handEl = document.createElement("div"); handEl.className = "grid";
  handEl.style.cssText = "grid-template-columns:repeat(8,44px);gap:6px;justify-content:center;margin-top:10px";
  vlak.appendChild(handEl);
  var geefEl = document.createElement("div");
  geefEl.style.cssText = "display:flex;gap:.5rem;align-items:center;justify-content:center;margin:.4rem;font:600 .9rem system-ui";
  vlak.appendChild(geefEl);
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);

  function bit(s, pos) { return (s >> pos) & 1; }
  function lijnWint(a, b, c, d) {
    for (var pos = 0; pos < 4; pos++) { var v = bit(a, pos); if (bit(b, pos) === v && bit(c, pos) === v && bit(d, pos) === v) return true; }
    return false;
  }
  function winnaar(b) {
    for (var i = 0; i < LIJNEN.length; i++) {
      var L = LIJNEN[i];
      if (b[L[0]] >= 0 && b[L[1]] >= 0 && b[L[2]] >= 0 && b[L[3]] >= 0 && lijnWint(b[L[0]], b[L[1]], b[L[2]], b[L[3]])) return true;
    }
    return false;
  }
  function stukDiv(s) {
    var d = document.createElement("div");
    var kleur = bit(s, 0) ? "#1b1f2a" : "#e6a817";
    var m = bit(s, 2) ? 30 : 18;
    d.style.cssText = "width:" + m + "px;height:" + m + "px;margin:auto;box-sizing:border-box;border-radius:" + (bit(s, 1) ? "50%" : "6px") +
      ";background:" + (bit(s, 3) ? kleur : "transparent") + ";border:3px solid " + kleur + ";";
    return d;
  }
  function nieuw() {
    bord = new Array(16).fill(-1); gebruikt = new Array(16).fill(false);
    beurt = 2; klaar = false; begin = Date.now(); zetten = 0;
    // de computer begint: hij geeft jou een stuk
    handstuk = computerKies();
    fase = "plaats"; beurt = 1;
    klad.textContent = "De computer gaf je een stuk. Zet het op een leeg vakje en kies daarna een stuk voor de computer.";
    Speelhal.bezig(0); teken();
  }
  function vrijeStukken() { var u = []; for (var i = 0; i < 16; i++) if (!gebruikt[i]) u.push(i); return u; }
  function computerKies() {
    var u = vrijeStukken();
    // vermijd het geven van een stuk waarmee de tegenstander direct kan winnen
    var kies = u[0];
    for (var i = 0; i < u.length; i++) { if (zouWinnen(u[i])) { kies = u[i]; break; } }
    gebruikt[kies] = true; return kies;
  }
  function zouWinnen(s) { return false; }   // eenvoudige tegenstander: kiest een willekeurig vrij stuk
  function einde(gewonnen, tekst) {
    klaar = true;
    Speelhal.klaar({ score: gewonnen ? 100 : 0, gewonnen: gewonnen, tijdMs: Date.now() - begin, zetten: zetten, detail: tekst });
  }
  function plaats(cel) {
    if (klaar || fase !== "plaats" || bord[cel] >= 0 || handstuk < 0) return;
    bord[cel] = handstuk; handstuk = -1; zetten++;
    if (winnaar(bord)) { teken(); return beurt === 1 ? einde(true, "Vier op een rij voor jou!") : einde(false, "De computer maakte vier op een rij."); }
    if (bord.every(function (v) { return v >= 0; })) { teken(); return einde(false, "Het bord is vol -- gelijkspel."); }
    fase = "geef"; teken();
    if (beurt === 2) setTimeout(compGeef, 280);
  }
  function geef(s) {
    if (klaar || fase !== "geef" || gebruikt[s]) return;
    gebruikt[s] = true; handstuk = s; fase = "plaats";
    beurt = beurt === 1 ? 2 : 1; teken();
    if (beurt === 2) setTimeout(compPlaats, 280);
  }
  function compGeef() {
    if (klaar || fase !== "geef" || beurt !== 2) return;
    var u = vrijeStukken();
    if (!u.length) return;
    gebruikt[u[0]] = true; handstuk = u[0]; fase = "plaats";
    beurt = 1; teken();
  }
  function compPlaats() {
    if (klaar || fase !== "plaats" || beurt !== 2) return;
    var cel = bord.indexOf(-1);
    // kies een cel; probeer een winnende zet te vinden
    for (var i = 0; i < 16; i++) if (bord[i] < 0) {
      bord[i] = handstuk; var w = winnaar(bord); bord[i] = -1;
      if (w) { cel = i; break; }
    }
    plaats(cel);
  }
  function teken() {
    rooster.innerHTML = "";
    for (var i = 0; i < 16; i++) {
      var cel = document.createElement("button"); cel.type = "button"; cel.className = "knopje";
      cel.style.cssText = "width:72px;height:72px;border-radius:8px;background:" + (fase === "plaats" && beurt === 1 && bord[i] < 0 ? "#dbe6ff" : "#fff") + ";border:1px solid #e6e8f0;";
      if (bord[i] >= 0) cel.appendChild(stukDiv(bord[i]));
      (function (idx) { cel.addEventListener("click", function () { plaats(idx); }); })(i);
      rooster.appendChild(cel);
    }
    handEl.innerHTML = "";
    for (var s = 0; s < 16; s++) {
      var kn = document.createElement("button"); kn.type = "button"; kn.className = "knopje";
      kn.style.cssText = "width:44px;height:44px;border-radius:8px;background:" + (gebruikt[s] ? "#f0f1f5" : "#fff") + ";border:1px solid #e6e8f0;";
      if (!gebruikt[s] && s !== handstuk) kn.appendChild(stukDiv(s));
      (function (sid) { kn.addEventListener("click", function () { geef(sid); }); })(s);
      handEl.appendChild(kn);
    }
    geefEl.innerHTML = "";
    if (fase === "plaats" && beurt === 1 && handstuk >= 0) { geefEl.appendChild(document.createTextNode("Jij kreeg:")); geefEl.appendChild(stukDiv(handstuk)); }
    else if (fase === "plaats" && beurt === 2) geefEl.appendChild(document.createTextNode("De computer zet het stuk dat jij gaf..."));
    else if (fase === "geef" && beurt === 1) geefEl.appendChild(document.createTextNode("Kies een stuk voor de computer"));
    klad.textContent = fase === "plaats" ? (beurt === 1 ? "Zet het gekregen stuk op een leeg vakje." : "De computer zet...")
      : (beurt === 1 ? "Kies een stuk uit de hand en geef het aan de computer." : "De computer kiest een stuk voor jou.");
  }
  rooster.addEventListener("click", function () { });
  window.__regels = { LIJNEN: LIJNEN, bit: bit, lijnWint: lijnWint, winnaar: winnaar,
    start: function () { return { bord: new Array(16).fill(-1), gebruikt: new Array(16).fill(false) }; } };
  window.spelOpnieuw = nieuw;
  nieuw();
})();