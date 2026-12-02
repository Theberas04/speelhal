// Kaartenpaar zoeken: draai twee kaarten om en zoek dezelfde waarde.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");

  function maakDeck() { var d = []; for (var s = 0; s < 4; s++) for (var r = 2; r <= 14; r++) d.push({ r: r, s: s }); return d; }
  function schud(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  var SUIT = ["\u2660", "\u2665", "\u2666", "\u2663"];
  function rangTekst(r) { return ({ 11: "B", 12: "V", 13: "H", 14: "A" })[r] || String(r); }
  function kaartTekst(k) { return rangTekst(k.r) + SUIT[k.s]; }
  function kaartKleur(k) { return (k.s === 1 || k.s === 2) ? "#c0272d" : "#1f2937"; }
  function maakKaartEl(k, dicht) {
    var d = document.createElement("div");
    d.style.cssText = "width:52px;height:74px;border-radius:8px;border:2px solid #cbd5e1;display:flex;align-items:center;justify-content:center;font-size:1.15rem;font-weight:700;background:#ffffff;flex:0 0 auto;";
    if (dicht) { d.style.background = "#2563eb"; }
    else { d.textContent = kaartTekst(k); d.style.color = kaartKleur(k); }
    return d;
  }

  var kaarten, open, vast, zetten, gevonden, wacht, afgelopen, beginTijd;
  var rooster = document.createElement("div"); rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(4, 64px)"; rooster.style.gap = "8px"; rooster.style.justifyContent = "center";
  vlak.appendChild(rooster);
  var klad = document.createElement("p"); klad.className = "klad"; klad.textContent = "Zes paren: vind alle kaarten met dezelfde waarde."; vlak.appendChild(klad);
  function bouw() {
    var deck = schud(maakDeck());
    var waarden = [];
    while (waarden.length < 6) { var k = deck.pop(); if (waarden.indexOf(k.r) < 0) waarden.push(k.r); }
    var lijst = [];
    waarden.forEach(function (r) {
      var s1 = Math.floor(Math.random() * 4), s2 = Math.floor(Math.random() * 4);
      lijst.push({ r: r, s: s1 }); lijst.push({ r: r, s: s2 });
    });
    kaarten = schud(lijst);
  }
  function teken() {
    rooster.innerHTML = "";
    kaarten.forEach(function (k, i) {
      var el = document.createElement("div");
      el.style.cssText = "width:64px;height:88px;border-radius:8px;border:2px solid #cbd5e1;display:flex;align-items:center;justify-content:center;font-size:1.2rem;font-weight:700;cursor:pointer;";
      if (vast[i]) { el.style.background = "#cdebd6"; el.textContent = kaartTekst(k); el.style.color = kaartKleur(k); }
      else if (open[i]) { el.style.background = "#ffffff"; el.textContent = kaartTekst(k); el.style.color = kaartKleur(k); }
      else { el.style.background = "#2563eb"; }
      el.addEventListener("click", function () { draai(i); });
      rooster.appendChild(el);
    });
  }
  function draai(i) {
    if (afgelopen || wacht || open[i] || vast[i]) return;
    open[i] = true; teken();
    var om = []; for (var k = 0; k < kaarten.length; k++) if (open[k] && !vast[k]) om.push(k);
    if (om.length < 2) return;
    zetten++; Speelhal.bezig(zetten);
    var a = om[0], b = om[1];
    if (kaarten[a].r === kaarten[b].r) {
      vast[a] = true; vast[b] = true; open[a] = false; open[b] = false; gevonden++;
      teken();
      if (gevonden === 6) { afgelopen = true; Speelhal.klaar({ score: zetten, tijdMs: Date.now() - beginTijd, zetten: zetten, gewonnen: true, detail: zetten + " zetten" }); }
      return;
    }
    wacht = true;
    setTimeout(function () { open[a] = false; open[b] = false; wacht = false; teken(); }, 750);
  }
  window.spelOpnieuw = function () {
    open = []; vast = []; zetten = 0; gevonden = 0; wacht = false; afgelopen = false; beginTijd = Date.now();
    bouw(); for (var i = 0; i < kaarten.length; i++) { open.push(false); vast.push(false); }
    Speelhal.bezig(0); teken();
  };
  window.spelOpnieuw();
})();
