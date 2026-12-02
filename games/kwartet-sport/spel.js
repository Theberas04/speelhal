// Kwartet: sport: Kwartet over sport.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var ONDERWERPEN = [{"naam": "Balsport", "leden": ["voetbal", "tennis", "basketbal", "handbal"]}, {"naam": "Zwemsport", "leden": ["zwemmen", "waterpolo", "duiken", "reddend zwemmen"]}, {"naam": "Atletiek", "leden": ["hardlopen", "verspringen", "discuswerpen", "hordelopen"]}, {"naam": "Wintersport", "leden": ["schaatsen", "skiën", "snowboarden", "ijshockey"]}];
  var hand, comp, klaarVlag, stil, beurten, melding;
  var klad = document.createElement("p"); klad.className = "klad";
  var mijnRij = document.createElement("div"); mijnRij.className = "grid";
  mijnRij.style.gridTemplateColumns = "repeat(2, minmax(0, 1fr))"; mijnRij.style.gap = "6px"; mijnRij.style.maxWidth = "520px";
  var compRij = document.createElement("div"); compRij.className = "grid";
  compRij.style.gridTemplateColumns = "repeat(4, 48px)"; compRij.style.gap = "6px";
  var tekst = document.createElement("p"); tekst.className = "klad";
  vlak.appendChild(klad); vlak.appendChild(mijnRij); vlak.appendChild(compRij); vlak.appendChild(tekst);

  function nieuw() {
    var dek = [];
    for (var w = 0; w < ONDERWERPEN.length; w++) for (var n = 0; n < 4; n++) dek.push({ s: w });
    for (var i = dek.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = dek[i]; dek[i] = dek[j]; dek[j] = t; }
    hand = dek.slice(0, 8); comp = dek.slice(8);
    klaarVlag = false; stil = 0; beurten = 0;
    melding = "Vraag een onderwerp waarvan je zelf kaarten hebt; de computer geeft zijn kaarten ervan.";
    Speelhal.bezig(0);
    teken();
  }

  function rangen(h) { var s = {}; h.forEach(function (c) { s[c.s] = true; }); return Object.keys(s).map(Number); }
  function stuks(h, w) { return h.filter(function (c) { return c.s === w; }).length; }
  function kwartetten(h) { var n = 0; rangen(h).forEach(function (w) { if (stuks(h, w) === 4) n++; }); return n; }

  function vraag(w) {
    if (klaarVlag) return;
    beurten++;
    var gegeven = comp.filter(function (c) { return c.s === w; });
    if (gegeven.length) {
      comp = comp.filter(function (c) { return c.s !== w; });
      hand = hand.concat(gegeven);
      melding = "Je kreeg " + gegeven.length + " kaart(en) van " + ONDERWERPEN[w].naam + ".";
      stil = 0;
    } else { melding = "De computer heeft geen kaarten van " + ONDERWERPEN[w].naam + "."; stil++; }
    Speelhal.bezig(kwartetten(hand));
    if (!controleer()) computerBeurt();
    teken();
  }

  function computerBeurt() {
    if (klaarVlag) return;
    var r = rangen(comp);
    if (!r.length) return;
    var w = r[Math.floor(Math.random() * r.length)];
    var gegeven = hand.filter(function (c) { return c.s === w; });
    if (gegeven.length) {
      hand = hand.filter(function (c) { return c.s !== w; });
      comp = comp.concat(gegeven);
      melding = "De computer vroeg om " + ONDERWERPEN[w].naam + " en kreeg " + gegeven.length + " kaart(en).";
      stil = 0;
    } else { melding = "Je had geen kaarten van " + ONDERWERPEN[w].naam + ", dus de computer gaat verder."; stil++; }
  }

  function controleer() {
    if (kwartetten(hand) + kwartetten(comp) >= 4 || stil >= 5) {
      klaarVlag = true;
      var jou = kwartetten(hand), hem = kwartetten(comp);
      tekst.textContent = "Klaar: jij " + jou + " kwartetten, computer " + hem + ".";
      Speelhal.klaar({ score: jou, zetten: beurten, gewonnen: jou > hem, detail: "jij " + jou + " - computer " + hem });
      return true;
    }
    return false;
  }

  function teken() {
    mijnRij.innerHTML = "";
    rangen(hand).forEach(function (w) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje klein";
      b.textContent = "vraag " + ONDERWERPEN[w].naam + " (" + stuks(hand, w) + "/4)";
      (function (ww) { b.addEventListener("click", function () { vraag(ww); }); })(w);
      mijnRij.appendChild(b);
    });
    compRij.innerHTML = "";
    for (var i = 0; i < comp.length; i++) {
      var k = document.createElement("span");
      k.className = "knopje klein";
      k.style.cssText = "display:grid;place-items:center;height:48px;background:#e8efff;font-weight:700;color:#6b7280";
      k.textContent = "?";
      compRij.appendChild(k);
    }
    klad.textContent = "Jij: " + hand.length + " kaarten - computer: " + comp.length + " kaarten";
    if (!klaarVlag) tekst.textContent = melding;
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
