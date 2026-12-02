// Darten op dubbel: mik en raak de dubbele vakken aan.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var doek = document.createElement("canvas");
  var B = 380, H = 500;
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var ctx = doek.getContext("2d");
  var VOLGORDE = [20, 1, 18, 4, 13, 6, 10, 15, 2, 17, 3, 19, 7, 16, 8, 11, 14, 9, 12, 5];
  var cx = B / 2, cy = H / 2 + 10, R = 175;
  var doelNummer, pijlen, raak, worp, klaar, beginTijd, gen = 0, laatste = 0, plek;

  function nieuw() {
    doelNummer = VOLGORDE[Math.floor(Math.random() * VOLGORDE.length)];
    pijlen = 0; raak = 0; worp = null; klaar = false; beginTijd = Date.now(); plek = null;
    Speelhal.bezig(0); start();
  }

  function sectorVan(hoek) {
    var a = (hoek % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2);
    var idx = Math.floor((a + Math.PI / 20) / (Math.PI * 2 / 20)) % 20;
    if (idx < 0) idx += 20;
    return VOLGORDE[idx];
  }

  function gooi(px, py) {
    if (klaar || worp) return;
    var dx = px - cx, dy = py - cy, r = Math.hypot(dx, dy);
    var hoek = Math.atan2(dx, -dy);
    var nummer = sectorVan(hoek);
    var ring = "mis";
    if (r < 10) ring = "roos";
    else if (r < 24) ring = "roos";
    else if (r <= R * 0.86) ring = "enkel";
    else if (r <= R) ring = "dubbel";
    else ring = "mis";
    var treffer = (nummer === doelNummer && ring === "dubbel");
    if (treffer) { raak++; }
    pijlen++;
    plek = { x: px, y: py, goed: treffer, nummer: nummer, ring: ring };
    worp = { t: 0 };
    Speelhal.bezig(raak * 50);
    if (raak >= 3) { klaar = true; }
  }

  function stap(dt) {
    if (worp) { worp.t += dt; if (worp.t > 0.3) worp = null; }
    if (klaar && !worp) return;
    if (klaar) return;
    if (pijlen >= 6) return stop(raak >= 1, raak >= 1 ? "de dubbel geraakt" : "de dubbel niet geraakt");
  }

  function teken() {
    ctx.fillStyle = "#20242e"; ctx.fillRect(0, 0, B, H);
    for (var i = 0; i < 20; i++) {
      var a0 = -Math.PI / 20 + i * Math.PI / 10, a1 = a0 + Math.PI / 10;
      var nr = VOLGORDE[i];
      var isDoel = nr === doelNummer;
      // buitenste dubbelring
      ctx.beginPath();
      ctx.arc(cx, cy, R, a0, a1); ctx.arc(cx, cy, R * 0.86, a1, a0, true); ctx.closePath();
      ctx.fillStyle = isDoel ? "#e05252" : (i % 2 ? "#33384a" : "#c9cdd8"); ctx.fill();
      // enkelvak
      ctx.beginPath();
      ctx.arc(cx, cy, R * 0.84, a0, a1); ctx.arc(cx, cy, 26, a1, a0, true); ctx.closePath();
      ctx.fillStyle = i % 2 ? "#c9cdd8" : "#33384a"; ctx.fill();
      // trippelring
      ctx.beginPath();
      ctx.arc(cx, cy, R * 0.56, a0, a1); ctx.arc(cx, cy, R * 0.48, a1, a0, true); ctx.closePath();
      ctx.fillStyle = isDoel ? "#e0a02b" : (i % 2 ? "#33384a" : "#c9cdd8"); ctx.fill();
      // nummers
      var mid = (a0 + a1) / 2;
      ctx.fillStyle = "#fff"; ctx.font = "600 11px system-ui"; ctx.textAlign = "center";
      ctx.fillText(nr, cx + Math.sin(mid) * (R + 12), cy - Math.cos(mid) * (R + 12) + 4);
    }
    ctx.fillStyle = "#22a06b"; ctx.beginPath(); ctx.arc(cx, cy, 24, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#e05252"; ctx.beginPath(); ctx.arc(cx, cy, 10, 0, Math.PI * 2); ctx.fill();
    if (plek) {
      ctx.strokeStyle = plek.goed ? "#22ff88" : "#ffdd44"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(plek.x, plek.y, 6, 0, Math.PI * 2); ctx.stroke();
    }
    ctx.fillStyle = "#fff"; ctx.font = "700 20px system-ui"; ctx.textAlign = "center";
    ctx.fillText("raak de dubbele " + doelNummer + "  -  pijlen " + pijlen + "/6  raak " + raak, cx, H - 14);
  }

  function stop(gewonnen, detail) {
    if (klaar) return; klaar = true;
    Speelhal.klaar({ score: raak * 50, tijdMs: Date.now() - beginTijd, zetten: pijlen,
      gewonnen: gewonnen, detail: detail + " (dubbel " + doelNummer + ")" });
  }

  function start() {
    laatste = 0; var mijn = ++gen;
    requestAnimationFrame(function lus(nu) {
      if (mijn !== gen || klaar) return;
      if (!laatste) laatste = nu;
      var dt = Math.min(0.04, (nu - laatste) / 1000); laatste = nu;
      stap(dt); teken();
      requestAnimationFrame(lus);
    });
  }

  doek.addEventListener("pointerdown", function (e) {
    e.preventDefault();
    var r = doek.getBoundingClientRect();
    gooi((e.clientX - r.left) * B / r.width, (e.clientY - r.top) * H / r.height);
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
