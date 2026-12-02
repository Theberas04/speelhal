// Wonen: huiswoorden
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var VRAGEN = [{"vraag": "Waar slaap je?", "antwoord": "slaapkamer", "opties": ["slaapkamer", "woonkamer", "keuken", "badkamer"]}, {"vraag": "Waar kook je?", "antwoord": "keuken", "opties": ["keuken", "woonkamer", "slaapkamer", "hal"]}, {"vraag": "Wat is de 'zolder'?", "antwoord": "ruimte onder het dak", "opties": ["ruimte onder het dak", "ruimte onder de grond", "ruimte achter het huis", "ruimte in de tuin"]}, {"vraag": "Wat is de 'kelder'?", "antwoord": "ruimte onder de grond", "opties": ["ruimte onder de grond", "ruimte onder het dak", "de begane grond", "de bovenste verdieping"]}, {"vraag": "Hoe heet een hok in de tuin voor spullen?", "antwoord": "schuur", "opties": ["schuur", "kelder", "zolder", "hal"]}, {"vraag": "Hoe heet de rand onderaan een raam?", "antwoord": "vensterbank", "opties": ["vensterbank", "plint", "latei", "kozijn"]}, {"vraag": "Waar hangt je jas bij binnenkomst?", "antwoord": "kapstok", "opties": ["kapstok", "boekenkast", "ladekast", "dressoir"]}, {"vraag": "Waar bewaar je eten koud?", "antwoord": "koelkast", "opties": ["koelkast", "fornuis", "wasmachine", "afzuigkap"]}, {"vraag": "Hoe heet de ruimte bij de voordeur binnen?", "antwoord": "hal", "opties": ["hal", "kelder", "zolder", "berging"]}, {"vraag": "Hoe heet een schuine opening in het dak met glas?", "antwoord": "dakraam", "opties": ["dakraam", "luik", "nis", "schoorsteen"]}];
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
