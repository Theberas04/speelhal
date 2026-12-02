// Patroon voortzetten: welke tegel komt er na?
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var RONDES = [{"reeks": ["#2563eb", "#e05a7a", "#2563eb", "#e05a7a", "#2563eb"], "juist": "#e05a7a", "fout": ["#2563eb", "#0f9d58"]}, {"reeks": ["#2563eb", "#0f9d58", "#d97706", "#2563eb", "#0f9d58"], "juist": "#d97706", "fout": ["#2563eb", "#7c3aed"]}, {"reeks": ["#e05a7a", "#e05a7a", "#2563eb", "#2563eb", "#e05a7a"], "juist": "#e05a7a", "fout": ["#2563eb", "#0f9d58"]}, {"reeks": ["#e05a7a", "#2563eb", "#2563eb", "#e05a7a", "#2563eb"], "juist": "#2563eb", "fout": ["#e05a7a", "#0f9d58"]}, {"reeks": ["#e05a7a", "#0f9d58", "#2563eb", "#e05a7a", "#0f9d58"], "juist": "#2563eb", "fout": ["#e05a7a", "#0f9d58"]}, {"reeks": ["#7c3aed", "#d97706", "#0e7490", "#7c3aed", "#d97706"], "juist": "#0e7490", "fout": ["#7c3aed", "#d97706"]}];
  var nr = 0, goed = 0, klaar = false, bezig = false, begin = Date.now();
  var vraag = document.createElement("p"); vraag.style.cssText = "font-size:1.05rem;text-align:center;";
  var reeks = document.createElement("div"); reeks.style.cssText = "display:flex;gap:8px;justify-content:center;flex-wrap:wrap;";
  var bord = document.createElement("div"); bord.style.cssText = "display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:10px;";
  var melding = document.createElement("p"); melding.className = "klad";
  vlak.appendChild(vraag); vlak.appendChild(reeks); vlak.appendChild(bord); vlak.appendChild(melding);

  function tegel(kleur, maat) {
    var d = document.createElement("div");
    var m = maat || 46;
    d.style.cssText = "width:" + m + "px;height:" + m + "px;border-radius:10px;background:" + kleur + ";border:1px solid #e6e8f0;";
    return d;
  }
  function start() {
    var r = RONDES[nr];
    vraag.textContent = "Welke tegel komt er na?";
    reeks.innerHTML = "";
    r.reeks.forEach(function (k) { reeks.appendChild(tegel(k)); });
    var opties = [r.juist].concat(r.fout).sort(function () { return Math.random() - 0.5; });
    bord.innerHTML = "";
    opties.forEach(function (k) {
      var b = document.createElement("button"); b.type = "button"; b.className = "knopje";
      b.style.cssText = "aspect-ratio:auto;padding:6px;border-radius:12px;";
      b.appendChild(tegel(k, 54));
      b.addEventListener("click", function () { antwoord(k, r.juist); });
      bord.appendChild(b);
    });
    melding.textContent = "";
  }
  function antwoord(g, juist) {
    if (klaar || bezig) return;
    bezig = true;
    if (g === juist) { goed++; melding.textContent = "Goed!"; } else { melding.textContent = "Helaas, het is een andere tegel."; }
    nr++; Speelhal.bezig(goed);
    setTimeout(function () { bezig = false; if (nr >= RONDES.length) { einde(); return; } start(); }, 700);
  }
  function einde() { klaar = true; Speelhal.klaar({ score: goed, tijdMs: Date.now() - begin, zetten: nr, gewonnen: goed >= 4, detail: goed + " van " + RONDES.length + " goed" }); }
  function nieuw() { nr = 0; goed = 0; klaar = false; bezig = false; begin = Date.now(); Speelhal.bezig(0); start(); }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
