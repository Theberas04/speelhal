// Logica: de taart voor de verjaardag: Wie heeft de taart gemaakt?
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var CFG = {"naam": "Logica: de taart voor de verjaardag", "icoon": "🎂", "uitleg": "Wie heeft de taart gemaakt?", "namen": ["oma Riet", "Lisa", "Karim", "Tom"], "kleuren": ["rode", "groene"], "noun": "schort", "plaatsen": ["in de keuken", "in de woonkamer"], "inleiding": "Er staat een taart klaar voor de verjaardag. Vier mensen waren thuis.", "vraag": "Wie heeft de taart gemaakt?"};
  var NAMEN = CFG.namen, KLEUREN = CFG.kleuren, PLAATSEN = CFG.plaatsen;
  var pogingen = 0, klaar = false, oplossing = -1, mensen = [], hints = [], maxPogingen = 3;
  var kop = document.createElement("p"); kop.className = "klad";
  var verhaal = document.createElement("p"); verhaal.className = "vraag"; verhaal.style.fontSize = "1.02rem"; verhaal.style.maxWidth = "560px";
  var hintvak = document.createElement("div"); hintvak.style.cssText = "text-align:left;max-width:520px;font-size:.98rem;line-height:1.5";
  var knoppen = document.createElement("div"); knoppen.className = "grid";
  knoppen.style.gridTemplateColumns = "repeat(2, minmax(110px, 180px))"; knoppen.style.gap = "10px"; knoppen.style.marginTop = "10px";
  vlak.appendChild(kop); vlak.appendChild(verhaal); vlak.appendChild(hintvak); vlak.appendChild(knoppen);

  function schud(a) { for (var i = a.length - 1; i > 0; i--) { var r = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[r]; a[r] = t; } return a; }
  function maakMensen() {
    mensen = NAMEN.map(function (n) { return { naam: n }; });
    var k = schud([KLEUREN[0], KLEUREN[0], KLEUREN[1], KLEUREN[1]]);
    var p = schud([PLAATSEN[0], PLAATSEN[0], PLAATSEN[1], PLAATSEN[1]]);
    mensen.forEach(function (m, i) { m.kleur = k[i]; m.plaats = p[i]; });
  }
  function bouw() {
    oplossing = Math.floor(Math.random() * NAMEN.length);
    maakMensen();
    var sol = mensen[oplossing], kandidaten = [];
    KLEUREN.forEach(function (kl) { if (kl !== sol.kleur) kandidaten.push({ tekst: "De dader droeg geen " + kl + " " + CFG.noun + ".", weg: function (m) { return m.kleur !== kl; } }); });
    PLAATSEN.forEach(function (pl) { if (pl !== sol.plaats) kandidaten.push({ tekst: "De dader was niet " + pl + ".", weg: function (m) { return m.plaats !== pl; } }); });
    NAMEN.forEach(function (n, i) { if (i !== oplossing) kandidaten.push({ tekst: "Het was niet " + n + ".", weg: function (m) { return m.naam !== n; } }); });
    kandidaten = schud(kandidaten);
    var gekozen = [], levend = NAMEN.map(function (_, i) { return i; }), i2 = 0;
    while (levend.length > 1 && i2 < kandidaten.length) {
      var cand = kandidaten[i2++];
      var nieuwLevend = levend.filter(function (idx) { return cand.weg(mensen[idx]); });
      if (nieuwLevend.length < levend.length) { gekozen.push(cand.tekst); levend = nieuwLevend; }
    }
    hints = gekozen;
    verhaal.textContent = CFG.inleiding + " " + CFG.vraag;
    hintvak.innerHTML = "";
    hints.forEach(function (h) { var p = document.createElement("p"); p.textContent = "\u2022 " + h; p.style.margin = "2px 0"; hintvak.appendChild(p); });
    knoppen.innerHTML = "";
    NAMEN.forEach(function (n, i) {
      var b = document.createElement("button"); b.type = "button"; b.className = "knopje klein"; b.textContent = n;
      b.addEventListener("click", function () { gok(i, b); });
      knoppen.appendChild(b);
    });
    kop.textContent = "Wie is het? (" + pogingen + " pogingen)";
  }
  function gok(i, b) {
    if (klaar) return;
    pogingen++;
    if (i === oplossing) {
      klaar = true; b.style.background = "#0f9d58"; b.style.color = "#fff";
      Speelhal.bezig(pogingen);
      Speelhal.klaar({ score: Math.max(0, 50 - pogingen * 10), zetten: pogingen, gewonnen: true, detail: "opgelost in " + pogingen + " pogingen" });
      return;
    }
    b.style.background = "#c0272d"; b.style.color = "#fff"; b.disabled = true;
    Speelhal.bezig(pogingen);
    if (pogingen >= maxPogingen) {
      klaar = true;
      Speelhal.klaar({ score: 0, zetten: pogingen, gewonnen: false, detail: "het was " + NAMEN[oplossing] });
      return;
    }
    kop.textContent = "Niet goed. Nog een poging. (" + pogingen + " pogingen)";
  }
  function nieuw() { pogingen = 0; klaar = false; Speelhal.bezig(0); bouw(); }
  window.spelOpnieuw = nieuw; nieuw();
})();
