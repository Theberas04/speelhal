// Oorlog met jokers: de hoogste kaart wint de slag; jokers winnen alles.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var KLEUR = ["harten", "ruiten", "klaveren", "schoppen"];
  var WAARDE = ["", "aas", "2", "3", "4", "5", "6", "7", "8", "9", "10", "boer", "vrouw", "heer"];
  var mijn, zijn, klaarVlag, ronde, meld, strijd;
  var klad = document.createElement("p"); klad.className = "klad";
  var slag = document.createElement("div"); slag.style.cssText = "display:flex;gap:12px;justify-content:center;font-size:1rem;";
  var knoppen = document.createElement("p"); knoppen.style.cssText = "display:flex;gap:8px;justify-content:center;margin:8px 0;";
  var melding = document.createElement("p"); melding.className = "klad";
  vlak.appendChild(klad); vlak.appendChild(slag); vlak.appendChild(knoppen); vlak.appendChild(melding);

  function rood(c) { return c.k === 0 || c.k === 1; }
  function naam(c) { return c.j ? "joker" : WAARDE[c.w] + " " + KLEUR[c.k].slice(0, 3); }
  function kracht(c) { return c.j ? 20 : c.w; }
  function schud(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  function nieuw() {
    var dek = [];
    for (var k = 0; k < 4; k++) for (var w = 1; w <= 13; w++) dek.push({ k: k, w: w });
    dek.push({ j: true }); dek.push({ j: true });
    schud(dek);
    mijn = []; zijn = [];
    for (var i = 0; i < dek.length; i++) (i % 2 ? zijn : mijn).push(dek[i]);
    klaarVlag = false; ronde = 0; strijd = [null, null]; meld = "Druk op slag om te spelen.";
    Speelhal.bezig(mijn.length);
    teken();
  }

  function volgende() {
    if (klaarVlag) return;
    if (!mijn.length || !zijn.length || ronde >= 200) { einde(); return; }
    var a = mijn.shift(), b = zijn.shift();
    strijd = [a, b];
    if (kracht(a) >= kracht(b)) { mijn.push(a); mijn.push(b); }
    else { zijn.push(a); zijn.push(b); }
    ronde++;
    Speelhal.bezig(mijn.length);
    teken();
    if (!mijn.length || !zijn.length) einde();
  }

  function einde() {
    klaarVlag = true;
    var gewonnen = mijn.length > zijn.length;
    Speelhal.klaar({ score: mijn.length, tijdMs: 0, gewonnen: gewonnen, detail: gewonnen ? "jij had de sterkste stapel" : "de tegenstander won de oorlog" });
    teken();
  }

  function kaartVak(c) {
    var d = document.createElement("div");
    d.style.cssText = "min-width:74px;height:44px;border:1px solid #e6e8f0;border-radius:8px;display:flex;align-items:center;" +
      "justify-content:center;font-size:.8rem;background:#fff;color:" + (c && rood(c) ? "#c0272d" : "#1b1f2a") + ";";
    d.textContent = c ? naam(c) : "-";
    return d;
  }

  function teken() {
    slag.innerHTML = "";
    var links = document.createElement("div"); links.style.cssText = "text-align:center;";
    links.appendChild(kaartVak(strijd[0]));
    var v = document.createElement("b"); v.textContent = "tegen "; links.appendChild(v);
    links.appendChild(kaartVak(strijd[1]));
    slag.appendChild(links);
    knoppen.innerHTML = "";
    var s = document.createElement("button");
    s.type = "button"; s.className = "knopje klein"; s.textContent = "Volgende slag";
    s.addEventListener("click", volgende);
    knoppen.appendChild(s);
    klad.textContent = "Elke slag draait beide stapels een kaart om. De hoogste pakt beide kaarten; een joker wint altijd.";
    melding.textContent = "Jij: " + mijn.length + " kaarten - tegenstander: " + zijn.length + " - slag " + ronde + ".";
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
