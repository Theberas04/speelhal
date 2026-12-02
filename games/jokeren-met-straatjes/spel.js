// Jokeren met straatjes: kies je beste vijf kaarten.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var KLEUR = ["harten", "ruiten", "klaveren", "schoppen"];
  var WAARDE = ["", "aas", "2", "3", "4", "5", "6", "7", "8", "9", "10", "boer", "vrouw", "heer"];
  var RONDEN = 3, ronde = 0, totaal = 0, kaarten, gekozen, klaarVlag;
  var klad = document.createElement("p"); klad.className = "klad";
  var handRij = document.createElement("p"); handRij.style.cssText = "display:flex;gap:6px;justify-content:center;flex-wrap:wrap;";
  var knoppen = document.createElement("p"); knoppen.style.cssText = "display:flex;gap:8px;justify-content:center;margin:8px 0;";
  var melding = document.createElement("p"); melding.className = "klad";
  vlak.appendChild(klad); vlak.appendChild(handRij); vlak.appendChild(knoppen); vlak.appendChild(melding);

  function rood(c) { return c.k === 0 || c.k === 1; }
  function naam(c) { return WAARDE[c.w] + " " + KLEUR[c.k].slice(0, 3); }
  function schud(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  function nieuweRonde() {
    var dek = [];
    for (var k = 0; k < 4; k++) for (var w = 1; w <= 13; w++) dek.push({ k: k, w: w });
    schud(dek);
    kaarten = dek.slice(0, 7); gekozen = [];
    teken();
  }

  function score5(sel) {
    var telling = {}, i;
    for (i = 0; i < sel.length; i++) telling[sel[i].w] = (telling[sel[i].w] || 0) + 1;
    var paren = 0, drie = false, vier = false;
    for (var w in telling) { if (telling[w] === 2) paren++; if (telling[w] === 3) drie = true; if (telling[w] === 4) vier = true; }
    var waarden = sel.map(function (c) { return c.w; }).sort(function (a, b) { return a - b; });
    var straat = true;
    for (i = 1; i < 5; i++) if (waarden[i] !== waarden[i - 1] + 1) straat = false;
    var beste = 0;
    if (straat) beste = Math.max(beste, 50);
    if (vier) beste = Math.max(beste, 40);
    if (drie && paren) beste = Math.max(beste, 35);
    if (drie) beste = Math.max(beste, 20);
    if (paren === 2) beste = Math.max(beste, 15);
    if (paren === 1) beste = Math.max(beste, 10);
    return beste;
  }

  function score() {
    if (klaarVlag) return;
    if (gekozen.length !== 5) { melding.textContent = "Kies precies vijf kaarten."; return; }
    var sel = kaarten.filter(function (c) { return gekozen.indexOf(c) >= 0; });
    totaal += score5(sel);
    ronde++;
    if (ronde >= RONDEN) { klaarVlag = true; teken(); Speelhal.klaar({ score: totaal, gewonnen: true, detail: "drie rondes gejokerd" }); return; }
    nieuweRonde();
  }

  function klik(c) {
    if (klaarVlag) return;
    var i = gekozen.indexOf(c);
    if (i >= 0) gekozen.splice(i, 1);
    else if (gekozen.length < 5) gekozen.push(c);
    Speelhal.bezig(totaal);
    teken();
  }

  function teken() {
    handRij.innerHTML = "";
    for (var j = 0; j < kaarten.length; j++) {
      var c = kaarten[j];
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje klein";
      b.style.cssText = "min-width:66px;font-size:.78rem;padding:.35rem;background:" + (gekozen.indexOf(c) >= 0 ? "#dbe6ff" : "#fff") +
        ";color:" + (rood(c) ? "#c0272d" : "#1b1f2a") + ";";
      b.textContent = naam(c);
      (function (cc) { b.addEventListener("click", function () { klik(cc); }); })(c);
      handRij.appendChild(b);
    }
    knoppen.innerHTML = "";
    var t = document.createElement("button");
    t.type = "button"; t.className = "knopje klein"; t.textContent = "Toon mijn vijf";
    t.addEventListener("click", score);
    knoppen.appendChild(t);
    klad.textContent = "Klik vijf kaarten: straat (50), vier gelijk (40), full house (35), drie gelijk (20), twee paar (15), paar (10).";
    melding.textContent = "Ronde " + (ronde + 1) + " van " + RONDEN + " - totaal: " + totaal;
  }

  function nieuw() { ronde = 0; totaal = 0; klaarVlag = false; Speelhal.bezig(0); nieuweRonde(); }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
