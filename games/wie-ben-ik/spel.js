// Wie ben ik: stel ja/nee-vragen en raad de persoon of het personage.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var PERSONEN = [
    { naam: "Max Verstappen", t: { vrouw: false, levend: true, sport: true, muziek: false, geschiedenis: false, fictie: false, nl: true } },
    { naam: "Anne Frank", t: { vrouw: true, levend: false, sport: false, muziek: false, geschiedenis: true, fictie: false, nl: true } },
    { naam: "Rembrandt", t: { vrouw: false, levend: false, sport: false, muziek: false, geschiedenis: true, fictie: false, nl: true } },
    { naam: "Johan Cruijff", t: { vrouw: false, levend: false, sport: true, muziek: false, geschiedenis: false, fictie: false, nl: true } },
    { naam: "Harry Potter", t: { vrouw: false, levend: false, sport: false, muziek: false, geschiedenis: false, fictie: true, nl: false } },
    { naam: "Sneeuwwitje", t: { vrouw: true, levend: false, sport: false, muziek: false, geschiedenis: false, fictie: true, nl: false } },
    { naam: "Taylor Swift", t: { vrouw: true, levend: true, sport: false, muziek: true, geschiedenis: false, fictie: false, nl: false } },
    { naam: "Vincent van Gogh", t: { vrouw: false, levend: false, sport: false, muziek: false, geschiedenis: true, fictie: false, nl: true } }
  ];
  var VRAGEN = [
    { tekst: "Is het een vrouw?", tag: "vrouw" },
    { tekst: "Leeft deze persoon nog?", tag: "levend" },
    { tekst: "Is het een sporter?", tag: "sport" },
    { tekst: "Is het een muzikant of zanger?", tag: "muziek" },
    { tekst: "Komt deze persoon uit de geschiedenis?", tag: "geschiedenis" },
    { tekst: "Bestaat deze persoon alleen in verhalen?", tag: "fictie" },
    { tekst: "Komt deze persoon uit Nederland?", tag: "nl" }
  ];
  var MAX_VRAGEN = 8;
  var geheim, gevraagd, geraden, aantal, klaar, paneel, meld;

  function nieuw() {
    vlak.innerHTML = "";
    geheim = PERSONEN[Math.floor(Math.random() * PERSONEN.length)];
    gevraagd = {}; geraden = {}; aantal = 0; klaar = false;
    var klad = document.createElement("p");
    klad.className = "klad";
    klad.textContent = "Stel ja/nee-vragen en raad daarna wie het is.";
    vlak.appendChild(klad);
    paneel = document.createElement("div");
    vlak.appendChild(paneel);
    meld = document.createElement("p");
    meld.className = "klad";
    vlak.appendChild(meld);
    Speelhal.bezig(0);
    toon();
  }

  function toon() {
    paneel.innerHTML = "";
    var kop = document.createElement("p");
    kop.style.fontWeight = "600";
    kop.textContent = "Vragen (" + aantal + "/" + MAX_VRAGEN + ")";
    paneel.appendChild(kop);
    var rq = document.createElement("div");
    rq.style.display = "flex"; rq.style.gap = "6px"; rq.style.flexWrap = "wrap";
    VRAGEN.forEach(function (v, i) {
      var k = document.createElement("button");
      k.className = "knopje klein";
      k.textContent = v.tekst + (gevraagd[i] ? " -> " + gevraagd[i] : "");
      if (gevraagd[i] || aantal >= MAX_VRAGEN) k.disabled = true;
      else k.addEventListener("click", function () { vraag(i); });
      rq.appendChild(k);
    });
    paneel.appendChild(rq);
    var kop2 = document.createElement("p");
    kop2.style.fontWeight = "600"; kop2.style.marginTop = "12px";
    kop2.textContent = "Wie is het?";
    paneel.appendChild(kop2);
    var rr = document.createElement("div");
    rr.style.display = "flex"; rr.style.gap = "6px"; rr.style.flexWrap = "wrap";
    PERSONEN.forEach(function (p, i) {
      var k = document.createElement("button");
      k.className = "knopje klein";
      k.textContent = geraden[i] === false ? p.naam + " (fout)" : p.naam;
      k.addEventListener("click", function () { raad(i); });
      rr.appendChild(k);
    });
    paneel.appendChild(rr);
    meld.textContent = "Al " + aantal + " vragen gesteld.";
  }

  function vraag(i) {
    if (klaar || aantal >= MAX_VRAGEN) return;
    gevraagd[i] = geheim.t[VRAGEN[i].tag] ? "Ja" : "Nee";
    aantal++;
    Speelhal.bezig(0);
    toon();
  }

  function raad(i) {
    if (klaar || geraden[i] !== undefined) return;
    aantal++;
    if (PERSONEN[i].naam === geheim.naam) {
      klaar = true;
      Speelhal.klaar({ score: 0, zetten: aantal, gewonnen: true, detail: "geraden na " + aantal + " vragen" });
      return;
    }
    geraden[i] = false;
    Speelhal.bezig(0);
    toon();
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
