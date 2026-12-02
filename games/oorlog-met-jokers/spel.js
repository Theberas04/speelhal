// Oorlog met jokers: het hoogste kaart wint de slag; bij gelijke waarde volgt een oorlog om de pot.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var CFG = {"naam":"Oorlog met jokers","jokers":true};
  var SUIT = ["\u2660", "\u2665", "\u2666", "\u2663"];
  var RNAAM = { 11: "B", 12: "V", 13: "H", 14: "A" };
  function lab(k) { return (k.r === 15 ? "JOKER" : (RNAAM[k.r] || String(k.r))) + (k.r === 15 ? "" : SUIT[k.s]); }
  var JOKER = CFG.jokers;
  function maakDeck() { var d = []; for (var s = 0; s < 4; s++) for (var r = 2; r <= 14; r++) d.push({ s: s, r: r }); if (JOKER) { d.push({ s: -1, r: 15 }); d.push({ s: -1, r: 15 }); } return d; }
  function schud(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  var mijn, zijn, pot, ronde, afgelopen, begin, laatste;
  var kop = document.createElement("p"); kop.className = "klad"; kop.style.minHeight = "2.4em";
  var tafel = document.createElement("div"); tafel.style.cssText = "display:flex;gap:10px;justify-content:center;align-items:center;min-height:70px;flex-wrap:wrap;";
  var knoppen = document.createElement("div"); knoppen.style.cssText = "display:flex;gap:10px;justify-content:center;margin:8px 0;";
  var stand = document.createElement("p"); stand.className = "klad";
  vlak.appendChild(kop); vlak.appendChild(tafel); vlak.appendChild(knoppen); vlak.appendChild(stand);
  function kaartEl(k, dicht) { var d = document.createElement("div"); d.style.cssText = "width:50px;height:70px;border-radius:8px;border:2px solid #cbd5e1;display:flex;align-items:center;justify-content:center;font-size:0.95rem;font-weight:700;background:#fff;"; if (dicht) d.style.background = "#2563eb"; else { d.textContent = lab(k); d.style.color = (k.s === 1 || k.s === 2) ? "#c0272d" : "#1f2937"; } return d; }

  function nieuw() {
    var d = schud(maakDeck());
    mijn = d.slice(0, Math.floor(d.length / 2)); zijn = d.slice(Math.floor(d.length / 2));
    pot = []; ronde = 0; afgelopen = false; begin = Date.now(); laatste = "";
    toonKnop("Slag"); stand.textContent = "Jij: " + mijn.length + " \u2013 computer: " + zijn.length;
    teken();
  }
  function toonKnop(txt) { knoppen.innerHTML = ""; var b = document.createElement("button"); b.type = "button"; b.className = "knopje"; b.textContent = txt; b.style.cssText = "min-height:52px;min-width:140px;font-weight:700;"; b.addEventListener("click", slag); knoppen.appendChild(b); }
  function vergelijk(a, b) { if (a.r !== b.r) return a.r - b.r; return 0; }

  function slag() {
    if (afgelopen) return;
    if (mijn.length < 3 || zijn.length < 3) {
      // onvoldoende voor een volledige oorlog: gewone vergelijking met wat er is
    }
    var a = mijn.shift(), b = zijn.shift();
    pot.push(a, b);
    ronde++;
    if (vergelijk(a, b) === 0) {
      // oorlog: leg drie gedekt neer en draai een vierde open
      var gedekt = [];
      for (var i = 0; i < 3 && mijn.length && zijn.length; i++) { gedekt.push(mijn.shift()); gedekt.push(zijn.shift()); }
      if (!mijn.length || !zijn.length) { return einde(); }
      var a2 = mijn.shift(), b2 = zijn.shift();
      pot = pot.concat(gedekt); pot.push(a2, b2);
      laatste = "Oorlog! Jij " + lab(a2) + " tegen computer " + lab(b2) + ".";
      // herhaal zolang gelijk
      var veilig = 0;
      while (vergelijk(a2, b2) === 0 && veilig++ < 8 && mijn.length > 3 && zijn.length > 3) {
        var g2 = []; for (var j = 0; j < 3; j++) { g2.push(mijn.shift()); g2.push(zijn.shift()); }
        pot = pot.concat(g2); a2 = mijn.shift(); b2 = zijn.shift(); pot.push(a2, b2);
        laatste = "Nog een oorlog! Jij " + lab(a2) + " tegen computer " + lab(b2) + ".";
      }
      if (vergelijk(a2, b2) === 0) { laatste = "Blijft gelijk; de pot blijft liggen."; }
      else { var winst = vergelijk(a2, b2) > 0; if (winst) mijn = mijn.concat(pot); else zijn = zijn.concat(pot); laatste += (winst ? " Jij wint de pot." : " Computer wint de pot."); pot = []; }
    } else {
      var mijnWint = vergelijk(a, b) > 0;
      laatste = "Jij " + lab(a) + " \u2013 computer " + lab(b) + ": " + (mijnWint ? "jij wint" : "computer wint");
      if (mijnWint) mijn = mijn.concat(pot); else zijn = zijn.concat(pot); pot = [];
    }
    Speelhal.bezig(ronde);
    teken();
    if (!mijn.length || !zijn.length) einde();
    else if (ronde >= 600) einde(); // veiligheidsgrens: wie de meeste kaarten heeft wint
  }
  function teken() { tafel.innerHTML = ""; if (laatste) { var p = document.createElement("p"); p.className = "klad"; p.textContent = laatste; tafel.appendChild(p); } stand.textContent = "Jij: " + mijn.length + " \u2013 computer: " + zijn.length + " \u2013 pot: " + pot.length + " \u2013 slagen: " + ronde; kop.textContent = CFG.naam; }
  function einde() { afgelopen = true; var winst = mijn.length > zijn.length; Speelhal.klaar({ score: mijn.length, tijdMs: Date.now() - begin, zetten: ronde, gewonnen: winst, detail: winst ? "alle kaarten veroverd" : "kaarten verloren" }); }

  window.spelOpnieuw = nieuw;
  window.spelTest = { vergelijk: vergelijk, jokers: JOKER, slag: slag,
    doorspeel: function () { nieuw(); var s = 0; while (!afgelopen && s++ < 20000) slag(); return { klaar: afgelopen, mijn: mijn.length, zijn: zijn.length }; } };
  nieuw();
})();
