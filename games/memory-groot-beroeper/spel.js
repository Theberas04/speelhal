// Memory groot: beroeper -- groter bord met meer beroepen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var PAREN = ["🍞", "🔨", "🩺", "✈️", "🚓", "🚒", "🍳", "📚", "🚜", "💈", "📮", "🦷"];
  var KOL = 4, DONKER = false;
  var kader = document.createElement("div");
  kader.style.cssText = "display:flex;flex-direction:column;gap:12px;align-items:center;max-width:560px;width:100%";
  vlak.appendChild(kader);
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);
  var rooster, kaarten, eerste, tweede, open, flips, klaar, start, bezig, timers;
  function schud(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  function nieuw() {
    timers = []; for (var z = 0; z < 40; z++) clearTimeout(z);
    var kaartLijst = [];
    PAREN.forEach(function (s) { kaartLijst.push(s); kaartLijst.push(s); });
    kaarten = schud(kaartLijst);
    open = kaarten.map(function () { return false; });
    eerste = null; tweede = null; flips = 0; klaar = false; start = Date.now(); bezig = false;
    kader.innerHTML = ""; klad.textContent = ""; Speelhal.bezig(0);
    rooster = document.createElement("div");
    rooster.style.cssText = "display:grid;grid-template-columns:repeat(" + KOL + ",1fr);gap:8px;width:min(100%,420px)";
    kader.appendChild(rooster);
    teken();
    if (DONKER) {
      klad.textContent = "Kijk goed...";
      for (var i = 0; i < kaarten.length; i++) open[i] = true;
      teken();
      timers.push(setTimeout(function () { open = kaarten.map(function () { return false; }); klad.textContent = "Zoek de paren!"; teken(); }, 1600));
    } else { klad.textContent = "Zoek de paren!"; }
  }
  function teken() {
    rooster.innerHTML = "";
    kaarten.forEach(function (s, i) {
      var b = document.createElement("button"); b.className = "knopje klein";
      b.style.cssText += ";aspect-ratio:1;font-size:1.7rem;" + (open[i] ? "background:#fff;" : "background:#eef1f9;");
      b.textContent = open[i] ? s : "?";
      b.addEventListener("click", function () { draai(i); });
      rooster.appendChild(b);
    });
    klad.textContent = klad.textContent.split(" -- ")[0] + " -- zetten: " + flips;
  }
  function draai(i) {
    if (klaar || bezig || open[i]) return;
    if (eerste === i) return;
    open[i] = true; flips++; Speelhal.bezig(flips); teken();
    if (eerste === null) { eerste = i; return; }
    var a = eerste; eerste = null; bezig = true;
    if (kaarten[a] === kaarten[i]) {
      bezig = false;
      if (open.filter(Boolean).length === kaarten.length) einde(true);
    } else {
      var b2 = i;
      timers.push(setTimeout(function () { open[a] = false; open[b2] = false; bezig = false; teken(); }, 900));
    }
  }
  function einde(gewonnen) {
    klaar = true;
    klad.textContent = "Klaar in " + flips + " zetten.";
    Speelhal.klaar({ score: flips, tijdMs: Date.now() - start, zetten: flips, gewonnen: gewonnen, detail: "alle paren in " + flips + " zetten" });
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();