// Sommenrace: teruggeven van wisselgeld: rekenvragen met wisselgeld.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var ONDERWERP = "wisselgeld";      // wisselgeld | klok-heel | klok-half | klok-vijf | tijd
  var MODUS = "tijd";              // punten (60 seconden) of tijd (12 vragen)
  var DOEL = 12, TIJD_LIMIET = 60000;
  var score = 0, goed = 0, fout = 0, klaar = false, begin = 0, vraag = null, tik = null;

  var doos = document.createElement("div");
  doos.style.cssText = "display:flex;flex-direction:column;gap:14px;align-items:center;max-width:560px;width:100%;";
  vlak.appendChild(doos);

  var klokvak = document.createElement("div");
  doos.appendChild(klokvak);
  var klok = document.createElement("canvas");
  klok.width = 170; klok.height = 170;
  klok.style.cssText = "background:#fff;border-radius:50%;";
  klokvak.appendChild(klok);

  var vraagTekst = document.createElement("p");
  vraagTekst.style.cssText = "font-size:1.3rem;font-weight:700;text-align:center;margin:0;";
  doos.appendChild(vraagTekst);

  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.cssText = "grid-template-columns:repeat(2,minmax(110px,1fr));gap:10px;width:100%;";
  doos.appendChild(rooster);

  var voet = document.createElement("p");
  voet.className = "klein";
  voet.style.textAlign = "center";
  doos.appendChild(voet);

  function geld(c) { return "\u20ac" + (c / 100).toFixed(2).replace(".", ","); }
  function mm(v) { return v < 10 ? "0" + v : "" + v; }
  function schud(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  function tekenKlok(h, m) {
    var c = klok.getContext("2d");
    c.clearRect(0, 0, 170, 170);
    c.save(); c.translate(85, 85);
    c.beginPath(); c.arc(0, 0, 78, 0, Math.PI * 2); c.fillStyle = "#fff"; c.fill();
    c.lineWidth = 4; c.strokeStyle = "#1f2937"; c.stroke();
    c.fillStyle = "#1f2937"; c.font = "bold 16px sans-serif"; c.textAlign = "center"; c.textBaseline = "middle";
    c.fillText("12", 0, -58); c.fillText("3", 58, 0); c.fillText("6", 0, 58); c.fillText("9", -58, 0);
    var uur = ((h % 12) + m / 60) * Math.PI / 6;
    var min = m * Math.PI / 30;
    c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.sin(uur) * 40, -Math.cos(uur) * 40);
    c.lineWidth = 7; c.strokeStyle = "#111827"; c.stroke();
    c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.sin(min) * 60, -Math.cos(min) * 60);
    c.lineWidth = 4; c.strokeStyle = "#dc2626"; c.stroke();
    c.beginPath(); c.arc(0, 0, 5, 0, Math.PI * 2); c.fillStyle = "#111827"; c.fill();
    c.restore();
  }

  function klokVraag(h, m, mSet, juistLabel) {
    var set = [juistLabel], budget = 0;
    while (set.length < 4 && budget++ < 300) {
      var hh = 1 + Math.floor(Math.random() * 12);
      var mmv = mSet[Math.floor(Math.random() * mSet.length)];
      var lbl = hh + ":" + mm(mmv);
      if (set.indexOf(lbl) < 0) set.push(lbl);
    }
    schud(set);
    return { tekst: "Hoe laat is het?", opties: set, juist: set.indexOf(juistLabel), klok: { h: h, m: m } };
  }

  function maakVraag() {
    if (ONDERWERP === "wisselgeld") {
      var prijs = (1 + Math.floor(Math.random() * 9)) * 100 + Math.floor(Math.random() * 20) * 5;
      var betaald = (Math.floor(prijs / 100) + 1) * 100;
      if (Math.random() < 0.5) betaald = (Math.floor(prijs / 500) + 1) * 500;
      var terug = betaald - prijs;
      var opts = [terug];
      while (opts.length < 4) { var d = terug + (Math.floor(Math.random() * 9) - 4) * 5; if (d > 0 && opts.indexOf(d) < 0) opts.push(d); }
      schud(opts);
      return { tekst: "Iets van " + geld(prijs) + ", betaald met " + geld(betaald) + ". Hoeveel wisselgeld?", opties: opts.map(geld), juist: opts.indexOf(terug), klok: null };
    }
    if (ONDERWERP === "tijd") {
      var sH = Math.floor(Math.random() * 23), sM = Math.floor(Math.random() * 12) * 5;
      var duur = [15, 20, 25, 30, 40, 45, 50, 60][Math.floor(Math.random() * 8)];
      var tot = sH * 60 + sM + duur, eH = Math.floor(tot / 60) % 24, eM = tot % 60;
      var juist = mm(eH) + ":" + mm(eM);
      var pool = [juist];
      while (pool.length < 4) { var ran = Math.floor(Math.random() * 1440); var lbl = mm(Math.floor(ran / 60)) + ":" + mm(ran % 60); if (pool.indexOf(lbl) < 0) pool.push(lbl); }
      schud(pool);
      return { tekst: "Het is " + mm(sH) + ":" + mm(sM) + ". Hoe laat is het over " + duur + " minuten?", opties: pool, juist: pool.indexOf(juist), klok: null };
    }
    var h, mSet, m;
    if (ONDERWERP === "klok-heel") { mSet = [0]; }
    else if (ONDERWERP === "klok-half") { mSet = [30]; }
    else { mSet = [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55]; }
    h = 1 + Math.floor(Math.random() * 12);
    m = mSet[Math.floor(Math.random() * mSet.length)];
    return klokVraag(h, m, mSet, h + ":" + mm(m));
  }

  function toon() {
    if (klaar) return;
    vraag = maakVraag();
    if (vraag.klok) { klokvak.style.display = "block"; tekenKlok(vraag.klok.h, vraag.klok.m); }
    else klokvak.style.display = "none";
    vraagTekst.textContent = vraag.tekst;
    rooster.innerHTML = "";
    vraag.opties.forEach(function (t, i) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje";
      b.style.cssText = "padding:16px;font-size:1.05rem;min-height:54px;";
      b.textContent = t;
      b.addEventListener("click", function () { antwoord(i); });
      rooster.appendChild(b);
    });
    voet.textContent = MODUS === "tijd"
      ? "Vraag " + (goed + fout + 1) + " van " + DOEL + "   -   Goed: " + goed
      : "Goed: " + goed + "   Fout: " + fout;
  }

  function antwoord(i) {
    if (klaar) return;
    if (i === vraag.juist) { goed++; score += 10; Speelhal.bezig(score); }
    else { fout++; }
    if (MODUS === "tijd" && goed + fout >= DOEL) return einde(true);
    toon();
  }

  function einde(gewonnen) {
    if (klaar) return;
    klaar = true;
    if (tik) { clearInterval(tik); tik = null; }
    Speelhal.klaar({ score: score, tijdMs: Date.now() - begin, zetten: goed + fout, gewonnen: gewonnen, detail: goed + " goed, " + fout + " fout" });
  }

  function nieuw() {
    score = 0; goed = 0; fout = 0; klaar = false; begin = Date.now();
    if (tik) { clearInterval(tik); tik = null; }
    Speelhal.bezig(0);
    if (MODUS === "punten") {
      tik = setInterval(function () { if (!klaar && Date.now() - begin >= TIJD_LIMIET) einde(goed >= 5); }, 250);
    }
    toon();
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
