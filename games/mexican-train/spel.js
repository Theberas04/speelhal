(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var MAXPIP = 6, HANDMAAT = 7;
  var speler, computer, staat, geselecteerd, beurt, klaar, begintijd, zetten, spelerPaste, run = 0;

  var bordvak = document.createElement("div");
  bordvak.style.cssText = "font-size:1.15rem;font-weight:700;margin:6px 0;text-align:center;line-height:1.6;";
  var klad = document.createElement("p");
  klad.className = "klad";
  var handvak = document.createElement("div");
  handvak.className = "grid";
  handvak.style.gridTemplateColumns = "repeat(auto-fit, minmax(66px, 86px))";
  handvak.style.gap = "8px";
  handvak.style.margin = "8px 0";
  handvak.style.justifyContent = "center";
  var stuurvak = document.createElement("div");
  stuurvak.style.cssText = "display:flex;gap:8px;flex-wrap:wrap;justify-content:center;";
  vlak.appendChild(bordvak);
  vlak.appendChild(klad);
  vlak.appendChild(handvak);
  vlak.appendChild(stuurvak);

  function alleTegels() {
    var uit = [];
    for (var a = 0; a <= MAXPIP; a++) for (var b = a; b <= MAXPIP; b++) uit.push([a, b]);
    return uit;
  }
  function schud(l) { for (var i = l.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = l[i]; l[i] = l[j]; l[j] = t; } return l; }
  function som(hand) { var s = 0; hand.forEach(function (t) { s += t[0] + t[1]; }); return s; }

  function nieuw() {
    run++;
    var deck = schud(alleTegels());
    speler = deck.slice(0, HANDMAAT);
    computer = deck.slice(HANDMAAT, HANDMAAT * 2);
    staat = { links: 0, rechts: 0, keten: [], leeg: true };
    geselecteerd = -1; beurt = "speler"; klaar = false; begintijd = Date.now(); zetten = 0; spelerPaste = false;
    Speelhal.bezig(0);
    teken();
  }

  function kanLeggen(i, zij) {
    if (staat.leeg) return true;
    var t = speler[i];
    return zij === "links" ? (t[0] === staat.links || t[1] === staat.links)
                           : (t[0] === staat.rechts || t[1] === staat.rechts);
  }

  function leg(hand, i, zij) {
    var t = hand[i];
    if (staat.leeg) {
      staat.keten = [[t[0], t[1]]];
      staat.links = t[0]; staat.rechts = t[1]; staat.leeg = false;
    } else if (zij === "links") {
      var nieuwt = t[1] === staat.links ? [t[0], t[1]] : [t[1], t[0]];
      staat.keten.unshift(nieuwt);
      staat.links = nieuwt[0];
    } else {
      var n2 = t[0] === staat.rechts ? [t[0], t[1]] : [t[1], t[0]];
      staat.keten.push(n2);
      staat.rechts = n2[1];
    }
    hand.splice(i, 1);
  }

  function spelerLeg(zij) {
    if (klaar || beurt !== "speler" || geselecteerd < 0) return;
    if (!kanLeggen(geselecteerd, zij)) { klad.textContent = "Die tegel past niet aan die kant."; return; }
    leg(speler, geselecteerd, zij);
    geselecteerd = -1; zetten++; spelerPaste = false;
    Speelhal.bezig(speler.length);
    teken();
    if (eindeAlsLeeg()) return;
    beurt = "computer";
    var mijn = run;
    setTimeout(function () { if (mijn === run) computerBeurt(); }, 650);
  }

  function pas() {
    if (klaar || beurt !== "speler") return;
    spelerPaste = true;
    beurt = "computer";
    klad.textContent = "Je past.";
    var mijn = run;
    setTimeout(function () { if (mijn === run) computerBeurt(); }, 650);
  }

  function computerBeurt() {
    if (klaar) return;
    var keuze = null;
    for (var i = 0; i < computer.length && !keuze; i++) {
      if (staat.leeg) { keuze = { i: i, zij: "links" }; break; }
      if (computer[i][0] === staat.links || computer[i][1] === staat.links) keuze = { i: i, zij: "links" };
      else if (computer[i][0] === staat.rechts || computer[i][1] === staat.rechts) keuze = { i: i, zij: "rechts" };
    }
    if (!keuze) {
      if (spelerPaste) return doodsprong();
      klad.textContent = "De computer past.";
      spelerPaste = false;
      beurt = "speler";
      teken();
      return;
    }
    leg(computer, keuze.i, keuze.zij);
    spelerPaste = false;
    teken();
    if (eindeAlsLeeg()) return;
    beurt = "speler";
  }

  function eindeAlsLeeg() {
    if (speler.length === 0) { einde(true, "jij had als eerste geen tegels meer"); return true; }
    if (computer.length === 0) { einde(false, "de computer was als eerste leeg"); return true; }
    return false;
  }

  function doodsprong() {
    var w = som(speler) < som(computer);
    einde(w, "niemand kon meer; ogen " + som(speler) + " tegen " + som(computer));
  }

  function einde(win, detail) {
    if (klaar) return;
    klaar = true;
    Speelhal.klaar({
      score: win ? Math.max(0, 200 - som(speler)) : 0,
      tijdMs: Date.now() - begintijd, zetten: zetten, gewonnen: win, detail: detail
    });
  }

  function maakStuurknop(tekst, fn) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "knopje klein";
    b.style.cssText = "min-height:48px;font-size:1rem;padding:.5rem 1rem;";
    b.textContent = tekst;
    b.addEventListener("click", fn);
    return b;
  }

  function teken() {
    bordvak.textContent = staat.leeg ? "Leg een tegel om te beginnen." :
      staat.keten.map(function (t) { return "[" + t[0] + "|" + t[1] + "]"; }).join(" ");
    handvak.innerHTML = "";
    speler.forEach(function (t, i) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje klein";
      b.style.cssText = "min-height:54px;font-size:1.2rem;font-weight:700;";
      b.textContent = t[0] + "|" + t[1];
      if (i === geselecteerd) b.style.background = "#fde9c9";
      b.addEventListener("click", function () {
        if (beurt === "speler" && !klaar) { geselecteerd = (geselecteerd === i ? -1 : i); teken(); }
      });
      handvak.appendChild(b);
    });
    stuurvak.innerHTML = "";
    stuurvak.appendChild(maakStuurknop("Links leggen", function () { spelerLeg("links"); }));
    stuurvak.appendChild(maakStuurknop("Rechts leggen", function () { spelerLeg("rechts"); }));
    stuurvak.appendChild(maakStuurknop("Passen", pas));
    klad.textContent = "Jij: " + speler.length + " tegels, computer: " + computer.length + ". " +
      (klaar ? "" : (beurt === "speler" ? "Kies een tegel en een kant." : "De computer is aan zet."));
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
