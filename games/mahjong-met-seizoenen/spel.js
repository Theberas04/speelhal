// Mahjong met seizoenen: mahjong solitaire. Alleen vrije stenen mogen weg; seizoenen en bloemen horen bij elkaar.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var CFG = {"seizoenen":true,"klok":false};
  // stenen met een gezicht; seizoenen en bloemen zijn eigen groepen (elk paar mag elk paar zijn).
  var SEIZOEN = ["\u6625", "\u590F", "\u79CB", "\u51AC"];        // lente, zomer, herfst, winter
  var BLOEM = ["\u6885", "\u862D", "\u83CA", "\u7AF9"];          // pruimebloesem, orchidee, chrysant, bamboe
  var SOORTEN = ["\u4E00", "\u4E8C", "\u4E09", "\u56DB", "\u4E94", "\u516D", "\u4E03", "\u516B", "\u4E5D",
    "\u4E2D", "\u767C", "\u767D", "\u6771", "\u5357", "\u897F", "\u5317"];
  var B = 10, RIJEN = 4;

  function schud(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  // lay-out met lagen: elke steen heeft x (0..9), y (0..3), z (0..2). Gaten maken stenen vrij.
  function maakPosities() {
    var pos = [];
    // laag 0: vier rijen, elk twee blokken van vier (gat in het midden zorgt voor vrije stenen)
    for (var y = 0; y < RIJEN; y++) {
      for (var x = 0; x < 4; x++) pos.push({ x: x, y: y, z: 0 });
      for (var x2 = 6; x2 < 10; x2++) pos.push({ x: x2, y: y, z: 0 });
    }
    // laag 1: twee rijen over de binnenranden
    for (var y1 = 1; y1 <= 2; y1++) {
      for (var a = 2; a <= 3; a++) pos.push({ x: a, y: y1, z: 1 });
      for (var b = 6; b <= 7; b++) pos.push({ x: b, y: y1, z: 1 });
    }
    // laag 2: klein bovenblokje
    pos.push({ x: 4, y: 1, z: 2 }); pos.push({ x: 5, y: 1, z: 2 });
    pos.push({ x: 4, y: 2, z: 2 }); pos.push({ x: 5, y: 2, z: 2 });
    return pos;
  }

  var stenen, posities, gekozen, klaar, zetten, begin, seconde, klokLoop;
  var bord = document.createElement("div");
  bord.style.cssText = "position:relative;margin:0 auto;width:520px;height:220px;";
  var klad = document.createElement("p"); klad.className = "klad";
  var stand = document.createElement("p"); stand.className = "klad";
  var rij = document.createElement("div"); rij.style.cssText = "display:flex;gap:8px;justify-content:center;margin:8px 0;";
  vlak.appendChild(klad); vlak.appendChild(bord); vlak.appendChild(rij); vlak.appendChild(stand);

  function gezichtVoor(i, totaal) {
    // seizoenen/bloemen: eigen groepen die onderling matchen
    if (CFG.seizoenen) {
      if (i < 4) return "S" + i;              // seizoen i
      if (i < 8) return "B" + (i - 4);        // bloem i
    }
    return "N" + SOORTEN[i % SOORTEN.length];
  }
  function groepVan(gezicht) {
    if (gezicht.charAt(0) === "S") return "seizoen";
    if (gezicht.charAt(0) === "B") return "bloem";
    return gezicht;
  }
  function zelfde(a, b) { return groepVan(a) === groepVan(b); }

  function nieuw() {
    posities = maakPosities();
    var n = posities.length;
    // bouw een even stapel gezichten: elk gezicht twee keer, seizoenen/bloemen leveren elk 2 stenen.
    var telling = [];
    var aantal = Math.floor(n / 2);
    for (var i = 0; i < aantal; i++) telling.push(gezichtVoor(i, aantal));
    telling = schud(telling);
    var stenenLijst = [];
    for (var t = 0; t < aantal; t++) { stenenLijst.push(telling[t]); stenenLijst.push(telling[t]); }
    stenenLijst = schud(stenenLijst);
    stenen = stenenLijst;
    gekozen = []; klaar = false; zetten = 0; begin = Date.now(); seconde = 0;
    klad.textContent = "Klik twee gelijke stenen die vrij zijn (links of rechts open \u00e9n niet bedekt).";
    if (CFG.klok) { klokLoop = setInterval(function () { seconde++; stand.textContent = "Tijd: " + seconde + "s"; }, 1000); }
    Speelhal.bezig(0);
    teken();
    if (!heeftZet()) herschik();
  }

  function bezet(x, y, z) { for (var i = 0; i < stenen.length; i++) if (stenen[i] !== null && posities[i].x === x && posities[i].y === y && posities[i].z === z) return i; return -1; }
  function bedekt(i) { var p = posities[i]; for (var z = p.z + 1; z <= 2; z++) { var j = bezet(p.x, p.y, z); if (j >= 0 && stenen[j] !== null) return true; } return false; }
  function linksVrij(i) { var p = posities[i]; return bezet(p.x - 1, p.y, p.z) < 0 || stenen[bezet(p.x - 1, p.y, p.z)] === null; }
  function rechtsVrij(i) { var p = posities[i]; return bezet(p.x + 1, p.y, p.z) < 0 || stenen[bezet(p.x + 1, p.y, p.z)] === null; }
  function vrij(i) { return stenen[i] !== null && !bedekt(i) && (linksVrij(i) || rechtsVrij(i)); }

  function heeftZet() {
    var vr = []; for (var i = 0; i < stenen.length; i++) if (vrij(i)) vr.push(i);
    for (var a = 0; a < vr.length; a++) for (var b = a + 1; b < vr.length; b++) if (zelfde(stenen[vr[a]], stenen[vr[b]])) return true;
    return false;
  }
  function aantalOver() { return stenen.filter(function (s) { return s !== null; }).length; }

  function herschik() {
    var rest = []; for (var i = 0; i < stenen.length; i++) if (stenen[i] !== null) rest.push(stenen[i]);
    var vrije = []; for (var j = 0; j < stenen.length; j++) if (stenen[j] !== null) vrije.push(j);
    var poging = 0;
    do { rest = schud(rest); for (var k = 0; k < vrije.length; k++) stenen[vrije[k]] = rest[k]; poging++; } while (!heeftZet() && poging < 80);
    teken();
  }

  function teken() {
    bord.innerHTML = "";
    for (var i = 0; i < stenen.length; i++) {
      if (stenen[i] === null) continue;
      var p = posities[i];
      var d = document.createElement("div");
      var vrijNu = vrij(i);
      d.style.cssText = "position:absolute;width:44px;height:56px;border-radius:6px;border:1px solid #94a3b8;" +
        "display:flex;align-items:center;justify-content:center;font-size:1.3rem;cursor:pointer;" +
        "left:" + (p.x * 50 + p.z * 8) + "px;top:" + (p.y * 56 - p.z * 8) + "px;" +
        "background:" + (gekozen.indexOf(i) >= 0 ? "#fde68a" : vrijNu ? "#ffffff" : "#dbe0ea") + ";" +
        "z-index:" + (p.z * 10 + 1) + ";";
      d.textContent = stenen[i].charAt(0) === "N" ? stenen[i].slice(1) : stenen[i];
      (function (index) { d.addEventListener("click", function () { klik(index); }); })(i);
      bord.appendChild(d);
    }
    stand.textContent = (CFG.klok ? "Tijd: " + seconde + "s \u2013 " : "") + "Over: " + aantalOver() + " stenen \u2013 zetten: " + zetten;
  }

  function klik(i) {
    if (klaar || !vrij(i)) return;
    var p = gekozen.indexOf(i);
    if (p >= 0) { gekozen.splice(p, 1); teken(); return; }
    gekozen.push(i);
    if (gekozen.length === 2) {
      var a = gekozen[0], b = gekozen[1]; zetten++;
      if (zelfde(stenen[a], stenen[b])) {
        stenen[a] = null; stenen[b] = null;
      } else { klad.textContent = "Die twee horen niet bij elkaar."; }
      gekozen = [];
      Speelhal.bezig(zetten);
    }
    teken();
    if (aantalOver() === 0) {
      klaar = true; if (klokLoop) clearInterval(klokLoop);
      Speelhal.klaar({ score: zetten, tijdMs: Date.now() - begin, zetten: zetten, gewonnen: true, detail: "bord leeg in " + zetten + " zetten" });
      return;
    }
    if (!heeftZet()) herschik();
  }

  window.spelOpnieuw = nieuw;
  window.spelTest = {
    maakPosities: maakPosities, zelfde: zelfde, groepVan: groepVan,
    // berekent voor een vaste opstelling wie vrij is en of de free-regel klopt
    testVrij: function () {
      nieuw();
      var res = [];
      for (var i = 0; i < posities.length; i++) {
        if (stenen[i] === null) continue;
        var p = posities[i];
        var verwacht = !bedekt(i) && (linksVrij(i) || rechtsVrij(i));
        res.push({ i: i, vrij: vrij(i), verwacht: verwacht });
      }
      return res;
    },
    speelUit: function () {
      nieuw();
      var stappen = 0;
      while (aantalOver() > 0 && stappen++ < 5000) {
        var vr = []; for (var i = 0; i < stenen.length; i++) if (vrij(i)) vr.push(i);
        var gevonden = false;
        for (var a = 0; a < vr.length && !gevonden; a++) for (var b = a + 1; b < vr.length && !gevonden; b++) {
          if (zelfde(stenen[vr[a]], stenen[vr[b]])) { klik(vr[a]); klik(vr[b]); gevonden = true; }
        }
        if (!gevonden) { if (!heeftZet()) herschik(); else break; }
      }
      return { over: aantalOver(), zetten: zetten, klaar: aantalOver() === 0 };
    }
  };
  nieuw();
})();
