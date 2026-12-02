// Woordladder: kleding -- verander steeds een letter tot je bij het doelwoord bent.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = ["das", "dak", "dik", "dok", "sok", "rok", "ruk", "rek", "rak", "bok", "jok", "hok", "wok",
    "dop", "top", "kop", "kom", "bom", "dom", "som", "los", "bos", "pot", "bot", "gat", "kat", "rat", "mat",
    "lat", "vat", "bad", "bed", "bid", "bod", "pet", "met", "net", "vet", "wet", "let", "pik", "tik", "mis",
    "vis", "jas", "kas", "pas", "tas", "was", "nek", "dek", "dun", "kun", "zon", "bon", "ton"];
  var START = "das", DOEL = "sok";
  var kader = document.createElement("div");
  kader.style.cssText = "display:flex;flex-direction:column;gap:12px;align-items:center;max-width:520px;width:100%";
  vlak.appendChild(kader);
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);
  var tegelsEl, abcEl, padEl, huidig, kies_, zetten_, score, klaar, start;
  var ABC = "abcdefghijklmnopqrstuvwxyz".split("");
  function schud(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  function nieuw() {
    huidig = START; kies_ = -1; zetten_ = 0; score = 0; klaar = false; start = Date.now();
    kader.innerHTML = ""; klad.textContent = ""; Speelhal.bezig(0);
    var kop = document.createElement("div");
    kop.style.cssText = "font:600 1.05rem system-ui;text-align:center";
    kop.textContent = "Verander een letter per stap en kom van " + START.toUpperCase() + " bij " + DOEL.toUpperCase() + ".";
    tegelsEl = document.createElement("div"); tegelsEl.style.cssText = "display:flex;gap:10px;justify-content:center";
    padEl = document.createElement("div"); padEl.className = "klad"; padEl.style.cssText += ";text-transform:uppercase;letter-spacing:.15rem";
    abcEl = document.createElement("div"); abcEl.style.cssText = "display:grid;grid-template-columns:repeat(7,1fr);gap:6px;width:100%";
    kader.appendChild(kop); kader.appendChild(tegelsEl); kader.appendChild(padEl); kader.appendChild(abcEl);
    ABC.forEach(function (c) {
      var b = document.createElement("button"); b.className = "knopje klein"; b.textContent = c;
      b.style.cssText += ";min-height:2.6rem;font-size:1rem";
      b.addEventListener("click", function () { letter(c); });
      abcEl.appendChild(b);
    });
    teken();
  }
  function teken() {
    tegelsEl.innerHTML = "";
    huidig.split("").forEach(function (c, i) {
      var b = document.createElement("button"); b.className = "knopje klein"; b.textContent = c.toUpperCase();
      b.style.cssText += ";min-width:3.4rem;min-height:3.4rem;font-size:1.4rem;font-weight:700";
      if (i === kies_) b.style.background = "#dbeafe";
      b.addEventListener("click", function () { kies_ = i; teken(); });
      tegelsEl.appendChild(b);
    });
    padEl.textContent = "stappen: " + zetten_ + " (doel: " + DOEL.toUpperCase() + ")";
  }
  function letter(c) {
    if (klaar) return;
    if (kies_ < 0) { klad.textContent = "Tik eerst een letter in het woord aan."; return; }
    var nieuw = huidig.split(""); nieuw[kies_] = c; nieuw = nieuw.join("");
    if (nieuw === huidig) return;
    if (WOORDEN.indexOf(nieuw) < 0) { klad.textContent = "\"" + nieuw.toUpperCase() + "\" is geen Nederlands woord."; return; }
    huidig = nieuw; zetten_++; kies_ = -1; score = Math.max(0, 100 - zetten_ * 10); Speelhal.bezig(0);
    klad.textContent = nieuw === DOEL ? "Gehaald!" : "Goed, nu: " + nieuw.toUpperCase();
    teken();
    if (huidig === DOEL) return einde(true);
    if (zetten_ >= 12) return einde(false);
  }
  function einde(gewonnen) {
    klaar = true;
    Speelhal.klaar({ score: score, tijdMs: Date.now() - start, zetten: zetten_, gewonnen: gewonnen,
      detail: gewonnen ? ("in " + zetten_ + " stappen") : "niet gehaald binnen 12 stappen" });
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();