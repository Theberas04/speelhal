// Domino leggen tegen de computer: zo snel mogelijk van je stenen af.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var hand, comp, stapel, links, rechts, gekozen, klaar, begin, zetten, gepasd;
  var bordvak = document.createElement("p");
  bordvak.className = "klad";
  vlak.appendChild(bordvak);
  var rij = document.createElement("div");
  rij.className = "grid";
  rij.style.gridTemplateColumns = "repeat(7, 64px)";
  rij.style.gap = "6px";
  vlak.appendChild(rij);
  var bediening = document.createElement("p");
  bediening.className = "klad";
  vlak.appendChild(bediening);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  function maakSet() {
    var s = [];
    for (var a = 0; a <= 6; a++) for (var b = a; b <= 6; b++) s.push([a, b]);
    for (var i = s.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = s[i]; s[i] = s[j]; s[j] = t; }
    return s;
  }
  function nieuw() {
    var set = maakSet();
    hand = set.splice(0, 7); comp = set.splice(0, 7); stapel = set;
    links = null; rechts = null; gekozen = -1; klaar = false; begin = Date.now(); zetten = 0; gepasd = 0;
    klad.textContent = "Klik een steen en dan Links of Rechts om te leggen.";
    Speelhal.bezig(0);
    teken();
  }
  function kan(t, kant) {
    if (links === null) return true;
    return kant === "L" ? (t[0] === links || t[1] === links) : (t[0] === rechts || t[1] === rechts);
  }
  function leg(kant) {
    var t = hand[gekozen];
    if (!t || !kan(t, kant)) return;
    if (links === null) { links = t[0]; rechts = t[1]; }
    else if (kant === "L") { links = t[0] === links ? t[1] : t[0]; }
    else { rechts = t[0] === rechts ? t[1] : t[0]; }
    hand.splice(gekozen, 1); gekozen = -1; zetten++; gepasd = 0;
    Speelhal.bezig(hand.length); teken();
    if (!hand.length) return einde(true, "Jij speelde al je stenen weg!");
    setTimeout(compZet, 320);
  }
  function einde(gewonnen, tekst) {
    klaar = true;
    Speelhal.klaar({ score: gewonnen ? 100 : 0, gewonnen: gewonnen, tijdMs: Date.now() - begin, zetten: zetten, detail: tekst });
  }
  function compZet() {
    if (klaar) return;
    var idx = -1, kant = "";
    for (var i = 0; i < comp.length && idx < 0; i++) {
      if (kan2(comp[i], "L")) { idx = i; kant = "L"; } else if (kan2(comp[i], "R")) { idx = i; kant = "R"; }
    }
    if (idx < 0) {
      if (stapel.length) { comp.push(stapel.pop()); teken(); setTimeout(compZet, 250); return; }
      gepasd++; teken();
      if (gepasd >= 2) return blok();
      beurtTerug(); return;
    }
    var t = comp[idx];
    if (links === null) { links = t[0]; rechts = t[1]; }
    else if (kant === "L") links = t[0] === links ? t[1] : t[0];
    else rechts = t[0] === rechts ? t[1] : t[0];
    comp.splice(idx, 1); zetten++; gepasd = 0; teken();
    if (!comp.length) return einde(false, "De computer speelde alles weg.");
    spelersToer();
  }
  function kan2(t, kant) { return kan(t, kant); }
  function beurtTerug() { spelersToer(); }
  function spelersToer() { teken(); }
  function blok() {
    var ik = hand.reduce(function (a, t) { return a + t[0] + t[1]; }, 0);
    var hij = comp.reduce(function (a, t) { return a + t[0] + t[1]; }, 0);
    klaar = true; teken();
    Speelhal.klaar({ score: ik < hij ? 100 : 0, gewonnen: ik < hij, tijdMs: Date.now() - begin, zetten: zetten,
      detail: "Beide kanten op slot; jij " + ik + " tegen " + hij + "." });
  }
  function pak() {
    if (klaar || !stapel.length) return;
    if (hand.some(function (t) { return kan(t, "L") || kan(t, "R"); })) { klad.textContent = "Je hebt nog een passende steen."; return; }
    hand.push(stapel.pop()); zetten++; teken();
  }
  function klik(i) { if (!klaar) { gekozen = i; teken(); } }
  function teken() {
    bordvak.textContent = links === null ? "Het bord is nog leeg." : "Bord: links [" + links + "] .... rechts [" + rechts + "]";
    rij.innerHTML = "";
    hand.forEach(function (t, i) {
      var knop = document.createElement("button");
      knop.type = "button"; knop.className = "knopje klein";
      knop.style.cssText = "padding:.3rem;font-size:.85rem;" + (gekozen === i ? "background:#dbe6ff;" : "");
      knop.textContent = t[0] + "|" + t[1];
      (function (index) { knop.addEventListener("click", function () { klik(index); }); })(i);
      rij.appendChild(knop);
    });
    bediening.innerHTML = "";
    ["L", "R"].forEach(function (kant) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje klein"; b.textContent = kant === "L" ? "Links" : "Rechts";
      b.disabled = gekozen < 0 || !kan(hand[gekozen] || [9, 9], kant) || klaar;
      b.addEventListener("click", function () { leg(kant); });
      bediening.appendChild(b);
    });
    var p = document.createElement("button");
    p.type = "button"; p.className = "knopje klein"; p.textContent = "Pak steen (" + stapel.length + ")";
    p.addEventListener("click", pak);
    bediening.appendChild(p);
    var pas = document.createElement("button");
    pas.type = "button"; pas.className = "knopje klein"; pas.textContent = "Pas";
    pas.disabled = hand.some(function (t) { return kan(t, "L") || kan(t, "R"); }) || klaar;
    pas.addEventListener("click", function () { if (!klaar) { gepasd++; compZet(); } });
    bediening.appendChild(pas);
    klad.textContent = "Jij " + hand.length + " stenen, computer " + comp.length + ".";
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
