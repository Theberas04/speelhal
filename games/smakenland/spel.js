/* Smakenland in de Speelhal.
   Het spel wordt als volledig scherm in een iframe geladen vanuit /spel/smakenland/spel.html.
   localStorage blijft werken (eigen smakenland.*-namespace, conflicteert niet met de Speelhal).
   Scores worden via postMessage vanuit het iframe doorgegeven.
*/
(function () {
  'use strict';

  /* ---- #vlak klaarmaken voor een volledig-beeldende iframe ---- */
  var vlak = document.getElementById('vlak');
  vlak.style.cssText = 'padding:0;overflow:hidden;position:relative;height:100%;';

  var frame = document.createElement('iframe');
  frame.src = '/spel/smakenland/spel.html';
  frame.style.cssText = 'border:0;width:100%;height:100%;min-height:560px;display:block;';
  frame.title = 'Smakenland';
  frame.setAttribute('allow', 'autoplay');
  vlak.appendChild(frame);

  /* ---- hoogte vullen ---- */
  function pasSizeAan() {
    var hoogte = window.innerHeight - vlak.getBoundingClientRect().top - 4;
    frame.style.height = Math.max(hoogte, 560) + 'px';
  }
  pasSizeAan();
  window.addEventListener('resize', pasSizeAan);

  /* ---- Speelhal-integratie via postMessage ---- */
  var totaalSterren = 0;
  Speelhal.bezig(0);

  window.addEventListener('message', function (e) {
    var d = e.data;
    if (!d || typeof d !== 'object') return;

    if (d.type === 'smakenland-start') {
      totaalSterren = d.totaal || 0;
      Speelhal.bezig(totaalSterren);
    }

    if (d.type === 'smakenland-score') {
      if ((d.totaal || 0) !== totaalSterren) {
        totaalSterren = d.totaal || 0;
        Speelhal.bezig(totaalSterren);
      }
    }

    if (d.type === 'smakenland-level-klaar') {
      totaalSterren = d.totaal || totaalSterren;
      Speelhal.meld('\u2b50 ' + (d.level || 'Level') + ' gehaald! (' + (d.sterren || 0) + ' ster)');
      /* Score bijwerken maar spel niet beëindigen: de speler speelt door. */
      Speelhal.bezig(totaalSterren);
    }
  });

  /* ---- Opnieuw starten vanuit de Speelhal-schil ---- */
  window.spelOpnieuw = function () {
    frame.src = '/spel/smakenland/spel.html';
    totaalSterren = 0;
    Speelhal.bezig(0);
  };
})();
