// Dobbelpoker met drie worpen: vijf dobbelstenen, per beurt drie worpen. Je
// houdt stenen vast en bouwt de sterkste pokerhand; zes beurten.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var RONDEN = 6, MAX_WORPEN = 3;

  function telling(d) { var t = [0, 0, 0, 0, 0, 0, 0], i; for (i = 0; i < d.length; i++) t[d[i]]++; return t; }
  function uniek(d) { var z = {}, i, u = []; for (i = 0; i < d.length; i++) { if (!z[d[i]]) { z[d[i]] = true; u.push(d[i]); } } return u.sort(function (a, b) { return a - b; }); }
  function straat5(d) { var u = uniek(d), i; if (u.length < 5) return false; for (i = 0; i + 4 < u.length; i++) if (u[i + 4] - u[i] === 4) return true; return false; }
  function straat4(d) { var u = uniek(d), i; for (i = 0; i + 3 < u.length; i++) if (u[i + 3] - u[i] === 3) return true; return false; }
  function hand(d) {
    var t = telling(d), o, maxc = 0, paren = 0, drie = false;
    for (o = 1; o <= 6; o++) { if (t[o] > maxc) maxc = t[o]; if (t[o] === 2) paren++; if (t[o] === 3) drie = true; }
    if (maxc >= 5) return { naam: "poker (vijf gelijk)", p: 50 };
    if (maxc === 4) return { naam: "carr\u00e9 (vier gelijk)", p: 40 };
    if (drie && paren >= 1) return { naam: "full house", p: 35 };
    if (straat5(d)) return { naam: "grote straat", p: 30 };
    if (straat4(d)) return { naam: "kleine straat", p: 25 };
    if (drie) return { naam: "drie gelijk", p: 20 };
    if (paren >= 2) return { naam: "twee paar", p: 15 };
    if (paren === 1) return { naam: "een paar", p: 10 };
    var hoog = 0; for (o = 1; o <= 6; o++) if (t[o] > 0) hoog = o;
    return { naam: "hoogste oog", p: hoog };
  }

  var dobbel, vast, worpen, ronde, totaal, klaar, begin;
  var rij = document.createElement("div");
  rij.style.cssText = "display:flex;gap:8px;justify-content:center;margin:8px 0;flex-wrap:wrap;";
  vlak.appendChild(rij);
  var bediening = document.createElement("p");
  bediening.className = "klad";
  vlak.appendChild(bediening);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  function gooi() {
    var i; for (i = 0; i < 5; i++) if (!vast[i]) dobbel[i] = 1 + Math.floor(Math.random() * 6);
    worpen++; teken();
  }
  function nieuw() {
    dobbel = [1, 1, 1, 1, 1]; vast = [false, false, false, false, false]; worpen = 0;
    ronde = 1; totaal = 0; klaar = false; begin = Date.now();
    Speelhal.bezig(0);
    gooi();
  }
  function scoor() {
    if (klaar || worpen === 0) return;
    var h = hand(dobbel);
    totaal += h.p; Speelhal.bezig(totaal);
    ronde++;
    if (ronde > RONDEN) {
      klaar = true; teken();
      Speelhal.klaar({ score: totaal, gewonnen: true, tijdMs: Date.now() - begin, detail: RONDEN + " beurten: " + totaal + " punten." });
      return;
    }
    dobbel = [1, 1, 1, 1, 1]; vast = [false, false, false, false, false]; worpen = 0; gooi();
  }
  function teken() {
    rij.innerHTML = "";
    var i;
    for (i = 0; i < 5; i++) {
      var knop = document.createElement("button");
      knop.type = "button"; knop.className = "knopje";
      knop.style.cssText = "width:60px;height:60px;font-size:1.8rem;border-radius:10px;background:" + (vast[i] ? "#dbe6ff" : "#fff") + ";";
      knop.textContent = dobbel[i];
      (function (index) { knop.addEventListener("click", function () { if (worpen < MAX_WORPEN && !klaar) { vast[index] = !vast[index]; teken(); } }); })(i);
      rij.appendChild(knop);
    }
    bediening.innerHTML = "";
    var g = document.createElement("button");
    g.type = "button"; g.className = "knopje klein";
    g.textContent = "Gooi opnieuw (" + Math.max(0, MAX_WORPEN - worpen) + ")";
    g.disabled = worpen >= MAX_WORPEN || klaar;
    g.addEventListener("click", function () { if (worpen < MAX_WORPEN && !klaar) gooi(); });
    bediening.appendChild(g);
    var h = hand(dobbel);
    var s = document.createElement("button");
    s.type = "button"; s.className = "knopje klein";
    s.textContent = "Scoor " + h.naam + " (" + h.p + ")";
    s.disabled = worpen === 0 || klaar;
    s.addEventListener("click", scoor);
    bediening.appendChild(s);
    klad.textContent = "Beurt " + Math.min(ronde, RONDEN) + " van " + RONDEN + ". Totaal " + totaal + " punten.";
  }

  window.spelOpnieuw = nieuw;
  window.spelReken = { hand: hand, straat5: straat5, straat4: straat4, MAX_WORPEN: MAX_WORPEN };
  nieuw();
})();
