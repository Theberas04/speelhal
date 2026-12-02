// Codeslot: kraak het cijferslot met hints over goede en juiste cijfers.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var LENGTE = 4, SOORTEN = 4, MAX = 10;
  var geheim, huidig, geschiedenis, klaar, meld;

  function nieuw() {
    vlak.innerHTML = "";
    geheim = [];
    for (var i = 0; i < LENGTE; i++) geheim.push(1 + Math.floor(Math.random() * SOORTEN));
    huidig = [];
    geschiedenis = [];
    klaar = false;
    hulptekst();
    teken();
    Speelhal.bezig(0);
  }

  var meldVak;

  function hulptekst() {
    var p = document.createElement("p");
    p.className = "klad";
    p.textContent = "Kies vier cijfers (1-4). Zwart = goed cijfer op de goede plek, wit = goed cijfer op de verkeerde plek.";
    vlak.appendChild(p);
  }

  function feedback(raad) {
    var exact = 0, i;
    for (i = 0; i < LENGTE; i++) if (raad[i] === geheim[i]) exact++;
    var telG = {}, telR = {};
    for (i = 0; i < LENGTE; i++) {
      telG[geheim[i]] = (telG[geheim[i]] || 0) + 1;
      telR[raad[i]] = (telR[raad[i]] || 0) + 1;
    }
    var totaal = 0;
    for (var d in telR) totaal += Math.min(telR[d], telG[d] || 0);
    return { zwart: exact, wit: totaal - exact };
  }

  function teken() {
    vlak.innerHTML = "";
    hulptekst();
    var slot = document.createElement("div");
    slot.style.display = "flex";
    slot.style.gap = "10px";
    slot.style.margin = "10px 0";
    for (var i = 0; i < LENGTE; i++) {
      var cel = document.createElement("div");
      cel.style.cssText = "width:48px;height:56px;display:grid;place-items:center;font-size:1.4rem;font-weight:700;" +
        "border:2px solid #cbd5e1;border-radius:8px;background:#fff;";
      cel.textContent = huidig[i] || "";
      slot.appendChild(cel);
    }
    vlak.appendChild(slot);

    var knoppen = document.createElement("div");
    knoppen.style.display = "flex";
    knoppen.style.gap = "8px";
    knoppen.style.flexWrap = "wrap";
    for (var d = 1; d <= SOORTEN; d++) {
      var knop = document.createElement("button");
      knop.className = "knopje klein";
      knop.textContent = d;
      knop.addEventListener("click", maakCijfer(d));
      knoppen.appendChild(knop);
    }
    var wis = document.createElement("button");
    wis.className = "knopje klein";
    wis.textContent = "Wis";
    wis.addEventListener("click", function () { if (!klaar) { huidig.pop(); teken(); } });
    var raad = document.createElement("button");
    raad.className = "knopje klein";
    raad.textContent = "Raad";
    raad.style.background = "#2563eb";
    raad.style.color = "#fff";
    raad.addEventListener("click", doenRaad);
    knoppen.appendChild(wis);
    knoppen.appendChild(raad);
    vlak.appendChild(knoppen);

    meldVak = document.createElement("div");
    meldVak.style.marginTop = "14px";
    geschiedenis.forEach(function (g) {
      var p = document.createElement("p");
      p.style.margin = "4px 0";
      var hint = "";
      for (var k = 0; k < g.zwart; k++) hint += "zwart ";
      for (var w = 0; w < g.wit; w++) hint += "wit ";
      p.textContent = g.raad.join(" ") + "  ->  " + (hint || "niets goed");
      meldVak.appendChild(p);
    });
    vlak.appendChild(meldVak);
  }

  function maakCijfer(d) {
    return function () {
      if (klaar || huidig.length >= LENGTE) return;
      huidig.push(d);
      teken();
    };
  }

  function doenRaad() {
    if (klaar || huidig.length !== LENGTE) return;
    var fb = feedback(huidig);
    geschiedenis.push({ raad: huidig.slice(), zwart: fb.zwart, wit: fb.wit });
    if (fb.zwart === LENGTE) {
      klaar = true;
      Speelhal.klaar({ score: 0, zetten: geschiedenis.length, gewonnen: true, detail: "slot gekraakt in " + geschiedenis.length + " beurten" });
      return;
    }
    huidig = [];
    if (geschiedenis.length >= MAX) {
      klaar = true;
      Speelhal.klaar({ score: 0, zetten: geschiedenis.length, gewonnen: false, detail: "na " + MAX + " beurten niet gekraakt" });
      return;
    }
    Speelhal.bezig(0);
    teken();
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
