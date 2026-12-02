// Anagrammen: zet de gehusselde letters weer goed.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = ["FIETSEN", "SKATEBOARD", "STOEPKRIJT", "TOUWJE", "KNIKKER", "VOETBAL", "BASKETBAL", "WIPWAP", "WANDELEN", "SPEELTUIN", "SCHOMMEL", "GLIJBAAN", "ZANDBANK", "BALLON", "TIKKERTJE", "VERSTOPPERTJE", "SPRINGTOUW", "TRAMPOLINE", "KRIJT", "STEP", "ROLSKATE", "HINKELEN"];
  var kop = document.createElement("p"); kop.className = "klad";
  var bouw = document.createElement("div"); bouw.className = "grid"; bouw.style.justifyContent = "center";
  var bord = document.createElement("div"); bord.className = "grid"; bord.style.justifyContent = "center"; bord.style.marginTop = ".7rem";
  var wis = document.createElement("button"); wis.type = "button"; wis.className = "knopje klein"; wis.textContent = "Wis";
  vlak.appendChild(kop); vlak.appendChild(bouw); vlak.appendChild(bord);
  var extra = document.createElement("div"); extra.style.textAlign = "center"; extra.style.marginTop = ".6rem"; extra.appendChild(wis); vlak.appendChild(extra);
  var lijst, index, score, begin, klaar, letters, tray;
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function nieuw() {
    lijst = shuffle(WOORDEN).slice(0, 8);
    index = 0; score = 0; begin = Date.now(); klaar = false;
    Speelhal.bezig(0); toon();
  }
  function toon() { if (index >= lijst.length) return eindig(); letters = shuffle(lijst[index].split("")); tray = []; teken(); }
  function teken() {
    var doel = lijst[index];
    bouw.style.gridTemplateColumns = "repeat(" + doel.length + ", 44px)";
    bord.style.gridTemplateColumns = "repeat(" + Math.min(6, doel.length) + ", 44px)";
    bouw.innerHTML = ""; bord.innerHTML = "";
    var gebruikt = {}; tray.forEach(function (ix) { gebruikt[ix] = true; });
    for (var s = 0; s < doel.length; s++) {
      var slot = document.createElement("button"); slot.type = "button"; slot.className = "knopje"; slot.style.fontWeight = "700";
      slot.textContent = tray[s] !== undefined ? letters[tray[s]] : "";
      (function (pos) { slot.addEventListener("click", function () { if (klaar) return; if (tray.length > pos) { tray.splice(pos, 1); teken(); } }); })(s);
      bouw.appendChild(slot);
    }
    letters.forEach(function (ch, i) {
      if (gebruikt[i]) return;
      var b = document.createElement("button"); b.type = "button"; b.className = "knopje"; b.style.fontWeight = "700"; b.textContent = ch;
      b.addEventListener("click", function () {
        if (klaar) return;
        if (tray.length < doel.length) { tray.push(i); teken(); controleer(); }
      });
      bord.appendChild(b);
    });
    kop.textContent = "Woord " + (index + 1) + " van " + lijst.length + "  -  maak het woord uit het thema.";
  }
  function controleer() {
    if (tray.map(function (ix) { return letters[ix]; }).join("") !== lijst[index]) return;
    score += lijst[index].length * 5; Speelhal.bezig(score); index++;
    setTimeout(function () { if (!klaar) toon(); }, 250);
  }
  function eindig() { klaar = true; Speelhal.klaar({ score: score, tijdMs: Date.now() - begin, gewonnen: true, detail: "alle woorden geraden" }); }
  wis.addEventListener("click", function () { if (klaar) return; tray = []; teken(); });
  window.spelOpnieuw = nieuw;
  nieuw();
})();
