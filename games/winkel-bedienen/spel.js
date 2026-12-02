// Winkel bedienen: elke klant wil iets uit de winkel; lever het op tijd.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var ARTIKELEN = ["Brood", "Melk", "Kaas", "Appel", "Banaan"];
  var KLEUR = { Brood: "#c9a06a", Melk: "#e5e7eb", Kaas: "#f59e0b", Appel: "#c0272d", Banaan: "#fde047" };
  var order, rest, score, klaar, timer, begin;
  var klant = document.createElement("div");
  klant.style.cssText = "font-size:1.2rem;font-weight:700;min-height:3rem;display:grid;place-items:center;max-width:340px;margin:0 auto;";
  var tijd = document.createElement("div");
  tijd.style.cssText = "height:14px;background:#eef1f9;border-radius:7px;overflow:hidden;max-width:340px;margin:6px auto;";
  var tijdbalk = document.createElement("div");
  tijdbalk.style.cssText = "height:100%;width:100%;background:#0f9d58;transition:width .2s;";
  tijd.appendChild(tijdbalk);
  var schap = document.createElement("div");
  schap.style.cssText = "display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin-top:12px;max-width:340px;";
  var meld = document.createElement("p");
  meld.className = "klaar-melding";
  vlak.appendChild(klant); vlak.appendChild(tijd); vlak.appendChild(schap); vlak.appendChild(meld);
  var knoppen = {};
  ARTIKELEN.forEach(function (a) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "knopje klein";
    b.style.cssText = "width:96px;background:" + KLEUR[a] + ";color:" + (a === "Melk" || a === "Banaan" ? "#1b1f2a" : "#fff") + ";font-weight:700;";
    b.textContent = a;
    b.addEventListener("click", function () { lever(a); });
    schap.appendChild(b); knoppen[a] = b;
  });

  function nieuw() {
    if (timer) clearInterval(timer);
    klaar = false; score = 0; begin = Date.now();
    meld.textContent = "";
    nieuweKlant();
    timer = setInterval(function () {
      if (klaar) return;
      rest -= 0.1;
      tijdbalk.style.width = Math.max(0, rest / 8 * 100) + "%";
      tijdbalk.style.background = rest > 4 ? "#0f9d58" : (rest > 2 ? "#f59e0b" : "#c0272d");
      if (rest <= 0) mis();
    }, 100);
  }

  function nieuweKlant() {
    order = ARTIKELEN[Math.floor(Math.random() * ARTIKELEN.length)];
    rest = 8;
    tijdbalk.style.width = "100%";
    klant.textContent = "Klant wil: " + order;
    Speelhal.bezig(score);
  }

  function lever(a) {
    if (klaar) return;
    if (a === order) { score += 100; meld.textContent = "Bedankt!"; nieuweKlant(); }
    else { score = Math.max(0, score - 20); meld.textContent = "Dat wilde de klant niet."; Speelhal.bezig(score); }
  }

  function mis() {
    klaar = true; clearInterval(timer);
    klant.textContent = "De klant liep weg.";
    Speelhal.klaar({ score: score, tijdMs: Date.now() - begin, gewonnen: false, detail: "een klant wachtte te lang" });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
