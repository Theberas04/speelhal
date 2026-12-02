// Puzzel met de schaduw: reken uit hoe laat het is aan de stand van de zon.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var AANTAL = 4, ronde = 0, zetten = 0, goed = 0, klaarVlag = false;
  var vraag = document.createElement("p"); vraag.className = "klad"; vraag.style.fontSize = "1rem";
  var tek = document.createElement("div");
  tek.style.cssText = "position:relative;width:320px;height:130px;border-bottom:2px solid #94a3b8;margin:10px auto;";
  var zon = document.createElement("div");
  var paal = document.createElement("div");
  var schaduw = document.createElement("div");
  var keuzes = document.createElement("div");
  keuzes.style.cssText = "display:flex;gap:8px;flex-wrap:wrap;justify-content:center;";
  var telling = document.createElement("p"); telling.className = "klad";
  vlak.appendChild(vraag); vlak.appendChild(tek); vlak.appendChild(keuzes); vlak.appendChild(telling);

  function teken(hoekGraden) {
    tek.innerHTML = "";
    zon.style.cssText = "position:absolute;width:26px;height:26px;border-radius:50%;background:#f59e0b;";
    var rad = hoekGraden * Math.PI / 180;
    zon.style.left = "40px"; zon.style.top = "0px";
    paal.style.cssText = "position:absolute;left:150px;bottom:0;width:6px;height:80px;background:#1b1f2a;";
    schaduw.style.cssText = "position:absolute;left:156px;bottom:0;height:4px;background:#94a3b8;width:" +
      Math.round(80 / Math.tan(rad)) + "px;";
    tek.appendChild(zon); tek.appendChild(paal); tek.appendChild(schaduw);
  }

  function schud(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  function nieuweVraag() {
    if (ronde >= AANTAL) { einde(); return; }
    var graden = 15 + Math.floor(Math.random() * 11) * 5;
    var juist = 6 + Math.round(graden / 15);
    var opties = [juist];
    var veilig = 0;
    while (opties.length < 4 && veilig < 200) {
      veilig++;
      var k = juist + (Math.floor(Math.random() * 7) - 3);
      if (k >= 5 && k <= 19 && opties.indexOf(k) < 0) opties.push(k);
    }
    schud(opties);
    teken(graden);
    vraag.textContent = "De zon staat " + graden + " graden boven de horizon (zon komt op om 6u). Hoe laat is het ongeveer?";
    keuzes.innerHTML = "";
    opties.forEach(function (o) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje klein";
      b.textContent = (o < 10 ? "0" : "") + o + ":00";
      b.addEventListener("click", function () { kies(o === juist, b); });
      keuzes.appendChild(b);
    });
    telling.textContent = "Schaduw " + (ronde + 1) + " van " + AANTAL + " - goed: " + goed + " - missers: " + zetten;
  }

  function kies(isGoed, knop) {
    if (klaarVlag || knop.disabled) return;
    knop.disabled = true;
    if (isGoed) goed++; else { zetten++; knop.style.opacity = "0.5"; }
    Speelhal.bezig(goed);
    setTimeout(function () { if (!klaarVlag) { ronde++; if (ronde >= AANTAL) einde(); else nieuweVraag(); } }, 650);
  }

  function einde() {
    klaarVlag = true; keuzes.innerHTML = "";
    telling.textContent = "Klaar. Goed: " + goed + " van " + AANTAL + " - missers: " + zetten;
    Speelhal.klaar({ score: goed, zetten: zetten, gewonnen: goed >= 2, detail: goed + " van " + AANTAL + " schaduwvragen goed" });
  }

  function nieuw() { ronde = 0; zetten = 0; goed = 0; klaarVlag = false; Speelhal.bezig(0); nieuweVraag(); }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
