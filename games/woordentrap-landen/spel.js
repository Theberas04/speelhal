// Woordentrap: landen: typ het juiste land.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var MODUS = "punten";          // punten of tijd
  var SOORT = "trap";          // scramble | aanvul | trap
  var LANDEN = [];
  var TRAP = {"4": ["Peru", "Iran", "Irak", "Mali", "Laos", "Cuba", "Fiji", "Togo", "Oman"], "5": ["Kenia", "China", "Haiti", "India", "Nepal", "Japan", "Sudan", "Congo", "Chili", "Ghana", "Malta", "Tonga", "Samoa", "Qatar", "Jemen", "Niger", "Gabon"], "6": ["Mexico", "Panama", "Angola", "Bhutan", "Brunei", "Gambia", "Guinee", "Guyana", "Rwanda", "Zambia", "Uganda", "Canada", "Monaco", "Servie"], "7": ["IJsland", "Finland", "Marokko", "Senegal", "Somali", "Vietnam", "Tunesie", "Libanon", "Kroatie", "Albanie"], "8": ["Portugal", "Barbados", "Cambodja", "Colombia", "Djibouti", "Honduras", "Maleisie", "Zimbabwe", "Oekraine", "Thailand", "Tanzania"], "9": ["Nederland", "Australie", "Guatemala", "Indonesie", "Nicaragua", "Singapore", "Venezuela"]};
  var DOEL = 10, TIJD_LIMIET = 60000;
  var score = 0, goed = 0, fout = 0, klaar = false, begin = 0, tik = null, huidig = null, niveau = 4;

  var doos = document.createElement("div");
  doos.style.cssText = "display:flex;flex-direction:column;gap:14px;align-items:center;max-width:520px;width:100%;";
  vlak.appendChild(doos);
  var vraagEl = document.createElement("p");
  vraagEl.style.cssText = "font-size:1.4rem;font-weight:700;text-align:center;margin:0;";
  doos.appendChild(vraagEl);
  var rij = document.createElement("div");
  rij.style.cssText = "display:flex;gap:10px;width:100%;";
  doos.appendChild(rij);
  var invoer = document.createElement("input");
  invoer.type = "text"; invoer.autocapitalize = "none"; invoer.autocomplete = "off"; invoer.spellcheck = false;
  invoer.style.cssText = "flex:1;min-width:0;padding:14px;font-size:1.1rem;border:2px solid #cbd5e1;border-radius:10px;";
  rij.appendChild(invoer);
  var knop = document.createElement("button");
  knop.type = "button"; knop.className = "knopje"; knop.textContent = "Antwoord";
  knop.style.padding = "14px 16px";
  rij.appendChild(knop);
  var melding = document.createElement("p");
  melding.style.cssText = "font-weight:700;min-height:24px;text-align:center;";
  doos.appendChild(melding);
  var voet = document.createElement("p");
  voet.className = "klein"; voet.style.textAlign = "center";
  doos.appendChild(voet);

  function schud(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function schoon(s) { return (s || "").toLowerCase().trim(); }

  function maakVraag() {
    if (SOORT === "trap") { huidig = { vraag: "Noem een land met " + niveau + " letters.", lengte: niveau }; return huidig; }
    var land = LANDEN[Math.floor(Math.random() * LANDEN.length)];
    if (SOORT === "scramble") {
      huidig = { vraag: "Welk land kun je maken van: " + schud(land.split("")).join(" ").toUpperCase() + "?", antwoord: land };
    } else {
      var zicht = "";
      for (var i = 0; i < land.length; i++) {
        zicht += (i === 0 || i === land.length - 1 || Math.random() < 0.4) ? land[i] : "_";
      }
      huidig = { vraag: "Vul aan: " + zicht.split("").join(" "), antwoord: land };
    }
    return huidig;
  }

  function toon() {
    if (klaar) return;
    maakVraag();
    vraagEl.textContent = huidig.vraag;
    invoer.value = "";
    melding.textContent = "";
    voet.textContent = MODUS === "tijd"
      ? "Vraag " + (goed + fout + 1) + " van " + DOEL + "   -   Goed: " + goed
      : "Goed: " + goed + "   Fout: " + fout;
    invoer.focus();
  }

  function antwoord() {
    if (klaar) return;
    var tekst = schoon(invoer.value);
    if (!tekst) return;
    var juist;
    if (SOORT === "trap") {
      var lijst = TRAP["" + niveau] || [];
      juist = lijst.some(function (l) { return schoon(l) === tekst; });
    } else { juist = schoon(huidig.antwoord) === tekst; }
    if (juist) {
      goed++;
      score += SOORT === "trap" ? niveau * 5 : 10;
      melding.textContent = "Goed!";
      melding.style.color = "#16a34a";
      if (SOORT === "trap") { niveau++; if (niveau > 9) return einde(true); }
    } else {
      fout++;
      melding.textContent = SOORT === "trap" ? "Dat is geen land met " + niveau + " letters." : "Helaas, het was " + huidig.antwoord + ".";
      melding.style.color = "#dc2626";
      if (SOORT === "trap") return einde(false);
    }
    Speelhal.bezig(score);
    if (MODUS === "tijd" && goed + fout >= DOEL) return einde(true);
    toon();
  }

  function einde(gewonnen) {
    if (klaar) return;
    klaar = true;
    if (tik) { clearInterval(tik); tik = null; }
    Speelhal.klaar({ score: score, tijdMs: Date.now() - begin, zetten: goed + fout, gewonnen: gewonnen, detail: goed + " goed, " + fout + " fout" });
  }

  function nieuw() {
    score = 0; goed = 0; fout = 0; klaar = false; niveau = 4; begin = Date.now();
    if (tik) { clearInterval(tik); tik = null; }
    Speelhal.bezig(0);
    if (MODUS === "punten") tik = setInterval(function () { if (!klaar && Date.now() - begin >= TIJD_LIMIET) einde(goed >= 5); }, 250);
    toon();
  }

  knop.addEventListener("click", antwoord);
  invoer.addEventListener("keydown", function (e) { if (e.key === "Enter") antwoord(); });
  window.spelOpnieuw = nieuw;
  nieuw();
})();
