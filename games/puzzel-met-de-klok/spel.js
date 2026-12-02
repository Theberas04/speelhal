// Puzzel met de klok: lees de wijzerstand en het verschil tussen de wijzers.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var AANTAL = 5, ronde = 0, zetten = 0, goed = 0, klaarVlag = false;
  var vraag = document.createElement("p");
  vraag.className = "klad"; vraag.style.fontSize = "1rem";
  var plaat = document.createElement("div");
  var keuzes = document.createElement("div");
  keuzes.style.cssText = "display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin-top:10px;";
  var telling = document.createElement("p"); telling.className = "klad";
  vlak.appendChild(vraag); vlak.appendChild(plaat); vlak.appendChild(keuzes); vlak.appendChild(telling);

  function klok(uur, min) {
    var c = document.createElement("div");
    c.style.cssText = "position:relative;width:150px;height:150px;border:3px solid #1b1f2a;" +
      "border-radius:50%;background:#fff;margin:0 auto;";
    for (var i = 0; i < 12; i++) {
      var t = document.createElement("div");
      t.style.cssText = "position:absolute;left:50%;top:4px;width:2px;height:8px;background:#94a3b8;" +
        "transform-origin:50% 71px;transform:translateX(-50%) rotate(" + (i * 30) + "deg);";
      c.appendChild(t);
    }
    var hh = document.createElement("div");
    hh.style.cssText = "position:absolute;left:50%;top:50%;width:4px;height:40px;background:#1b1f2a;" +
      "transform-origin:50% 100%;transform:translate(-50%,-100%) rotate(" + (((uur % 12) * 30) + min * 0.5) + "deg);border-radius:2px;";
    var mh = document.createElement("div");
    mh.style.cssText = "position:absolute;left:50%;top:50%;width:3px;height:60px;background:#2563eb;" +
      "transform-origin:50% 100%;transform:translate(-50%,-100%) rotate(" + (min * 6) + "deg);border-radius:2px;";
    c.appendChild(hh); c.appendChild(mh);
    var d = document.createElement("div");
    d.style.cssText = "position:absolute;left:50%;top:50%;width:10px;height:10px;background:#1b1f2a;" +
      "border-radius:50%;transform:translate(-50%,-50%);";
    c.appendChild(d);
    return c;
  }

  function hoek(uur, min) {
    var h = ((uur % 12) * 30) + min * 0.5;
    var m = min * 6;
    var d = Math.abs(h - m); if (d > 180) d = 360 - d;
    return Math.round(d);
  }

  function schud(a) {
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }

  function nieuweVraag() {
    if (ronde >= AANTAL) { einde(); return; }
    var uur = 1 + Math.floor(Math.random() * 11);
    var min = Math.floor(Math.random() * 12) * 5;
    var juist = hoek(uur, min);
    var opties = [juist];
    var veilig = 0;
    while (opties.length < 4 && veilig < 200) {
      veilig++;
      var k = juist + (Math.floor(Math.random() * 13) - 6) * 15;
      k = ((k % 360) + 360) % 360;
      if (opties.indexOf(k) < 0) opties.push(k);
    }
    schud(opties);
    vraag.textContent = "Hoeveel graden zit er tussen de twee wijzers?";
    plaat.innerHTML = ""; plaat.appendChild(klok(uur, min));
    keuzes.innerHTML = "";
    opties.forEach(function (o) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje klein";
      b.textContent = o + "\u00b0";
      b.addEventListener("click", function () { kies(o === juist, b); });
      keuzes.appendChild(b);
    });
    telling.textContent = "Vraag " + (ronde + 1) + " van " + AANTAL + " - goed: " + goed + " - missers: " + zetten;
  }

  function kies(isGoed, knop) {
    if (klaarVlag || knop.disabled) return;
    knop.disabled = true;
    if (isGoed) { goed++; } else { zetten++; knop.style.opacity = "0.5"; }
    Speelhal.bezig(goed);
    telling.textContent = "Vraag " + (ronde + 1) + " van " + AANTAL + " - goed: " + goed + " - missers: " + zetten;
    setTimeout(function () { if (!klaarVlag) { ronde++; if (ronde >= AANTAL) einde(); else nieuweVraag(); } }, 650);
  }

  function einde() {
    klaarVlag = true;
    keuzes.innerHTML = "";
    telling.textContent = "Klaar. Goed: " + goed + " van " + AANTAL + " - missers: " + zetten;
    Speelhal.klaar({ score: goed, zetten: zetten, gewonnen: goed >= 3, detail: goed + " van " + AANTAL + " klokvragen goed" });
  }

  function nieuw() { ronde = 0; zetten = 0; goed = 0; klaarVlag = false; Speelhal.bezig(0); nieuweVraag(); }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
