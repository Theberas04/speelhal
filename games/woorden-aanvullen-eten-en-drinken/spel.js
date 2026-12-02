// Woorden aanvullen: eten en drinken. Vul de ontbrekende letters aan.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = ["thee", "kaas", "soep", "melk", "koek", "zout", "appel", "water", "rijst", "pasta", "boter", "brood", "suiker", "banaan", "tomaat", "honing", "yoghurt", "fruit", "groente", "aardbei", "koffie", "boon"];
  var AANTAL = 8;
  var nr, score, fout, beginTijd, klaar, woord, gaten, gevuld, nodig, knoppen;

  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:12px;align-items:center;max-width:560px";
  vlak.appendChild(scherm);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  function schud(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }

  function nieuw() {
    nr = 0; score = 0; fout = 0; beginTijd = Date.now(); klaar = false;
    Speelhal.bezig(0);
    nieuweWoord();
  }

  function nieuweWoord() {
    if (nr >= AANTAL) { einde(); return; }
    woord = WOORDEN[Math.floor(Math.random() * WOORDEN.length)];
    var pos = [];
    for (var i = 0; i < woord.length; i++) if (Math.random() < 0.5) pos.push(i);
    if (pos.length === 0) pos.push(Math.floor(woord.length / 2));
    if (pos.length === woord.length) pos.pop();
    gaten = pos;
    gevuld = 0;
    nodig = gaten.map(function (i) { return woord[i]; });
    // knoppen: de nodige letters plus twee afleiders
    var extra = schud("abcdefghijklmnopqrstuvwxyz".split("")).filter(function (c) { return nodig.indexOf(c) < 0; }).slice(0, 2);
    knoppen = schud(nodig.concat(extra));
    teken();
  }

  function teken() {
    scherm.innerHTML = "";
    var kop = document.createElement("div");
    kop.style.cssText = "font:600 .95rem system-ui;color:#6b7280";
    kop.textContent = "Woord " + (nr + 1) + " van " + AANTAL + " -- score " + score;
    scherm.appendChild(kop);

    var wv = document.createElement("div");
    wv.style.cssText = "font:700 1.8rem system-ui;letter-spacing:.3rem";
    var tekst = "";
    for (var i = 0; i < woord.length; i++) {
      if (gaten.indexOf(i) < 0) tekst += woord[i];
      else tekst += (gaten.indexOf(i) < gevuld) ? nodig[gaten.indexOf(i)] : "_";
    }
    wv.textContent = tekst;
    scherm.appendChild(wv);

    var vak = document.createElement("div");
    vak.style.cssText = "display:flex;flex-wrap:wrap;gap:8px;justify-content:center";
    knoppen.forEach(function (ch) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "knopje";
      b.style.cssText = "width:52px;height:52px;font:700 1.2rem system-ui;border-radius:10px";
      b.textContent = ch;
      b.addEventListener("click", function () { probeer(ch); });
      vak.appendChild(b);
    });
    scherm.appendChild(vak);
  }

  function probeer(ch) {
    if (klaar) return;
    if (ch === nodig[gevuld]) {
      gevuld++;
      score += 2; Speelhal.bezig(score);
      if (gevuld >= gaten.length) { nr++; klad.textContent = "Goed!"; nieuweWoord(); return; }
      teken();
    } else {
      fout++; score = Math.max(0, score - 1); Speelhal.bezig(score);
      klad.textContent = "Nee, die letter past niet.";
    }
  }

  function einde() {
    klaar = true;
    var ms = Date.now() - beginTijd;
    klad.textContent = "Klaar in " + Math.round(ms / 1000) + " seconden -- score " + score + ".";
    Speelhal.klaar({ score: score, tijdMs: ms, zetten: fout, gewonnen: true,
      detail: AANTAL + " woorden, " + fout + " fout" });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
