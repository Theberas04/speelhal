// Mexico (mexen): twee dobbelstenen en tot drie worpen. Het hoogste oog is het
// tiental en het laagste de eenheid (een 6 en een 4 lees je als 64). "Mex",
// een 2 en een 1, is het hoogst; daarna de dubbels (honderdtallen) en pas dan
// de gewone worpen van 65 tot 31. Jij speelt tegen de computer.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var RONDEN = 10, MAX_WORPEN = 3;

  // Rang van een worp: Mex > dubbel (honderdtal) > gewone worp.
  function worp(a, b) {
    var hi = Math.max(a, b), lo = Math.min(a, b);
    if (hi === 2 && lo === 1) return { naam: "Mex (21)", rang: 3, waarde: 200 };
    if (a === b) return { naam: String(a * 100), rang: 2, waarde: a * 100 };
    return { naam: String(hi * 10 + lo), rang: 1, waarde: hi * 10 + lo };
  }
  function hoger(x, y) { if (x.rang !== y.rang) return x.rang > y.rang; return x.waarde > y.waarde; }
  function rol() { return [1 + Math.floor(Math.random() * 6), 1 + Math.floor(Math.random() * 6)]; }
  function computer() {
    var beste = null, i, w;
    for (i = 0; i < MAX_WORPEN; i++) {
      w = worp.apply(null, rol());
      if (!beste || hoger(w, beste)) beste = w;
      if (beste.rang >= 2 || beste.waarde >= 53) break; // tevreden: stoppen
    }
    return beste;
  }

  var ronde, score, worpen, dobbel, spelerWorp, computerWorp, uitslag, klaar, begin;
  var rij = document.createElement("div");
  rij.style.cssText = "display:flex;gap:8px;justify-content:center;margin:8px 0;flex-wrap:wrap;";
  vlak.appendChild(rij);
  var bediening = document.createElement("p");
  bediening.className = "klad";
  vlak.appendChild(bediening);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  function nieuw() { ronde = 1; score = 0; klaar = false; begin = Date.now(); Speelhal.bezig(0); startRonde(); }
  function startRonde() {
    worpen = 0; dobbel = [1, 1]; spelerWorp = null; computerWorp = null; uitslag = "";
    teken();
  }
  function gooi() {
    if (klaar || worpen >= MAX_WORPEN || spelerWorp) return;
    dobbel = rol(); worpen++; teken();
  }
  function stopSpeler() {
    if (klaar || spelerWorp || worpen === 0) return;
    spelerWorp = worp(dobbel[0], dobbel[1]);
    computerWorp = computer();
    if (hoger(spelerWorp, computerWorp)) {
      score += spelerWorp.rang === 3 ? 2 : 1;
      uitslag = "Gewonnen met " + spelerWorp.naam + " tegen " + computerWorp.naam + "!";
    } else if (hoger(computerWorp, spelerWorp)) {
      uitslag = "Verloren: " + spelerWorp.naam + " tegen " + computerWorp.naam + ".";
    } else {
      uitslag = "Gelijk (" + spelerWorp.naam + ").";
    }
    Speelhal.bezig(score);
    teken();
  }
  function volgende() {
    if (klaar || !spelerWorp) return;
    ronde++;
    if (ronde > RONDEN) {
      klaar = true; teken();
      Speelhal.klaar({ score: score, gewonnen: score > 0, tijdMs: Date.now() - begin, detail: RONDEN + " rondes: " + score + " punt(en)." });
      return;
    }
    startRonde();
  }
  function teken() {
    rij.innerHTML = "";
    dobbel.forEach(function (v) {
      var s = document.createElement("span");
      s.style.cssText = "display:inline-grid;place-items:center;width:52px;height:52px;border-radius:10px;background:#eef1f9;font-size:1.5rem;font-weight:700;";
      s.textContent = v;
      rij.appendChild(s);
    });
    bediening.innerHTML = "";
    if (!spelerWorp) {
      var g = document.createElement("button");
      g.type = "button"; g.className = "knopje klein";
      g.textContent = "Gooi (" + (MAX_WORPEN - worpen) + ")";
      g.disabled = worpen >= MAX_WORPEN || klaar;
      g.addEventListener("click", gooi);
      bediening.appendChild(g);
      var st = document.createElement("button");
      st.type = "button"; st.className = "knopje klein";
      st.textContent = "Stop met " + (worpen ? worp(dobbel[0], dobbel[1]).naam : "-");
      st.disabled = worpen === 0 || klaar;
      st.addEventListener("click", stopSpeler);
      bediening.appendChild(st);
    } else {
      var v = document.createElement("button");
      v.type = "button"; v.className = "knopje klein";
      v.textContent = "Volgende ronde";
      v.disabled = klaar;
      v.addEventListener("click", volgende);
      bediening.appendChild(v);
    }
    klad.textContent = "Ronde " + Math.min(ronde, RONDEN) + " van " + RONDEN + ". Jouw worp: " +
      (spelerWorp ? spelerWorp.naam : (worpen ? worp(dobbel[0], dobbel[1]).naam : "-")) +
      (computerWorp ? ", computer: " + computerWorp.naam : "") + ". Score " + score + ". " + uitslag;
  }

  window.spelOpnieuw = nieuw;
  window.spelReken = { worp: worp, hoger: hoger, MAX_WORPEN: MAX_WORPEN };
  nieuw();
})();
