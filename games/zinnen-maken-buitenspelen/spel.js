// Zinnen maken: zet de woorden in de goede volgorde.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var ZINNEN = ["Wij spelen buiten op het plein", "Ik spring op de trampoline", "De kinderen zitten op de schommel", "Wij fietsen naar de speeltuin", "Hij gooit de bal over het hek"];
  var kop = document.createElement("p"); kop.className = "klad";
  var bouw = document.createElement("div"); bouw.style.cssText = "display:flex;flex-wrap:wrap;gap:.4rem;justify-content:center;min-height:44px;";
  var bank = document.createElement("div"); bank.style.cssText = "display:flex;flex-wrap:wrap;gap:.4rem;justify-content:center;margin-top:.8rem;";
  var wis = document.createElement("button"); wis.type = "button"; wis.className = "knopje klein"; wis.textContent = "Wis";
  vlak.appendChild(kop); vlak.appendChild(bouw); vlak.appendChild(bank);
  var extra = document.createElement("div"); extra.style.cssText = "text-align:center;margin-top:.6rem;"; extra.appendChild(wis); vlak.appendChild(extra);
  var zin, woorden, tray, index, score, begin, klaar;
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function nieuw() { index = 0; score = 0; begin = Date.now(); klaar = false; Speelhal.bezig(0); laad(); }
  function laad() { if (index >= ZINNEN.length) return eindig(); zin = ZINNEN[index]; woorden = zin.split(" "); tray = []; teken(); }
  function teken() {
    kop.textContent = "Zin " + (index + 1) + " van " + ZINNEN.length + "  -  tik de woorden in de goede volgorde.";
    bouw.innerHTML = ""; bank.innerHTML = "";
    tray.forEach(function (ix) {
      var b = document.createElement("button"); b.type = "button"; b.className = "knopje klein"; b.textContent = woorden[ix]; b.style.fontWeight = "700";
      b.addEventListener("click", function () { if (klaar) return; tray.splice(tray.indexOf(ix), 1); teken(); });
      bouw.appendChild(b);
    });
    var gebruikt = {}; tray.forEach(function (ix) { gebruikt[ix] = true; });
    shuffle(woorden.map(function (w, i) { return i; })).forEach(function (i) {
      if (gebruikt[i]) return;
      var b = document.createElement("button"); b.type = "button"; b.className = "knopje klein"; b.textContent = woorden[i];
      b.addEventListener("click", function () { if (klaar) return; tray.push(i); teken(); controleer(); });
      bank.appendChild(b);
    });
  }
  function controleer() {
    if (tray.length !== woorden.length) return;
    if (tray.map(function (i) { return woorden[i]; }).join(" ") === zin) { score += 20; Speelhal.bezig(score); index++; setTimeout(function () { if (!klaar) laad(); }, 350); }
  }
  function eindig() { klaar = true; Speelhal.klaar({ score: score, tijdMs: Date.now() - begin, gewonnen: true, detail: "alle zinnen gemaakt" }); }
  wis.addEventListener("click", function () { if (klaar) return; tray = []; teken(); });
  window.spelOpnieuw = nieuw;
  nieuw();
})();
