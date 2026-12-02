// Rekendoolhof: loop het doolhof af met de juiste sommen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var R = 5, K = 5;
  var pad, stap, goed, fout, klaar, begin;

  var kader = document.createElement("div");
  kader.style.cssText = "max-width:440px;width:100%;display:flex;flex-direction:column;gap:.7rem;align-items:center;";
  vlak.appendChild(kader);
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(" + K + ", 1fr)";
  rooster.style.width = "100%";
  rooster.style.gap = "4px";
  kader.appendChild(rooster);
  var som = document.createElement("p");
  som.style.cssText = "margin:0;font-size:1.6rem;font-weight:700;";
  kader.appendChild(som);
  var opties = document.createElement("div");
  opties.className = "grid"; opties.style.gridTemplateColumns = "repeat(4, 1fr)"; opties.style.width = "100%";
  kader.appendChild(opties);
  var tussen = document.createElement("p");
  tussen.className = "klad"; tussen.style.margin = "0"; tussen.style.minHeight = "1.2em";
  kader.appendChild(tussen);

  function schud(a){ for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;} return a; }
  function maakPad() {
    var x = 0, y = 0, p = [[0, 0]];
    while (x < K - 1 || y < R - 1) {
      var ga;
      if (x < K - 1 && y < R - 1) ga = Math.random() < 0.5 ? "r" : "o";
      else ga = x < K - 1 ? "r" : "o";
      if (ga === "r") x++; else y++;
      p.push([y, x]);
    }
    return p;
  }
  function randSom() {
    var a = 2 + Math.floor(Math.random() * 8);
    var b = 2 + Math.floor(Math.random() * 8);
    return { a: a, b: b, uit: a * b };
  }
  function teken() {
    rooster.innerHTML = "";
    var opPad = {};
    pad.forEach(function (c, i) { opPad[c[0] + "," + c[1]] = i; });
    for (var y = 0; y < R; y++) for (var x = 0; x < K; x++) {
      var d = document.createElement("div");
      var sleutel = y + "," + x;
      var op = opPad[sleutel] !== undefined;
      var hier = stap < pad.length && pad[stap][0] === y && pad[stap][1] === x;
      d.style.cssText = "aspect-ratio:1;border-radius:8px;display:grid;place-items:center;font-weight:700;" +
        "background:" + (op ? (hier ? "#2563eb" : "#eef1f9") : "#1b1f2a") + ";" +
        "color:" + (hier ? "#fff" : "#1b1f2a") + ";";
      if (hier) d.textContent = "jij";
      else if (op && pad[opPad[sleutel]] && opPad[sleutel] === pad.length - 1) d.textContent = "uit";
      rooster.appendChild(d);
    }
  }
  function nieuweSom() {
    var s = randSom();
    som.textContent = s.a + " × " + s.b + " = ?";
    var set = [s.uit];
    while (set.length < 4) {
      var k = s.uit + (Math.floor(Math.random() * 9) - 4);
      if (k > 0 && set.indexOf(k) < 0) set.push(k);
    }
    opties.innerHTML = "";
    schud(set).forEach(function (w) {
      var knop = document.createElement("button");
      knop.type = "button"; knop.className = "knopje klein"; knop.textContent = w;
      knop.style.cssText = "aspect-ratio:auto;padding:.6rem;min-height:46px;font-size:1.05rem;";
      knop.addEventListener("click", function () { kies(w, s.uit); });
      opties.appendChild(knop);
    });
  }
  function kies(w, juist) {
    if (klaar) return;
    if (w === juist) { goed++; stap++; Speelhal.bezig(goed); }
    else { fout++; tussen.textContent = "Fout, probeer opnieuw."; Speelhal.bezig(goed); }
    if (stap >= pad.length) return einde();
    teken(); nieuweSom();
  }
  function nieuw() {
    pad = maakPad(); stap = 0; goed = 0; fout = 0; klaar = false; begin = Date.now();
    tussen.textContent = "Antwoord goed om verder te lopen.";
    Speelhal.bezig(0); teken(); nieuweSom();
  }
  function einde() {
    klaar = true;
    som.textContent = "Bij de uitgang!";
    opties.innerHTML = "";
    tussen.textContent = goed + " goed en " + fout + " fout.";
    Speelhal.klaar({ score: goed * 10, tijdMs: Date.now() - begin, zetten: goed + fout, gewonnen: true, detail: "doolhof uit in " + (goed + fout) + " sommen" });
  }

  window.spelOpnieuw = nieuw; nieuw();
})();