// Puzzelreeks van tien: tien kleine puzzels na elkaar.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var REEKS = [
    { v: "Ik ben even groot als 3 plus 4. Wie ben ik?", o: ["6", "7", "8", "9"], j: 1 },
    { v: "Welk getal is de helft van 30?", o: ["10", "15", "20", "25"], j: 1 },
    { v: "Welke maand heeft 28 dagen (of 29)?", o: ["Januari", "Februari", "Maart", "April"], j: 1 },
    { v: "Wat is 9 keer 9?", o: ["72", "81", "90", "99"], j: 1 },
    { v: "Hoeveel poten heeft een spin?", o: ["6", "8", "10", "12"], j: 1 },
    { v: "Welk dier legt eieren maar kan niet vliegen?", o: ["Kip", "Kip met een ei", "Pinguin", "Mus"], j: 2 },
    { v: "Wat volgt: 2, 4, 6, 8, ...?", o: ["9", "10", "11", "12"], j: 1 },
    { v: "Welke kleur krijg je met blauw en geel?", o: ["Groen", "Paars", "Oranje", "Bruin"], j: 0 },
    { v: "Hoeveel dagen heeft een week?", o: ["5", "6", "7", "8"], j: 2 },
    { v: "Wat is 100 min 1?", o: ["98", "99", "100", "101"], j: 1 }
  ];
  var stap, fouten, klaar, beginTijd;
  var sch = document.createElement("div");
  sch.style.cssText = "display:flex;flex-direction:column;gap:12px;align-items:center;max-width:520px";
  vlak.appendChild(sch);
  var meld = document.createElement("p"); meld.className = "klad";
  vlak.appendChild(meld);

  function nieuw() { stap = 0; fouten = 0; klaar = false; beginTijd = Date.now(); meld.textContent = ""; Speelhal.bezig(0); teken(); }
  function teken() {
    sch.innerHTML = "";
    if (klaar) return;
    var kop = document.createElement("div");
    kop.style.cssText = "font-weight:700";
    kop.textContent = "Puzzel " + (stap + 1) + " van " + REEKS.length;
    sch.appendChild(kop);
    var q = REEKS[stap];
    var vr = document.createElement("div"); vr.textContent = q.v; vr.style.fontSize = "1.05rem";
    sch.appendChild(vr);
    q.o.forEach(function (opt, i) {
      var b = document.createElement("button"); b.type = "button"; b.className = "knopje klein";
      b.textContent = opt;
      b.addEventListener("click", function () { kies(i); });
      sch.appendChild(b);
    });
  }
  function kies(i) {
    if (klaar) return;
    if (i === REEKS[stap].j) {
      stap++;
      Speelhal.bezig(stap * 10);
      if (stap >= REEKS.length) {
        klaar = true;
        meld.textContent = "Alle tien puzzels gedaan! (" + fouten + " fouten)";
        Speelhal.klaar({ score: Math.max(10, 300 - fouten * 10), tijdMs: Date.now() - beginTijd, gewonnen: true, detail: fouten + " fouten" });
        sch.innerHTML = "";
        return;
      }
      teken();
    } else {
      fouten++;
      meld.textContent = "Nee, probeer nog eens. (fouten: " + fouten + ")";
    }
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();