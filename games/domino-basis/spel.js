
// Domino: leg aan bij de cijfers aan de uiteinden.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var hand, comp, boneyard, links, rechts, gelegd, klaarVlag, melding;
  var klad = document.createElement("p"); klad.className = "klad";
  var tafel = document.createElement("p");
  tafel.style.cssText = "font-size:1.2rem;color:#1b1f2a;text-align:center;max-width:900px;";
  var handRij = document.createElement("p"); handRij.className = "grid";
  handRij.style.gridTemplateColumns = "repeat(7, 1fr)"; handRij.style.gap = "6px";
  var rij = document.createElement("p"); rij.appendChild(document.createElement("span"));
  var pakKnop = document.createElement("button");
  pakKnop.type = "button"; pakKnop.className = "knopje klein"; pakKnop.textContent = "Pak van de stapel";
  rij.appendChild(pakKnop);
  var tekst = document.createElement("p"); tekst.className = "klad";
  vlak.appendChild(klad); vlak.appendChild(tafel); vlak.appendChild(handRij); vlak.appendChild(rij); vlak.appendChild(tekst);

  function maakSteen(a, b) { return { a: Math.min(a, b), b: Math.max(a, b) }; }
  function naam(s) { return s.a + "-" + s.b; }

  function nieuw() {
    var dek = [];
    for (var a = 0; a <= 6; a++) for (var b = a; b <= 6; b++) dek.push(maakSteen(a, b));
    for (var i = dek.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = dek[i]; dek[i] = dek[j]; dek[j] = t; }
    hand = dek.slice(0, 7); comp = dek.slice(7, 14); boneyard = dek.slice(14);
    links = -1; rechts = -1; gelegd = []; klaarVlag = false;
    melding = "Leg een steen aan, of pak van de stapel.";
    Speelhal.bezig(0);
    teken();
  }

  function pastAan(s) {
    if (links < 0) return true;
    return s.a === rechts || s.b === rechts || s.a === links || s.b === links;
  }

  function plaats(s) {
    if (links < 0) { links = s.a; rechts = s.b; gelegd = [s]; return true; }
    if (s.a === rechts || s.b === rechts) {
      var buiten = s.a === rechts ? s.b : s.a;
      gelegd.push(s); rechts = buiten; return true;
    }
    if (s.a === links || s.b === links) {
      var buiten2 = s.a === links ? s.b : s.a;
      gelegd.unshift(s); links = buiten2; return true;
    }
    return false;
  }

  function computerBeurt() {
    if (klaarVlag) return;
    var idx = -1;
    for (var i = 0; i < comp.length; i++) if (pastAan(comp[i])) { idx = i; break; }
    if (idx < 0) {
      if (boneyard.length) { comp.push(boneyard.pop()); melding = "De computer pakt een steen."; }
      else melding = "De computer past.";
    } else {
      var s = comp.splice(idx, 1)[0];
      plaats(s);
      melding = "De computer legt " + naam(s) + ".";
    }
    if (!comp.length) { klaarVlag = true; Speelhal.klaar({ score: hand.length, zetten: 0, gewonnen: false, detail: "de computer speelde uit" }); }
    teken();
  }

  function klik(i) {
    if (klaarVlag) return;
    var s = hand[i];
    if (!pastAan(s)) { melding = "Die steen past niet aan " + links + " of " + rechts + "."; teken(); return; }
    hand.splice(i, 1);
    plaats(s);
    Speelhal.bezig(gelegd.length);
    if (!hand.length) {
      klaarVlag = true;
      Speelhal.klaar({ score: boneyard.length, zetten: gelegd.length, gewonnen: true, detail: "jij speelde uit" });
      teken(); return;
    }
    computerBeurt();
  }

  function pak() {
    if (klaarVlag) return;
    if (boneyard.length) { hand.push(boneyard.pop()); melding = "Je pakt een steen."; }
    else melding = "De stapel is leeg.";
    teken();
  }

  function teken() {
    handRij.innerHTML = "";
    for (var i = 0; i < hand.length; i++) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje klein"; b.textContent = naam(hand[i]);
      if (!pastAan(hand[i])) b.style.opacity = "0.5";
      (function (ii) { b.addEventListener("click", function () { klik(ii); }); })(i);
      handRij.appendChild(b);
    }
    tafel.textContent = gelegd.length ? "Tafel (" + links + " ... " + rechts + "): " + gelegd.map(naam).join("  ") : "Tafel is nog leeg.";
    klad.textContent = "Jij: " + hand.length + " stenen - computer: " + comp.length + " - stapel: " + boneyard.length;
    tekst.textContent = klaarVlag ? tekst.textContent : melding;
  }

  pakKnop.addEventListener("click", pak);

  window.spelOpnieuw = nieuw;
  nieuw();
})();
