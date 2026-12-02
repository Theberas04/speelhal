// Reactiesnelheid testen: klik zodra het scherm groen wordt.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
    var kader=document.createElement("div");
  kader.style.cssText="display:flex;flex-direction:column;gap:12px;align-items:center;max-width:600px;width:100%";
  vlak.appendChild(kader);
  var klad=document.createElement("p"); klad.className="klad"; vlak.appendChild(klad);

  var veld, lijst, score, klaar, start, wachtTimer, ok, moment, ronde, tijden;
  function nieuw() {
    clearTimeout(wachtTimer);
    ronde = 0; tijden = []; score = 0; klaar = false; start = Date.now(); ok = false;
    kader.innerHTML = ""; klad.textContent = ""; Speelhal.bezig(0);
    veld = document.createElement("button");
    veld.style.cssText = "width:min(100%,420px);min-height:220px;border-radius:16px;border:none;font:700 1.4rem system-ui;color:#fff;background:#6b7280;cursor:pointer;transition:background .1s";
    veld.textContent = "Klik om te starten";
    veld.addEventListener("click", klik);
    kader.appendChild(veld);
    lijst = document.createElement("div"); lijst.className = "klad"; kader.appendChild(lijst);
    klad.textContent = "Klik op de knop, wacht tot hij groen wordt en klik dan zo snel mogelijk.";
  }
  function klik() {
    if (klaar) return;
    veld.style.background = "#6b7280";
    if (!ok && ronde === 0 && veld.textContent === "Klik om te starten") { wacht(); return; }
    if (!ok) { veld.textContent = "Te vroeg! Probeer opnieuw."; wacht(); return; }
    var dt = Date.now() - moment; tijden.push(dt); ok = false;
    ronde++;
    if (ronde >= 5) { veld.textContent = ""; return einde(); }
    veld.textContent = "Goed: " + dt + " ms. Klaar voor de volgende?";
    wachtTimer = setTimeout(wacht, 1200);
    klad.textContent = "Reactietijd " + ronde + " van 5.";
  }
  function wacht() {
    ok = false; veld.style.background = "#c0272d"; veld.textContent = "Wacht...";
    wachtTimer = setTimeout(function () {
      ok = true; moment = Date.now(); veld.style.background = "#0f9d58"; veld.textContent = "KLIK NU!";
    }, 800 + Math.floor(Math.random() * 2200));
  }
  function einde() {
    klaar = true;
    var som = tijden.reduce(function (a, b) { return a + b; }, 0);
    var gem = Math.round(som / Math.max(1, tijden.length));
    lijst.textContent = "Gemiddeld: " + gem + " ms over " + tijden.length + " pogingen.";
    Speelhal.klaar({ score: Math.max(0, 1000 - gem), tijdMs: gem, zetten: tijden.length, gewonnen: true, detail: "gemiddeld " + gem + " ms" });
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();