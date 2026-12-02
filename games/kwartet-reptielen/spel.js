// Kwartet: reptielen. Verzamel alle vier de kaarten van een set.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var SETS = [{"naam": "Hagedissen", "kaarten": ["hagedis", "gekko", "leguaan", "skink"]}, {"naam": "Slangen", "kaarten": ["adder", "python", "cobra", "rattenslang"]}, {"naam": "Schildpadden", "kaarten": ["landschildpad", "zeeschildpad", "bijtschildpad", "moerasschildpad"]}, {"naam": "Krokodillen", "kaarten": ["krokodil", "alligator", "kaaiman", "gaviaal"]}];
  var speler, computer, pot, klaar, beurt, zetten, mislukt, melding;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:10px;max-width:640px;width:100%";
  vlak.appendChild(scherm);
  var meldingVak = document.createElement("p");
  meldingVak.className = "klad";
  meldingVak.style.minHeight = "1.2em";
  vlak.appendChild(meldingVak);

  function alleKaarten() {
    var uit = [];
    SETS.forEach(function (s, i) { s.kaarten.forEach(function (k) { uit.push({ set: i, naam: k }); }); });
    return uit;
  }
  function schud(a) {
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function kaartenVan(hand, i) { return hand.filter(function (k) { return k.set === i; }); }
  function aantalVan(hand, i) { return kaartenVan(hand, i).length; }
  function themasVan(hand) {
    var uit = [];
    for (var i = 0; i < SETS.length; i++) if (aantalVan(hand, i)) uit.push(i);
    return uit;
  }
  function kwartetVan(hand) {
    for (var i = 0; i < SETS.length; i++) if (aantalVan(hand, i) === 4) return i;
    return -1;
  }

  function nieuw() {
    var dek = schud(alleKaarten());
    speler = dek.slice(0, 6); computer = dek.slice(6, 12); pot = dek.slice(12);
    klaar = false; beurt = "speler"; zetten = 0; mislukt = 0;
    melding = "Jij begint. Vraag om kaarten van een set die je al hebt.";
    Speelhal.bezig(0);
    teken();
  }

  function spelerVraag(i) {
    if (klaar || beurt !== "speler") return;
    beurt = "wacht";
    var gekregen = kaartenVan(computer, i);
    if (gekregen.length) {
      computer = computer.filter(function (k) { return k.set !== i; });
      speler = speler.concat(gekregen);
      melding = "Je kreeg " + gekregen.length + " kaart(en) van " + SETS[i].naam + ".";
      mislukt = 0;
    } else {
      melding = "De computer had niets van " + SETS[i].naam + ".";
      mislukt++;
      if (pot.length) { speler.push(pot.pop()); melding += " Je pakt een kaart uit de pot."; }
    }
    zetten++;
    Speelhal.bezig(zetten);
    teken();
    if (eindeCheck()) return;
    if (mislukt >= 8 && !pot.length) { einde(false, "gelijkspel: geen kaarten meer"); return; }
    beurt = "computer";
    setTimeout(computerBeurt, 750);
  }

  function computerBeurt() {
    if (klaar) return;
    var opties = themasVan(computer);
    if (!opties.length) {
      if (pot.length) { computer.push(pot.pop()); beurt = "speler"; teken(); return; }
      einde(false, "de computer heeft geen kaarten meer"); return;
    }
    var beste = opties[0], top = -1;
    opties.forEach(function (s) { var n = aantalVan(speler, s); if (n > top) { top = n; beste = s; } });
    var gekregen = kaartenVan(speler, beste);
    if (gekregen.length) {
      speler = speler.filter(function (k) { return k.set !== beste; });
      computer = computer.concat(gekregen);
      melding = "De computer vroeg " + SETS[beste].naam + " en kreeg " + gekregen.length + " kaart(en).";
    } else {
      melding = "De computer vroeg " + SETS[beste].naam + ", je had niets.";
      if (pot.length) computer.push(pot.pop());
    }
    zetten++;
    teken();
    if (eindeCheck()) return;
    beurt = "speler";
    if (zetten > 140) einde(false, "gelijkspel na veel zetten");
  }

  function eindeCheck() {
    var ks = kwartetVan(speler);
    if (ks >= 0) {
      klaar = true;
      melding = "Kwartet! Je hebt " + SETS[ks].naam + " compleet.";
      teken();
      Speelhal.klaar({ score: zetten, zetten: zetten, gewonnen: true, detail: SETS[ks].naam + " compleet" });
      return true;
    }
    var kc = kwartetVan(computer);
    if (kc >= 0) {
      klaar = true;
      melding = "De computer heeft " + SETS[kc].naam + " compleet.";
      teken();
      Speelhal.klaar({ score: zetten, zetten: zetten, gewonnen: false, detail: "computer had " + SETS[kc].naam });
      return true;
    }
    return false;
  }

  function einde(gewonnen, detail) {
    klaar = true;
    melding = detail;
    teken();
    Speelhal.klaar({ score: zetten, zetten: zetten, gewonnen: gewonnen, detail: detail });
  }

  function teken() {
    scherm.innerHTML = "";
    meldingVak.textContent = melding;
    var titel = document.createElement("div");
    titel.style.fontWeight = "700";
    titel.textContent = "Jouw kaarten (" + speler.length + "):";
    scherm.appendChild(titel);
    SETS.forEach(function (s, i) {
      var n = aantalVan(speler, i);
      if (!n) return;
      var rij = document.createElement("div");
      rij.style.cssText = "display:flex;flex-wrap:wrap;gap:8px;align-items:center";
      var lbl = document.createElement("span");
      lbl.textContent = s.naam + " (" + n + "/4): " + kaartenVan(speler, i).map(function (k) { return k.naam; }).join(", ");
      rij.appendChild(lbl);
      if (beurt === "speler" && !klaar) {
        var b = document.createElement("button");
        b.type = "button"; b.className = "knopje klein"; b.textContent = "Vraag " + s.naam;
        (function (idx) { b.addEventListener("click", function () { spelerVraag(idx); }); })(i);
        rij.appendChild(b);
      }
      scherm.appendChild(rij);
    });
    if (!speler.length && beurt === "speler" && !klaar && pot.length) {
      var b2 = document.createElement("button");
      b2.type = "button"; b2.className = "knopje klein"; b2.textContent = "Pak een kaart uit de pot";
      b2.addEventListener("click", function () {
        if (pot.length) { speler.push(pot.pop()); melding = "Je pakt een kaart."; teken(); }
      });
      scherm.appendChild(b2);
    }
    var info = document.createElement("div");
    info.style.color = "#6b7280";
    info.textContent = "Computer heeft " + computer.length + " kaarten. Pot: " + pot.length + ".";
    scherm.appendChild(info);
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
