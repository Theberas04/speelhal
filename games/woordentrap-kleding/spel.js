// Woordentrap: kleding -- maak woorden die steeds een letter langer worden.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var POOL = ["rok", "das", "sok", "pet", "muts", "vest", "riem", "hemd", "jurk", "trui", "broek", "sjaal",
    "laars", "rokje", "kleed", "sokken", "badpak", "pyjama", "mantel", "laarzen"];
  var LENGTES = [3, 4, 5, 6, 7];
  var kader = document.createElement("div");
  kader.style.cssText = "display:flex;flex-direction:column;gap:12px;align-items:center;max-width:560px;width:100%";
  vlak.appendChild(kader);
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);
  var trapEl, poolEl, geplaatst, score, klaar, start, fouten;
  function schud(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  function nieuw() {
    geplaatst = LENGTES.map(function () { return null; }); score = 0; klaar = false; start = Date.now(); fouten = 0;
    kader.innerHTML = ""; klad.textContent = ""; Speelhal.bezig(0);
    trapEl = document.createElement("div"); trapEl.style.cssText = "display:grid;gap:6px;width:100%";
    poolEl = document.createElement("div"); poolEl.style.cssText = "display:flex;gap:8px;flex-wrap:wrap;justify-content:center";
    kader.appendChild(trapEl); kader.appendChild(poolEl);
    LENGTES.forEach(function (n, i) {
      var rij = document.createElement("div");
      rij.style.cssText = "display:flex;align-items:center;gap:10px;font:600 1.05rem system-ui";
      var label = document.createElement("span"); label.textContent = n + " letters"; label.style.cssText = "width:6rem;color:#6b7280";
      var vak = document.createElement("span"); vak.id = "trap-" + i;
      vak.style.cssText = "flex:1;min-height:2.4rem;border:1px dashed #b9bdcb;border-radius:8px;display:flex;align-items:center;padding:0 .6rem;text-transform:capitalize";
      rij.appendChild(label); rij.appendChild(vak); trapEl.appendChild(rij);
    });
    schud(POOL).forEach(function (w) {
      var b = document.createElement("button"); b.className = "knopje klein"; b.textContent = w;
      b.style.cssText += ";min-height:2.6rem;font-size:1rem;text-transform:capitalize";
      b.addEventListener("click", function () { kies(w, b); });
      poolEl.appendChild(b);
    });
    klad.textContent = "Kies woorden van 3, 4, 5, 6 en 7 letters, van kort naar lang.";
  }
  function kies(w, b) {
    if (klaar || b.disabled) return;
    var i = geplaatst.indexOf(null);
    if (i < 0) return;
    if (w.length === LENGTES[i]) {
      geplaatst[i] = w; b.disabled = true; b.style.opacity = ".4";
      document.getElementById("trap-" + i).textContent = w;
      score += 10; Speelhal.bezig(score); klad.textContent = "Goed!";
      if (geplaatst.indexOf(null) < 0) einde();
    } else {
      fouten++; klad.textContent = "Nee, nu moet er een woord van " + LENGTES[i] + " letters komen.";
    }
  }
  function einde() {
    klaar = true; klad.textContent = "De trap staat!";
    Speelhal.klaar({ score: score, tijdMs: Date.now() - start, zetten: LENGTES.length + fouten, gewonnen: true,
      detail: "trap vol met " + fouten + " foute keuzes" });
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();