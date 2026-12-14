/* GA4 event helper (site-wide). Sends event names and non-personal parameters only. */
(function () {
  var page = location.pathname;
  function send(name, params) {
    try { if (typeof window.gtag === 'function') window.gtag('event', name, params || {}); } catch (e) {}
  }
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a') : null;
    if (!a) return;
    var href = a.getAttribute('href') || '';
    if (href.indexOf('tel:') === 0) send('click_phone', { page_path: page });
    else if (href.indexOf('mailto:') === 0) send('click_email', { page_path: page });
    else if (/wa\.me|api\.whatsapp\.com/.test(href)) send('click_whatsapp', { page_path: page });
    else if (/contact\.html(\?[^#]*)?#enquiry/.test(href)) {
      var m = href.match(/[?&]service=([^&#]*)/);
      send('request_quote', { page_path: page, service: m ? decodeURIComponent(m[1].replace(/\+/g, ' ')) : '' });
    }
  }, true);
  var started = {};
  document.addEventListener('focusin', function (e) {
    var f = e.target && e.target.form; if (!f) return;
    var id = f.id || f.getAttribute('name') || 'form';
    if (started[id]) return; started[id] = true;
    send('form_start', { form_id: id, page_path: page });
  }, true);
  document.addEventListener('submit', function (e) {
    if (e.target && e.target.id === 'cbForm') send('request_callback', { status: 'submitted', page_path: page });
  }, true);
})();
