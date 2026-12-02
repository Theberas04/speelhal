// Rekenen met breuken (groep 6): welk deel is gekleurd, of hoeveel is het samen?
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var AANTAL = 10, DMAX = 10, NMAX = 60, nr = 0, goed = 0, klaar = false, bezig = false, begin = Date.now(), som;
  var vraag = document.createElement("p");
  vraag.style.cssText = "font-size:1.5rem;font-weight:700;text-align:center;margin:12px 0;";
  var plaatje = document.createElement("div");
  plaatje.style.cssText = "display:flex;height:54px;width:100%;max-width:340px;margin:0 auto 12px;border-radius:8px;overflow:hidden;border:1px solid #cfd6e6;";
  var bord = document.createElement("div");
  bord.className = "grid";
  bord.style.cssText = "grid-template-columns:repeat(2,1fr);gap:12px;max-width:440px;width:100%;margin:0 auto;";
  var melding = document.createElement("p");
  melding.className = "klad";
  vlak.appendChild(vraag);
  vlak.appendChild(plaatje);
  vlak.appendChild(bord);
  vlak.appendChild(melding);

  function tussen(laag, hoog) { return laag + Math.floor(Math.random() * (hoog - laag + 1)); }

  function tekenBreuk(d, k) {
    plaatje.innerHTML = "";
    if (!d) { plaatje.style.display = "none"; return; }
    plaatje.style.display = "flex";
    for (var i = 0; i < d; i++) {
      var s = document.createElement("div");
      s.style.cssText = "flex:1;border-right:1px solid #cfd6e6;background:" + (i < k ? "#3b82f6" : "#f2f5fb") + ";";
      plaatje.appendChild(s);
    }
  }

  function maak() {
    var k = tussen(0, DMAX >= 5 ? 2 : 1), d, kleur, ant, tekst;
    if (k === 0) {
      d = tussen(2, DMAX); kleur = tussen(1, d - 1);
      ant = kleur + "/" + d; tekst = "Welk deel is gekleurd?";
      return { tekst: tekst, ant: ant, d: d, k: kleur,
        kand: [(d - kleur) + "/" + d, kleur + "/" + (d + 1), "1/" + d, kleur + "/" + (d - 1)] };
    }
    if (k === 1) {
      d = tussen(2, DMAX); var n = d * tussen(1, Math.max(1, Math.floor(NMAX / d))); var deel = tussen(1, d - 1);
      ant = String(deel * (n / d)); tekst = deel + "/" + d + " van " + n + " = ?";
      var a = deel * (n / d);
      return { tekst: tekst, ant: ant, d: 0, k: 0, kand: [String(a + 1), String(Math.max(0, a - 1)), String(a + d)] };
    }
    d = tussen(3, DMAX); var p = tussen(1, d - 2); var q = tussen(1, d - p);
    ant = (p + q) + "/" + d; tekst = p + "/" + d + " + " + q + "/" + d + " = ?";
    return { tekst: tekst, ant: ant, d: 0, k: 0, kand: [(p + q) + "/" + (d * 2), (p + q + 1) + "/" + d, Math.abs(p - q) + "/" + d] };
  }

  function knoppen(s) {
    var opties = [s.ant], poging = 0;
    while (opties.length < 4 && poging < 40) {
      poging++;
      var k = s.kand[tussen(0, s.kand.length - 1)];
      if (k && opties.indexOf(k) < 0) opties.push(k);
    }
    opties.sort(function () { return Math.random() - 0.5; });
    bord.innerHTML = "";
    opties.forEach(function (w) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "knopje";
      b.style.cssText = "aspect-ratio:auto;font-size:1.4rem;padding:14px;font-weight:700;";
      b.textContent = w;
      b.addEventListener("click", function () { antwoord(w, s.ant); });
      bord.appendChild(b);
    });
  }

  function volgende() { som = maak(); vraag.textContent = som.tekst; tekenBreuk(som.d, som.k); knoppen(som); }

  function antwoord(gekozen, juist) {
    if (klaar || bezig) return;
    bezig = true;
    if (gekozen === juist) { goed++; melding.textContent = "Goed!"; } else { melding.textContent = "Helaas, het was " + juist + "."; }
    nr++;
    Speelhal.bezig(goed);
    setTimeout(function () { bezig = false; if (nr >= AANTAL) { eindig(); return; } volgende(); }, 650);
  }

  function eindig() {
    klaar = true;
    Speelhal.klaar({ score: goed, tijdMs: Date.now() - begin, zetten: nr, gewonnen: goed >= 6,
      detail: goed + " van " + AANTAL + " goed" });
  }

  function nieuw() {
    nr = 0; goed = 0; klaar = false; bezig = false; begin = Date.now();
    melding.textContent = "";
    Speelhal.bezig(0);
    volgende();
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
