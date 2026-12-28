// Parti comuni a tutte le pagine: il menu e, dentro il menu, quanti sono in diretta.
// Va caricato dopo nucleo1.js e nucleo2.js; nella pagina iniziale home.js lo segue e ridisegna le dirette a modo suo.
(function () {
  function $(id) { return document.getElementById(id); }

  function menu() {
    var b = $('menu-btn'), m = $('menu');
    if (!b || !m) return;
    function apri(si) {
      m.classList.toggle('open', si);
      b.setAttribute('aria-expanded', si ? 'true' : 'false');
      b.textContent = si ? 'Chiudi' : 'Menu';
    }
    b.addEventListener('click', function () { apri(!m.classList.contains('open')); });
    document.addEventListener('keydown', function (ev) { if (ev.key === 'Escape' && m.classList.contains('open')) { apri(false); b.focus(); } });
    document.addEventListener('click', function (ev) { if (m.classList.contains('open') && !m.contains(ev.target) && ev.target !== b) apri(false); });
  }

  // quanti sono in onda, nel menu: si aggiorna ogni volta che nucleo2.js ricontrolla le dirette
  function contaDirette() {
    var el = $('topbar-live-count');
    if (!el) return;
    if (typeof STREAMS_DATA === 'undefined') {
      // pagine senza nucleo1.js (articoli, quiz, podcast, giocatori): chiedo direttamente chi è in onda
      fetch('/api/check-live').then(function (r) { return r.ok ? r.json() : null; }).then(function (d) {
        if (!d) { el.textContent = 'Dirette'; return; }
        var n = Object.keys(d).filter(function (k) { return d[k] && d[k].isLive; }).length;
        el.textContent = n + ' in onda';
      }).catch(function () { el.textContent = 'Dirette'; });
      return;
    }
    if (typeof liveState !== 'undefined' && liveState === 'loading') { el.textContent = '… in onda'; return; }
    el.textContent = STREAMS_DATA.filter(function (s) { return s.isLive; }).length + ' in onda';
  }
  if (typeof window.renderStreams === 'function') {
    var originale = window.renderStreams;
    window.renderStreams = function () { originale(); contaDirette(); };
  }

  function avvia() { menu(); contaDirette(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', avvia); else avvia();
})();
