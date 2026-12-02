// Simon met kleuren en tonen: zie en hoor de reeks en doe hem na.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var PAD = [
    { kleur: "#e63946", toon: 329.63 },
    { kleur: "#2a9d8f", toon: 440.00 },
    { kleur: "#457b9d", toon: 523.25 },
    { kleur: "#e9c46a", toon: 659.25 }
  ];
  var knoppen = [], reeks = [], invoer = 0, niveau = 0, speelt = false, afgelopen = false;
  var ctx = null, timer = null;

  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(2, 110px)";
  rooster.style.gap = "12px";
  vlak.appendChild(rooster);

  var regel = document.createElement("p");
  regel.className = "klad";
  vlak.appendChild(regel);

  function geluid(f) {
    try {
      if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
      var o = ctx.createOscillator(), g = ctx.createGain();
      o.type = "sine"; o.frequency.value = f; g.gain.value = 0.07;
      o.connect(g); g.connect(ctx.destination);
      o.start(); o.stop(ctx.currentTime + 0.3);
    } catch (e) { /* stil */ }
  }

  function knipper(i, ms) {
    var k = knoppen[i];
    if (!k) return;
    k.style.filter = "brightness(1.8)";
    geluid(PAD[i].toon);
    setTimeout(function () { k.style.filter = ""; }, ms || 260);
  }

  function bouw() {
    rooster.innerHTML = "";
    knoppen = [];
    PAD.forEach(function (p, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "knopje";
      b.style.cssText = "width:110px;height:110px;border-radius:16px;background:" + p.kleur + ";border:none;";
      b.addEventListener("click", function () { klik(i); });
      rooster.appendChild(b);
      knoppen.push(b);
    });
    regel.textContent = "Kijk en luister, doe daarna de reeks na.";
  }

  function nieuw() {
    reeks = []; invoer = 0; niveau = 0; speelt = false; afgelopen = false;
    if (timer) { clearTimeout(timer); timer = null; }
    Speelhal.bezig(0);
    volgende();
  }

  function volgende() {
    niveau += 1;
    Speelhal.bezig(niveau - 1);
    reeks.push(Math.floor(Math.random() * PAD.length));
    speelReeks();
  }

  function speelReeks() {
    speelt = true; invoer = 0;
    regel.textContent = "Reeks van " + reeks.length + ": kijk goed.";
    var i = 0;
    function stap() {
      if (i >= reeks.length) {
        speelt = false;
        regel.textContent = "Nu jij! " + reeks.length + " stappen.";
        return;
      }
      knipper(reeks[i], 300);
      i += 1;
      timer = setTimeout(stap, 560);
    }
    stap();
  }

  function klik(i) {
    if (afgelopen || speelt) return;
    knipper(i, 200);
    if (reeks[invoer] !== i) {
      afgelopen = true;
      Speelhal.klaar({ score: niveau - 1, tijdMs: null, gewonnen: false,
        detail: "reeksen tot " + (niveau - 1) + " gehaald" });
      regel.textContent = "Mis! Je kwam tot reeks " + (niveau - 1) + ".";
      return;
    }
    invoer += 1;
    if (invoer === reeks.length) {
      Speelhal.bezig(niveau);
      speelt = true;
      timer = setTimeout(volgende, 900);
    }
  }

  window.spelOpnieuw = nieuw;
  bouw();
  nieuw();
})();
