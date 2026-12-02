// Kaartpuntje: verzamel zoveel mogelijk kaartpunten (geheugenspel).
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var SOORTEN = ["♠", "♥", "♦", "♣"];
  var RANGEN = ["A", "H", "V", "B", "10", "9"];
  var N = 6; // aantal paren
  var kaarten, open, gevonden, mijnPunt, compPunt, klaar, begin, beurt, gekozen;

  var kader = document.createElement("div");
  kader.style.cssText = "max-width:420px;width:100%;display:flex;flex-direction:column;gap:.6rem;align-items:center;";
  vlak.appendChild(kader);
  var stand = document.createElement("p");
  stand.style.cssText = "margin:0;font-weight:600;";
  kader.appendChild(stand);
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(4, 1fr)";
  rooster.style.width = "100%"; rooster.style.gap = "6px";
  kader.appendChild(rooster);
  var tussen = document.createElement("p");
  tussen.className = "klad"; tussen.style.margin = "0"; tussen.style.minHeight = "1.2em";
  kader.appendChild(tussen);

  function rood(k) { return k.s === "♥" || k.s === "♦"; }
  function teken() {
    stand.textContent = "Jij " + mijnPunt + " -- computer " + compPunt;
    rooster.innerHTML = "";
    for (var i = 0; i < kaarten.length; i++) {
      var d = document.createElement("div");
      var zichtbaar = open[i] || gevonden[i];
      d.className = "knopje";
      d.style.cssText = "aspect-ratio:1;display:grid;place-items:center;font-weight:700;font-size:1.05rem;border-radius:10px;" +
        "background:" + (zichtbaar ? "#fff" : "#1e3a8a") + ";color:" + (zichtbaar ? (rood(kaarten[i]) ? "#dc2626" : "#111827") : "#fff") + ";" +
        "border:1px solid #e6e8f0;" + (gevonden[i] ? "opacity:.55;" : (beurt === 0 ? "cursor:pointer;" : ""));
      d.textContent = zichtbaar ? (kaarten[i].r + kaarten[i].s) : "?";
      if (beurt === 0 && !klaar) (function (index) { d.addEventListener("click", function () { draai(index); }); })(i);
      rooster.appendChild(d);
    }
    tussen.textContent = beurt === 0 ? "Draai twee kaarten om een paar te vinden." : "De computer is aan zet.";
  }
  function draai(i) {
    if (klaar || beurt !== 0 || open[i] || gevonden[i] || gekozen.length >= 2) return;
    open[i] = true; gekozen.push(i); teken();
    if (gekozen.length === 2) setTimeout(function () { beoordeel(0); }, 500);
  }
  function beoordeel(wie) {
    var a = gekozen[0], b = gekozen[1];
    var paar = kaarten[a].r === kaarten[b].r && kaarten[a].s === kaarten[b].s;
    if (paar) {
      gevonden[a] = true; gevonden[b] = true;
      if (wie === 0) mijnPunt += 2; else compPunt += 2;
      open[a] = open[b] = false; gekozen = [];
      Speelhal.bezig(wie === 0 ? mijnPunt : compPunt);
      teken();
      if (gevonden.every(function (g) { return g; })) return einde();
      if (wie === 0) return;
      beurt = 1; setTimeout(compDraai, 600);
    } else {
      setTimeout(function () {
        open[a] = open[b] = false; gekozen = [];
        if (wie === 0) { beurt = 1; teken(); setTimeout(compDraai, 700); }
        else { beurt = 0; teken(); }
      }, 700);
    }
  }
  function compDraai() {
    if (klaar) return;
    var dicht = [];
    for (var i = 0; i < kaarten.length; i++) if (!gevonden[i] && !open[i]) dicht.push(i);
    if (dicht.length < 2) return einde();
    var a = dicht.splice(Math.floor(Math.random() * dicht.length), 1)[0];
    var b = dicht[Math.floor(Math.random() * dicht.length)];
    open[a] = open[b] = true; gekozen = [a, b]; teken();
    setTimeout(function () { beoordeel(1); }, 700);
  }
  function einde() {
    klaar = true;
    var gewonnen = mijnPunt > compPunt;
    tussen.textContent = "Alle paren gevonden: jij " + mijnPunt + ", computer " + compPunt + ".";
    Speelhal.klaar({ score: mijnPunt, tijdMs: Date.now() - begin, zetten: 0, gewonnen: gewonnen, detail: "jij " + mijnPunt + " tegen " + compPunt });
  }
  function nieuw() {
    var paren = [], deck = [];
    for (var i = 0; i < N; i++) { var k = { r: RANGEN[i], s: SOORTEN[i % 4] }; deck.push(k, { r: k.r, s: k.s }); }
    for (var j = deck.length - 1; j > 0; j--) { var m = Math.floor(Math.random() * (j + 1)); var t = deck[j]; deck[j] = deck[m]; deck[m] = t; }
    kaarten = deck;
    open = new Array(kaarten.length).fill(false);
    gevonden = new Array(kaarten.length).fill(false);
    mijnPunt = 0; compPunt = 0; gekozen = []; beurt = 0; klaar = false; begin = Date.now();
    tussen.textContent = "";
    Speelhal.bezig(0); teken();
  }

  window.spelOpnieuw = nieuw; nieuw();
})();