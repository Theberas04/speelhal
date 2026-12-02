// Simon met vormen: onthoud de reeks en doe het na.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var KLEUREN = [{"naam": "vierkant", "kleur": "#eef1f9", "licht": "#c7d6ff", "toon": 262, "label": "<svg width=\"40\" height=\"40\" viewBox=\"0 0 40 40\" style=\"vertical-align:middle\"><rect x=\"6\" y=\"6\" width=\"28\" height=\"28\" rx=\"3\" fill=\"#2563eb\"/></svg>"}, {"naam": "driehoek", "kleur": "#eef1f9", "licht": "#c7d6ff", "toon": 330, "label": "<svg width=\"40\" height=\"40\" viewBox=\"0 0 40 40\" style=\"vertical-align:middle\"><polygon points=\"20,6 35,34 5,34\" fill=\"#0f9d58\"/></svg>"}, {"naam": "cirkel", "kleur": "#eef1f9", "licht": "#c7d6ff", "toon": 392, "label": "<svg width=\"40\" height=\"40\" viewBox=\"0 0 40 40\" style=\"vertical-align:middle\"><circle cx=\"20\" cy=\"20\" r=\"15\" fill=\"#e11d48\"/></svg>"}, {"naam": "ruit", "kleur": "#eef1f9", "licht": "#c7d6ff", "toon": 523, "label": "<svg width=\"40\" height=\"40\" viewBox=\"0 0 40 40\" style=\"vertical-align:middle\"><polygon points=\"20,4 36,20 20,36 4,20\" fill=\"#f59e0b\"/></svg>"}];
  var REVERSE = false, HIDE = false, STROMEN = false;
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.cssText = "display:grid;grid-template-columns:repeat(2,104px);gap:10px;justify-content:center;";
  vlak.appendChild(rooster);
  var klad = document.createElement("p"); klad.className = "klad"; klad.textContent = "Onthoud de reeks vormen en doe hem na."; vlak.appendChild(klad);
  var knoppen = [], reeks, stand, mijnBeurt, bezig, ronde, score, audio = null;
  KLEUREN.forEach(function (k, i) {
    var knop = document.createElement("button"); knop.type = "button"; knop.className = "knopje";
    knop.style.cssText = "width:104px;height:104px;border-radius:16px;border:0;background:" + k.kleur +
      ";display:flex;align-items:center;justify-content:center;font-size:1.7rem;font-weight:700;color:" + (k.tekstkleur || "#1b1f2a") + ";";
    if (k.label) knop.innerHTML = k.label;
    knop.setAttribute("aria-label", k.naam || ("pad " + i));
    knop.addEventListener("click", function () { tik(i); });
    rooster.appendChild(knop); knoppen.push(knop);
  });
  function toon(i) {
    try {
      if (!audio) audio = new (window.AudioContext || window.webkitAudioContext)();
      var o = audio.createOscillator(), g = audio.createGain();
      o.type = "sine"; o.frequency.value = KLEUREN[i].toon || 400;
      o.connect(g); g.connect(audio.destination);
      g.gain.setValueAtTime(0.0001, audio.currentTime);
      g.gain.exponentialRampToValueAtTime(0.12, audio.currentTime + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + 0.3);
      o.start(); o.stop(audio.currentTime + 0.33);
    } catch (e) { /* geen geluid beschikbaar */ }
  }
  function licht(i, ms) {
    if (HIDE) return;
    knoppen[i].style.background = KLEUREN[i].licht;
    setTimeout(function () { knoppen[i].style.background = KLEUREN[i].kleur; }, ms || 320);
  }
  function aanslag(i, ms) { toon(i); licht(i, ms); }
  function nieuw() { reeks = []; ronde = 0; stand = 0; mijnBeurt = false; bezig = false; score = 0; Speelhal.bezig(0); volgendeRonde(); }
  function verwachtReeks() {
    if (STROMEN) return reeks.A.concat(reeks.B);
    return REVERSE ? reeks.slice().reverse() : reeks.slice();
  }
  function speelVolgorde() {
    if (STROMEN) {
      var uit = [], r = reeks.A.length;
      for (var i = 0; i < r; i++) { uit.push(reeks.A[i]); uit.push(reeks.B[i]); }
      return uit;
    }
    return reeks.slice();
  }
  function volgendeRonde() {
    ronde++;
    if (STROMEN) {
      reeks = { A: [], B: [] };
      for (var i = 0; i < ronde; i++) { reeks.A.push(Math.floor(Math.random() * 3)); reeks.B.push(3 + Math.floor(Math.random() * 3)); }
    } else {
      reeks = reeks.concat([Math.floor(Math.random() * KLEUREN.length)]);
    }
    stand = 0; mijnBeurt = false; bezig = true;
    klad.textContent = "Ronde " + ronde + ": kijk en luister...";
    var volg = speelVolgorde();
    volg.forEach(function (idx, i) {
      setTimeout(function () {
        aanslag(idx);
        if (i === volg.length - 1) {
          setTimeout(function () { if (klaarGemeld()) return; mijnBeurt = true; bezig = false; klad.textContent = "Ronde " + ronde + ": jouw beurt."; }, 420);
        }
      }, 620 * i + 400);
    });
  }
  function klaarGemeld() { return bezig && mijnBeurt; }
  function tik(i) {
    if (!mijnBeurt || bezig) return;
    aanslag(i, 180);
    var verw = verwachtReeks();
    if (verw[stand] !== i) {
      mijnBeurt = false;
      klad.textContent = "Mis. Je haalde ronde " + Math.max(0, ronde - 1) + ".";
      return Speelhal.klaar({ score: score, gewonnen: ronde > 2, detail: "ronde " + (ronde - 1) });
    }
    stand++;
    if (stand === verw.length) {
      mijnBeurt = false; score = ronde * 25; Speelhal.bezig(score);
      klad.textContent = "Goed! Volgende ronde...";
      setTimeout(volgendeRonde, 900);
    }
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
