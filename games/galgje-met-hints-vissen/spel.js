// Galgje met hints: vissen: Raad een vis met een hint bij elke fout.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = ["karper", "snoek", "forel", "haring", "makreel", "paling", "meerval", "tonijn", "goudvis", "kabeljauw", "brasem", "zalm", "voorn", "schol", "baars", "rog", "zeelt", "haai", "sidderaal", "grondel"];
  var HINTS = {"karper": "grote zoetwatervis die van brood houdt", "snoek": "lange roofvis met scherpe tanden", "forel": "gevlekte vis die van stromend water houdt", "haring": "bekende zeevis uit de Noordzee", "makreel": "gestreepte zeevis, vaak gerookt", "paling": "lange kronkelende vis, vaak gerookt", "meerval": "grote zoetwaterroofvis met snorharen", "tonijn": "grote snelle vis uit blik", "goudvis": "oranje vis in een kom", "kabeljauw": "bekende witte zeevis", "brasem": "platte zoetwatervis met hoge rug", "zalm": "roze vis die tegen de stroom op zwemt", "voorn": "kleine zilveren zoetwatervis", "schol": "platte zeevis met ogen aan een kant", "baars": "roofvis met stekelige rugvin", "rog": "plat met een lange staart", "zeelt": "donkere zoetwatervis in sloten", "haai": "grote jager met scherpe tanden", "sidderaal": "vis die stroomstoten geeft", "grondel": "klein visje op de bodem"};
  var MET_HINTS = true;
  var LETTERS = "abcdefghijklmnopqrstuvwxyz".split("");
  var woord, geraden, fout, klaar, onthulde;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:12px;align-items:center;max-width:640px";
  vlak.appendChild(scherm);
  var klad = document.createElement("p"); klad.className = "klad";
  vlak.appendChild(klad);

  function nieuw() {
    woord = WOORDEN[Math.floor(Math.random() * WOORDEN.length)];
    geraden = {}; fout = 0; klaar = false; onthulde = 0;
    klad.textContent = MET_HINTS ? "Raad de vis van " + woord.length + " letters. Je mag 10 keer mis; bij fouten krijg je een hint." :
      "Raad de vis van " + woord.length + " letters. Je mag 10 keer mis.";
    Speelhal.bezig(0);
    teken();
  }

  function raad(letter) {
    if (klaar || geraden[letter]) return;
    geraden[letter] = true;
    if (woord.indexOf(letter) < 0) {
      fout++;
      if (MET_HINTS && fout === 1 && HINTS[woord]) klad.textContent = "Hint: " + HINTS[woord];
      if (MET_HINTS && (fout === 5 || fout === 8)) onthulLetter();
    }
    if (woord.split("").every(function (l) { return geraden[l]; })) {
      klaar = true;
      klad.textContent = "Goed! Het woord was " + woord + ".";
      Speelhal.klaar({ score: (10 - fout) * 10, gewonnen: true, detail: fout + " fout" });
    } else if (fout >= 10) {
      klaar = true;
      klad.textContent = "Helaas. Het woord was " + woord + ".";
      Speelhal.klaar({ score: 0, gewonnen: false, detail: "niet geraden" });
    }
    teken();
  }

  function onthulLetter() {
    var over = woord.split("").filter(function (l) { return !geraden[l]; });
    if (!over.length) return;
    geraden[over[Math.floor(Math.random() * over.length)]] = true;
    onthulde++;
  }

  var galg = document.createElement("canvas");
  galg.width = 200; galg.height = 180;
  galg.style.cssText = "width:200px;height:180px";
  var st = galg.getContext("2d");

  function tekenGalg() {
    st.clearRect(0, 0, 200, 180);
    st.strokeStyle = "#1b1f2a"; st.lineWidth = 5; st.lineCap = "round";
    st.beginPath(); st.moveTo(30, 170); st.lineTo(130, 170); st.stroke();
    st.beginPath(); st.moveTo(60, 170); st.lineTo(60, 20); st.stroke();
    st.beginPath(); st.moveTo(60, 20); st.lineTo(140, 20); st.lineTo(140, 45); st.stroke();
    st.beginPath(); st.arc(140, 62, 17, 0, Math.PI * 2); st.stroke();
    st.beginPath(); st.moveTo(140, 79); st.lineTo(140, 130); st.stroke();
    if (fout >= 2) { st.beginPath(); st.moveTo(140, 90); st.lineTo(112, 112); st.stroke(); }
    if (fout >= 3) { st.beginPath(); st.moveTo(140, 90); st.lineTo(168, 112); st.stroke(); }
    if (fout >= 4) { st.beginPath(); st.moveTo(140, 130); st.lineTo(118, 162); st.stroke(); }
    if (fout >= 5) { st.beginPath(); st.moveTo(140, 130); st.lineTo(162, 162); st.stroke(); }
  }

  function teken() {
    scherm.innerHTML = "";
    tekenGalg();
    scherm.appendChild(galg);
    var potlood = document.createElement("div");
    potlood.style.cssText = "font-family:monospace;font-size:1.9rem;letter-spacing:.3rem;text-transform:uppercase";
    potlood.textContent = woord.split("").map(function (l) { return geraden[l] ? l : "_"; }).join(" ");
    scherm.appendChild(potlood);
    var fouten = document.createElement("div");
    fouten.style.cssText = "color:#c0272d;font-weight:600";
    fouten.textContent = "Fout: " + fout + " / 10";
    scherm.appendChild(fouten);
    var bord = document.createElement("div");
    bord.style.cssText = "display:flex;flex-wrap:wrap;gap:5px;justify-content:center;max-width:520px";
    LETTERS.forEach(function (letter) {
      var knop = document.createElement("button");
      knop.type = "button"; knop.className = "knopje klein";
      knop.style.cssText = "width:40px;min-height:40px;padding:.1rem 0;text-transform:uppercase;font-weight:600;" +
        (geraden[letter] ? (woord.indexOf(letter) >= 0 ? "background:#dcf5e6;color:#0f9d58" : "background:#fde8e8;color:#c0272d") : "");
      knop.textContent = letter;
      knop.disabled = !!geraden[letter];
      knop.addEventListener("click", function () { raad(letter); });
      bord.appendChild(knop);
    });
    scherm.appendChild(bord);
  }

  document.addEventListener("keydown", function (e) {
    var letter = (e.key || "").toLowerCase();
    if (/^[a-z]$/.test(letter)) raad(letter);
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
