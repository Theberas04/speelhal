// Kaartspel oorlog: speel oorlog en wint de kaarten van de ander.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var SUITS = ["♠", "♥", "♦", "♣"];
  var RANGEN = ["2","3","4","5","6","7","8","9","10","B","V","H","A"];
  var mijn, zijn, pot, klaar, begin, rondes, laatste;

  var kader = document.createElement("div");
  kader.style.cssText = "max-width:460px;width:100%;display:flex;flex-direction:column;gap:.7rem;align-items:center;";
  vlak.appendChild(kader);
  var stand = document.createElement("p");
  stand.style.cssText = "margin:0;font-weight:600;";
  kader.appendChild(stand);
  var tafelvak = document.createElement("div");
  tafelvak.style.cssText = "display:flex;gap:1rem;min-height:60px;align-items:center;";
  kader.appendChild(tafelvak);
  var knop = document.createElement("button");
  knop.type = "button"; knop.className = "knopje klein"; knop.textContent = "Speel een ronde";
  knop.style.cssText = "aspect-ratio:auto;padding:.5rem 1rem;";
  kader.appendChild(knop);
  var tussen = document.createElement("p");
  tussen.className = "klad"; tussen.style.margin = "0"; tussen.style.minHeight = "1.2em";
  kader.appendChild(tussen);

  function schud(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function rood(k) { return k.s === "♥" || k.s === "♦"; }
  function kaartEl(k) {
    var d = document.createElement("div");
    d.style.cssText = "min-width:44px;padding:.4rem .5rem;border-radius:8px;border:1px solid #cbd5e1;background:#fff;font-weight:700;font-size:1.1rem;" +
      "color:" + (rood(k) ? "#dc2626" : "#111827") + ";";
    d.textContent = k.r + k.s;
    return d;
  }
  function teken() {
    stand.textContent = "Jij " + mijn.length + " kaarten -- computer " + zijn.length;
    tafelvak.innerHTML = "";
    if (laatste) {
      tafelvak.appendChild(kaartEl(laatste[0]));
      tafelvak.appendChild(kaartEl(laatste[1]));
    }
    tussen.textContent = "Druk op de knop voor een ronde.";
  }
  function ronde() {
    if (klaar) return;
    rondes++;
    var a = mijn.shift(), b = zijn.shift();
    if (!a || !b) return einde();
    pot.push(a); pot.push(b);
    while (a && b && a.waarde === b.waarde) {
      if (!mijn.length || !zijn.length) break;
      a = mijn.shift(); b = zijn.shift();
      if (a) pot.push(a); if (b) pot.push(b);
    }
    var winnaar = !a ? 1 : (!b ? 0 : (a.waarde > b.waarde ? 0 : 1));
    pot.forEach(function (k) { (winnaar === 0 ? mijn : zijn).push(k); });
    pot = [];
    laatste = [a || { r: "?", s: "" }, b || { r: "?", s: "" }];
    Speelhal.bezig(mijn.length);
    if (!mijn.length || !zijn.length || rondes > 400) return einde();
    teken();
  }
  function einde() {
    klaar = true;
    var gewonnen = mijn.length > zijn.length;
    tussen.textContent = gewonnen ? "Je wint de oorlog!" : "De computer wint de oorlog.";
    Speelhal.klaar({ score: mijn.length, tijdMs: Date.now() - begin, zetten: rondes, gewonnen: gewonnen, detail: mijn.length + " tegen " + zijn.length });
  }
  function nieuw() {
    var deck = [], n = 0;
    SUITS.forEach(function (s) { RANGEN.forEach(function (r, i) { deck.push({ s: s, r: r, waarde: i }); }); });
    schud(deck);
    mijn = deck.slice(0, 26); zijn = deck.slice(26);
    pot = []; laatste = null; rondes = 0; klaar = false; begin = Date.now();
    tussen.textContent = "";
    Speelhal.bezig(mijn.length); teken();
  }
  knop.addEventListener("click", ronde);

  window.spelOpnieuw = nieuw; nieuw();
})();