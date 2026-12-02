// Taalquiz: tien meerkeuzevragen over afkortingen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var VRAGEN = [{"v": "Wat betekent de afkorting 'bijv.'?", "k": ["bijvoeglijk", "bijvals", "bijval", "bijvoorbeeld"], "j": 3}, {"v": "Wat betekent de afkorting 'd.w.z.'?", "k": ["de weg zal", "dus wat zei", "dat wordt gezegd", "dat wil zeggen"], "j": 3}, {"v": "Wat betekent de afkorting 'm.a.w.'?", "k": ["met alle woorden", "met andere woorden", "mede alle wegen", "naar aanleiding van"], "j": 1}, {"v": "Wat betekent de afkorting 'o.a.'?", "k": ["onder andere", "op aanwijzing", "oud en aanwezig", "onder alles"], "j": 0}, {"v": "Wat betekent de afkorting 'enz.'?", "k": ["en zo verder", "en zo", "einde zin", "en zoveel"], "j": 0}, {"v": "Wat betekent de afkorting 'i.p.v.'?", "k": ["in plaats voor", "in principe van", "in plaats van", "in plaatsbij"], "j": 2}, {"v": "Wat betekent de afkorting 't.w.v.'?", "k": ["terwijl was", "tegen wil en dank", "ter waarde van", "in waarde van"], "j": 2}, {"v": "Wat betekent de afkorting 'v.a.'?", "k": ["vanaf", "van aanslag", "vandaag af", "van achteren"], "j": 0}, {"v": "Wat betekent de afkorting 'n.a.v.'?", "k": ["naar aanleiding van", "na alle verhalen", "na aanvoering", "niet aanwezig"], "j": 0}, {"v": "Wat betekent de afkorting 'z.s.m.'?", "k": ["zonder meer", "zacht smal metaal", "zo spoedig mogelijk", "zeer spoedig meer"], "j": 2}];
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