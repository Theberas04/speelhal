// Boggle 6x6: zesendertig letters; vind zo veel woorden als je kunt.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 6, TIJD = 150;
  var WOORDEN = ["aap","aapje","aard","acht","adem","anker","appel","arm","arts","baard","bad","bak","bal","band","bank","bed","been","beer","berg","beurt","bier","bij","bijl","bliksem","bloed","bloem","boek","boer","boom","boot","bord","bos","bril","brood","brug","dak","dam","deur","dier","dijk","doek","donder","doos","draad","drop","duif","duim","duin","dwerg","eend","egel","eik","elf","erf","eten","fiets","fles","fluit","gat","geld","gips","gitaar","goud","gras","haar","hand","hard","hart","hemd","herfst","hond","hooi","hout","huis","ijs","jas","kaas","kast","kat","kerk","kind","kist","koe","koek","koffie","koning","kool","kraan","lamp","land","leer","leeuw","lepel","licht","lied","lijn","lip","loof","maan","maat","mand","markt","melk","mes","molen","mond","muis","munt","muur","naam","nagel","nek","nest","neus","noot","olie","oog","oor","oven","paal","paard","pad","pan","park","peer","pen","pet","piano","pijl","plank","plant","poes","poort","post","pot","raam","rat","regen","reis","riem","ring","rood","roos","rug","schonen","school","steel","steen","steil","stok","storm","straat","strand","strik","stuif","suiker","tafel","tamte","tegel","teken","tekening","tent","tijd","toren","trommel","trui","tuin","uur","vader","varken","veer","veld","verf","verhaal","viool","vlag","vlees","vlieg","vogel","volk","vraag","vriend","vuur","waas","wagen","wang","was","water","wijsheid","winkel","winter","wolk","wond","woord","worm","wortel","wortels","zaad","zaag","zaak","zaal","zak","zalf","zand","zee","zeep","zelf","ziek","zilver","zomer","zon","zoon","zout","zus","zuur","zwaan","zwaard","zwemmen"];
  var LETTERS = "aaaiiiioooouuueeeennnrrrtttsssddddlllgggkkmmppbbvvffwwjjzzh".split("");
  var borden, gevonden, pad, klaar, tijd, klokLoop;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:10px;align-items:center";
  vlak.appendChild(scherm);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  function nieuw() {
    borden = [];
    for (var i = 0; i < N * N; i++) borden.push(LETTERS[Math.floor(Math.random() * LETTERS.length)]);
    gevonden = []; pad = []; klaar = false; tijd = TIJD;
    Speelhal.bezig(0);
    klad.textContent = "Klik aangrenzende letters tot een woord (minstens 3) en klik Woord. Nog " + tijd + " seconden.";
    teken();
    clearInterval(klokLoop);
    klokLoop = setInterval(function () {
      tijd--;
      klad.textContent = "Score " + score() + ". Nog " + tijd + " seconden.";
      if (tijd <= 0) einde();
    }, 1000);
  }

  function buren(a, b) {
    var ax = a % N, ay = Math.floor(a / N), bx = b % N, by = Math.floor(b / N);
    return Math.max(Math.abs(ax - bx), Math.abs(ay - by)) === 1;
  }

  function klik(i) {
    if (klaar) return;
    var p = pad.indexOf(i);
    if (p >= 0) { pad.splice(p, 1); teken(); return; }
    if (pad.length && !buren(pad[pad.length - 1], i)) return;
    pad.push(i);
    teken();
  }

  function woord() {
    if (klaar) return;
    var w = pad.map(function (i) { return borden[i]; }).join("");
    if (w.length >= 3 && WOORDEN.indexOf(w) >= 0 && gevonden.indexOf(w) < 0) {
      gevonden.push(w);
      Speelhal.bezig(score());
      klad.textContent = "Goed: " + w + "!";
    }
    pad = [];
    teken();
  }

  function score() { return gevonden.reduce(function (s, w) { return s + w.length; }, 0); }

  function einde() {
    klaar = true;
    clearInterval(klokLoop);
    klad.textContent = "Tijd! " + gevonden.length + " woorden, score " + score() + ".";
    Speelhal.klaar({ score: score(), tijdMs: TIJD * 1000, zetten: gevonden.length, gewonnen: score() > 0, detail: gevonden.length + " woorden" });
    teken();
  }

  function teken() {
    scherm.innerHTML = "";
    var bord = document.createElement("div");
    bord.className = "grid";
    bord.style.gridTemplateColumns = "repeat(" + N + ", 44px)";
    bord.style.gap = "6px";
    for (var i = 0; i < N * N; i++) {
      var vak = document.createElement("button");
      vak.type = "button";
      vak.className = "knopje";
      var inPad = pad.indexOf(i) >= 0;
      vak.style.cssText = "width:44px;height:44px;font:700 1.15rem system-ui;text-transform:uppercase;" +
        (inPad ? "background:#c7d7ff;" : "");
      vak.textContent = borden[i];
      (function (idx) { vak.addEventListener("click", function () { klik(idx); }); })(i);
      bord.appendChild(vak);
    }
    scherm.appendChild(bord);
    var huidig = document.createElement("div");
    huidig.style.cssText = "font:700 1.2rem system-ui;text-transform:uppercase;letter-spacing:.2rem;min-height:1.4rem";
    huidig.textContent = pad.map(function (i) { return borden[i]; }).join("");
    scherm.appendChild(huidig);
    var knoppen = document.createElement("div");
    knoppen.style.cssText = "display:flex;gap:8px";
    [["Woord", woord], ["Wissen", function () { pad = []; teken(); }]].forEach(function (paar) {
      var knop = document.createElement("button");
      knop.type = "button";
      knop.className = "knopje klein";
      knop.textContent = paar[0];
      knop.disabled = klaar;
      knop.addEventListener("click", paar[1]);
      knoppen.appendChild(knop);
    });
    scherm.appendChild(knoppen);
    if (gevonden.length) {
      var lijst = document.createElement("div");
      lijst.style.cssText = "font:600 .9rem system-ui;color:#0f9d58;max-width:320px;text-align:center";
      lijst.textContent = gevonden.join(", ");
      scherm.appendChild(lijst);
    }
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
