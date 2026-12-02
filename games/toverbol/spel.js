// Toverbol: stel een vraag, schud en krijg een antwoord.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var ANTWOORDEN = [
    "Ja, zeker weten.", "Zeker niet.", "Misschien.", "Vraag het later nog eens.",
    "Daar kun je op rekenen.", "Ik betwijfel het.", "Zonder twijfel.", "Mijn bronnen zeggen nee.",
    "Het ziet er goed uit.", "Niet waar ik op hoopte.", "Ja, maar wees geduldig.", "Concentreer je en vraag opnieuw.",
    "Zoals het nu staat, ja.", "Reken er maar niet op.", "Absoluut.", "Het antwoord is onduidelijk."
  ];
  var vragen, klaar, bezig, begin;
  var kop = document.createElement("h2");
  kop.style.cssText = "margin:0 0 .3rem;font-size:1.05rem;";
  var bal = document.createElement("div");
  bal.style.cssText = "width:150px;height:150px;border-radius:50%;margin:10px auto;background:radial-gradient(circle at 35% 30%,#4b5563,#111827);" +
    "display:grid;place-items:center;padding:16px;text-align:center;color:#e5e7eb;font-size:.9rem;transition:transform .3s;";
  bal.textContent = "Stel een vraag...";
  var rij = document.createElement("div");
  rij.style.cssText = "display:flex;gap:6px;justify-content:center;margin-top:10px;flex-wrap:wrap;";
  var invoer = document.createElement("input");
  invoer.type = "text"; invoer.placeholder = "Jouw vraag";
  invoer.style.cssText = "font:inherit;padding:.45rem;border:1px solid #e6e8f0;border-radius:9px;width:200px;";
  var knop = document.createElement("button");
  knop.type = "button"; knop.className = "knopje klein"; knop.textContent = "Schud";
  rij.appendChild(invoer); rij.appendChild(knop);
  var meld = document.createElement("p");
  meld.className = "klad";
  vlak.appendChild(kop); vlak.appendChild(bal); vlak.appendChild(rij); vlak.appendChild(meld);

  function nieuw() {
    klaar = false; bezig = false; vragen = 0; begin = Date.now();
    bal.textContent = "Stel een vraag..."; meld.textContent = "De toverbol weet alles.";
    invoer.value = "";
    kop.textContent = "Toverbol";
    Speelhal.bezig(0);
  }

  function schud() {
    if (bezig) return;
    bezig = true;
    var vraag = (invoer.value || "").trim();
    if (vraag) { vragen++; bal.textContent = "De bol denkt na..."; }
    else bal.textContent = "De bol schudt...";
    bal.style.transform = "rotate(20deg) scale(.94)";
    var keer = 0;
    var tik = setInterval(function () {
      keer++;
      bal.style.transform = keer % 2 ? "rotate(-14deg) scale(.96)" : "rotate(14deg) scale(.96)";
      if (keer >= 5) {
        clearInterval(tik);
        bal.style.transform = "none";
        bal.textContent = ANTWOORDEN[Math.floor(Math.random() * ANTWOORDEN.length)];
        bezig = false;
        meld.textContent = "Vragen gesteld: " + vragen;
        Speelhal.bezig(vragen * 10);
      }
    }, 120);
  }

  knop.addEventListener("click", schud);
  invoer.addEventListener("keydown", function (e) { if (e.key === "Enter") schud(); });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
