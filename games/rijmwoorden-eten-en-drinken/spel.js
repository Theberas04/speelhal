// Rijmwoorden: tik twee woorden die op elkaar rijmen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var PAREN = [["kaas", "aas"], ["soep", "groep"], ["wijn", "fijn"], ["room", "boom"], ["noot", "groot"], ["peer", "zeer"]];
  var kaarten, eerste, score, klaar, begin, gen = 0;
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(3, minmax(0, 1fr))";
  rooster.style.gap = "8px";
  rooster.style.maxWidth = "380px";
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(rooster);
  vlak.appendChild(klad);

  function schud(a) {
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function nieuw() {
    gen++;
    kaarten = [];
    PAREN.forEach(function (p, i) {
      kaarten.push({ w: p[0], paar: i, weg: false });
      kaarten.push({ w: p[1], paar: i, weg: false });
    });
    schud(kaarten);
    eerste = null; score = 0; klaar = false; begin = Date.now();
    klad.textContent = "Tik twee woorden die rijmen. " + score + " van " + PAREN.length + " paren.";
    Speelhal.bezig(0);
    teken();
  }

  function klik(i) {
    var k = kaarten[i];
    if (klaar || k.weg) return;
    if (eerste === null) { eerste = i; teken(); return; }
    if (eerste === i) { eerste = null; teken(); return; }
    var a = kaarten[eerste], b = k, mijnGen = gen;
    if (a.paar === b.paar) {
      a.weg = true; b.weg = true; eerste = null; score++;
      klad.textContent = "Goed gereden! " + score + " van " + PAREN.length + " paren.";
      Speelhal.bezig(score * 10);
      teken();
      if (score === PAREN.length) eindig();
    } else {
      eerste = null;
      klad.textContent = "Die rijmen niet.";
      teken();
      setTimeout(function () { if (mijnGen === gen && !klaar) klad.textContent = "Tik twee woorden die rijmen."; }, 700);
    }
  }

  function eindig() {
    if (klaar) return;
    klaar = true;
    Speelhal.klaar({ score: PAREN.length * 10, tijdMs: Date.now() - begin, gewonnen: true,
      detail: "alle rijmwoorden gevonden" });
  }

  function teken() {
    rooster.innerHTML = "";
    kaarten.forEach(function (k, i) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje klein";
      b.style.cssText = "aspect-ratio:auto;padding:.8rem 0;font-weight:600;font-size:1rem;" +
        (k.weg ? "background:#d1fae5;border-color:#0f9d58;color:#14532d;" :
          (eerste === i ? "background:#dbeafe;border-color:#2563eb;" : ""));
      b.textContent = k.w;
      b.disabled = k.weg;
      b.addEventListener("click", function () { klik(i); });
      rooster.appendChild(b);
    });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
