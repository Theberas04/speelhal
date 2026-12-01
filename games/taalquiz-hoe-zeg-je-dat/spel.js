// Taalquiz: hoe zeg je dat?: Kies de juiste of netste formulering.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var VRAGEN = [{"v": "Wat is correct?", "k": ["Zij gaan naar de markt.", "Zij gaat naar de markt.", "Hun gaat naar de markt.", "Hun gaan naar de markt."], "j": 0}, {"v": "Wat is correct?", "k": ["Ik ben groter dan hem.", "Ik ben groter dan hij.", "Ik ben groter als hij.", "Ik ben groter als hem."], "j": 1}, {"v": "Wat is correct?", "k": ["Het is koud als gisteren.", "Het is kouder als gisteren.", "Het is meer koud dan gisteren.", "Het is kouder dan gisteren."], "j": 3}, {"v": "Netste zakelijke aanhef?", "k": ["Geachte heer,", "Hey baas,", "Beste kerel,", "Hoi meneer,"], "j": 0}, {"v": "Wat is correct?", "k": ["Ik hoop dat je zult komt.", "Ik hoop je komt.", "Ik hoop dat je komt.", "Ik hoop dat je zal komen."], "j": 2}, {"v": "Wat is correct?", "k": ["Vragen aan u mag dat?", "Ik vraag u iets.", "Kan ik u wat vragen of niet?", "Mag ik u iets vragen?"], "j": 3}, {"v": "Wat is correct?", "k": ["De vergadering vind om drie uur plaats.", "De vergadering vindt plaats om drie uur.", "De vergadering is om drie uur plaats.", "De vergadering gebeurd om drie uur."], "j": 1}, {"v": "Netste afsluiting van een brief?", "k": ["Tot nooit,", "Met vriendelijke groet,", "Doeg,", "Groetjes en zo,"], "j": 1}, {"v": "Wat is correct?", "k": ["Hij heeft zijn fiets gestolen gekregen.", "Zijn fiets is gestolen.", "Zijn fiets heeft gestolen.", "Hij is zijn fiets gestolen."], "j": 0}];
  var AANTAL = Math.min(8, VRAGEN.length);
  var lijst, ronde, score, slot, klaar;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:14px;align-items:center;max-width:660px;width:100%";
  vlak.appendChild(scherm);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  function nieuw() {
    lijst = VRAGEN.slice().sort(function () { return Math.random() - 0.5; }).slice(0, AANTAL);
    ronde = 0; score = 0; slot = false; klaar = false;
    klad.textContent = "Kies het juiste antwoord.";
    Speelhal.bezig(0);
    teken();
  }

  function kies(i) {
    if (klaar || slot) return;
    var vraag = lijst[ronde];
    slot = true;
    if (i === vraag.j) { score += 10; klad.textContent = "Goed!"; }
    else { klad.textContent = "Helaas, het juiste antwoord is: " + vraag.k[vraag.j] + "."; }
    Speelhal.bezig(score);
    setTimeout(volgende, 900);
  }

  function volgende() {
    slot = false;
    ronde++;
    if (ronde >= lijst.length) return einde();
    teken();
  }

  function einde() {
    klaar = true;
    var max = lijst.length * 10;
    klad.textContent = "Klaar! " + score + " van " + max + " punten.";
    Speelhal.klaar({ score: score, gewonnen: score >= max / 2, detail: score / 10 + " van " + lijst.length + " goed" });
  }

  function teken() {
    scherm.innerHTML = "";
    var vraag = lijst[ronde];
    var teller = document.createElement("p");
    teller.className = "klad";
    teller.textContent = "Vraag " + (ronde + 1) + " van " + lijst.length;
    scherm.appendChild(teller);
    var kop = document.createElement("p");
    kop.style.cssText = "font-size:1.1rem;font-weight:600;text-align:center;margin:0";
    kop.textContent = vraag.v;
    scherm.appendChild(kop);
    var bord = document.createElement("div");
    bord.style.cssText = "display:flex;flex-direction:column;gap:8px;width:100%";
    vraag.k.forEach(function (optie, i) {
      var knop = document.createElement("button");
      knop.type = "button";
      knop.className = "knopje klein";
      knop.style.width = "100%";
      knop.textContent = optie;
      knop.addEventListener("click", function () { kies(i); });
      bord.appendChild(knop);
    });
    scherm.appendChild(bord);
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
