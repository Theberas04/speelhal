// Kruiswoordpuzzel: muziek. Vul de woorden uit het thema muziek in het rooster.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var LIJST = [
    ["GITAAR", "Snaarinstrument met zes snaren."],
    ["PIANO", "Toetsinstrument met zwarte en witte toetsen."],
    ["VIOOL", "Strijkinstrument met vier snaren."],
    ["FLUIT", "Blaasinstrument dat je dwars bespeelt."],
    ["TROMPET", "Koperen blaasinstrument met ventielen."],
    ["DRUM", "Slaginstrument dat je met stokken slaat."],
    ["HARP", "Groot snaarinstrument met pedalen."]
  ];
  var CEL = 32;
  var oplossing, plaatsingen, ingevuld, gekozen, klaar, beginTijd;
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.cssText = "gap:2px;justify-content:center;";
  var klad = document.createElement("p");
  klad.className = "klad";
  var lijst = document.createElement("ul");
  lijst.style.cssText = "text-align:left;color:#6b7280;font-size:.85rem;margin:.5rem 0 0;padding-left:1.1rem;";
  vlak.appendChild(rooster); vlak.appendChild(klad); vlak.appendChild(lijst);

  function cellen(woord, r0, c0, dr, dk) {
    var uit = [];
    for (var i = 0; i < woord.length; i++) uit.push([r0 + i * dr, c0 + i * dk]);
    return uit;
  }
  function past(woord, r0, c0, dr, dk) {
    var overlap = 0;
    for (var i = 0; i < woord.length; i++) {
      var key = (r0 + i * dr) + "," + (c0 + i * dk), cur = oplossing[key];
      if (cur === undefined) continue;
      if (cur !== woord.charAt(i)) return false;
      overlap += 1;
    }
    if (!overlap) return false;
    if (oplossing[(r0 - dr) + "," + (c0 - dk)] !== undefined) return false;
    if (oplossing[(r0 + woord.length * dr) + "," + (c0 + woord.length * dk)] !== undefined) return false;
    return true;
  }
  function probeer(woord) {
    if (!plaatsingen.length) return { woord: woord, dr: 0, dk: 1, cells: cellen(woord, 0, 0, 0, 1) };
    var opties = [];
    for (var w = 0; w < woord.length; w++) {
      for (var key in oplossing) {
        if (oplossing[key] !== woord.charAt(w)) continue;
        var p = key.split(","), r = +p[0], c = +p[1], combos = [[0, 1], [1, 0]];
        for (var t = 0; t < 2; t++) {
          var dr = combos[t][0], dk = combos[t][1], r0 = r - w * dr, c0 = c - w * dk;
          if (past(woord, r0, c0, dr, dk)) opties.push({ woord: woord, dr: dr, dk: dk, cells: cellen(woord, r0, c0, dr, dk) });
        }
      }
    }
    if (!opties.length) return null;
    return opties[Math.floor(Math.random() * opties.length)];
  }
  function bouw() {
    oplossing = {}; plaatsingen = [];
    for (var w = 0; w < LIJST.length; w++) {
      var p = probeer(LIJST[w][0]);
      if (!p) continue;
      plaatsingen.push(p);
      for (var i = 0; i < p.cells.length; i++) oplossing[p.cells[i][0] + "," + p.cells[i][1]] = p.woord.charAt(i);
    }
  }
  function bevat(p, r, c) {
    for (var i = 0; i < p.cells.length; i++) if (p.cells[i][0] === r && p.cells[i][1] === c) return true;
    return false;
  }

  function nieuw() {
    bouw();
    ingevuld = {}; gekozen = null; klaar = false; beginTijd = Date.now();
    klad.textContent = "Tik een vakje en typ de letters, of vul de woorden in.";
    lijst.innerHTML = "";
    plaatsingen.forEach(function (p) {
      var clue = LIJST.filter(function (x) { return x[0] === p.woord; })[0];
      var li = document.createElement("li");
      li.textContent = p.woord.length + " letters: " + clue[1];
      lijst.appendChild(li);
    });
    Speelhal.bezig(0);
    teken();
  }

  function teken() {
    var minR = 99, maxR = -99, minC = 99, maxC = -99;
    for (var key in oplossing) {
      var p = key.split(","), r = +p[0], c = +p[1];
      if (r < minR) minR = r; if (r > maxR) maxR = r; if (c < minC) minC = c; if (c > maxC) maxC = c;
    }
    rooster.style.gridTemplateColumns = "repeat(" + (maxC - minC + 1) + ", " + CEL + "px)";
    rooster.innerHTML = "";
    for (var r = minR; r <= maxR; r++) for (var c = minC; c <= maxC; c++) {
      var k = r + "," + c;
      if (oplossing[k] === undefined) {
        var blok = document.createElement("span");
        blok.style.cssText = "width:" + CEL + "px;height:" + CEL + "px;";
        rooster.appendChild(blok);
      } else {
        var b = document.createElement("button");
        b.type = "button";
        var sel = gekozen && gekozen.r === r && gekozen.c === c;
        b.style.cssText = "width:" + CEL + "px;height:" + CEL + "px;font:700 1rem system-ui;text-transform:uppercase;" +
          "border:1px solid #c9cede;background:" + (sel ? "#dbe7ff" : "#fff") + ";";
        b.textContent = ingevuld[k] || "";
        (function (rr, cc) { b.addEventListener("click", function () { kies(rr, cc); }); })(r, c);
        rooster.appendChild(b);
      }
    }
  }

  function kies(r, c) {
    if (klaar) return;
    gekozen = { r: r, c: c };
    teken();
  }
  function typ(letter) {
    if (klaar || !gekozen) return;
    ingevuld[gekozen.r + "," + gekozen.c] = letter.toUpperCase();
    var volg = null;
    for (var i = 0; i < plaatsingen.length; i++) {
      var p = plaatsingen[i];
      if (!bevat(p, gekozen.r, gekozen.c)) continue;
      for (var j = 0; j < p.cells.length - 1; j++) if (p.cells[j][0] === gekozen.r && p.cells[j][1] === gekozen.c) { volg = p.cells[j + 1]; break; }
      break;
    }
    if (volg) gekozen = { r: volg[0], c: volg[1] };
    teken(); controleer();
  }
  function controleer() {
    for (var key in oplossing) if (ingevuld[key] !== oplossing[key]) return;
    klaar = true;
    klad.textContent = "Alle woorden goed!";
    Speelhal.klaar({ score: 0, tijdMs: Date.now() - beginTijd, gewonnen: true, detail: "kruiswoordpuzzel opgelost" });
  }

  document.addEventListener("keydown", function (e) {
    if (/^[a-zA-Z]$/.test(e.key)) typ(e.key);
  });
  window.spelOpnieuw = nieuw;
  nieuw();
})();
