// Simon zegt: emoticons -- onthoud de reeks emoticons.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var SYMBOLEN = ["🙂", "😢", "😮", "😡"];
  var KLEUREN = ["#2563eb", "#0f9d58", "#f59e0b", "#c0272d"];
  var kader = document.createElement("div");
  kader.style.cssText = "display:flex;flex-direction:column;gap:12px;align-items:center;max-width:420px;width:100%";
  vlak.appendChild(kader);
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);
  var padEl, pads, seq, spelerIdx, score, klaar, start, bezig, timers;
  var MAXLEN = 15;

  function nieuw() {
    timers = []; for (var z = 0; z < 40; z++) clearTimeout(z);
    seq = []; spelerIdx = 0; score = 0; klaar = false; start = Date.now(); bezig = true;
    kader.innerHTML = ""; klad.textContent = ""; Speelhal.bezig(0);
    padEl = document.createElement("div");
    padEl.style.cssText = "display:grid;grid-template-columns:1fr 1fr;gap:12px;width:min(100%,320px)";
    pads = [];
    SYMBOLEN.forEach(function (s, i) {
      var b = document.createElement("button"); b.className = "knopje klein";
      b.textContent = s;
      b.style.cssText += ";aspect-ratio:1;border-radius:16px;font-size:2rem;background:" + KLEUREN[i] + ";border:none;transition:opacity .15s;color:#fff";
      (function (idx) { b.addEventListener("click", function () { klik(idx); }); })(i);
      padEl.appendChild(b); pads.push(b);
    });
    kader.appendChild(padEl);
    volgende();
  }
  function volgende() {
    seq.push(Math.floor(Math.random() * SYMBOLEN.length)); spelerIdx = 0; bezig = true;
    klad.textContent = "Kijk goed naar de reeks...";
    var i = 0;
    function stap() {
      if (klaar) return;
      if (i >= seq.length) { bezig = false; klad.textContent = "Jouw beurt! Reeks van " + seq.length + "."; return; }
      flits(seq[i]); i++; timers.push(setTimeout(stap, 650));
    }
    timers.push(setTimeout(stap, 450));
  }
  function flits(k) {
    var b = pads[k]; b.style.opacity = "0.3";
    timers.push(setTimeout(function () { b.style.opacity = "1"; }, 320));
  }
  function klik(k) {
    if (bezig || klaar) return;
    if (seq[spelerIdx] === k) {
      flits(k); spelerIdx++;
      if (spelerIdx >= seq.length) {
        score = seq.length * 10; Speelhal.bezig(score); klad.textContent = "Goed!";
        if (seq.length >= MAXLEN) return einde(true);
        timers.push(setTimeout(volgende, 700));
        bezig = true;
      }
    } else { einde(false); }
  }
  function einde(gewonnen) {
    klaar = true;
    Speelhal.klaar({ score: score, tijdMs: Date.now() - start, zetten: seq.length, gewonnen: gewonnen,
      detail: "reeks van " + Math.max(1, seq.length - (gewonnen ? 0 : 1)) + " onthouden" });
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();