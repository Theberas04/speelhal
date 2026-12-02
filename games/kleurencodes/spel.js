// Kleurencodes: kraak de code van vier kleuren. Zwart = goede kleur op de goede plek, wit = goede kleur op de verkeerde plek.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var LENGTE = 4, KLEUREN = ["#c0272d", "#0f9d58", "#2563eb", "#f59e0b", "#7c3aed", "#0e7490"];
  var geheim, gok, lijst, pogingen, klaar, begin;
  var MAX = 10;
  var bord = document.createElement("div");
  bord.style.cssText = "width:min(340px,92vw);text-align:center;";
  bord.innerHTML = '<p class="klad">Kies vier kleuren en probeer de geheime code te raden.</p>';
  var gokRij = document.createElement("div");
  gokRij.style.cssText = "display:flex;gap:8px;justify-content:center;margin:8px 0;";
  var palet = document.createElement("div");
  palet.style.cssText = "display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin:8px 0;";
  var knop = document.createElement("button");
  knop.type = "button"; knop.className = "knopje klein"; knop.textContent = "Controleer";
  var lijst = document.createElement("div");
  lijst.style.cssText = "margin-top:8px;text-align:left;";
  var meld = document.createElement("p");
  meld.className = "klaar-melding";
  bord.appendChild(gokRij); bord.appendChild(palet); bord.appendChild(knop); bord.appendChild(lijst); bord.appendChild(meld);
  vlak.appendChild(bord);

  function nieuw() {
    klaar = false; pogingen = 0; begin = Date.now();
    geheim = [];
    for (var i = 0; i < LENGTE; i++) geheim.push(KLEUREN[Math.floor(Math.random() * KLEUREN.length)]);
    gok = [null, null, null, null];
    lijst.innerHTML = ""; meld.textContent = "";
    teken();
    Speelhal.bezig(0);
  }

  function teken() {
    gokRij.innerHTML = "";
    for (var i = 0; i < LENGTE; i++) {
      var v = document.createElement("div");
      v.style.cssText = "width:52px;height:52px;border-radius:10px;cursor:pointer;display:grid;place-items:center;" +
        "background:" + (gok[i] || "#fff") + ";border:2px solid #e6e8f0;font-weight:700;color:#94a3b8;";
      v.textContent = gok[i] ? "" : String(i + 1);
      (function (idx) { v.addEventListener("click", function () { gok[idx] = null; teken(); }); })(i);
      gokRij.appendChild(v);
    }
    palet.innerHTML = "";
    KLEUREN.forEach(function (k) {
      var b = document.createElement("button");
      b.type = "button";
      b.style.cssText = "width:40px;height:40px;border-radius:9px;border:2px solid #e6e8f0;cursor:pointer;background:" + k + ";";
      b.addEventListener("click", function () { zetKleur(k); });
      palet.appendChild(b);
    });
  }

  function zetKleur(k) {
    if (klaar) return;
    for (var i = 0; i < LENGTE; i++) if (!gok[i]) { gok[i] = k; teken(); return; }
    // alle vol: vervang de eerste
    gok[0] = k; teken();
  }

  function telFeedback() {
    var zwart = 0, wit = 0, g = geheim.slice(), p = gok.slice();
    for (var i = 0; i < LENGTE; i++) if (p[i] === g[i]) { zwart++; g[i] = null; p[i] = null; }
    for (var j = 0; j < LENGTE; j++) {
      if (p[j] && g.indexOf(p[j]) >= 0) { wit++; g[g.indexOf(p[j])] = null; }
    }
    return { zwart: zwart, wit: wit };
  }

  function controleer() {
    if (klaar) return;
    if (gok.indexOf(null) >= 0) { meld.textContent = "Vul eerst vier kleuren in."; return; }
    pogingen++;
    var fb = telFeedback();
    var regel = document.createElement("div");
    regel.style.cssText = "display:flex;gap:6px;align-items:center;margin:.25rem 0;";
    gok.forEach(function (k) {
      var s = document.createElement("div");
      s.style.cssText = "width:28px;height:28px;border-radius:6px;background:" + k + ";border:1px solid #e6e8f0;";
      regel.appendChild(s);
    });
    var info = document.createElement("span");
    info.className = "klad";
    info.style.marginLeft = "6px";
    info.textContent = fb.zwart + " zwart, " + fb.wit + " wit";
    regel.appendChild(info);
    lijst.insertBefore(regel, lijst.firstChild);
    Speelhal.bezig(Math.max(0, 900 - pogingen * 60));
    if (fb.zwart === LENGTE) return einde(true);
    if (pogingen >= MAX) return einde(false);
    gok = [null, null, null, null]; teken();
    meld.textContent = "Nog niet goed.";
  }

  function einde(gewonnen) {
    klaar = true;
    Speelhal.klaar({ score: gewonnen ? Math.max(0, 900 - pogingen * 60) : 0, tijdMs: Date.now() - begin, zetten: pogingen, gewonnen: gewonnen, detail: gewonnen ? "code gekraakt in " + pogingen + " pogingen" : "code niet gevonden" });
    meld.textContent = gewonnen ? "Gekraakt!" : "Helaas, de code bleef geheim.";
    gok = geheim.slice(); teken();
  }

  knop.addEventListener("click", controleer);

  window.spelOpnieuw = nieuw;
  nieuw();
})();
