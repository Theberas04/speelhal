// Waarheid of durven: kies waarheid (een vraag) of durven (een opdracht).
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WAARHEID = [
    "Wat is het gekste dat je ooit hebt gedaan?",
    "Wie is je oudste vriend of vriendin?",
    "Wat is je grootste angst?",
    "Wat is je favoriete liedje en waarom?",
    "Heb je ooit iets stiekem gedaan waar je spijt van had?",
    "Wat is je beste eigenschap?"
  ];
  var DURVEN = [
    "Doe tien keer een dansje zonder muziek.",
    "Spreek een minuut lang in een rare stem.",
    "Doe een dier na en laat anderen raden welk.",
    "Zing het refrein van je lievelingsliedje.",
    "Vertel een mop en lach niet zelf.",
    "Loop op je handen (of probeer het)."
  ];
  var beurten, klaar, begin;
  var kop = document.createElement("h2");
  kop.style.cssText = "margin:0 0 .3rem;font-size:1.05rem;";
  var tekst = document.createElement("div");
  tekst.style.cssText = "min-height:5rem;display:grid;place-items:center;text-align:center;font-size:1.1rem;max-width:340px;margin:8px auto;padding:1rem;" +
    "background:#fff;border-radius:12px;border:1px solid #e6e8f0;";
  tekst.textContent = "Kies: waarheid of durven.";
  var rij = document.createElement("div");
  rij.style.cssText = "display:flex;gap:10px;justify-content:center;flex-wrap:wrap;";
  var meld = document.createElement("p");
  meld.className = "klad";
  vlak.appendChild(kop); vlak.appendChild(tekst); vlak.appendChild(rij); vlak.appendChild(meld);

  function maakKnop(label, soort) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "knopje klein";
    b.style.cssText = "min-width:130px;font-size:1rem;";
    b.textContent = label;
    b.addEventListener("click", function () { kies(soort); });
    rij.appendChild(b);
  }

  function nieuw() {
    klaar = false; beurten = 0; begin = Date.now();
    rij.innerHTML = ""; tekst.textContent = "Kies: waarheid of durven."; meld.textContent = "";
    maakKnop("Waarheid", "waarheid");
    maakKnop("Durven", "durven");
    kop.textContent = "Waarheid of durven";
    Speelhal.bezig(0);
  }

  function kies(soort) {
    if (klaar) return;
    var lijst = soort === "waarheid" ? WAARHEID : DURVEN;
    tekst.textContent = (soort === "waarheid" ? "Waarheid: " : "Durven: ") + lijst[Math.floor(Math.random() * lijst.length)];
    beurten++;
    meld.textContent = "Beurten: " + beurten + "  -  kies opnieuw of druk op Opnieuw om te beginnen.";
    Speelhal.bezig(beurten * 10);
    if (beurten >= 10) {
      klaar = true;
      Speelhal.klaar({ score: beurten * 10, tijdMs: Date.now() - begin, gewonnen: true, detail: "tien beurten gespeeld" });
      meld.textContent = "Genoeg gespeeld! Druk op Opnieuw voor nog een ronde.";
    }
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
