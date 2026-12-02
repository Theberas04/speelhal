// Emoji-puzzel: raad het spreekwoord uit de emoji's.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var VRAGEN = [
    { vraag: "🌧️ ➡️ ☀️", opties: ["Na regen komt zonneschijn", "Het regent pijpenstelen", "De zon schijnt altijd", "Een spatje in de oceaan"], goed: 0 },
    { vraag: "🐦 ✋", opties: ["Beter één vogel in de hand dan tien in de lucht", "Vogels van diverse pluimage", "De vogel is gevlogen", "Zo vrij als een vogel"], goed: 0 },
    { vraag: "🍎 🌳 ⬇️", opties: ["De appel valt niet ver van de boom", "Eén rotte appel bederft de mand", "Wie niet waagt, wie niet wint", "Appels en peren vergelijken"], goed: 0 },
    { vraag: "🐑 🚧", opties: ["Als één schaap over de dam is, volgen er meer", "Een zwart schaap in de familie", "Schaapjes tellen", "Zijn schaapjes op het droge hebben"], goed: 0 },
    { vraag: "🐢 🏁 🐇", opties: ["De aanhouder wint", "Wie het laatst lacht, lacht het best", "Met horten en stoten", "Haastige spoed is zelden goed"], goed: 0 },
    { vraag: "🐟 🌊 🌊", opties: ["Er zijn meer vissen in de zee", "Vissen naar complimenten", "Als een vis in het water", "Vis moet zwemmen"], goed: 0 },
    { vraag: "⏰ 💰", opties: ["Tijd is geld", "De tijd vliegt", "Beter laat dan nooit", "Zo vrij als een vogel"], goed: 0 },
    { vraag: "🔥 ➡️ 💨", opties: ["Waar rook is, is vuur", "Vuur met vuur bestrijden", "Olij... geen rook zonder vuur", "Iemand het vuur na aan de schenen leggen"], goed: 0 },
  ];
  var reeks, beurt, goed, klaar, begin, bezig;
  var kader = document.createElement("div");
  kader.style.cssText = "max-width:560px;width:100%;display:flex;flex-direction:column;gap:.8rem;";
  vlak.appendChild(kader);
  var kop = document.createElement("p");
  kop.style.cssText = "margin:0;text-align:center;font-size:2.4rem;line-height:1.3;";
  kader.appendChild(kop);
  var sub = document.createElement("p");
  sub.className = "klad"; sub.style.margin = "0"; sub.textContent = "Welk spreekwoord hoort bij deze emoji's?";
  kader.appendChild(sub);
  var opties = document.createElement("div");
  opties.className = "grid"; opties.style.gridTemplateColumns = "1fr";
  kader.appendChild(opties);
  var tussen = document.createElement("p");
  tussen.className = "klad"; tussen.style.margin = "0";
  kader.appendChild(tussen);

  function schud(a){ for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;} return a; }
  function nieuw() {
    var alle = schud(VRAGEN.slice());
    reeks = alle.slice(0, Math.min(8, alle.length)).map(function (v) {
      var ord = v.opties.map(function (_, i) { return i; }); schud(ord);
      return { vraag: v.vraag, opties: v.opties, goed: v.goed, ord: ord };
    });
    beurt = 0; goed = 0; klaar = false; bezig = false; begin = Date.now();
    Speelhal.bezig(0); toon();
  }
  function toon() {
    if (beurt >= reeks.length) return einde();
    var v = reeks[beurt];
    kop.textContent = v.vraag;
    tussen.textContent = "Vraag " + (beurt + 1) + " van " + reeks.length + ", goed: " + goed;
    opties.innerHTML = "";
    v.ord.forEach(function (orig) {
      var knop = document.createElement("button");
      knop.type = "button"; knop.className = "knopje klein";
      knop.textContent = v.opties[orig];
      knop.style.cssText = "aspect-ratio:auto;padding:.6rem .7rem;min-height:44px;text-align:left;";
      knop.addEventListener("click", function () { kies(orig, knop); });
      opties.appendChild(knop);
    });
  }
  function kies(orig, knop) {
    if (klaar || bezig) return;
    bezig = true;
    var v = reeks[beurt];
    if (orig === v.goed) { goed++; knop.style.background = "#d7f5e3"; knop.style.borderColor = "#0f9d58"; }
    else {
      knop.style.background = "#fde2e2"; knop.style.borderColor = "#c0272d";
      var g = opties.children[v.ord.indexOf(v.goed)];
      if (g) { g.style.background = "#d7f5e3"; g.style.borderColor = "#0f9d58"; }
    }
    tussen.textContent = (orig === v.goed ? "Goed!" : "Het juiste antwoord is " + v.opties[v.goed] + ".") + " Goed: " + goed;
    Speelhal.bezig(goed * 100);
    beurt++;
    setTimeout(function () { bezig = false; toon(); }, 1000);
  }
  function einde() {
    klaar = true;
    var gewonnen = goed >= Math.ceil(reeks.length * 0.6);
    kop.textContent = "🙂";
    tussen.textContent = goed + " van " + reeks.length + " goed.";
    Speelhal.klaar({ score: goed * 100, tijdMs: Date.now() - begin, zetten: reeks.length, gewonnen: gewonnen, detail: goed + " van " + reeks.length + " goed" });
  }
  window.spelOpnieuw = nieuw; nieuw();
})();