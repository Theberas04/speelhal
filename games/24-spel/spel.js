// 24-spel: maak 24 met vier getallen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var score, goed, fout, tijd, klaar = false, vraag = "", doelGetallen, klokLoop;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:12px;align-items:center;max-width:560px";
  vlak.appendChild(scherm);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);
  var invoer = document.createElement("input");
  invoer.type = "text";
  invoer.autocomplete = "off";
  invoer.placeholder = "bijvoorbeeld (6-2)*6";
  invoer.style.cssText = "font:700 1.4rem system-ui;padding:.5rem .9rem;border:1px solid #e6e8f0;border-radius:10px;width:260px;text-align:center";
  function kan24(vals) {
    if (vals.length === 1) return Math.abs(vals[0] - 24) < 1e-6;
    for (var i = 0; i < vals.length; i++) for (var j = 0; j < vals.length; j++) {
      if (i === j) continue;
      var rest = [];
      for (var k = 0; k < vals.length; k++) if (k !== i && k !== j) rest.push(vals[k]);
      var a = vals[i], b = vals[j], kan = [a + b, a - b, a * b];
      if (Math.abs(b) > 1e-9) kan.push(a / b);
      for (var m = 0; m < kan.length; m++) if (kan24(rest.concat([kan[m]]))) return true;
    }
    return false;
  }
  var GEN = function () {
    var ns = [], poging = 0;
    while (poging < 300 && !kan24(ns)) {
      poging++; ns = [];
      for (var t = 0; t < 4; t++) ns.push(1 + Math.floor(Math.random() * 9));
    }
    doelGetallen = ns.slice();
    return { vraag: "Maak 24 met " + ns.join(", ") + " (elk getal precies een keer)" };
  };
  function bereken(tekst) {
    var i = 0;
    function leeg() { while (i < tekst.length && tekst[i] === " ") i++; }
    function getal() {
      leeg(); var s = i;
      while (i < tekst.length && "0123456789.".indexOf(tekst[i]) >= 0) i++;
      var n = Number(tekst.slice(s, i));
      return tekst.slice(s, i) !== "" && isFinite(n) ? n : NaN;
    }
    function factor() {
      leeg();
      if (tekst[i] === "(") { i++; var v = plus(); leeg(); if (tekst[i] === ")") i++; return v; }
      var teken = 1;
      while (tekst[i] === "-") { teken = -teken; i++; leeg(); }
      return teken * getal();
    }
    function maal() {
      var v = factor(); leeg();
      while (i < tekst.length && "+-*/x".indexOf(tekst[i]) >= 0 && "+-".indexOf(tekst[i]) < 0) {
        var op = tekst[i]; i++; var r = factor(); leeg();
        v = (op === "*" || op === "x") ? v * r : v / r;
      }
      return v;
    }
    function plus() {
      var v = maal(); leeg();
      while (i < tekst.length && (tekst[i] === "+" || tekst[i] === "-")) {
        var op = tekst[i]; i++; var r = maal(); leeg();
        v = op === "+" ? v + r : v - r;
      }
      return v;
    }
    var uit = plus(); leeg();
    return i >= tekst.length ? uit : NaN;
  }
  function isGoed(ruw) {
    var cijfers = ruw.match(/[0-9]+(\.[0-9]+)?/g) || [];
    var a = cijfers.map(Number).sort(function (p, q) { return p - q; });
    var b = doelGetallen.slice().sort(function (p, q) { return p - q; });
    if (a.length !== b.length) return false;
    for (var i = 0; i < a.length; i++) if (a[i] !== b[i]) return false;
    var w = bereken(ruw);
    return isFinite(w) && Math.abs(w - 24) < 1e-6;
  }
  function nieuweVraag() {
    vraag = GEN().vraag;
    invoer.value = "";
    teken();
    invoer.focus();
  }
  function nieuw() {
    score = 0; goed = 0; fout = 0; tijd = 120; klaar = false;
    Speelhal.bezig(0);
    klad.textContent = "Nog " + tijd + " seconden.";
    nieuweVraag();
    clearInterval(klokLoop);
    klokLoop = setInterval(function () {
      tijd--;
      klad.textContent = "Nog " + tijd + " seconden -- " + goed + " goed, " + fout + " fout";
      if (tijd <= 0) einde();
    }, 1000);
  }
  function geefAntwoord() {
    if (klaar) return;
    var ruw = invoer.value.trim();
    if (ruw === "" || !doelGetallen) return;
    if (isGoed(ruw)) {
      goed++; score += 20; Speelhal.bezig(score); nieuweVraag();
    } else {
      fout++; score = Math.max(0, score - 3); Speelhal.bezig(score);
      invoer.value = ""; invoer.placeholder = "probeer nog";
    }
  }
  function einde() {
    klaar = true;
    clearInterval(klokLoop);
    scherm.innerHTML = "";
    klad.textContent = "Klaar: " + score + " punten -- " + goed + " goed, " + fout + " fout.";
    Speelhal.klaar({ score: score, tijdMs: (120 - Math.max(0, tijd)) * 1000, zetten: goed + fout,
      gewonnen: goed > fout, detail: goed + " goed, " + fout + " fout" });
  }
  function teken() {
    scherm.innerHTML = "";
    var vraagvak = document.createElement("div");
    vraagvak.style.cssText = "font:700 1.8rem system-ui;text-align:center";
    vraagvak.textContent = vraag;
    scherm.appendChild(vraagvak);
    scherm.appendChild(invoer);
    var knop = document.createElement("button");
    knop.className = "knopje klein";
    knop.textContent = "Antwoorden";
    knop.addEventListener("click", geefAntwoord);
    scherm.appendChild(knop);
  }
  invoer.addEventListener("keydown", function (e) { if (e.key === "Enter") geefAntwoord(); });
  window.spelOpnieuw = nieuw;
  nieuw();
})();
