// Quiz: tien meerkeuzevragen over het thema.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var VRAGEN = [["Waar kook je eten in?", ["pan", "bord", "glas"], 0], ["Wat zet je koud eten in?", ["koelkast", "oven", "ketel"], 0], ["Waar eet je soep mee?", ["lepel", "vork", "mes"], 0], ["Wat gebruik je om brood te snijden?", ["mes", "zeef", "garde"], 0], ["Waar drink je water uit?", ["glas", "bord", "deksel"], 0], ["Wat doe je in de pan om te bakken?", ["boter", "zeef", "kaneel"], 0], ["Waar wordt eten warm in?", ["oven", "glas", "bord"], 0], ["Wat is zoet?", ["suiker", "peper", "zout"], 0], ["Waar zit kokend water in?", ["ketel", "bord", "vork"], 0], ["Waarmee klop je eieren?", ["garde", "zeef", "mes"], 0]];
  var kop = document.createElement("p"); kop.style.cssText = "font-weight:600;text-align:center;max-width:520px;";
  var bord = document.createElement("div"); bord.className = "grid"; bord.style.gap = ".5rem"; bord.style.justifyItems = "center";
  vlak.appendChild(kop); vlak.appendChild(bord);
  var lijst, index, score, begin, klaar;
  function nieuw() { lijst = VRAGEN.slice(); index = 0; score = 0; begin = Date.now(); klaar = false; Speelhal.bezig(0); toon(); }
  function toon() {
    if (index >= lijst.length) return eindig();
    bord.innerHTML = "";
    var q = lijst[index];
    kop.textContent = "Vraag " + (index + 1) + " van " + lijst.length + "  -  " + q[0];
    q[1].forEach(function (optie, oi) {
      var b = document.createElement("button"); b.type = "button"; b.className = "knopje klein"; b.style.minWidth = "180px"; b.textContent = optie;
      b.addEventListener("click", function () {
        if (klaar) return;
        if (oi === q[2]) { b.style.background = "#d8f5e3"; score += 10; Speelhal.bezig(score); index++; setTimeout(toon, 300); }
        else { b.style.background = "#f8d7da"; b.disabled = true; }
      });
      bord.appendChild(b);
    });
  }
  function eindig() { klaar = true; Speelhal.klaar({ score: score, tijdMs: Date.now() - begin, gewonnen: true, detail: "quiz klaar" }); }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
