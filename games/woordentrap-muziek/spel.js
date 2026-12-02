// Woordentrap: muziek. Kies woorden die steeds een letter langer worden.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var LEN = [3, 4, 5, 6];
  var POOL = {
    3: ["POP", "RAP", "HIT"],
    4: ["JAZZ", "ROCK", "SOUL", "TOON"],
    5: ["PIANO", "ORGEL", "FLUIT", "BANJO", "CELLO", "TEMPO"],
    6: ["GITAAR", "ZANGER", "KORAAL"]
  };
  var score = 0, stap = 0, klaar = false, opties = [], juist = "";
  var kop = document.createElement("p"); kop.className = "klad"; vlak.appendChild(kop);
  var trapvak = document.createElement("div");
  trapvak.style.cssText = "font:700 1.3rem system-ui;text-align:center;min-height:2rem;letter-spacing:.4em";
  vlak.appendChild(trapvak);
  var rij = document.createElement("div");
  rij.style.cssText = "display:flex;gap:12px;flex-wrap:wrap;justify-content:center;margin:.6rem 0";
  vlak.appendChild(rij);
  var meld = document.createElement("p"); meld.className = "klad"; meld.style.minHeight = "1.2em";
  vlak.appendChild(meld);

  function schud(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function nieuwe() {
    var len = LEN[stap];
    juist = pick(POOL[len]);
    var anderen = [];
    LEN.forEach(function (l) { if (l !== len) anderen.push(pick(POOL[l])); });
    opties = schud([juist, anderen[0], anderen[1]]);
    teken();
  }
  function kies(w) {
    if (klaar) return;
    if (w === juist) { score += 10; stap++; meld.textContent = "Goed!"; meld.style.color = "#0f9d58"; Speelhal.bezig(score); }
    else { meld.textContent = "Helaas, " + juist + " heeft precies " + LEN[stap] + " letters."; meld.style.color = "#c0272d"; stap++; }
    if (stap >= LEN.length) return einde();
    nieuwe();
  }
  function einde() {
    klaar = true;
    trapvak.textContent = "";
    kop.textContent = "Klaar: " + (score / 10) + " van " + LEN.length + " treden gehaald.";
    Speelhal.klaar({ score: score, zetten: LEN.length, gewonnen: score >= 20, detail: (score / 10) + " treden gehaald" });
  }
  function teken() {
    var toon = "";
    for (var i = 0; i < LEN.length; i++) toon += (i === stap ? "[" + LEN[i] + "]" : " " + LEN[i] + " ");
    trapvak.textContent = toon;
    kop.textContent = "Trede " + (stap + 1) + " -- kies een muziekwoord van " + LEN[stap] + " letters.";
    rij.innerHTML = "";
    opties.forEach(function (w) {
      var kn = document.createElement("button");
      kn.type = "button"; kn.className = "knopje klein";
      kn.style.cssText = "font:600 1.1rem system-ui;min-width:110px;min-height:60px";
      kn.textContent = w;
      kn.addEventListener("click", function () { kies(w); });
      rij.appendChild(kn);
    });
  }
  function nieuw() { score = 0; stap = 0; klaar = false; meld.textContent = ""; Speelhal.bezig(0); nieuwe(); }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
