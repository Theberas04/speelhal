// Kleurgeheugen: bekijk het gekleurde rooster, daarna moet je van één vakje de kleur kiezen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 4, KLEUREN = ["#c0272d", "#0f9d58", "#2563eb", "#f59e0b", "#7c3aed", "#0e7490"];
  var rooster, score, klaar, token = 0, begin;
  var kop = document.createElement("h2");
  kop.style.cssText = "margin:0 0 .3rem;font-size:1.05rem;";
  var grid = document.createElement("div");
  grid.style.cssText = "display:grid;grid-template-columns:repeat(" + N + ",56px);gap:6px;justify-content:center;";
  var opties = document.createElement("div");
  opties.style.cssText = "display:flex;gap:8px;justify-content:center;margin-top:12px;flex-wrap:wrap;";
  var meld = document.createElement("p");
  meld.className = "klaar-melding";
  vlak.appendChild(kop); vlak.appendChild(grid); vlak.appendChild(opties); vlak.appendChild(meld);

  function nieuw() {
    token++;
    klaar = false; score = 0; begin = Date.now();
    volgende();
  }

  function volgende() {
    var mijn = token;
    rooster = [];
    for (var i = 0; i < N * N; i++) rooster.push(KLEUREN[Math.floor(Math.random() * KLEUREN.length)]);
    opties.innerHTML = ""; meld.textContent = "";
    kop.textContent = "Onthoud de kleuren...  (score " + score + ")";
    tekenTonen(true);
    setTimeout(function () {
      if (mijn !== token) return;
      vraag();
    }, 2500);
  }

  function tekenTonen(toon) {
    grid.innerHTML = "";
    rooster.forEach(function (k) {
      var v = document.createElement("div");
      v.style.cssText = "width:56px;height:56px;border-radius:8px;background:" + (toon ? k : "#e2e8f0") + ";";
      grid.appendChild(v);
    });
  }

  function vraag() {
    tekenTonen(false);
    var plek = Math.floor(Math.random() * N * N);
    var juist = rooster[plek];
    grid.children[plek].style.outline = "3px solid #1b1f2a";
    kop.textContent = "Welke kleur had het omrande vakje?  (score " + score + ")";
    var keuzes = [juist];
    while (keuzes.length < 4) {
      var k = KLEUREN[Math.floor(Math.random() * KLEUREN.length)];
      if (keuzes.indexOf(k) < 0) keuzes.push(k);
    }
    for (var a = keuzes.length - 1; a > 0; a--) { var b = Math.floor(Math.random() * (a + 1)); var t = keuzes[a]; keuzes[a] = keuzes[b]; keuzes[b] = t; }
    opties.innerHTML = "";
    keuzes.forEach(function (k) {
      var kn = document.createElement("button");
      kn.type = "button";
      kn.style.cssText = "width:54px;height:54px;border-radius:10px;border:2px solid #e6e8f0;cursor:pointer;background:" + k + ";";
      kn.addEventListener("click", function () { kies(k === juist); });
      opties.appendChild(kn);
    });
    Speelhal.bezig(score);
  }

  function kies(goed) {
    if (klaar) return;
    score += goed ? 100 : -30;
    if (score < 0) score = 0;
    opties.innerHTML = "";
    meld.textContent = goed ? "Goed!" : "Helaas, dat was een andere kleur.";
    var mijn = token;
    setTimeout(function () { if (mijn === token) volgende(); }, 900);
  }

  function einde() { klaar = true; Speelhal.klaar({ score: score, tijdMs: Date.now() - begin, gewonnen: true, detail: "einde" }); }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
