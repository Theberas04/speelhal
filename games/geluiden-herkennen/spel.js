// Piepjes tellen: luister hoeveel piepjes er klinken en kies het juiste aantal.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var RONDES = 5, ronde = 0, goed = 0, klaar = false, aantal = 0, ctx = null, fase = "klaar";
  var kop = document.createElement("p"); kop.className = "vraag";
  var speelKnop = document.createElement("button"); speelKnop.type = "button"; speelKnop.className = "knopje";
  speelKnop.textContent = "Afspelen"; speelKnop.style.margin = "8px";
  var box = document.createElement("div"); box.className = "grid";
  box.style.gridTemplateColumns = "repeat(2, minmax(110px, 180px))"; box.style.gap = "10px"; box.style.justifyContent = "center";
  vlak.appendChild(kop); vlak.appendChild(speelKnop); vlak.appendChild(box);

  function speel(n) {
    try {
      if (!ctx) { var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return; ctx = new AC(); }
      if (ctx.state === "suspended" && ctx.resume) ctx.resume();
      var t = ctx.currentTime + 0.05;
      for (var i = 0; i < n; i++) {
        var o = ctx.createOscillator(), g = ctx.createGain();
        o.type = "sine"; o.frequency.value = 660;
        o.connect(g); g.connect(ctx.destination);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(0.25, t + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
        o.start(t); o.stop(t + 0.18);
        t += 0.3;
      }
    } catch (e) { /* stil blijven als geluid niet lukt */ }
  }
  function nieuw() { ronde = 0; goed = 0; klaar = false; volgende(); }
  function volgende() {
    if (ronde >= RONDES) return einde();
    fase = "kies"; aantal = 2 + Math.floor(Math.random() * 4);
    kop.textContent = "Hoeveel piepjes hoor je?";
    speelKnop.textContent = "Afspelen"; speelKnop.disabled = false;
    opties();
  }
  function opties() {
    var set = [aantal];
    while (set.length < 4) { var d = aantal + (Math.random() < 0.5 ? -1 : 1) * (1 + Math.floor(Math.random() * 2)); if (d > 0 && set.indexOf(d) < 0) set.push(d); }
    set.sort(function () { return Math.random() - 0.5; });
    box.innerHTML = "";
    set.forEach(function (o) {
      var b = document.createElement("button"); b.type = "button"; b.className = "knopje";
      b.style.fontSize = "1.3rem"; b.style.padding = "16px"; b.textContent = o;
      b.addEventListener("click", function () {
        if (klaar || fase !== "kies") return;
        if (o === aantal) goed++;
        ronde++; Speelhal.bezig(goed); volgende();
      });
      box.appendChild(b);
    });
  }
  speelKnop.addEventListener("click", function () { if (!klaar) speel(aantal); });
  function einde() { klaar = true; Speelhal.klaar({ score: goed, zetten: RONDES, gewonnen: goed >= 4,
    detail: goed + " van " + RONDES + " goed" }); }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
