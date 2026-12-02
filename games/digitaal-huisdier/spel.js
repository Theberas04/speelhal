// Digitaal huisdier: houd honger, vreugde en energie van je huisdier in leven.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var DOEL = 20;
  var honger, vreugde, energie, beurten, klaar, begin;
  var kop = document.createElement("h2");
  kop.style.cssText = "margin:0 0 .3rem;font-size:1.05rem;";
  var dier = document.createElement("div");
  dier.style.cssText = "width:120px;height:120px;border-radius:50%;margin:8px auto;background:#fde68a;position:relative;transition:background .3s;";
  var ogen = document.createElement("div");
  ogen.style.cssText = "position:absolute;top:38px;left:30px;width:60px;height:12px;display:flex;justify-content:space-between;";
  ogen.innerHTML = '<span style="width:14px;height:14px;border-radius:50%;background:#1b1f2a;display:block;"></span><span style="width:14px;height:14px;border-radius:50%;background:#1b1f2a;display:block;"></span>';
  dier.appendChild(ogen);
  var stat = document.createElement("div");
  stat.style.cssText = "max-width:320px;margin:8px auto;text-align:left;";
  var knoppen = document.createElement("div");
  knoppen.style.cssText = "display:flex;gap:8px;justify-content:center;flex-wrap:wrap;";
  var meld = document.createElement("p");
  meld.className = "klaar-melding";
  vlak.appendChild(kop); vlak.appendChild(dier); vlak.appendChild(stat); vlak.appendChild(knoppen); vlak.appendChild(meld);
  [["Voeren", voeren], ["Spelen", spelen], ["Slapen", slapen]].forEach(function (paar) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "knopje klein"; b.textContent = paar[0];
    b.addEventListener("click", paar[1]);
    knoppen.appendChild(b);
  });

  function balk(naam, v, kleur) {
    return '<div style="margin:.25rem 0;"><b style="font-size:.85rem;">' + naam + '</b>' +
      '<div style="height:12px;background:#eef1f9;border-radius:6px;overflow:hidden;">' +
      '<div style="height:100%;width:' + Math.max(0, v) + '%;background:' + kleur + ';"></div></div></div>';
  }

  function nieuw() {
    klaar = false; beurten = 0; begin = Date.now();
    honger = 80; vreugde = 80; energie = 80;
    meld.textContent = "";
    toon();
  }

  function toon() {
    kop.textContent = "Beurt " + beurten + " / " + DOEL;
    stat.innerHTML = balk("Verzadiging", honger, "#0f9d58") + balk("Vreugde", vreugde, "#2563eb") + balk("Energie", energie, "#f59e0b");
    var gem = (honger + vreugde + energie) / 3;
    dier.style.background = gem > 60 ? "#fde68a" : (gem > 30 ? "#fcd34d" : "#fca5a5");
    Speelhal.bezig(beurten * 20);
  }

  function beurt(verandering) {
    if (klaar) return;
    honger += verandering[0]; vreugde += verandering[1]; energie += verandering[2];
    // verval per beurt
    honger -= 8; vreugde -= 7; energie -= 6;
    honger = Math.max(0, Math.min(100, honger));
    vreugde = Math.max(0, Math.min(100, vreugde));
    energie = Math.max(0, Math.min(100, energie));
    beurten++;
    toon();
    if (honger <= 0 || vreugde <= 0 || energie <= 0) return verlies();
    if (beurten >= DOEL) return win();
  }

  function voeren() { beurt([25, 3, -3]); }
  function spelen() { beurt([-3, 25, -10]); }
  function slapen() { beurt([-5, 3, 30]); }

  function verlies() {
    klaar = true;
    Speelhal.klaar({ score: beurten * 20, tijdMs: Date.now() - begin, zetten: beurten, gewonnen: false, detail: "je huisdier raakte uitgeput na " + beurten + " beurten" });
    meld.textContent = "Je huisdier is niet meer blij. Beurten: " + beurten + ".";
  }
  function win() {
    klaar = true;
    Speelhal.klaar({ score: beurten * 20 + 200, tijdMs: Date.now() - begin, zetten: beurten, gewonnen: true, detail: "je huisdier is kerngezond" });
    meld.textContent = "Geweldig! Je huisdier is kerngezond.";
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
