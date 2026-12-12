// Pagina iniziale: gli elenchi «di oggi» (prossimi appuntamenti, lezione e problema del giorno).
// Usa le funzioni e i dati di nucleo1.js e nucleo2.js: va caricato dopo.
(function () {
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function oggiRoma() { return new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Rome' }); }

  // Quanti minuti mancano al prossimo torneo settimanale (-1 se è in corso adesso).
  function minutiAlSettimanale(w) {
    var c = romeClock(new Date());
    var start = w.hour * 60 + w.minute;
    if (c.weekday === w.weekday && c.minutes >= start && c.minutes < start + w.durationMin) return -1;
    var giorni = (w.weekday - c.weekday + 7) % 7;
    if (giorni === 0 && c.minutes >= start + w.durationMin) giorni = 7;
    return giorni * 1440 + start - c.minutes;
  }

  function rigaSettimanale(t) {
    var st = weeklyStatus(t.weekly);
    var quando = st.live ? 'In corso ora' : st.text.replace(/^Prossimo: /, '');
    var link = (t.liveLinks && t.liveLinks[0]) ? t.liveLinks[0].url : t.liveDomain;
    return { chiave: minutiAlSettimanale(t.weekly), html:
      '<li class="riga"><span class="quando' + (st.live ? ' in-corso' : '') + '">' + esc(quando) + '</span>' +
      '<span class="cosa"><strong>' + esc(t.name) + '</strong><em>Chess.com · ' + esc(t.format) + '</em></span>' +
      (link ? '<a class="vai" href="' + esc(link) + '" target="_blank" rel="noopener noreferrer">Guarda</a>' : '') + '</li>' };
  }

  function rigaItaliana(t, oggi) {
    var giorni = Math.round((Date.parse((t.start || oggi) + 'T12:00:00Z') - Date.parse(oggi + 'T12:00:00Z')) / 86400000);
    var quando = t.ongoing ? 'In corso' : itDay(t.start) + (t.end && t.end !== t.start ? ' – ' + itDay(t.end) : '');
    var luogo = [t.city, t.region].filter(Boolean).join(' · ');
    var url = itSafeUrl(t.bando) || itSafeUrl(t.site);
    return { chiave: t.ongoing ? -0.5 : Math.max(giorni, 0) * 1440 + 720, html:
      '<li class="riga"><span class="quando' + (t.ongoing ? ' in-corso' : '') + '">' + esc(quando) + '</span>' +
      '<span class="cosa"><strong>' + esc(t.name) + '</strong><em>Torneo in Italia' + (luogo ? ' · ' + esc(luogo) : '') + '</em></span>' +
      (url ? '<a class="vai" href="' + url + '" target="_blank" rel="noopener noreferrer">Bando</a>' : '') + '</li>' };
  }

  async function appuntamenti() {
    var box = document.getElementById('appuntamenti');
    if (!box) return;
    var righe = TOURNAMENTS_DATA.filter(function (t) { return t.weekly; }).map(rigaSettimanale);
    var oggi = oggiRoma();
    try {
      var res = await fetch('/api/tornei-italia');
      if (res.ok) {
        var d = await res.json();
        (d.items || []).forEach(function (t) { righe.push(rigaItaliana(t, oggi)); });
      }
    } catch (err) { /* restano i tre appuntamenti fissi */ }
    righe.sort(function (a, b) { return a.chiave - b.chiave; });
    box.innerHTML = righe.slice(0, 6).map(function (r) { return r.html; }).join('') +
      '<li class="riga riga-nota"><a href="/tornei/">Tutti i tornei italiani della settimana, regione per regione →</a></li>';
  }

  async function oggiDidattica() {
    try {
      var res = await fetch('/api/didattica');
      if (!res.ok) return;
      var d = await res.json();
      var l = d.lezioneDelGiorno;
      if (l) {
        var img = document.getElementById('lezione-immagine');
        if (img && /^https:\/\//.test(l.immagine || '')) { img.style.backgroundImage = 'url("' + l.immagine.replace(/"/g, '') + '")'; img.hidden = false; }
        document.getElementById('lezione-titolo').textContent = l.titolo;
        var c = l.corso || {};
        document.getElementById('lezione-corso').textContent = [c.autore, c.titolo, l.numero ? 'lezione ' + l.numero + ' di ' + l.totale : ''].filter(Boolean).join(' · ');
      }
      if (d.problema && d.problema.rating) {
        document.getElementById('problema-info').textContent = 'Difficoltà ' + d.problema.rating + '. Si risolve sulla scacchiera, con suggerimento e soluzione.';
      }
    } catch (err) { /* restano i testi di base */ }
  }

  function avvia() { appuntamenti(); oggiDidattica(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', avvia); else avvia();
})();
