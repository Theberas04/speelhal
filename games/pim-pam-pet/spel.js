// Pim-pam-pet: één letter en een paar categorieën. Schrijf in elke categorie een
// woord met die letter. Een eigen woord levert 10 punten, hetzelfde woord als de
// computer 5, en leeg of fout 0. De computer doet mee met zijn eigen woorden.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var CATS = ["een dier", "een stad", "een beroep"];
  var LETTERS = ["A", "B", "D", "E", "G", "H", "K", "L", "M", "P", "R", "S", "T", "V", "W", "Z"];
  var DICT = {
    "een dier": { A: "aap", B: "beer", D: "das", E: "eend", G: "geit", H: "hond", K: "kat", L: "leeuw", M: "muis", P: "paard", R: "rat", S: "slang", T: "tijger", V: "vis", W: "wolf", Z: "zebra" },
    "een stad": { A: "Amsterdam", B: "Berlijn", D: "Delft", E: "Eindhoven", G: "Gent", H: "Haarlem", K: "Keulen", L: "Londen", M: "Madrid", P: "Parijs", R: "Rome", S: "Stockholm", T: "Tilburg", V: "Venetië", W: "Wenen", Z: "Zürich" },
    "een beroep": { A: "advocaat", B: "bakker", D: "docent", E: "elektricien", G: "glazenmaker", H: "huisarts", K: "kok", L: "leraar", M: "metselaar", P: "piloot", R: "rechter", S: "schilder", T: "timmerman", V: "verpleegkundige", W: "wetenschapper", Z: "zanger" }
  };
  var RONDES = 3;

  var ronde, letter, score, compScore, klaar, log, begin;
  var invoeren = CATS.map(function () {
    var e = document.createElement("input");
    e.type = "text"; e.autocapitalize = "off";
    e.style.cssText = "font:600 1rem system-ui;padding:.4rem .6rem;border:1px solid #e6e8f0;border-radius:9px;width:180px";
    return e;
  });
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:10px;align-items:center;max-width:640px";
  vlak.appendChild(scherm);
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);

  function nieuw() {
    ronde = 0; score = 0; compScore = 0; klaar = false; log = []; begin = Date.now();
    invoeren.forEach(function (e) { e.value = ""; e.disabled = false; });
    volgendeRonde();
  }
  function volgendeRonde() {
    if (ronde >= RONDES) return einde();
    ronde++;
    letter = LETTERS[Math.floor(Math.random() * LETTERS.length)];
    invoeren.forEach(function (e) { e.value = ""; e.disabled = false; });
    klad.textContent = "Ronde " + ronde + " van " + RONDES + ": letter " + letter + ". Vul in elke categorie een woord in.";
    teken();
    setTimeout(function () { invoeren[0].focus(); }, 40);
  }
  // computer kiest zijn woorden uit het woordenboek
  function computerWoorden() {
    var uit = {};
    CATS.forEach(function (cat) { uit[cat] = (DICT[cat] && DICT[cat][letter]) || ""; });
    return uit;
  }
  function bereken(pw, cw) {
    var ps = 0, cs = 0;
    CATS.forEach(function (cat) {
      var p = (pw[cat] || "").trim(), c = (cw[cat] || "").trim();
      var pOk = p.length >= 2 && p[0].toUpperCase() === letter;
      var cOk = c.length >= 2 && c[0].toUpperCase() === letter;
      var gelijk = pOk && cOk && p.toLowerCase() === c.toLowerCase();
      if (pOk) ps += gelijk ? 5 : 10;
      if (cOk) cs += gelijk ? 5 : 10;
    });
    return { ps: ps, cs: cs };
  }
  function klaarRonde() {
    if (klaar) return;
    var pw = {}; CATS.forEach(function (cat, i) { pw[cat] = invoeren[i].value; });
    var cw = computerWoorden();
    var r = bereken(pw, cw);
    score += r.ps; compScore += r.cs;
    CATS.forEach(function (cat, i) {
      var p = (pw[cat] || "").trim();
      var geldig = p.length >= 2 && p[0].toUpperCase() === letter;
      log.unshift(cat + ": jij \"" + (p || "-") + "\" (" + (p && geldig ? (cw[cat] && p.toLowerCase() === cw[cat].toLowerCase() ? "5" : "10") : "0") + "), computer \"" + (cw[cat] || "-") + "\"");
    });
    Speelhal.bezig(score);
    invoeren.forEach(function (e) { e.disabled = true; });
    setTimeout(volgendeRonde, 700);
  }
  function einde() {
    klaar = true;
    var win = score >= compScore;
    klad.textContent = "Klaar! Jij " + score + " punten, computer " + compScore + (win ? " -- gewonnen!" : ".");
    teken();
    Speelhal.klaar({ score: score, gewonnen: win, tijdMs: Date.now() - begin, zetten: ronde, detail: score + " tegen " + compScore });
  }
  function teken() {
    scherm.innerHTML = "";
    var kop = document.createElement("div");
    kop.style.cssText = "font:700 1.6rem system-ui;letter-spacing:.1rem";
    kop.textContent = "Letter " + (letter || "");
    scherm.appendChild(kop);
    CATS.forEach(function (cat, i) {
      var rij = document.createElement("div");
      rij.style.cssText = "display:flex;gap:8px;align-items:center;justify-content:center";
      var lbl = document.createElement("span"); lbl.textContent = cat; lbl.style.cssText = "font:600 .95rem system-ui;width:130px;text-align:right";
      rij.appendChild(lbl); rij.appendChild(invoeren[i]);
      scherm.appendChild(rij);
    });
    var kb = document.createElement("button"); kb.type = "button"; kb.className = "knopje klein";
    kb.textContent = "Klaar"; kb.disabled = klaar; kb.addEventListener("click", klaarRonde);
    scherm.appendChild(kb);
    var stand = document.createElement("div"); stand.style.cssText = "font:700 .9rem system-ui;color:#6b7280";
    stand.textContent = "Jij: " + score + "  ·  computer: " + compScore; scherm.appendChild(stand);
    if (log.length) {
      var uit = document.createElement("div"); uit.style.cssText = "font:600 .8rem system-ui;color:#6b7280;white-space:pre-line;text-align:center";
      uit.textContent = log.slice(0, 6).join("\n"); scherm.appendChild(uit);
    }
  }

  window.spelRegels = {
    CATS: CATS, LETTERS: LETTERS, DICT: DICT, bereken: bereken,
    stelLetter: function (l) { letter = l; }, computerWoorden: computerWoorden
  };
  window.spelOpnieuw = nieuw;
  nieuw();
})();
