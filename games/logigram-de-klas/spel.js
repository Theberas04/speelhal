// Logigram: de klas -- wie doet wat? Vul de tabel zó in dat alle aanwijzingen kloppen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var NAMEN = ["Tess", "Sam", "Noor", "Yusuf"];
  var KENMERKEN = ["muziek", "tekenen", "rekenen", "lezen"];
  var OPL_NAAM = [0, 1, 2, 3];
  var OPL_KENM = [0, 1, 2, 3];
  var AANWIJZINGEN = ["Yusuf zit niet op plek 3.", "Tess zit direct links van Sam.", "Wie rekent, zit op plek 3.", "Tess muziek maakt.", "Tess zit niet op plek 3.", "Sam zit direct naast Noor.", "Tess zit op plek 1.", "Wie tekent, zit niet op plek 1.", "Yusuf zit niet op plek 1.", "Wie muziek maakt, zit direct links van wie tekent.", "Wie tekent, zit niet op plek 3."];
  var zetten, klaar;
  var sch = document.createElement("div");
  sch.style.cssText = "display:flex;flex-direction:column;gap:10px;max-width:640px;align-items:center";
  vlak.appendChild(sch);
  var bord = document.createElement("div");
  bord.className = "grid";
  bord.style.gridTemplateColumns = "auto repeat(2, 130px)";
  bord.style.gap = "6px";
  var lijst = document.createElement("ul");
  lijst.style.cssText = "text-align:left;max-width:560px;font-size:.9rem;color:#3a4152;margin:0;padding-left:1.2rem";
  var meld = document.createElement("p"); meld.className = "klad";
  var knop = document.createElement("button");
  knop.type = "button"; knop.className = "knopje klein"; knop.textContent = "Controleer";
  sch.appendChild(bord); sch.appendChild(lijst); sch.appendChild(knop); sch.appendChild(meld);

  function nieuw() {
    zetten = 0; klaar = false;
    meld.textContent = "Vul elke plek in en druk op Controleer.";
    lijst.innerHTML = "";
    AANWIJZINGEN.forEach(function (a) { var li = document.createElement("li"); li.textContent = a; lijst.appendChild(li); });
    Speelhal.bezig(0);
    teken();
  }

  function maakSelect(opties, kolom) {
    var sel = document.createElement("select");
    sel.className = "knopje klein";
    sel.style.cssText = "padding:.3rem;width:130px";
    var leeg = document.createElement("option"); leeg.value = ""; leeg.textContent = "\u2026"; sel.appendChild(leeg);
    opties.forEach(function (o) { var op = document.createElement("option"); op.value = o; op.textContent = o; sel.appendChild(op); });
    sel.addEventListener("change", function () { zetten++; Speelhal.bezig(zetten); });
    return sel;
  }

  function teken() {
    bord.innerHTML = "";
    var koppen = ["Plek", "Naam", "Doet"];
    koppen.forEach(function (k) { var b = document.createElement("b"); b.textContent = k; bord.appendChild(b); });
    for (var p = 0; p < 4; p++) {
      var vak = document.createElement("b"); vak.textContent = "Plek " + (p + 1); bord.appendChild(vak);
      bord.appendChild(maakSelect(NAMEN));
      bord.appendChild(maakSelect(KENMERKEN));
    }
  }

  function lees() {
    var sels = bord.querySelectorAll("select"), uit = [];
    for (var i = 0; i < sels.length; i++) uit.push(sels[i].value);
    return uit;
  }

  function kijk() {
    if (klaar) return;
    var k = lees();
    for (var i = 0; i < k.length; i++) if (k[i] === "") { meld.textContent = "Nog niet alles is ingevuld."; return; }
    var goed = true;
    for (var p = 0; p < 4; p++) {
      if (k[p * 2] !== NAMEN[OPL_NAAM.indexOf(p)]) goed = false;
      if (k[p * 2 + 1] !== KENMERKEN[OPL_KENM.indexOf(p)]) goed = false;
    }
    if (goed) {
      klaar = true;
      meld.textContent = "Alles klopt!";
      Speelhal.klaar({ score: Math.max(1, 40 - zetten), zetten: zetten, gewonnen: true, detail: zetten + " zetten" });
    } else meld.textContent = "Nog niet alles klopt; kijk de aanwijzingen na.";
  }
  knop.addEventListener("click", kijk);

  window.spelOpnieuw = nieuw;
  nieuw();
})();
