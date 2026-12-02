// Twintig vragen: raad het voorwerp met hooguit twintig ja/nee-vragen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var VOORWERPEN = [
    { naam: "hond", t: { levend: true, eetbaar: false, wielen: false, groot: false, thuis: true, dier: true, voertuig: false } },
    { naam: "olifant", t: { levend: true, eetbaar: false, wielen: false, groot: true, thuis: false, dier: true, voertuig: false } },
    { naam: "fiets", t: { levend: false, eetbaar: false, wielen: true, groot: false, thuis: true, dier: false, voertuig: true } },
    { naam: "auto", t: { levend: false, eetbaar: false, wielen: true, groot: true, thuis: false, dier: false, voertuig: true } },
    { naam: "trein", t: { levend: false, eetbaar: false, wielen: true, groot: true, thuis: false, dier: false, voertuig: true } },
    { naam: "appel", t: { levend: false, eetbaar: true, wielen: false, groot: false, thuis: true, dier: false, voertuig: false } },
    { naam: "brood", t: { levend: false, eetbaar: true, wielen: false, groot: false, thuis: true, dier: false, voertuig: false } },
    { naam: "kaas", t: { levend: false, eetbaar: true, wielen: false, groot: false, thuis: true, dier: false, voertuig: false } },
    { naam: "stoel", t: { levend: false, eetbaar: false, wielen: false, groot: false, thuis: true, dier: false, voertuig: false } },
    { naam: "vliegtuig", t: { levend: false, eetbaar: false, wielen: true, groot: true, thuis: false, dier: false, voertuig: true } }
  ];
  var VRAGEN = [
    { tekst: "Is het levend?", tag: "levend" },
    { tekst: "Kun je het eten?", tag: "eetbaar" },
    { tekst: "Heeft het wielen?", tag: "wielen" },
    { tekst: "Is het groot?", tag: "groot" },
    { tekst: "Vind je het meestal in huis?", tag: "thuis" },
    { tekst: "Is het een dier?", tag: "dier" },
    { tekst: "Is het een voertuig?", tag: "voertuig" }
  ];
  var MAX = 20;
  var geheim, gevraagd, geraden, aantal, klaar, paneel, meld;

  function nieuw() {
    vlak.innerHTML = "";
    geheim = VOORWERPEN[Math.floor(Math.random() * VOORWERPEN.length)];
    gevraagd = {}; geraden = {}; aantal = 0; klaar = false;
    var klad = document.createElement("p");
    klad.className = "klad";
    klad.textContent = "Stel ja/nee-vragen en raad het voorwerp binnen twintig vragen.";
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
    kop.textContent = "Vragen (" + aantal + "/" + MAX + ")";
    paneel.appendChild(kop);
    var rq = document.createElement("div");
    rq.style.display = "flex"; rq.style.gap = "6px"; rq.style.flexWrap = "wrap";
    VRAGEN.forEach(function (v, i) {
      var k = document.createElement("button");
      k.className = "knopje klein";
      k.textContent = v.tekst + (gevraagd[i] ? " -> " + gevraagd[i] : "");
      if (gevraagd[i]) k.disabled = true;
      else k.addEventListener("click", function () { vraag(i); });
      rq.appendChild(k);
    });
    paneel.appendChild(rq);
    var kop2 = document.createElement("p");
    kop2.style.fontWeight = "600"; kop2.style.marginTop = "12px";
    kop2.textContent = "Wat is het?";
    paneel.appendChild(kop2);
    var rr = document.createElement("div");
    rr.style.display = "flex"; rr.style.gap = "6px"; rr.style.flexWrap = "wrap";
    VOORWERPEN.forEach(function (p, i) {
      var k = document.createElement("button");
      k.className = "knopje klein";
      k.textContent = geraden[i] === false ? p.naam + " (fout)" : p.naam;
      k.addEventListener("click", function () { raad(i); });
      rr.appendChild(k);
    });
    paneel.appendChild(rr);
    meld.textContent = "Al " + aantal + " van " + MAX + " vragen gebruikt.";
  }

  function vraag(i) {
    if (klaar || aantal >= MAX) return;
    gevraagd[i] = geheim.t[VRAGEN[i].tag] ? "Ja" : "Nee";
    aantal++;
    Speelhal.bezig(0);
    toon();
  }

  function raad(i) {
    if (klaar || geraden[i] !== undefined) return;
    aantal++;
    if (VOORWERPEN[i].naam === geheim.naam) {
      klaar = true;
      Speelhal.klaar({ score: 0, zetten: aantal, gewonnen: true, detail: "geraden na " + aantal + " vragen" });
      return;
    }
    geraden[i] = false;
    if (aantal >= MAX) {
      klaar = true;
      Speelhal.klaar({ score: 0, zetten: aantal, gewonnen: false, detail: "niet geraden binnen twintig vragen" });
      return;
    }
    Speelhal.bezig(0);
    toon();
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
