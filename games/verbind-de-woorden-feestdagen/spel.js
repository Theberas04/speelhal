// Verbind de woorden: feestdagen: verbind elk woord met de juiste omschrijving.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");

  var PAREN = [["kerstboom", "dennenboom met lichtjes en ballen"], ["pepernoten", "kleine kruidige koekjes van sinterklaas"], ["vuurwerk", "knalt en licht op bij oud en nieuw"], ["paasei", "eivorm met een verrassing, verstopt in de tuin"], ["slinger", "papieren versiering die je ophangt"], ["pompoen", "uitgehold met een eng gezicht voor halloween"]];
  var klaar = false, beginTijd = 0, gekozen = null, gedaan = 0;
  var uitleg = document.createElement("p");
  uitleg.className = "klad";
  uitleg.textContent = "Klik eerst een woord en dan de passende omschrijving.";
  var wrap = document.createElement("div");
  wrap.style.cssText = "display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:14px;";
  var links = document.createElement("div");
  var rechts = document.createElement("div");
  links.style.cssText = rechts.style.cssText = "display:flex;flex-direction:column;gap:8px;max-width:46%;";
  wrap.appendChild(links); wrap.appendChild(rechts);
  var melding = document.createElement("p");
  melding.className = "klein";
  vlak.appendChild(uitleg); vlak.appendChild(wrap); vlak.appendChild(melding);

  function schud(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  function nieuw() {
    klaar = false; beginTijd = Date.now(); gekozen = null; gedaan = 0; melding.textContent = "";
    Speelhal.bezig(0);
    links.innerHTML = ""; rechts.innerHTML = "";
    schud(PAREN).forEach(function (p) {
      var b = document.createElement("button");
      b.className = "knopje"; b.textContent = p[0];
      b.dataset.woord = p[0];
      b.addEventListener("click", function () { kiesWoord(b); });
      links.appendChild(b);
    });
    schud(PAREN).forEach(function (p) {
      var b = document.createElement("button");
      b.className = "knopje"; b.textContent = p[1]; b.style.fontSize = "0.85rem"; b.style.textAlign = "left";
      b.dataset.woord = p[0];
      b.addEventListener("click", function () { kiesOms(b); });
      rechts.appendChild(b);
    });
  }
  function kiesWoord(b) {
    if (klaar || b.disabled) return;
    if (gekozen) gekozen.style.outline = "";
    gekozen = b; b.style.outline = "3px solid #2563eb";
  }
  function kiesOms(b) {
    if (klaar || b.disabled) return;
    if (!gekozen) { melding.style.color = "#c0272d"; melding.textContent = "Kies eerst een woord links."; return; }
    if (b.dataset.woord === gekozen.dataset.woord) {
      b.disabled = true; b.style.background = "#bbf7d0"; gekozen.disabled = true; gekozen.style.background = "#bbf7d0";
      gekozen.style.outline = ""; gekozen = null; gedaan++; Speak();
      melding.style.color = "#0f9d58"; melding.textContent = "Juist!";
      if (gedaan >= PAREN.length) {
        klaar = true; var ms = Date.now() - beginTijd;
        Speelhal.klaar({ score: Math.round(ms / 1000), tijdMs: ms, zetten: PAREN.length, gewonnen: true, detail: "alles verbonden" });
      }
    } else { melding.style.color = "#c0272d"; melding.textContent = "Dat hoort er niet bij."; b.style.background = "#fecaca"; setTimeout(function () { b.style.background = ""; }, 400); }
  }
  function Speak() { Speelhal.bezig(gedaan); }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
