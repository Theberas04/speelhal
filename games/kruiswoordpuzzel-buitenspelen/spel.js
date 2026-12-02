// Kruiswoordpuzzel: vul de woorden in het rooster.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var PLA = [["VOETBAL", 9, 4, "H"], ["KNIKKER", 4, 6, "V"], ["FIETSEN", 5, 0, "H"], ["BALLON", 9, 8, "V"], ["TOUWJE", 0, 2, "V"], ["KRIJT", 4, 6, "H"], ["STEP", 0, 1, "H"]];
  var CLUES = {"VOETBAL": "Bal waar je tegen schopt.", "KNIKKER": "Klein rond balletje.", "BALLON": "Blaas je op.", "TOUWJE": "Om mee te springen.", "KRIJT": "Om op straat te tekenen.", "FIETSEN": "Rijden op twee wielen.", "STEP": "Rijden met je voet."};
  var rijen = 0, kol = 0;
  PLA.forEach(function (p) { var w = p[0], r = p[1], c = p[2], d = p[3]; if (d === "H") { rijen = Math.max(rijen, r + 1); kol = Math.max(kol, c + w.length); } else { rijen = Math.max(rijen, r + w.length); kol = Math.max(kol, c + 1); } });
  var oplossing = {};
  PLA.forEach(function (p) { var w = p[0], r = p[1], c = p[2], d = p[3]; for (var i = 0; i < w.length; i++) { var rr = d === "H" ? r : r + i, cc = d === "H" ? c + i : c; oplossing[rr + "," + cc] = w.charAt(i); } });
  var nummers = {}, teller = 0;
  PLA.map(function (p) { return [p[1], p[2]]; }).sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; }).forEach(function (s) { var k = s[0] + "," + s[1]; if (!nummers[k]) { teller++; nummers[k] = teller; } });
  var kop = document.createElement("p"); kop.className = "klad"; kop.style.minHeight = "1.2em";
  var rooster = document.createElement("div"); rooster.className = "grid"; rooster.style.justifyContent = "center";
  var cluevak = document.createElement("div"); cluevak.className = "klad"; cluevak.style.maxWidth = "560px"; cluevak.style.marginTop = ".6rem";
  vlak.appendChild(kop); vlak.appendChild(rooster); vlak.appendChild(cluevak);
  var invoeren = {}, begin, klaar, totaal;
  function nieuw() { begin = Date.now(); klaar = false; invoeren = {}; totaal = 0; Speelhal.bezig(0); teken(); }
  function teken() {
    rooster.style.gridTemplateColumns = "repeat(" + kol + ", 34px)";
    rooster.innerHTML = ""; invoeren = {};
    for (var r = 0; r < rijen; r++) for (var c = 0; c < kol; c++) {
      var k = r + "," + c;
      if (!(k in oplossing)) { var blok = document.createElement("div"); blok.style.cssText = "width:34px;height:34px;background:transparent;"; rooster.appendChild(blok); continue; }
      var cel = document.createElement("div"); cel.style.cssText = "position:relative;width:34px;height:34px;";
      var num = nummers[k] ? "<span style='position:absolute;font-size:.55rem;top:0;left:2px;color:#6b7280;'>" + nummers[k] + "</span>" : "";
      var inp = document.createElement("input"); inp.maxLength = 1; inp.autocomplete = "off";
      inp.style.cssText = "width:34px;height:34px;text-align:center;text-transform:uppercase;font-weight:700;border:1px solid #e6e8f0;border-radius:5px;padding:0;";
      (function (key, veld) { veld.addEventListener("input", function () { veld.value = veld.value.toUpperCase(); controleer(); }); })(k, inp);
      cel.innerHTML = num; cel.appendChild(inp); rooster.appendChild(cel); invoeren[k] = inp;
    }
    kop.textContent = "Vul de woorden in. Groen is goed.";
    var over = "", neer = "";
    PLA.forEach(function (p) { var n = nummers[p[1] + "," + p[2]]; var regel = n + ". " + CLUES[p[0]] + " (" + p[0].length + ")"; if (p[3] === "H") over += regel + "   "; else neer += regel + "   "; });
    cluevak.innerHTML = "<b>Horizontaal:</b> " + over + "<br><b>Verticaal:</b> " + neer;
  }
  function controleer() {
    if (klaar) return;
    var goed = true, alles = true;
    for (var k in oplossing) {
      var v = invoeren[k];
      if (!v || v.value === "") { alles = false; continue; }
      if (v.value !== oplossing[k]) goed = false;
    }
    if (alles && goed) eindig();
  }
  function eindig() { klaar = true; Speelhal.klaar({ score: 100, tijdMs: Date.now() - begin, gewonnen: true, detail: "kruiswoordpuzzel opgelost" }); }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
