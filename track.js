// Athlete Horizon: privacy-friendly partner-link counter (GoatCounter). No cookies, no personal data.
(function () {
  var q = new URLSearchParams(location.search);
  var ref = (q.get('ref') || '').toLowerCase().replace(/[^a-z0-9_-]/g, '').slice(0, 40);
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a.cta');
    if (!a) return;
    var store = /apple/.test(a.href) ? 'appstore' : 'googleplay';
    if (window.goatcounter && window.goatcounter.count) {
      window.goatcounter.count({ path: 'click-' + store + (ref ? '-' + ref : ''), title: 'download click', event: true });
    }
  });
})();
