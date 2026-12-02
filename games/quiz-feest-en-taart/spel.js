// Quiz: tien meerkeuzevragen over feest en taart.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var VRAGEN = [["Wat blaas je uit op je verjaardagstaart?", "de kaarsjes", "de slinger", "de ballon"], ["Wat zit er meestal bovenop een taart?", "slagroom", "soep", "zand"], ["Wat gooi je in de lucht als iemand iets viert?", "confetti", "meel", "water"], ["Waaraan hang je een slinger op?", "aan het plafond", "in de oven", "in de vaatwasser"], ["Wat is een traktatie?", "iets lekkers om uit te delen", "een cadeau", "een uitnodiging"], ["Wat blaas je op met lucht?", "een ballon", "een kaars", "een bord"], ["Wat krijg je als je jarig bent?", "een cadeau", "een rekening", "een toets"], ["Waaruit schenk je limonade?", "uit een fles", "uit een pan", "uit een mand"], ["Hoe heet de dag waarop je jarig bent?", "je verjaardag", "je vakantie", "je bruiloft"], ["Wat zet je op je hoofd op een feestje?", "een feesthoed", "een helm", "een zwemkap"]];
  var volgorde, score, goed, klaar;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:12px;align-items:center;max-width:620px";
  vlak.appendChild(scherm);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  function nieuw() {
    volgorde = 0; score = 0; goed = 0; klaar = false;
    Speelhal.bezig(0);
    teken();
  }
  function kies(juist) {
    if (klaar) return;
    if (juist) { goed++; score += 10; Speelhal.bezig(score); klad.textContent = "Goed!"; }
    else klad.textContent = "Helaas, dat is niet juist.";
    volgorde++;
    if (volgorde >= VRAGEN.length) { einde(); return; }
    teken();
  }
  function einde() {
    klaar = true;
    scherm.innerHTML = "";
    klad.textContent = "Klaar: " + goed + " van " + VRAGEN.length + " goed (" + score + " punten).";
    Speelhal.klaar({ score: score, gewonnen: goed >= VRAGEN.length / 2, detail: goed + " van " + VRAGEN.length + " goed" });
  }
  function teken() {
    scherm.innerHTML = "";
    var v = VRAGEN[volgorde];
    var kop = document.createElement("div");
    kop.style.cssText = "font:700 1.25rem system-ui;text-align:center";
    kop.textContent = v[0];
    scherm.appendChild(kop);
    var opts = [[v[1], true], [v[2], false], [v[3], false]];
    for (var i = opts.length - 1; i > 0; i--) {
      var r = Math.floor(Math.random() * (i + 1));
      var t = opts[i]; opts[i] = opts[r]; opts[r] = t;
    }
    opts.forEach(function (o) {
      var k = document.createElement("button");
      k.type = "button";
      k.className = "knopje klein";
      k.style.cssText = "font-size:1.05rem;min-width:220px";
      k.textContent = o[0];
      k.addEventListener("click", function () { kies(o[1]); });
      scherm.appendChild(k);
    });
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();