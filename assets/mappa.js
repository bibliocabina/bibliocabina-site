/* Mappa di "Dove siamo": si carica solo quando il visitatore la chiede,
   così la pagina non contatta servizi esterni (OpenStreetMap) a ogni visita.
   Senza JavaScript resta il link a OpenStreetMap dentro <noscript>. */
(function () {
  'use strict';
  var card = document.querySelector('[data-mappa]');
  if (!card) return;
  var bottone = card.querySelector('button');
  var spazio = card.querySelector('.map-slot');
  var src = card.getAttribute('data-embed') || '';
  if (!bottone || !spazio || src.indexOf('https://www.openstreetmap.org/') !== 0) return;

  bottone.hidden = false;
  bottone.addEventListener('click', function () {
    var f = document.createElement('iframe');
    f.className = 'map-frame';
    f.src = src;
    f.title = card.getAttribute('data-titolo') || 'Mappa';
    spazio.appendChild(f);
    bottone.hidden = true;
    f.focus();
  });
})();
