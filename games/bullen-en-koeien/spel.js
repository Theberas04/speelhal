// Bullen en koeien: raad de 4-cijferige code. Een bul = goed cijfer op de goede plek, een koe = goed cijfer op de verkeerde plek.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var LENGTE = 4;
  var geheim, lijst, invoer, meld, pogingen, klaar, begin;
  var bord = document.createElement("div");
  bord.style.cssText = "width:min(320px,90vw);text-align:center;";
  bord.innerHTML = '<p class="klad">Raad een code van ' + LENGTE + ' verschillende cijfers (0-9). "Bul" is een cijfer op de goede plek, "koe" een goed cijfer op de verkeerde plek.</p>';
  var rij = document.createElement("div");
  rij.style.cssText = "display:flex;gap:6px;justify-content:center;margin:8px 0;";
  invoer = document.createElement("input");
  invoer.type = "text"; invoer.inputMode = "numeric"; invoer.maxLength = LENGTE;
  invoer.placeholder = "bijv. 1234";
  invoer.style.cssText = "font:inherit;font-size:1.2rem;width:130px;text-align:center;padding:.4rem;border:1px solid #e6e8f0;border-radius:9px;";
  var knop = document.createElement("button");
  knop.type = "button"; knop.className = "knopje klein"; knop.textContent = "Raad";
  rij.appendChild(invoer); rij.appendChild(knop);
  lijst = document.createElement("div");
  lijst.style.cssText = "margin-top:8px;text-align:left;";
  meld = document.createElement("p");
  meld.className = "klaar-melding";
  bord.appendChild(rij); bord.appendChild(lijst); bord.appendChild(meld);
  vlak.appendChild(bord);

  function nieuw() {
    klaar = false; pogingen = 0; begin = Date.now();
    lijst.innerHTML = ""; meld.textContent = ""; invoer.value = "";
    var cijfers = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];
    for (var a = cijfers.length - 1; a > 0; a--) { var b = Math.floor(Math.random() * (a + 1)); var t = cijfers[a]; cijfers[a] = cijfers[b]; cijfers[b] = t; }
    geheim = cijfers.slice(0, LENGTE).join("");
    Speelhal.bezig(0);
  }

  function raad() {
    if (klaar) return;
    var g = (invoer.value || "").replace(/[^0-9]/g, "");
    if (g.length !== LENGTE) { meld.textContent = "Vul " + LENGTE + " cijfers in."; return; }
    var uniek = {}; var dubbel = false;
    g.split("").forEach(function (k) { if (uniek[k]) dubbel = true; uniek[k] = true; });
    if (dubbel) { meld.textContent = "Gebruik " + LENGTE + " verschillende cijfers."; return; }
    pogingen++;
    var bul = 0, koe = 0;
    for (var i = 0; i < LENGTE; i++) {
      if (g[i] === geheim[i]) bul++;
      else if (geheim.indexOf(g[i]) >= 0) koe++;
    }
    var regel = document.createElement("p");
    regel.style.cssText = "margin:.2rem 0;font-weight:600;";
    regel.textContent = g + "   " + bul + " bul, " + koe + " koe";
    lijst.insertBefore(regel, lijst.firstChild);
    invoer.value = "";
    Speelhal.bezig(Math.max(0, 1000 - pogingen * 60));
    if (bul === LENGTE) einde();
    else meld.textContent = "Nog niet goed, probeer opnieuw.";
  }

  function einde() {
    klaar = true;
    meld.textContent = "Gekraakt! De code was " + geheim + ".";
    Speelhal.klaar({ score: Math.max(0, 1000 - pogingen * 60), tijdMs: Date.now() - begin, zetten: pogingen, gewonnen: true, detail: "code " + geheim + " in " + pogingen + " pogingen" });
  }

  knop.addEventListener("click", raad);
  invoer.addEventListener("keydown", function (e) { if (e.key === "Enter") raad(); });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
