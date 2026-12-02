// Lettergrepen: techniek: tik de lettergrepen in de juiste volgorde.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");

  var RONDES = [["computer", "com-pu-ter"], ["toetsenbord", "toet-sen-bord"], ["batterij", "bat-te-rij"], ["machine", "ma-chi-ne"], ["robot", "ro-bot"], ["kabel", "ka-bel"], ["printer", "prin-ter"], ["monitor", "mo-ni-tor"], ["magneet", "mag-neet"], ["software", "soft-ware"]];
  var idx = 0, gebouwd = [], klaar = false, beginTijd = 0;
  var uitleg = document.createElement("p");
  uitleg.className = "klad";
  uitleg.textContent = "Klik de lettergrepen in de juiste volgorde.";
  var uitvak = document.createElement("p");
  uitvak.style.cssText = "font-size:1.6rem;font-weight:700;margin:14px 0;min-height:36px;";
  var opties = document.createElement("div");
  opties.className = "row";
  var melding = document.createElement("p");
  melding.className = "klein";
  vlak.appendChild(uitleg); vlak.appendChild(uitvak); vlak.appendChild(opties); vlak.appendChild(melding);

  function nieuw() { idx = 0; klaar = false; beginTijd = Date.now(); Speelhal.bezig(0); laad(); }
  function laad() {
    gebouwd = []; uitvak.textContent = ""; melding.textContent = "";
    var syll = RONDES[idx][1].split("-");
    var ls = syll.slice();
    for (var i = ls.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = ls[i]; ls[i] = ls[j]; ls[j] = t; }
    opties.innerHTML = "";
    ls.forEach(function (syl) {
      var b = document.createElement("button");
      b.className = "knopje"; b.textContent = syl;
      b.addEventListener("click", function () { kies(syl, b); });
      opties.appendChild(b);
    });
  }
  function kies(syl, b) {
    if (klaar || b.disabled) return;
    b.disabled = true; gebouwd.push(syl);
    uitvak.textContent = gebouwd.join("-");
    var juist = RONDES[idx][1].split("-");
    if (gebouwd.length === juist.length) {
      if (gebouwd.join("-") === juist.join("-")) {
        melding.style.color = "#0f9d58"; melding.textContent = "Goed!";
        idx++; Speelhal.bezig(idx);
        if (idx >= RONDES.length) { klaar = true; var ms = Date.now() - beginTijd; Speelhal.klaar({ score: Math.round(ms / 1000), tijdMs: ms, zetten: RONDES.length, gewonnen: true, detail: "alle woorden verdeeld" }); }
        else setTimeout(laad, 500);
      } else { melding.style.color = "#c0272d"; melding.textContent = "Niet goed, probeer opnieuw."; laad(); }
    }
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
