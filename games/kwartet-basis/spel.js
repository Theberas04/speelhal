
// Kwartet: vraag kaarten bij elkaar om hele setjes te verzamelen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var hand, comp, klaarVlag, stil, melding;
  var klad = document.createElement("p"); klad.className = "klad";
  var mijnRij = document.createElement("p"); mijnRij.className = "grid";
  mijnRij.style.gridTemplateColumns = "repeat(4, 1fr)"; mijnRij.style.gap = "6px";
  var compRij = document.createElement("p"); compRij.className = "grid";
  compRij.style.gridTemplateColumns = "repeat(4, 1fr)"; compRij.style.gap = "6px";
  var tekst = document.createElement("p"); tekst.className = "klad";
  vlak.appendChild(klad); vlak.appendChild(mijnRij); vlak.appendChild(compRij); vlak.appendChild(tekst);

  function nieuw() {
    var dek = [];
    for (var w = 1; w <= 4; w++) for (var n = 0; n < 4; n++) dek.push({ w: w });
    for (var i = dek.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = dek[i]; dek[i] = dek[j]; dek[j] = t; }
    hand = dek.slice(0, 8); comp = dek.slice(8);
    klaarVlag = false; stil = 0;
    melding = "Klik een waarde die je zelf hebt; de computer geeft zijn kaarten van die waarde.";
    Speelhal.bezig(0);
    teken();
  }

  function rangen(h) { var s = {}; h.forEach(function (c) { s[c.w] = true; }); return Object.keys(s).map(Number); }
  function stuks(h, w) { return h.filter(function (c) { return c.w === w; }).length; }
  function kwartetten(h) { var n = 0; rangen(h).forEach(function (w) { if (stuks(h, w) === 4) n++; }); return n; }

  function vraag(w) {
    if (klaarVlag) return;
    var gegeven = comp.filter(function (c) { return c.w === w; });
    if (gegeven.length) {
      comp = comp.filter(function (c) { return c.w !== w; });
      hand = hand.concat(gegeven);
      melding = "Je kreeg " + gegeven.length + " kaart(en) van waarde " + w + ".";
      stil = 0;
    } else {
      melding = "De computer heeft geen " + w + ".";
      stil++;
    }
    Speelhal.bezig(kwartetten(hand));
    if (!controleer()) computerBeurt();
    teken();
  }

  function computerBeurt() {
    if (klaarVlag) return;
    var r = rangen(comp);
    if (!r.length) return;
    var w = r[Math.floor(Math.random() * r.length)];
    var gegeven = hand.filter(function (c) { return c.w === w; });
    if (gegeven.length) {
      hand = hand.filter(function (c) { return c.w !== w; });
      comp = comp.concat(gegeven);
      melding = "De computer vroeg om " + w + " en kreeg " + gegeven.length + " kaart(en).";
      stil = 0;
    } else {
      melding = "Je had geen " + w + ".";
      stil++;
    }
  }

  function controleer() {
    if (kwartetten(hand) + kwartetten(comp) >= 4 || stil >= 4) {
      klaarVlag = true;
      var gewonnen = kwartetten(hand) > kwartetten(comp);
      tekst.textContent = "Klaar: jij " + kwartetten(hand) + " kwartetten, computer " + kwartetten(comp) + ".";
      Speelhal.klaar({ score: kwartetten(hand), zetten: 0, gewonnen: gewonnen,
        detail: "jij " + kwartetten(hand) + " - computer " + kwartetten(comp) });
      return true;
    }
    return false;
  }

  function teken() {
    mijnRij.innerHTML = "";
    rangen(hand).forEach(function (w) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje klein";
      b.textContent = "vraag " + w + " (" + stuks(hand, w) + ")";
      (function (ww) { b.addEventListener("click", function () { vraag(ww); }); })(w);
      mijnRij.appendChild(b);
    });
    compRij.innerHTML = "";
    for (var i = 0; i < comp.length; i++) {
      var k = document.createElement("button");
      k.type = "button"; k.className = "knopje klein";
      k.style.cssText = "background:#e8efff;"; k.textContent = "?"; k.disabled = true;
      compRij.appendChild(k);
    }
    klad.textContent = "Jij: " + hand.length + " kaarten - computer: " + comp.length + " kaarten";
    tekst.textContent = klaarVlag ? tekst.textContent : melding;
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
