// Verbind de woorden: koppel elk sportwoord aan de juiste omschrijving.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var PAREN = [["voetbal", "Je speelt het met een bal en een doel."], ["tennis", "Balsport met rackets over een net."], ["schaatsen", "Glijden over het ijs met scherpe ijzers."], ["zwemmen", "Baan je een weg door het water."], ["boksen", "Twee vechters met handschoenen in de ring."], ["hockey", "Met een stick en een bal op kunstgras."]];
  var gekozenWoord = null, koppen = {}, gevonden = 0, klaar = false;
  var kop = document.createElement("p");
  kop.className = "klad";
  kop.textContent = "Tik eerst een woord en dan de juiste omschrijving.";
  vlak.appendChild(kop);
  var bord = document.createElement("div");
  bord.style.cssText = "display:grid;grid-template-columns:1fr 1fr;gap:10px;max-width:640px;";
  vlak.appendChild(bord);
  var links = document.createElement("div");
  var rechts = document.createElement("div");
  links.style.cssText = "display:flex;flex-direction:column;gap:8px;";
  rechts.style.cssText = "display:flex;flex-direction:column;gap:8px;";
  bord.appendChild(links); bord.appendChild(rechts);

  function schud(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  function maakKnop(tekst, kant, sleutel) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "knopje";
    b.style.cssText = "text-align:left;min-height:48px;font-size:0.95rem;";
    b.textContent = tekst;
    b.addEventListener("click", function () { tik(kant, sleutel, b); });
    return b;
  }

  function nieuw() {
    gekozenWoord = null; gevonden = 0; klaar = false; koppen = {};
    Speelhal.bezig(0);
    links.innerHTML = ""; rechts.innerHTML = "";
    var ls = schud(PAREN.slice());
    var rs = schud(PAREN.slice());
    ls.forEach(function (p) { links.appendChild(maakKnop(p[0], "w", p[0])); });
    rs.forEach(function (p) { rechts.appendChild(maakKnop(p[1], "d", p[0])); });
  }

  function tik(kant, sleutel, knop) {
    if (klaar || knop.disabled) return;
    if (kant === "w") {
      gekozenWoord = sleutel;
      [].forEach.call(links.children, function (k) { k.style.background = ""; });
      knop.style.background = "#dbeafe";
      return;
    }
    if (!gekozenWoord) return;
    if (sleutel === gekozenWoord) {
      knop.style.background = "#d7f5e0"; knop.disabled = true;
      [].forEach.call(links.children, function (k) { if (k.textContent === gekozenWoord) { k.style.background = "#d7f5e0"; k.disabled = true; } });
      gekozenWoord = null; gevonden++;
      Speelhal.bezig(gevonden * 100);
      if (gevonden === PAREN.length) { klaar = true; Speelhal.klaar({ score: PAREN.length * 100, gewonnen: true, detail: "alle woorden verbonden" }); }
    } else {
      knop.style.background = "#fde2e2";
      setTimeout(function () { knop.style.background = ""; }, 400);
    }
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
