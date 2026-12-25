// Settings for the GoatCounter visitor count. Load this before count.js.
(function () {
  // The canonical link hides ?pin=..., so report the pin as the referrer instead.
  var pin = new URLSearchParams(location.search).get('pin');
  window.goatcounter = {
    referrer: function (from) { return pin ? 'Pinterest pin: ' + pin : from; }
  };

  // Count clicks on Buy and Install buttons, named after the nearest heading.
  document.querySelectorAll('a.btn').forEach(function (btn) {
    if (btn.dataset.goatcounterClick) return; // Named in the page.
    var box = btn.parentElement;
    while (box && !box.querySelector('h2, h3')) box = box.parentElement;
    var name = box ? box.querySelector('h2, h3').textContent.trim() : btn.textContent.trim();
    var verb = btn.hostname === 'buy.polar.sh' ? 'Buy: ' : 'Open: ';
    btn.dataset.goatcounterClick = verb + name;
    btn.dataset.goatcounterTitle = verb + name;
  });
})();
