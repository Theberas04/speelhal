// Domino met blokkeren: leg aan bij de uiteinden, of blokkeer de tegenstander.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var hand, comp, stapel, links, rechts, gelegd, klaarVlag, meld, gepast, begin;
  var klad = document.createElement("p"); klad.className = "klad";
  var tafel = document.createElement("p");
  tafel.style.cssText = "font-size:1.1rem;color:#1b1f2a;text-align:center;max-width:900px;";
  var handRij = document.createElement("p"); handRij.style.cssText = "display:flex;gap:6px;justify-content:center;flex-wrap:wrap;";
  var rij = document.createElement("p"); rij.style.cssText = "display:flex;gap:8px;justify-content:center;margin:8px 0;";
  var tekst = document.createElement("p"); tekst.className = "klad";
  vlak.appendChild(klad); vlak.appendChild(tafel); vlak.appendChild(handRij); vlak.appendChild(rij); vlak.appendChild(tekst);

  function steen(a, b) { return { a: Math.min(a, b), b: Math.max(a, b) }; }
  function naam(s) { return s.a + "-" + s.b; }
  function schud(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  function nieuw() {
    var dek = [];
    for (var a = 0; a <= 6; a++) for (var b = a; b <= 6; b++) dek.push(steen(a, b));
    schud(dek);
    hand = dek.slice(0, 7); comp = dek.slice(7, 14); stapel = dek.slice(14);
    links = -1; rechts = -1; gelegd = []; klaarVlag = false; gepast = 0; begin = Date.now();
    meld = "Leg een steen aan, of pak van de stapel.";
    Speelhal.bezig(0);
    teken();
  }

  function pastAan(s) { if (links < 0) return true; return s.a === rechts || s.b === rechts || s.a === links || s.b === links; }
  function kanSpelen(h) { for (var i = 0; i < h.length; i++) if (pastAan(h[i])) return true; return false; }

  function plaats(s) {
    if (links < 0) { links = s.a; rechts = s.b; gelegd = [s]; return; }
    if (s.a === rechts || s.b === rechts) { rechts = s.a === rechts ? s.b : s.a; gelegd.push(s); return; }
    if (s.a === links || s.b === links) { links = s.a === links ? s.b : s.a; gelegd.unshift(s); return; }
  }

  function punten(h) { var t = 0; for (var i = 0; i < h.length; i++) t += h[i].a + h[i].b; return t; }

  function computerBeurt() {
    if (klaarVlag) return;
    var idx = -1;
    for (var i = 0; i < comp.length; i++) if (pastAan(comp[i])) { idx = i; break; }
    if (idx < 0) {
      if (stapel.length) { comp.push(stapel.pop()); meld = "De tegenstander pakt een steen."; }
      else { meld = "De tegenstander past."; }
    } else {
      var s = comp.splice(idx, 1)[0];
      plaats(s);
      meld = "De tegenstander legt " + naam(s) + ".";
    }
    if (!comp.length) { klaarVlag = true; Speelhal.klaar({ score: hand.length, tijdMs: Date.now() - begin, gewonnen: false, detail: "de tegenstander speelde uit" }); return; }
    // blokkade?
    if (!kanSpelen(hand) && !kanSpelen(comp) && !stapel.length) {
      klaarVlag = true;
      var gewonnen = punten(hand) < punten(comp);
      Speelhal.klaar({ score: punten(comp), tijdMs: Date.now() - begin, gewonnen: gewonnen, detail: gewonnen ? "geblokkeerd en jij had minder ogen" : "geblokkeerd en de tegenstander had minder ogen" });
    }
  }

  function klik(i) {
    if (klaarVlag) return;
    var s = hand[i];
    if (!pastAan(s)) { meld = "Die steen past niet aan " + links + " of " + rechts + "."; teken(); return; }
    hand.splice(i, 1); plaats(s);
    Speelhal.bezig(gelegd.length);
    if (!hand.length) { klaarVlag = true; teken(); Speelhal.klaar({ score: comp.length, tijdMs: Date.now() - begin, gewonnen: true, detail: "jij speelde uit" }); return; }
    computerBeurt(); teken();
  }

  function pak() {
    if (klaarVlag) return;
    if (stapel.length) { hand.push(stapel.pop()); meld = "Je pakt een steen."; }
    else meld = "De stapel is leeg.";
    teken();
  }

  function teken() {
    handRij.innerHTML = "";
    for (var i = 0; i < hand.length; i++) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje klein"; b.textContent = naam(hand[i]);
      if (!pastAan(hand[i])) b.style.opacity = "0.5";
      (function (ii) { b.addEventListener("click", function () { klik(ii); }); })(i);
      handRij.appendChild(b);
    }
    tafel.textContent = gelegd.length ? "Tafel (" + links + " ... " + rechts + "): " + gelegd.map(naam).join("  ") : "Tafel is nog leeg.";
    rij.innerHTML = "";
    var p = document.createElement("button");
    p.type = "button"; p.className = "knopje klein"; p.textContent = "Pak van de stapel";
    p.addEventListener("click", pak);
    rij.appendChild(p);
    klad.textContent = "Jij: " + hand.length + " stenen (" + punten(hand) + " ogen) - tegenstander: " + comp.length + " (" + punten(comp) + ") - stapel: " + stapel.length + ".";
    tekst.textContent = meld;
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
