// Verkeer: bordentaal
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var VRAGEN = [{"vraag": "Een rood achthoekig bord met 'STOP'?", "antwoord": "stop en wacht", "opties": ["stop en wacht", "geef voorrang", "verboden in te rijden", "gevaar"]}, {"vraag": "Een rond bord met rode rand en '50'?", "antwoord": "maximumsnelheid 50", "opties": ["maximumsnelheid 50", "minimale snelheid", "advies 50", "einde 50"]}, {"vraag": "Een blauw rond bord met een witte pijl?", "antwoord": "verplichte rijrichting", "opties": ["verplichte rijrichting", "verboden richting", "gevaar", "parkeren"]}, {"vraag": "Een blauw vierkant bord met een witte P?", "antwoord": "parkeren toegestaan", "opties": ["parkeren toegestaan", "parkeren verboden", "tankstation", "rustplaats"]}, {"vraag": "Een rond blauw bord met een witte fiets?", "antwoord": "verplicht fietspad", "opties": ["verplicht fietspad", "verboden voor fietsers", "voetpad", "gevaar"]}, {"vraag": "Een rood rond bord met een witte streep?", "antwoord": "verboden in te rijden", "opties": ["verboden in te rijden", "einde alle verboden", "stop", "gevaar"]}, {"vraag": "Een driehoekig bord met overstekende kinderen?", "antwoord": "oversteekplaats voor kinderen", "opties": ["oversteekplaats voor kinderen", "verboden voor kinderen", "speelstraat", "gevaarlijke bocht"]}, {"vraag": "Een geel ruitvormig bord?", "antwoord": "voorrangsweg", "opties": ["voorrangsweg", "doodlopende weg", "eenrichting", "parkeren"]}, {"vraag": "Een rood driehoekig bord met een uitroepteken?", "antwoord": "gevaarlijke situatie", "opties": ["gevaarlijke situatie", "verboden in te rijden", "voorrang", "verplichte richting"]}, {"vraag": "Een blauw bord met een witte voetganger?", "antwoord": "voetpad", "opties": ["voetpad", "verboden voor voetgangers", "fietspad", "oversteekplaats"]}];
  var perRonde = 8;
  var vragen, index, score, goed, gedaan, beginTijd;

  var doos = document.createElement("div");
  doos.style.cssText = "max-width:540px;width:100%;text-align:center;";
  vlak.appendChild(doos);

  function schud(a) {
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function nieuw() {
    vragen = schud(VRAGEN.slice()).slice(0, Math.min(perRonde, VRAGEN.length));
    index = 0; score = 0; goed = 0; gedaan = false; beginTijd = Date.now();
    Speelhal.bezig(0);
    teken();
  }

  function teken() {
    if (gedaan) return;
    doos.innerHTML = "";
    if (index >= vragen.length) { eindig(); return; }
    var v = vragen[index];
    var kop = document.createElement("p");
    kop.style.cssText = "font-weight:600;margin:0 0 .6rem;";
    kop.textContent = v.vraag;
    doos.appendChild(kop);
    if (v.kleur) {
      var vak = document.createElement("div");
      vak.style.cssText = "width:100%;height:64px;border-radius:10px;border:1px solid #e6e8f0;margin-bottom:.6rem;background:" + v.kleur + ";";
      doos.appendChild(vak);
    }
    if (v.hint) {
      var h = document.createElement("p");
      h.className = "klad";
      h.style.margin = "0 0 .5rem";
      h.textContent = v.hint;
      doos.appendChild(h);
    }
    var rij = document.createElement("div");
    rij.className = "grid";
    rij.style.cssText = "grid-template-columns:1fr 1fr;gap:.5rem;";
    schud(v.opties.slice()).forEach(function (o) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "knopje klein";
      b.style.fontSize = "1rem";
      b.textContent = o;
      b.addEventListener("click", function () { kies(o, b); });
      rij.appendChild(b);
    });
    doos.appendChild(rij);
    var teller = document.createElement("p");
    teller.className = "klad";
    teller.textContent = "Vraag " + (index + 1) + " van " + vragen.length + "  \u00b7  goed " + goed;
    doos.appendChild(teller);
  }

  function kies(gekozen, knop) {
    if (gedaan) return;
    var v = vragen[index];
    if (!v) return;
    if (gekozen === v.antwoord) { goed++; score += 10; }
    else { score = Math.max(0, score - 3); knop.style.background = "#fde2e2"; }
    Speelhal.bezig(score);
    index++;
    setTimeout(teken, 220);
  }

  function eindig() {
    gedaan = true;
    Speelhal.klaar({
      score: score, tijdMs: Date.now() - beginTijd, zetten: goed,
      gewonnen: goed >= Math.ceil(vragen.length * 0.6),
      detail: goed + " van " + vragen.length + " goed"
    });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
