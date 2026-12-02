// Woordladder: verander telkens een letter en kom bij het doelwoord.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var START = "STER";
  var EIND = "SPEL";
  var TOEGESTAAN = ["STER", "STEL", "STIL", "SPEL", "SPUL", "STOK", "STOP", "STAP", "STOM", "STEM"];
  var kop = document.createElement("p"); kop.className = "klad"; kop.style.minHeight = "1.2em";
  var woordvak = document.createElement("div"); woordvak.className = "grid"; woordvak.style.justifyContent = "center";
  var kbd = document.createElement("div"); kbd.className = "grid"; kbd.style.justifyContent = "center"; kbd.style.marginTop = ".6rem";
  vlak.appendChild(kop); vlak.appendChild(woordvak); vlak.appendChild(kbd);
  var huidig, stappen, begin, klaar, gekozenPos;
  function nieuw() { huidig = START; stappen = 0; begin = Date.now(); klaar = false; gekozenPos = 0; Speelhal.bezig(0); teken(); }
  function teken() {
    if (klaar) return;
    kop.textContent = "Doel: " + EIND + "  -  stappen: " + stappen + ". Kies een letter en verander hem.";
    woordvak.style.gridTemplateColumns = "repeat(" + huidig.length + ", 44px)";
    woordvak.innerHTML = "";
    for (var i = 0; i < huidig.length; i++) {
      var b = document.createElement("button"); b.type = "button"; b.className = "knopje"; b.style.fontWeight = "700"; b.style.fontSize = "1.2rem";
      b.textContent = huidig.charAt(i);
      if (i === gekozenPos) b.style.background = "#2563eb", b.style.color = "#fff";
      (function (pos) { b.addEventListener("click", function () { gekozenPos = pos; teken(); }); })(i);
      woordvak.appendChild(b);
    }
    kbd.style.gridTemplateColumns = "repeat(9, 36px)";
    kbd.innerHTML = "";
    for (var c = 65; c <= 90; c++) {
      var ch = String.fromCharCode(c);
      var kb = document.createElement("button"); kb.type = "button"; kb.className = "knopje"; kb.style.fontWeight = "700"; kb.style.fontSize = ".8rem";
      kb.textContent = ch;
      (function (letter) { kb.addEventListener("click", function () { wissel(letter); }); })(ch);
      kbd.appendChild(kb);
    }
  }
  function wissel(ch) {
    if (klaar || huidig.charAt(gekozenPos) === ch) return;
    var nieuwWoord = huidig.substring(0, gekozenPos) + ch + huidig.substring(gekozenPos + 1);
    if (TOEGESTAAN.indexOf(nieuwWoord) < 0) { kop.textContent = nieuwWoord + " is geen woord in deze ladder."; return; }
    huidig = nieuwWoord; stappen++; Speelhal.bezig(stappen);
    if (huidig === EIND) { klaar = true; Speelhal.klaar({ score: stappen, tijdMs: Date.now() - begin, zetten: stappen, gewonnen: true, detail: "in " + stappen + " stappen" }); return; }
    teken();
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
