// Codekraker: raad de code en krijg per cijfer te horen of het goed, te hoog of te laag is.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var LENGTE = 4;
  var geheim, lijst, invoer, meld, pogingen, klaar, begin;
  var bord = document.createElement("div");
  bord.style.cssText = "width:min(340px,92vw);text-align:center;";
  bord.innerHTML = '<p class="klad">Raad een code van ' + LENGTE + ' cijfers (1-9). Per plek zie je goed, te hoog of te laag.</p>';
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
    geheim = "";
    for (var i = 0; i < LENGTE; i++) geheim += String(1 + Math.floor(Math.random() * 9));
    Speelhal.bezig(0);
  }

  function raad() {
    if (klaar) return;
    var g = (invoer.value || "").replace(/[^0-9]/g, "");
    if (g.length !== LENGTE) { meld.textContent = "Vul " + LENGTE + " cijfers in."; return; }
    pogingen++;
    var regel = document.createElement("div");
    regel.style.cssText = "display:flex;gap:6px;align-items:center;margin:.25rem 0;";
    var goed = 0;
    for (var i = 0; i < LENGTE; i++) {
      var vak = document.createElement("div");
      var hint;
      if (g[i] === geheim[i]) { hint = "goed"; goed++; vak.style.background = "#d1fae5"; vak.style.borderColor = "#0f9d58"; }
      else if (g[i] < geheim[i]) { hint = "te laag"; vak.style.background = "#dbeafe"; vak.style.borderColor = "#2563eb"; }
      else { hint = "te hoog"; vak.style.background = "#fee2e2"; vak.style.borderColor = "#c0272d"; }
      vak.style.cssText += "width:44px;height:44px;display:grid;place-items:center;font-weight:700;border-radius:8px;border:2px solid;";
      vak.textContent = g[i];
      vak.title = hint;
      regel.appendChild(vak);
      var lbl = document.createElement("span");
      lbl.className = "klad";
      lbl.style.cssText = "width:56px;font-size:.75rem;";
      lbl.textContent = hint;
      regel.appendChild(lbl);
    }
    lijst.insertBefore(regel, lijst.firstChild);
    invoer.value = "";
    Speelhal.bezig(Math.max(0, 900 - pogingen * 70));
    if (goed === LENGTE) einde();
    else meld.textContent = "Nog niet goed, probeer opnieuw.";
  }

  function einde() {
    klaar = true;
    meld.textContent = "Gekraakt! De code was " + geheim + ".";
    Speelhal.klaar({ score: Math.max(0, 900 - pogingen * 70), tijdMs: Date.now() - begin, zetten: pogingen, gewonnen: true, detail: "code " + geheim + " in " + pogingen + " pogingen" });
  }

  knop.addEventListener("click", raad);
  invoer.addEventListener("keydown", function (e) { if (e.key === "Enter") raad(); });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
