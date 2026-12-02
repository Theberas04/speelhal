// Raad het woord met plaatjes: landen: kies het juiste antwoord.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var SOORT = "plaatje";          // odd of plaatje
  var LANDEN = ["Nederland", "Frankrijk", "Duitsland", "Spanje", "Italie", "Belgie", "Portugal", "Griekenland", "Egypte", "China", "Japan", "Amerika", "Engeland", "Turkije", "Marokko", "Zweden"];
  var NIETLANDEN = [];
  var TEKENINGEN = [["molen", "Nederland"], ["eiffel", "Frankrijk"], ["piramide", "Egypte"], ["klokkentoren", "Engeland"], ["muur", "China"], ["vrijheid", "Amerika"], ["pisa", "Italie"]];  // [[naam, land], ...] voor plaatje
  var TIJD_LIMIET = 60000;
  var score = 0, goed = 0, fout = 0, ronde = 0, klaar = false, begin = 0, tik = null;

  var doos = document.createElement("div");
  doos.style.cssText = "display:flex;flex-direction:column;gap:12px;align-items:center;max-width:520px;width:100%;";
  vlak.appendChild(doos);
  var klokvak = document.createElement("div");
  doos.appendChild(klokvak);
  var doek = document.createElement("canvas");
  doek.width = 200; doek.height = 160;
  doek.style.cssText = "background:#eef2ff;border-radius:12px;";
  klokvak.appendChild(doek);
  var vraagEl = document.createElement("p");
  vraagEl.style.cssText = "font-size:1.25rem;font-weight:700;text-align:center;margin:0;";
  doos.appendChild(vraagEl);
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.cssText = "grid-template-columns:repeat(2,minmax(110px,1fr));gap:10px;width:100%;";
  doos.appendChild(rooster);
  var melding = document.createElement("p");
  melding.style.cssText = "font-weight:700;min-height:24px;";
  doos.appendChild(melding);
  var voet = document.createElement("p");
  voet.className = "klein";
  doos.appendChild(voet);

  function schud(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  function teken(naam) {
    var c = doek.getContext("2d");
    c.clearRect(0, 0, 200, 160);
    c.save(); c.translate(100, 145); c.strokeStyle = "#1f2937"; c.fillStyle = "#f59e0b"; c.lineWidth = 4; c.lineJoin = "round";
    if (naam === "molen") {
      c.beginPath(); c.moveTo(-12, 0); c.lineTo(-12, -60); c.lineTo(12, -60); c.lineTo(12, 0); c.closePath(); c.fill(); c.stroke();
      c.beginPath(); c.moveTo(0, -60); c.lineTo(-45, -95); c.lineTo(-15, -100); c.lineTo(0, -70); c.lineTo(15, -100); c.lineTo(45, -95); c.closePath(); c.fillStyle = "#dc2626"; c.fill(); c.stroke();
    } else if (naam === "eiffel") {
      c.fillStyle = "#475569";
      c.beginPath(); c.moveTo(-60, 0); c.lineTo(0, -130); c.lineTo(60, 0); c.closePath(); c.fill(); c.stroke();
      c.beginPath(); c.moveTo(-40, 0); c.lineTo(-30, 0); c.lineTo(-20, -45); c.lineTo(20, -45); c.lineTo(30, 0); c.lineTo(40, 0); c.closePath(); c.fillStyle = "#eef2ff"; c.fill();
      c.beginPath(); c.moveTo(-25, -55); c.lineTo(25, -55); c.lineWidth = 8; c.strokeStyle = "#475569"; c.stroke();
    } else if (naam === "piramide") {
      c.fillStyle = "#d97706";
      c.beginPath(); c.moveTo(-55, 0); c.lineTo(0, -110); c.lineTo(55, 0); c.closePath(); c.fill(); c.stroke();
      c.beginPath(); c.moveTo(0, -110); c.lineTo(-15, 0); c.lineWidth = 3; c.stroke();
    } else if (naam === "klokkentoren") {
      c.fillStyle = "#78716c";
      c.fillRect(-18, -110, 36, 110); c.strokeRect(-18, -110, 36, 110);
      c.beginPath(); c.moveTo(-24, -110); c.lineTo(0, -140); c.lineTo(24, -110); c.closePath(); c.fill(); c.stroke();
      c.beginPath(); c.arc(0, -80, 12, 0, Math.PI * 2); c.fillStyle = "#fff"; c.fill(); c.lineWidth = 3; c.stroke();
      c.beginPath(); c.moveTo(0, -80); c.lineTo(0, -88); c.stroke(); c.beginPath(); c.moveTo(0, -80); c.lineTo(7, -80); c.stroke();
    } else if (naam === "muur") {
      c.fillStyle = "#a16207";
      for (var r = 0; r < 3; r++) {
        for (var k = -2; k <= 2; k++) {
          if (r === 2 && k % 2 === 0) continue;
          c.fillRect(k * 30 - 12, -40 - r * 26, 24, 20); c.strokeRect(k * 30 - 12, -40 - r * 26, 24, 20);
        }
      }
    } else if (naam === "vrijheid") {
      c.fillStyle = "#0ea5e9";
      c.fillRect(-12, -70, 24, 70); c.strokeRect(-12, -70, 24, 70);
      c.beginPath(); c.moveTo(-12, -70); c.lineTo(-24, -95); c.lineTo(0, -100); c.lineTo(24, -95); c.lineTo(12, -70); c.closePath(); c.fill(); c.stroke();
      c.beginPath(); c.moveTo(20, -60); c.lineTo(20, -115); c.lineWidth = 6; c.strokeStyle = "#dc2626"; c.stroke();
      c.beginPath(); c.arc(20, -120, 8, 0, Math.PI * 2); c.fillStyle = "#f59e0b"; c.fill();
    } else if (naam === "pisa") {
      c.rotate(-0.18); c.fillStyle = "#94a3b8";
      for (var v = 0; v < 5; v++) { c.fillRect(-20, -22 * (v + 1), 40, 18); c.strokeRect(-20, -22 * (v + 1), 40, 18); }
    }
    c.restore();
  }

  function maakVraag() {
    if (SOORT === "odd") {
      klokvak.style.display = "none";
      var gekozen = schud(LANDEN.slice()).slice(0, 3);
      var nep = NIETLANDEN[Math.floor(Math.random() * NIETLANDEN.length)];
      var alle = schud(gekozen.concat([nep]));
      return { tekst: "Wat hoort er niet bij? Kies het woord dat geen land is.", opties: alle, juist: alle.indexOf(nep) };
    }
    var t = TEKENINGEN[Math.floor(Math.random() * TEKENINGEN.length)];
    klokvak.style.display = "block";
    teken(t[0]);
    var opties = [t[1]];
    while (opties.length < 4) { var l = LANDEN[Math.floor(Math.random() * LANDEN.length)]; if (opties.indexOf(l) < 0) opties.push(l); }
    schud(opties);
    return { tekst: "Welk land hoort bij de tekening?", opties: opties, juist: opties.indexOf(t[1]) };
  }

  function toon() {
    if (klaar) return;
    var v = maakVraag();
    vraagEl.textContent = v.tekst;
    rooster.innerHTML = "";
    v.opties.forEach(function (t, i) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje";
      b.style.cssText = "padding:16px;font-size:1rem;min-height:54px;";
      b.textContent = t;
      b.addEventListener("click", function () { antwoord(i, v); });
      rooster.appendChild(b);
    });
    voet.textContent = SOORT === "plaatje" ? ("Goed: " + goed + " van " + ronde + " van 8") : ("Goed: " + goed + "   Fout: " + fout);
  }

  function antwoord(i, v) {
    if (klaar || v.beantwoord) return;
    v.beantwoord = true;
    if (i === v.juist) { goed++; score += 10; melding.textContent = "Goed!"; melding.style.color = "#16a34a"; }
    else { fout++; melding.textContent = "Helaas."; melding.style.color = "#dc2626"; }
    Speelhal.bezig(score);
    if (SOORT === "plaatje") {
      ronde++;
      if (ronde >= 8) return einde(goed >= 6);
    }
    setTimeout(toon, 500);
  }

  function einde(gewonnen) {
    if (klaar) return;
    klaar = true;
    if (tik) { clearInterval(tik); tik = null; }
    Speelhal.klaar({ score: score, tijdMs: Date.now() - begin, zetten: goed + fout, gewonnen: gewonnen, detail: goed + " van " + (ronde || (goed + fout)) + " goed" });
  }

  function nieuw() {
    score = 0; goed = 0; fout = 0; ronde = 0; klaar = false; begin = Date.now();
    if (tik) { clearInterval(tik); tik = null; }
    Speelhal.bezig(0);
    if (SOORT === "odd") tik = setInterval(function () { if (!klaar && Date.now() - begin >= TIJD_LIMIET) einde(goed >= 5); }, 250);
    toon();
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
