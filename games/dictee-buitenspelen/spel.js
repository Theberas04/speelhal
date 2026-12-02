// Dictee: schrijf het woord over dat je hoort.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var DATA = ["FIETSEN", "SKATEBOARD", "STOEPKRIJT", "TOUWJE", "KNIKKER", "VOETBAL", "BASKETBAL", "WIPWAP", "WANDELEN", "SPEELTUIN", "SCHOMMEL", "GLIJBAAN", "ZANDBANK", "BALLON", "TIKKERTJE", "VERSTOPPERTJE", "SPRINGTOUW", "TRAMPOLINE", "KRIJT", "STEP", "ROLSKATE", "HINKELEN"];
  var synth = window.speechSynthesis;
  var kop = document.createElement("p"); kop.className = "klad";
  var hoor = knop("Hoor nog eens"); var toonW = knop("Toon het woord");
  var rij = document.createElement("p"); rij.style.textAlign = "center";
  var invoer = document.createElement("input"); invoer.type = "text"; invoer.autocomplete = "off";
  invoer.style.cssText = "font-size:1.2rem;padding:.5rem .7rem;border:1px solid #e6e8f0;border-radius:9px;text-align:center;text-transform:uppercase;";
  var ok = knop("Klaar");
  vlak.appendChild(kop); vlak.appendChild(rij); vlak.appendChild(invoer); vlak.appendChild(ok);
  var lijst, index, score, begin, klaar;
  function knop(t) { var b = document.createElement("button"); b.type = "button"; b.className = "knopje klein"; b.textContent = t; return b; }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function nieuw() { lijst = shuffle(DATA).slice(0, 8); index = 0; score = 0; begin = Date.now(); klaar = false; Speelhal.bezig(0); stap(); }
  function stap() {
    if (index >= lijst.length) return eindig();
    invoer.value = ""; invoer.disabled = false;
    kop.textContent = "Typ het woord dat je hoort. (" + (index + 1) + "/" + lijst.length + ")";
    zeg(lijst[index]);
    try { invoer.focus(); } catch (e) {}
  }
  function zeg(w) { if (!synth || !window.SpeechSynthesisUtterance) return; try { synth.cancel(); var u = new SpeechSynthesisUtterance(w); u.lang = "nl-NL"; u.rate = 0.8; synth.speak(u); } catch (e) {} }
  function check() {
    if (klaar) return;
    if (invoer.value.trim().toUpperCase() === lijst[index]) { score += 10; Speelhal.bezig(score); index++; stap(); }
    else { invoer.value = ""; rij.textContent = "Niet goed, probeer nog eens."; }
  }
  hoor.addEventListener("click", function () { if (!klaar && index < lijst.length) zeg(lijst[index]); });
  toonW.addEventListener("click", function () { if (!klaar && index < lijst.length) { rij.textContent = "Het woord is: " + lijst[index]; } });
  ok.addEventListener("click", check);
  invoer.addEventListener("keydown", function (e) { if (e.key === "Enter") check(); });
  function eindig() { klaar = true; Speelhal.klaar({ score: score, tijdMs: Date.now() - begin, gewonnen: true, detail: "dictee klaar" }); }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
