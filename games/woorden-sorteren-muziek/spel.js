// Woorden sorteren: muziek. Sleep de woorden naar de juiste groep.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var ITEMS = [
    ["gitaar", "Instrument"], ["viool", "Instrument"], ["trompet", "Instrument"],
    ["fluit", "Instrument"], ["piano", "Instrument"], ["drum", "Instrument"],
    ["akkoord", "Muziekterm"], ["refrein", "Muziekterm"], ["couplet", "Muziekterm"],
    ["melodie", "Muziekterm"], ["ritme", "Muziekterm"], ["maat", "Muziekterm"]
  ];
  var GROEPEN = ["Instrument", "Muziekterm"];
  var kop = document.createElement("p"); kop.className = "klad"; vlak.appendChild(kop);
  var woordrij = document.createElement("div");
  woordrij.style.cssText = "display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin:.5rem 0";
  vlak.appendChild(woordrij);
  var bakken = document.createElement("div");
  bakken.style.cssText = "display:flex;gap:12px;flex-wrap:wrap;justify-content:center";
  vlak.appendChild(bakken);
  var meld = document.createElement("p"); meld.className = "klad"; meld.style.minHeight = "1.2em";
  vlak.appendChild(meld);

  var woorden = [], gekozen = -1, geplaatst = [], klaar = false, start = Date.now(), klokLoop;
  function schud(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function teken() {
    var s = Math.round((Date.now() - start) / 1000);
    kop.textContent = "Tijd " + s + " s -- tik een woord en dan de juiste groep.";
    woordrij.innerHTML = "";
    woorden.forEach(function (w, i) {
      if (geplaatst[i]) return;
      var kn = document.createElement("button");
      kn.type = "button"; kn.className = "knopje klein";
      kn.style.cssText = "min-height:52px;font-size:1rem;" + (gekozen === i ? "background:#2563eb;color:#fff;" : "");
      kn.textContent = w[0];
      kn.addEventListener("click", function () { gekozen = i; teken(); });
      woordrij.appendChild(kn);
    });
    bakken.innerHTML = "";
    GROEPEN.forEach(function (g) {
      var kol = document.createElement("div");
      kol.style.cssText = "min-width:130px;min-height:90px;border:2px dashed #c9cdd6;border-radius:12px;padding:.5rem;text-align:center";
      var titel = document.createElement("div");
      titel.style.cssText = "font:700 1rem system-ui;margin-bottom:.4rem";
      titel.textContent = g;
      kol.appendChild(titel);
      woorden.forEach(function (w, i) {
        if (geplaatst[i] === g) {
          var chip = document.createElement("span");
          chip.style.cssText = "display:inline-block;margin:2px;padding:2px 8px;border-radius:8px;background:#d8f3e2;color:#0f9d58;font-size:.9rem";
          chip.textContent = w[0];
          kol.appendChild(chip);
        }
      });
      kol.addEventListener("click", function () { kies(g); });
      bakken.appendChild(kol);
    });
  }
  function kies(g) {
    if (klaar) return;
    if (gekozen < 0) { meld.textContent = "Tik eerst een woord aan."; return; }
    if (woorden[gekozen][1] === g) {
      geplaatst[gekozen] = g; gekozen = -1; meld.textContent = "";
      if (geplaatst.every(function (x) { return !!x; })) einde();
    } else {
      meld.textContent = "Dat hoort niet bij " + g + "."; meld.style.color = "#c0272d";
      gekozen = -1;
    }
    teken();
  }
  function einde() {
    klaar = true; clearInterval(klokLoop);
    var ms = Date.now() - start;
    kop.textContent = "Alles gesorteerd in " + Math.round(ms / 1000) + " s!";
    Speelhal.klaar({ score: Math.round(ms / 1000), tijdMs: ms, zetten: woorden.length, gewonnen: true,
      detail: woorden.length + " woorden in " + Math.round(ms / 1000) + " s" });
  }
  function nieuw() {
    woorden = schud(ITEMS.slice()); gekozen = -1;
    geplaatst = woorden.map(function () { return ""; });
    klaar = false; start = Date.now(); meld.textContent = "";
    Speelhal.bezig(0); teken();
    clearInterval(klokLoop); klokLoop = setInterval(function () { if (!klaar) teken(); }, 1000);
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
