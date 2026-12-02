// Pesten met regels: leg je hand leeg. 2 = twee pakken, 7 = kleven, 8 = wachten, aas = richting om, boer = kleur kiezen, joker = vijf pakken.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var CFG = {"naam":"Pesten met regels","regels":true,"stapelen":false,"kleven":true};
  var SUIT = ["\u2665", "\u2666", "\u2663", "\u2660"];
  var KLEURNAAM = ["harten", "ruiten", "klaveren", "schoppen"];
  var RNAAM = { 2: "2", 3: "3", 4: "4", 5: "5", 6: "6", 7: "7", 8: "8", 9: "9", 10: "10", 11: "B", 12: "V", 13: "H", 14: "A", 0: "JOKER" };
  function lab(c) { return c.r === 0 ? "JOKER" : RNAAM[c.r] + SUIT[c.s]; }
  function rood(c) { return c.s === 0 || c.s === 1; }
  function maakDeck() { var d = []; for (var s = 0; s < 4; s++) for (var r = 2; r <= 14; r++) d.push({ s: s, r: r }); d.push({ s: -1, r: 0 }); d.push({ s: -1, r: 0 }); return d; }
  function schud(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  var mijn, comp, pak, boven, gekozenSoort, aanMij, klaar, begin, potStraf, richting, beurten;
  var kop = document.createElement("p"); kop.className = "klad"; kop.style.minHeight = "2.4em";
  var tafel = document.createElement("div"); tafel.style.cssText = "display:flex;gap:10px;justify-content:center;align-items:center;min-height:70px;";
  var handRij = document.createElement("div"); handRij.style.cssText = "display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin:8px 0;";
  var knoppen = document.createElement("div"); knoppen.style.cssText = "display:flex;gap:8px;justify-content:center;flex-wrap:wrap;";
  var stand = document.createElement("p"); stand.className = "klad";
  vlak.appendChild(kop); vlak.appendChild(tafel); vlak.appendChild(handRij); vlak.appendChild(knoppen); vlak.appendChild(stand);
  function kaartEl(c, cb) { var d = document.createElement("button"); d.type = "button"; d.className = "knopje klein"; d.style.cssText = "min-width:52px;height:60px;font-weight:700;background:#fff;color:" + (rood(c) ? "#c0272d" : "#1b1f2a") + ";"; d.textContent = lab(c); if (cb) d.addEventListener("click", cb); return d; }

  function nieuw() {
    var d = schud(maakDeck());
    mijn = d.splice(0, 7); comp = d.splice(0, 7); pak = d;
    boven = pak.pop();
    while (CFG.regels && (boven.r === 2 || boven.r === 7 || boven.r === 8 || boven.r === 0 || boven.r === 11 || boven.r === 14 || boven.r === 13) && pak.length) { pak.unshift(boven); boven = pak.pop(); }
    gekozenSoort = -1; aanMij = true; klaar = false; potStraf = 0; richting = 1; begin = Date.now(); beurten = 0;
    kop.textContent = CFG.naam;
    Speelhal.bezig(0);
    teken();
  }
  function speelbaar(c) {
    if (boven.r === 0 || c.r === 0) return true;
    if (gekozenSoort >= 0) return c.s === gekozenSoort || c.r === boven.r || c.r === 0;
    return c.s === boven.s || c.r === boven.r;
  }
  function trek(naar) { if (pak.length) naar.push(pak.pop()); else if (naar.length > 1) { pak = schud(naar.splice(0, naar.length - 1)); naar.push(pak.pop()); } }
  function trekN(naar, n) { for (var i = 0; i < n; i++) trek(naar); }

  function klik(i) {
    if (!aanMij || klaar) return;
    beurten++;
    if (beurten >= 400 && mijn.length > 0) { return lange(); }
    var c = mijn[i];
    if (!speelbaar(c)) { stand.textContent = "Die kaart past niet."; return; }
    mijn.splice(i, 1);
    boven = c; gekozenSoort = -1;
    Speelhal.bezig(mijn.length);
    var extraBeurt = false;
    if (CFG.regels) {
      if (c.r === 2) { if (CFG.stapelen) { potStraf += 2; stand.textContent = "Pakstapel: " + potStraf + "."; } else { trekN(comp, 2); } extraBeurt = false; }
      else if (c.r === 0) { if (CFG.stapelen) { potStraf += 5; stand.textContent = "Pakstapel: " + potStraf + "."; } else { trekN(comp, 5); } }
      else if (c.r === 7) { if (CFG.kleven) extraBeurt = true; }
      else if (c.r === 8) { /* beurt overslaan */ }
      else if (c.r === 14) { richting = -richting; }
      else if (c.r === 11) { gekozenSoort = Math.floor(Math.random() * 4); stand.textContent = "Jij koos " + KLEURNAAM[gekozenSoort] + "."; }
    }
    if (!mijn.length) return einde(true);
    if (extraBeurt) { teken(); return; }
    aanMij = false; teken();
    aiBeurt();
  }
  function pakKaart() {
    if (!aanMij || klaar) return;
    beurten++;
    if (beurten >= 400) return lange();
    if (CFG.stapelen && potStraf > 0) { trekN(mijn, potStraf); potStraf = 0; }
    else trek(mijn);
    aanMij = false; teken();
    aiBeurt();
  }
  function lange() { klaar = true; Speelhal.klaar({ score: mijn.length, tijdMs: Date.now() - begin, gewonnen: mijn.length <= comp.length, detail: "lang spel; jij " + mijn.length + " - computer " + comp.length }); }
  function aiBeurt() {
    var veilig = 0;
    beurten++;
    while (!klaar && veilig++ < 60) {
      if (beurten >= 400) { return lange(); }
      if (CFG.stapelen && potStraf > 0) {
        var opl = comp.filter(function (c) { return c.r === 2 || c.r === 0; });
        if (opl.length) { var cc = opl[0]; comp.splice(comp.indexOf(cc), 1); boven = cc; potStraf += (cc.r === 0 ? 5 : 2); continue; }
        trekN(comp, potStraf); potStraf = 0; break;
      }
      var keuzes = comp.filter(speelbaar);
      if (!keuzes.length) { trek(comp); aanMij = true; teken(); return; }
      keuzes.sort(function (a, b) { return b.r - a.r; });
      var c = keuzes[0]; comp.splice(comp.indexOf(c), 1); boven = c; gekozenSoort = -1;
      if (!comp.length) return einde(false);
      var extra = CFG.regels && CFG.kleven && c.r === 7;
      if (CFG.regels && c.r === 8) { aanMij = true; teken(); return; }
      if (!extra && !(CFG.regels && (c.r === 2 || c.r === 0))) { aanMij = true; teken(); return; }
    }
    aanMij = true; teken();
  }
  function einde(gewonnen) { klaar = true; stand.textContent = gewonnen ? "Je hand is leeg, je wint!" : "De computer is uit."; Speelhal.klaar({ score: gewonnen ? 50 : 0, tijdMs: Date.now() - begin, zetten: mijn.length, gewonnen: gewonnen, detail: gewonnen ? "hand leeg" : "computer won" }); }

  function teken() {
    tafel.innerHTML = ""; if (boven) tafel.appendChild(kaartEl(boven, null));
    handRij.innerHTML = "";
    mijn.slice().sort(function (a, b) { return a.s === b.s ? a.r - b.r : a.s - b.s; }).forEach(function (c) {
      var el = kaartEl(c, function () { klik(mijn.indexOf(c)); });
      if (!aanMij || !speelbaar(c)) el.style.opacity = "0.5";
      handRij.appendChild(el);
    });
    knoppen.innerHTML = "";
    var kb = document.createElement("button"); kb.type = "button"; kb.className = "knopje klein"; kb.textContent = "Pak een kaart"; kb.disabled = !aanMij; kb.addEventListener("click", pakKaart); knoppen.appendChild(kb);
    stand.textContent = "Computer: " + comp.length + " \u2013 jij: " + mijn.length + (aanMij ? " (jouw beurt)" : "") + (potStraf > 0 ? " \u2013 pakstapel: " + potStraf : "");
  }

  window.spelOpnieuw = nieuw;
  window.spelTest = { speelbaar: speelbaar, regels: !!CFG.regels, stapelen: !!CFG.stapelen,
    doorspeel: function () { nieuw(); var s = 0; while (!klaar && s++ < 4000) { if (aanMij) { var k = mijn.filter(speelbaar); if (k.length) klik(mijn.indexOf(k[0])); else pakKaart(); } else aiBeurt(); } return { klaar: klaar }; } };
  nieuw();
})();
