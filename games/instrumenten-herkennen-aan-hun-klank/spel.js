// Instrumenten herkennen aan hun klank: elke klankkleur hoort bij een instrument.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var INSTRUMENTEN = [
    { naam: "orgel", golf: "square" },
    { naam: "fluit", golf: "sine" },
    { naam: "piano", golf: "triangle" },
    { naam: "viool", golf: "sawtooth" }
  ];
  var RONDES = 5, ronde = 0, goed = 0, klaar = false, doel = null, ctx = null, fase = "kies";
  var kop = document.createElement("p"); kop.className = "vraag";
  var speelKnop = document.createElement("button"); speelKnop.type = "button"; speelKnop.className = "knopje";
  speelKnop.textContent = "Beluister"; speelKnop.style.margin = "8px";
  var box = document.createElement("div"); box.className = "grid";
  box.style.gridTemplateColumns = "repeat(2, minmax(110px, 180px))"; box.style.gap = "10px"; box.style.justifyContent = "center";
  vlak.appendChild(kop); vlak.appendChild(speelKnop); vlak.appendChild(box);

  function speel(golf) {
    try {
      if (!ctx) { var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return; ctx = new AC(); }
      if (ctx.state === "suspended" && ctx.resume) ctx.resume();
      var tonen = [523, 659, 784], t0 = ctx.currentTime + 0.05;
      tonen.forEach(function (f, i) {
        var o = ctx.createOscillator(), g = ctx.createGain();
        o.type = golf; o.frequency.value = f;
        o.connect(g); g.connect(ctx.destination);
        var st = t0 + i * 0.3;
        g.gain.setValueAtTime(0.0001, st);
        g.gain.exponentialRampToValueAtTime(0.22, st + 0.03);
        g.gain.exponentialRampToValueAtTime(0.0001, st + 0.26);
        o.start(st); o.stop(st + 0.28);
      });
    } catch (e) { /* stil blijven als geluid niet lukt */ }
  }
  function nieuw() { ronde = 0; goed = 0; klaar = false; volgende(); }
  function volgende() {
    if (ronde >= RONDES) return einde();
    fase = "kies";
    doel = INSTRUMENTEN[Math.floor(Math.random() * INSTRUMENTEN.length)];
    kop.textContent = "Welk instrument hoor je?";
    box.innerHTML = "";
    INSTRUMENTEN.forEach(function (ins) {
      var b = document.createElement("button"); b.type = "button"; b.className = "knopje";
      b.style.padding = "16px"; b.style.fontSize = "1.1rem"; b.textContent = ins.naam;
      b.addEventListener("click", function () {
        if (klaar || fase !== "kies") return;
        if (ins.naam === doel.naam) goed++;
        ronde++; Speelhal.bezig(goed); volgende();
      });
      box.appendChild(b);
    });
  }
  speelKnop.addEventListener("click", function () { if (!klaar && doel) speel(doel.golf); });
  function einde() { klaar = true; Speelhal.klaar({ score: goed, zetten: RONDES, gewonnen: goed >= 4,
    detail: goed + " van " + RONDES + " goed" }); }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
