// De speelhal-stijl over elk spel heen.
//
// Alle spellen tekenen hun eigen kleuren: het ene op een doek (canvas), het andere
// met blokjes in de pagina. Die kleuren komen uit een vaste, vlakke reeks (blauw,
// grijs, wit). Deze laag haalt elke kleur door dezelfde warme, diepe film-kleur
// als de schil om het spel: room en hout in het licht, bosgroen in de schaduw,
// goud voor het metaal. Zo staat elk spel in dezelfde wereld.
//
// Belangrijk: de kaart moet kleuren uit elkaar houden (blauw blijft iets anders
// dan groen) en mag nooit twee keer hetzelfde doen -- anders verschuift een kleur
// bij elke teekening verder. Daarom onthouden we wat al gedaan is.
(function () {
  "use strict";

  // Onthoud per kleur wat hij geworden is. De sleutel is een genormaliseerde
  // vorm ("r,g,b,a"), want de pagina geeft een kleur die je instelt terug als
  // "rgb(134, 120, 96)" -- zonder die normalisatie zou dezelfde kleur bij elke
  // teekening opnieuw door de toon gaan en langzaam vervagen.
  var CACHE = {}, GEDAAN = {};
  var AANTAL = 0;

  function sleutel(c) {
    var rgb = lees(c);
    if (!rgb) return null;
    var a = rgb.a === undefined ? 1 : rgb.a;
    return rgb.r + "," + rgb.g + "," + rgb.b + "," + a;
  }

  function knip(v) { return v < 0 ? 0 : v > 255 ? 255 : Math.round(v); }
  function hex(r, g, b, a) {
    var s = "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
    return a === undefined || a >= 1 ? s : "rgba(" + r + "," + g + "," + b + "," + a + ")";
  }

  // hsl -> rgb
  function hsl(h, s, l) {
    h = ((h % 360) + 360) % 360;
    s = s < 0 ? 0 : s > 1 ? 1 : s;
    l = l < 0 ? 0 : l > 1 ? 1 : l;
    var c = (1 - Math.abs(2 * l - 1)) * s, x = c * (1 - Math.abs((h / 60) % 2 - 1)), m = l - c / 2;
    var r = 0, g = 0, b = 0;
    if (h < 60) { r = c; g = x; } else if (h < 120) { r = x; g = c; } else if (h < 180) { g = c; b = x; }
    else if (h < 240) { g = x; b = c; } else if (h < 300) { r = x; b = c; } else { r = c; b = x; }
    return [knip((r + m) * 255), knip((g + m) * 255), knip((b + m) * 255)];
  }
  function rgbNaarHsl(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    var max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min;
    var l = (max + min) / 2, h = 0, s = 0;
    if (d) {
      s = d / (1 - Math.abs(2 * l - 1));
      if (max === r) h = 60 * (((g - b) / d) % 6);
      else if (max === g) h = 60 * ((b - r) / d + 2);
      else h = 60 * ((r - g) / d + 4);
    }
    return { h: ((h % 360) + 360) % 360, s: s, l: l };
  }

  var NAMEN = { white: [255, 255, 255], black: [0, 0, 0], red: [255, 0, 0], green: [0, 128, 0],
                blue: [0, 0, 255], gray: [128, 128, 128], grey: [128, 128, 128], silver: [192, 192, 192],
                gold: [255, 215, 0], orange: [255, 165, 0], yellow: [255, 255, 0],
                navy: [0, 0, 128], teal: [0, 128, 128], purple: [128, 0, 128] };

  // "#abc", "#aabbcc", "rgb(...)", "rgba(...)" en een handvol namen
  function lees(c) {
    if (typeof c !== "string") return null;
    var t = c.trim().toLowerCase();
    if (!t || t === "transparent" || t === "none" || t === "inherit" || t === "currentcolor") return null;
    if (t.charAt(0) === "#") {
      var h = t.slice(1);
      if (h.length === 3) h = h.charAt(0) + h.charAt(0) + h.charAt(1) + h.charAt(1) + h.charAt(2) + h.charAt(2);
      if (h.length === 8) h = h.slice(0, 6);
      if (h.length !== 6 || /[^0-9a-f]/.test(h)) return null;
      return { r: parseInt(h.slice(0, 2), 16), g: parseInt(h.slice(2, 4), 16), b: parseInt(h.slice(4, 6), 16) };
    }
    if (t.indexOf("rgb") === 0) {
      var m = t.match(/-?[\d.]+/g);
      if (!m || m.length < 3) return null;
      var a = m.length > 3 ? parseFloat(m[3]) : 1;
      if (!(a > 0)) return null;
      return { r: parseInt(m[0], 10), g: parseInt(m[1], 10), b: parseInt(m[2], 10), a: a };
    }
    if (NAMEN[t]) return { r: NAMEN[t][0], g: NAMEN[t][1], b: NAMEN[t][2] };
    return null;
  }

  // De eigenlijke kleurtoon: licht wordt room, donker wordt warm bruin, het
  // midden wordt dieper en warmer; de tint zelf blijft staan zodat blauw blauw
  // blijft en groen groen.
  function gradeer(kleur) {
    var rgb = lees(kleur);
    if (!rgb) return kleur;
    var a = rgb.a, hslv = rgbNaarHsl(rgb.r, rgb.g, rgb.b);
    var h = hslv.h, s = hslv.s, l = hslv.l;
    if (l >= 0.88) { h = 43; s = 0.34; l = Math.min(0.94, 0.85 + (l - 0.88) * 0.6); }
    else if (l <= 0.24) { h = 30; s = 0.28; l = Math.max(0.09, l * 0.9 + 0.05); }
    else if (s < 0.14) { h = 35; s = 0.10 + s * 0.3; l = 0.28 + (l - 0.24) * 0.85; }
    else if (h >= 190 && h < 250) { h = 210; s = Math.min(Math.max(s * 0.9, 0.25), 0.6); l = 0.28 + (l - 0.24) * 0.85; }
    else if (h >= 250 && h < 315) { h = 278; s = Math.min(Math.max(s * 0.9, 0.25), 0.6); l = 0.28 + (l - 0.24) * 0.85; }
    else if (h >= 80 && h < 175) { h = 145; s = Math.min(Math.max(s * 0.9, 0.25), 0.62); l = 0.28 + (l - 0.24) * 0.85; }
    else { s = Math.min(Math.max(s * 0.92, 0.25), 0.68); l = 0.28 + (l - 0.24) * 0.85; }
    var uit = hsl(h, s, l);
    return hex(uit[0], uit[1], uit[2], a === undefined ? 1 : a);
  }

  function kleur(c) {
    if (typeof c !== "string" || !c) return c;
    var k = sleutel(c);
    if (k === null) return c;
    if (GEDAAN[k]) return c;
    if (!(k in CACHE)) { CACHE[k] = gradeer(c); AANTAL++; }
    var v = CACHE[k];
    var vk = sleutel(v);
    if (vk !== null && vk !== k) GEDAAN[vk] = 1;
    return v;
  }

  // ---- het doek (canvas) ----
  var ECHT = window.HTMLCanvasElement && HTMLCanvasElement.prototype.getContext;
  if (ECHT) {
    HTMLCanvasElement.prototype.getContext = function (soort) {
      var ctx = ECHT.apply(this, arguments);
      if (ctx && soort === "2d" && !ctx.__speelhalStijl) {
        try {
          var eigen = this.closest && this.closest("[data-eigen-stijl]");
          if (!eigen) stijlDoek(ctx);
          ctx.__speelhalStijl = true;
        } catch (e) { /* spel mag nooit stukgaan */ }
      }
      return ctx;
    };
  }

  function stijlDoek(ctx) {
    ["fillStyle", "strokeStyle", "shadowColor"].forEach(function (naam) {
      var eigen = null, ouder = Object.getPrototypeOf(ctx);
      while (ouder && !eigen) { eigen = Object.getOwnPropertyDescriptor(ouder, naam); ouder = Object.getPrototypeOf(ouder); }
      if (!eigen || !eigen.get || !eigen.set) return;
      Object.defineProperty(ctx, naam, {
        configurable: true,
        get: function () { return eigen.get.call(ctx); },
        set: function (v) { eigen.set.call(ctx, typeof v === "string" ? kleur(v) : v); }
      });
    });
    ["createLinearGradient", "createRadialGradient", "createConicGradient"].forEach(function (naam) {
      if (typeof ctx[naam] !== "function") return;
      var echte = ctx[naam];
      ctx[naam] = function () {
        var g = echte.apply(ctx, arguments);
        var stop = g.addColorStop;
        g.addColorStop = function (p, c) { return stop.call(g, p, typeof c === "string" ? kleur(c) : c); };
        return g;
      };
    });
  }

  // ---- de blokjes in de pagina ----
  var EIGEN = ["background", "backgroundColor", "color", "borderColor", "borderTopColor",
               "borderRightColor", "borderBottomColor", "borderLeftColor", "outlineColor",
               "fill", "stroke", "boxShadow"];
  function stijlBlokje(el) {
    if (!el || el.nodeType !== 1 || !el.style) return;
    // Een spel dat zijn eigen huisstijl meebrengt (de spellenmaker) laten we met
    // rust: daar staat de warme kleur al in.
    if (el.closest && el.closest("[data-eigen-stijl]")) return;
    var s = el.style, i, naam, oud, nieuw;
    for (i = 0; i < EIGEN.length; i++) {
      naam = EIGEN[i];
      oud = s[naam] || (s.getPropertyValue ? s.getPropertyValue(naam.replace(/[A-Z]/g, function (m) { return "-" + m.toLowerCase(); })) : "");
      if (!oud) continue;
      if (naam === "boxShadow") { nieuw = schaduw(oud); } else { nieuw = kleur(oud); }
      if (nieuw && nieuw !== oud) {
        try { s.setProperty(naam.replace(/[A-Z]/g, function (m) { return "-" + m.toLowerCase(); }), nieuw, s.getPropertyPriority(naam)); } catch (e) { s[naam] = nieuw; }
      }
    }
  }
  function schaduw(v) {
    return v.replace(/(#[0-9a-fA-F]{3,8}\b|rgba?\([^)]*\))/g, function (m) { return kleur(m); });
  }
  function gradeerAlles(wortel) {
    if (!wortel || !wortel.querySelectorAll) return;
    stijlBlokje(wortel.nodeType === 1 ? wortel : null);
    var lijst = wortel.querySelectorAll("*");
    for (var i = 0; i < lijst.length; i++) stijlBlokje(lijst[i]);
  }

  function start() {
    gradeerAlles(document.documentElement);
    gradeerAlles(document.body);
    var vlak = document.getElementById("vlak");
    if (vlak) gradeerAlles(vlak);
    if (window.MutationObserver && vlak) {
      new MutationObserver(function (wijzigingen) {
        for (var i = 0; i < wijzigingen.length; i++) {
          var w = wijzigingen[i];
          if (w.type === "attributes") { stijlBlokje(w.target); continue; }
          for (var j = 0; j < w.addedNodes.length; j++) {
            var n = w.addedNodes[j];
            if (n.nodeType === 1) { stijlBlokje(n); gradeerAlles(n); }
          }
        }
      }).observe(vlak, { childList: true, subtree: true, attributes: true, attributeFilter: ["style"] });
    }
  }

  var STIJL = { kleur: kleur, gradeer: gradeerAlles, gedaan: function () { return AANTAL; } };
  window.SpeelhalStijl = STIJL;

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
