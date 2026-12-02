// Spreekwoorden: wat betekent het?: tien meerkeuzevragen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var VRAGEN = [{"v": "Wat betekent het spreekwoord 'De aanhouder wint'?", "k": ["Wie stil is, krijgt gelijk.", "Wie doorzet, bereikt zijn doel.", "Wie hard loopt, komt eerst.", "Wie weinig doet, wint veel."], "j": 1}, {"v": "Wat betekent het spreekwoord 'Oost west, thuis best'?", "k": ["Thuis is het saai.", "Je moet naar het oosten.", "Het is nergens zo fijn als thuis.", "Reizen is vermoeiend."], "j": 2}, {"v": "Wat betekent het spreekwoord 'Wie het laatst lacht, lacht het best'?", "k": ["Lachen is besmettelijk.", "Uiteindelijk wint de gene die gelijk krijgt.", "Wie hard lacht, is blij.", "De laatst aankomende verliest."], "j": 1}, {"v": "Wat betekent het spreekwoord 'De appel valt niet ver van de boom'?", "k": ["Kinderen lijken vaak op hun ouders.", "Bomen groeien langzaam.", "Vruchten bederven snel.", "Je moet niet vallen."], "j": 0}, {"v": "Wat betekent het spreekwoord 'Na regen komt zonneschijn'?", "k": ["De zon gaat altijd op.", "Regen is goed voor planten.", "Het weer verandert altijd.", "Na een moeilijke tijd komt het weer goed."], "j": 3}, {"v": "Wat betekent het spreekwoord 'Beter een goede buur dan een verre vriend'?", "k": ["Je moet verhuizen.", "Een behulpzame buur is meer waard dan een vriend ver weg.", "Buren zijn belangrijker dan vrienden.", "Vrienden wonen altijd ver."], "j": 1}, {"v": "Wat betekent het spreekwoord 'Al is de leugen nog zo snel, de waarheid achterhaalt haar wel'?", "k": ["Liegen mag nooit.", "Leugens komen uiteindelijk uit.", "De waarheid is saai.", "Snelheid is belangrijk."], "j": 1}, {"v": "Wat betekent het spreekwoord 'Wie het kleine niet eert, is het grote niet weerd'?", "k": ["Je moet zuinig zijn.", "Grote dingen zijn het beste.", "Kleine cadeaus zijn leuk.", "Wie kleine dingen niet waardeert, verdient grote niet."], "j": 3}, {"v": "Wat betekent het spreekwoord 'Wie niet waagt, wie niet wint'?", "k": ["Winnen is niet alles.", "Je moet durven om iets te bereiken.", "Wie wint, waagt niets.", "Wagen zijn duur."], "j": 1}, {"v": "Wat betekent het spreekwoord 'Een appeltje voor de dorst'?", "k": ["Je moet fruit eten.", "Dorst hebben na het eten.", "Van appels krijg je dorst.", "Iets opzijleggen voor later."], "j": 3}];
  var AANTAL = Math.min(10, VRAGEN.length);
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
    teller.textContent = "Vraag " + (ronde + 1) + " van " + lijst.length + " \\u2014 " + score + " punten";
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