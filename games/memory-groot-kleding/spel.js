// Memory: draai twee kaartjes om en zoek de paren.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = ["broek", "trui", "jas", "sok", "schoen", "hoed", "sjaal", "rok"];
  var PEEK = false;
  var paren = WOORDEN.length;
  var kaarten, eerste, tweede, wacht, zetten, klaar, begin, gen = 0;
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(4, minmax(0, 1fr))";
  rooster.style.gap = "8px";
  rooster.style.maxWidth = "380px";
  vlak.appendChild(rooster);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  function schud(a) {
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function nieuw() {
    gen++;
    kaarten = [];
    WOORDEN.forEach(function (w, i) {
      kaarten.push({ tekst: w, paar: i, open: false, klaar: false });
      kaarten.push({ tekst: w, paar: i, open: false, klaar: false });
    });
    schud(kaarten);
    eerste = null; tweede = null; wacht = false; zetten = 0; klaar = false; begin = Date.now();
    klad.textContent = PEEK ? "Onthoud de kaartjes..." : "Tik twee kaartjes die bij elkaar horen.";
    Speelhal.bezig(0);
    teken();
    if (PEEK) {
      var mijnGen = gen;
      kaarten.forEach(function (k) { k.open = true; });
      teken();
      setTimeout(function () {
        if (mijnGen !== gen || klaar) return;
        kaarten.forEach(function (k) { if (!k.klaar) k.open = false; });
        klad.textContent = "Tik twee kaartjes die bij elkaar horen.";
        teken();
      }, 1700);
    }
  }

  function klik(i) {
    var k = kaarten[i];
    if (klaar || wacht || k.klaar || k.open) return;
    k.open = true;
    if (eerste === null) { eerste = i; teken(); return; }
    if (eerste === i) return;
    tweede = i; zetten++; wacht = true;
    var a = kaarten[eerste], b = kaarten[tweede], mijnGen = gen;
    teken();
    if (a.paar === b.paar) {
      a.klaar = true; b.klaar = true; eerste = null; tweede = null; wacht = false;
      Speelhal.bezig(zetten); teken();
      if (kaarten.every(function (x) { return x.klaar; })) eindig();
    } else {
      setTimeout(function () {
        if (mijnGen !== gen) return;
        a.open = false; b.open = false; eerste = null; tweede = null; wacht = false; teken();
      }, 700);
    }
  }

  function eindig() {
    if (klaar) return;
    klaar = true;
    Speelhal.klaar({ score: Math.max(0, paren * 100 - zetten), tijdMs: Date.now() - begin,
      zetten: zetten, gewonnen: true, detail: paren + " paren in " + zetten + " zetten" });
  }

  function teken() {
    rooster.innerHTML = "";
    kaarten.forEach(function (k, i) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje";
      b.style.fontSize = ".9rem"; b.style.fontWeight = "600"; b.style.padding = "4px";
      if (k.klaar) { b.style.background = "#d1fae5"; b.style.borderColor = "#0f9d58"; b.style.color = "#14532d"; }
      else if (k.open) b.style.background = "#fff";
      b.textContent = (k.open || k.klaar) ? k.tekst : "?";
      if (k.klaar) b.disabled = true;
      b.addEventListener("click", function () { klik(i); });
      rooster.appendChild(b);
    });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
