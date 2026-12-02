// Taalquiz: tien meerkeuzevragen over leestekens.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var VRAGEN = [{"v": "Kies de zin met de komma's op de juiste plek.", "k": ["Ik eet, graag appels peren en bananen.", "Ik eet graag appels peren en bananen.", "Ik eet graag appels, peren en bananen.", "Ik eet graag appels, peren, en, bananen."], "j": 2}, {"v": "Kies de zin met de komma's op de juiste plek.", "k": ["Toen het begon te regenen gingen we naar huis.", "Toen het begon te regenen, gingen we naar huis.", "Toen het begon te regenen, gingen, we naar huis.", "Toen, het begon te regenen gingen we naar huis."], "j": 1}, {"v": "Kies de zin met de komma's op de juiste plek.", "k": ["Jan Piet, en Marie komen ook.", "Jan, Piet, en, Marie komen ook.", "Jan, Piet en Marie komen ook.", "Jan Piet en Marie komen ook."], "j": 2}, {"v": "Kies de zin met de komma's op de juiste plek.", "k": ["Het is vandaag koud maar de zon schijnt.", "Het is vandaag, koud maar de zon schijnt.", "Het is vandaag koud, maar, de zon schijnt.", "Het is vandaag koud, maar de zon schijnt."], "j": 3}, {"v": "Kies de zin met de komma's op de juiste plek.", "k": ["Als je wilt, mag je meerijden.", "Als je wilt, mag, je meerijden.", "Als je, wilt mag je meerijden.", "Als je wilt mag je meerijden."], "j": 0}, {"v": "Kies de zin met de komma's op de juiste plek.", "k": ["In de lente bloeien de bloemen, in de zomer is het warm.", "In de lente, bloeien de bloemen in de zomer is het warm.", "In de lente bloeien de bloemen in de zomer is het warm.", "In de lente bloeien de bloemen, in de zomer, is het warm."], "j": 0}, {"v": "Kies de zin met de komma's op de juiste plek.", "k": ["Zij houdt, van lezen schrijven en tekenen.", "Zij houdt van lezen schrijven en tekenen.", "Zij houdt van lezen, schrijven en tekenen.", "Zij houdt van lezen, schrijven, en, tekenen."], "j": 2}, {"v": "Kies de zin met de komma's op de juiste plek.", "k": ["De trein vertrekt om acht uur, dus we moeten opschieten.", "De trein, vertrekt om acht uur dus we moeten opschieten.", "De trein vertrekt om acht uur, dus, we moeten opschieten.", "De trein vertrekt om acht uur dus we moeten opschieten."], "j": 0}, {"v": "Kies de zin met de komma's op de juiste plek.", "k": ["Eerst gaan we eten, daarna, kijken we televisie.", "Eerst gaan we eten daarna kijken we televisie.", "Eerst, gaan we eten daarna kijken we televisie.", "Eerst gaan we eten, daarna kijken we televisie."], "j": 3}, {"v": "Kies de zin met de komma's op de juiste plek.", "k": ["Wat is jouw lievelingskleur rood of blauw?", "Wat is jouw lievelingskleur, rood of blauw?", "Wat is, jouw lievelingskleur rood of blauw?", "Wat is jouw lievelingskleur, rood, of blauw?"], "j": 1}];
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