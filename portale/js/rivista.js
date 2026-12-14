// Grafica «rivista»: parti comuni a tutte le pagine (data nella barra alta, menu sul telefono, quanti sono in diretta).
// Va caricato dopo nucleo1.js e nucleo2.js; nella pagina iniziale home.js lo segue e ridisegna le dirette a modo suo.
(function () {
  function $(id) { return document.getElementById(id); }

  function data() {
    var t = $('oggi-data');
    if (!t) return;
    var s = new Date().toLocaleDateString('it-IT', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Rome' });
    t.textContent = s.charAt(0).toUpperCase() + s.slice(1);
  }

  function menu() {
    var b = $('menu-btn'), m = $('menu');
    if (!b || !m) return;
    b.addEventListener('click', function () {
      var aperto = m.classList.toggle('open');
      b.setAttribute('aria-expanded', aperto ? 'true' : 'false');
    });
  }

  // quanti sono in onda, nella barra alta: si aggiorna ogni volta che nucleo2.js ricontrolla le dirette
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

  function avvia() { data(); menu(); contaDirette(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', avvia); else avvia();
})();
