// Grafieken lezen: Wat zie je in de grafiek?
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var score, goed, fout, tijd, klaar, vraag, antwoord, extra, klokLoop;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:12px;align-items:center;max-width:600px";
  vlak.appendChild(scherm);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);
  var invoer = document.createElement("input");
  invoer.type = "text";
  invoer.inputMode = "numeric";
  invoer.autocomplete = "off";
  invoer.style.cssText = "font:700 1.5rem system-ui;padding:.5rem .9rem;border:1px solid #e6e8f0;" +
    "border-radius:10px;width:240px;text-align:center";

  var TOL = 0.001;

  // De vragenmaker: bij elke beurt een nieuwe opgave.
  var GEN = function () {

    var namen = ["ma", "di", "wo", "do", "vr"];
    var waarden = namen.map(function () { return 1 + Math.floor(Math.random() * 10); });
    var staven = namen.map(function (nm, i) { return { label: nm, waarde: waarden[i] }; });
    if (Math.random() < 0.5) {
      var hoogste = Math.max.apply(null, waarden);
      return { vraag: "Welke waarde hoort bij de langste staaf?", antwoord: hoogste, staven: staven };
    }
    var k = Math.floor(Math.random() * namen.length);
    return { vraag: "Hoe hoog is de staaf van " + namen[k] + "?", antwoord: waarden[k], staven: staven };
  };

  function isGoed(ruw) {
    var x = Number(String(ruw).replace(",", "."));
    return isFinite(x) && Math.abs(x - antwoord) <= TOL;
  }

  function nieuweVraag() {
    var som = GEN();
    vraag = som.vraag;
    antwoord = som.antwoord;
    extra = { staven: som.staven || null, tabel: som.tabel || null };
    invoer.value = "";
    invoer.placeholder = "typ je antwoord";
    teken();
    invoer.focus();
  }

  function nieuw() {
    score = 0; goed = 0; fout = 0; tijd = 60; klaar = false;
    Speelhal.bezig(0);
    klad.textContent = "Nog " + tijd + " seconden.";
    nieuweVraag();
    clearInterval(klokLoop);
    klokLoop = setInterval(function () {
      tijd--;
      klad.textContent = "Nog " + tijd + " seconden -- " + goed + " goed, " + fout + " fout";
      if (tijd <= 0) einde();
    }, 1000);
  }

  function geefAntwoord() {
    if (klaar) return;
    var ruw = invoer.value.trim();
    if (ruw === "") return;
    if (isGoed(ruw)) {
      goed++;
      score += 10;
      Speelhal.bezig(score);
      nieuweVraag();
    } else {
      fout++;
      score = Math.max(0, score - 3);
      Speelhal.bezig(score);
      invoer.value = "";
      invoer.placeholder = "probeer nog";
    }
  }

  function einde() {
    klaar = true;
    clearInterval(klokLoop);
    scherm.innerHTML = "";
    klad.textContent = "Klaar: " + score + " punten -- " + goed + " goed, " + fout + " fout.";
    Speelhal.klaar({ score: score, tijdMs: (60 - Math.max(0, tijd)) * 1000, zetten: goed + fout,
      gewonnen: goed > fout, detail: goed + " goed, " + fout + " fout" });
  }

  function stavenTeken(lijst) {
    var vak = document.createElement("div");
    vak.style.cssText = "display:flex;align-items:flex-end;gap:14px;height:170px;padding:10px 16px;" +
      "background:#fff;border:1px solid #e6e8f0;border-radius:12px";
    var hoogste = 1;
    lijst.forEach(function (s) { if (s.waarde > hoogste) hoogste = s.waarde; });
    lijst.forEach(function (s) {
      var kolom = document.createElement("div");
      kolom.style.cssText = "display:flex;flex-direction:column;align-items:center;gap:4px;width:44px";
      var balk = document.createElement("div");
      var h = Math.round(110 * s.waarde / hoogste) + 6;
      balk.style.cssText = "width:34px;height:" + h + "px;border-radius:6px 6px 0 0;" +
        "background:linear-gradient(#7c3aed,#2563eb)";
      var lbl = document.createElement("span");
      lbl.style.cssText = "font:600 .8rem system-ui;color:#6b7280";
      lbl.textContent = s.label;
      kolom.appendChild(balk);
      kolom.appendChild(lbl);
      vak.appendChild(kolom);
    });
    return vak;
  }

  function tabelTeken(t) {
    var tabel = document.createElement("table");
    tabel.style.cssText = "border-collapse:collapse;background:#fff;border:1px solid #e6e8f0;border-radius:12px;overflow:hidden";
    var kop = document.createElement("tr");
    t.kop.forEach(function (c) {
      var th = document.createElement("th");
      th.textContent = c;
      th.style.cssText = "padding:.45rem .9rem;background:#f1f2f7;font:600 .9rem system-ui;text-align:left";
      kop.appendChild(th);
    });
    tabel.appendChild(kop);
    t.rijen.forEach(function (rij) {
      var tr = document.createElement("tr");
      rij.forEach(function (c) {
        var td = document.createElement("td");
        td.textContent = c;
        td.style.cssText = "padding:.4rem .9rem;border-top:1px solid #eef1f9;font:500 .95rem system-ui";
        tr.appendChild(td);
      });
      tabel.appendChild(tr);
    });
    return tabel;
  }

  function teken() {
    scherm.innerHTML = "";
    if (extra && extra.staven) scherm.appendChild(stavenTeken(extra.staven));
    if (extra && extra.tabel) scherm.appendChild(tabelTeken(extra.tabel));
    var vraagvak = document.createElement("div");
    vraagvak.style.cssText = "font:700 1.7rem system-ui;text-align:center";
    vraagvak.textContent = vraag;
    scherm.appendChild(vraagvak);
    scherm.appendChild(invoer);
    var knop = document.createElement("button");
    knop.className = "knopje klein";
    knop.textContent = "Antwoorden";
    knop.addEventListener("click", geefAntwoord);
    scherm.appendChild(knop);
  }

  invoer.addEventListener("keydown", function (e) { if (e.key === "Enter") geefAntwoord(); });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
