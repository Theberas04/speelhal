// Muziekraden: raad welk liedje met de beschrijving bedoeld wordt.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var LIEDJES = [
    { oms: "Een verjaardagsliedje dat je elk jaar zingt met kaarsjes.", antwoord: "Lang zal ze leven", fout: ["Sinterklaas kapoentje", "De wielen van de bus", "Hoofd, schouders, knie en teen"] },
    { oms: "Kinderliedje over een dier dat in het water zwemt en 'kwak' zegt.", antwoord: "Alle eendjes zwemmen in het water", fout: ["Poesje mauw", "Olifantje in het bos", "Twee emmertjes water halen"] },
    { oms: "Sinterklaasliedje over een knecht en een stoomboot.", antwoord: "Zie ginds komt de stoomboot", fout: ["Sinterklaas is jarig", "Daar wordt aan de deur geklopt", "O kom er eens kijken"] },
    { oms: "Een liedje waarin je de hele tijd met je handen klapt.", antwoord: "Klap eens in je handjes", fout: ["Hoofd, schouders, knie en teen", "De wielen van de bus", "Ik zag twee beren"] },
    { oms: "Liedje over twee beren die broodjes smeren.", antwoord: "Ik zag twee beren", fout: ["Poesje mauw", "In de maneschijn", "Slaap kindje slaap"] },
    { oms: "Rustig slaapliedje om een kind in slaap te zingen.", antwoord: "Slaap kindje slaap", fout: ["Lang zal ze leven", "Daar is de kermis", "Op een grote paddenstoel"] },
    { oms: "Feestliedje over een paddenstoel met een kabouter.", antwoord: "Op een grote paddenstoel", fout: ["In de maneschijn", "Klap eens in je handjes", "Alle eendjes"] },
    { oms: "Liedje over schapen in de wei bij mooi weer.", antwoord: "In de wei daar staat een schaap", fout: ["Twee emmertjes water halen", "Olifantje in het bos", "Poesje mauw"] }
  ];
  var volgorde, ronde, score, klaar, begin;
  var kop = document.createElement("h2");
  kop.style.cssText = "margin:0 0 .3rem;font-size:1.05rem;";
  var oms = document.createElement("div");
  oms.style.cssText = "min-height:4rem;display:grid;place-items:center;text-align:center;font-size:1.05rem;max-width:340px;margin:8px auto;padding:1rem;" +
    "background:#fff;border-radius:12px;border:1px solid #e6e8f0;";
  var opties = document.createElement("div");
  opties.style.cssText = "display:flex;flex-direction:column;gap:8px;align-items:center;max-width:340px;margin:0 auto;";
  var meld = document.createElement("p");
  meld.className = "klaar-melding";
  vlak.appendChild(kop); vlak.appendChild(oms); vlak.appendChild(opties); vlak.appendChild(meld);

  function nieuw() {
    klaar = false; score = 0; ronde = 0; begin = Date.now();
    volgorde = LIEDJES.slice();
    for (var a = volgorde.length - 1; a > 0; a--) { var b = Math.floor(Math.random() * (a + 1)); var t = volgorde[a]; volgorde[a] = volgorde[b]; volgorde[b] = t; }
    startRonde();
  }

  function startRonde() {
    if (ronde >= volgorde.length) return einde();
    var l = volgorde[ronde];
    kop.textContent = "Liedje " + (ronde + 1) + " van " + volgorde.length + "  (score " + score + ")";
    meld.textContent = "";
    oms.textContent = l.oms;
    var keuzes = [l.antwoord].concat(l.fout);
    for (var a = keuzes.length - 1; a > 0; a--) { var b = Math.floor(Math.random() * (a + 1)); var t = keuzes[a]; keuzes[a] = keuzes[b]; keuzes[b] = t; }
    opties.innerHTML = "";
    keuzes.forEach(function (k) {
      var kn = document.createElement("button");
      kn.type = "button"; kn.className = "knopje klein";
      kn.style.cssText = "width:100%;max-width:320px;font-size:1rem;";
      kn.textContent = k;
      kn.addEventListener("click", function () { kies(k === l.antwoord); });
      opties.appendChild(kn);
    });
    Speelhal.bezig(score);
  }

  function kies(goed) {
    if (klaar) return;
    if (goed) { score += 100; ronde++; meld.textContent = "Goed!"; setTimeout(startRonde, 400); }
    else { score = Math.max(0, score - 25); meld.textContent = "Nee, dat is het niet."; }
    Speelhal.bezig(score);
  }

  function einde() {
    klaar = true;
    Speelhal.klaar({ score: score, tijdMs: Date.now() - begin, gewonnen: true, detail: "alle liedjes geraden" });
    kop.textContent = "Klaar! Score " + score;
    oms.textContent = ""; opties.innerHTML = "";
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
