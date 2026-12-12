    async function updateLiveStatusFromAPI() {
      let liveData = null;
      try {
        const res = await fetch('/api/check-live');
        if (res.ok) liveData = await res.json();
      } catch (err) {
        console.log('Controllo live non riuscito:', err);
      }

      STREAMS_DATA.forEach(function(s) {
        const info = liveData ? liveData[s.id] : null;
        s.livePlatform = null;
        s.liveUrl = null;
        if (!info || info.known === false) {
          s.isLive = false;
          s.streamTitle = 'Stato della diretta non disponibile';
          s.scheduleOrViewers = '—';
        } else if (info.isLive) {
          s.isLive = true;
          s.livePlatform = info.platform;
          s.liveUrl = info.url || null;
          s.streamTitle = info.title || 'In diretta';
          const name = info.platform === 'youtube' ? 'YouTube' : 'Twitch';
          s.scheduleOrViewers = info.viewerCount > 0
            ? info.viewerCount.toLocaleString('it-IT') + ' spettatori · in onda su ' + name
            : 'In onda su ' + name;
        } else {
          s.isLive = false;
          s.streamTitle = 'Al momento non in diretta';
          s.scheduleOrViewers = 'Offline';
        }
      });
      liveState = liveData ? 'ok' : 'fail';
      renderStreams();
    }

    function bcCard(b, state) {
      const link = /^https:\/\/lichess\.org\//.test(b.url || '') ? escHtml(b.url) : '';
      return '<div class="bc-item"><span class="coord-label">' + escHtml(state) + '</span><h4>' + escHtml(b.name) + '</h4>' +
        (b.location ? '<span class="stream-handle">' + escHtml(b.location) + '</span>' : '') +
        (b.round ? '<span class="stream-handle">' + escHtml(b.round) + '</span>' : '') +
        (link ? '<a class="btn btn-secondary btn-sm" href="' + link + '" target="_blank" rel="noopener noreferrer">Segui su Lichess</a>' : '') +
        '</div>';
    }

    function bcDate(ms, withTime) {
      if (!ms) return '';
      const o = { timeZone: 'Europe/Rome', day: 'numeric', month: 'short' };
      if (withTime) { o.hour = '2-digit'; o.minute = '2-digit'; }
      return new Date(ms).toLocaleString('it-IT', o);
    }

    // Tornei italiani della settimana (Calendario della Federscacchi) e tornei del mondo (Lichess).
    const FSI_CAL_URL = 'https://www.federscacchi.com/fsi/index.php/calendario/calendario';
    const IT_PRIMI = 12;   // quanti tornei italiani mostrare prima del pulsante "Mostra tutti"
    let bcWorldActive = null;
    let bcItalyCount = null;

    function updateTournamentsKpi() {
      const kpi = document.getElementById('hero-tournaments-kpi');
      if (!kpi) return;
      if (bcWorldActive === null && bcItalyCount === null) { kpi.textContent = '—'; return; }
      kpi.textContent = ((bcWorldActive || 0) + (bcItalyCount || 0) + TOURNAMENTS_DATA.length) + ' Eventi';
    }

    // "2026-11-20" in formato breve italiano: "20 nov"
    function itDay(iso) {
      if (!iso) return '';
      return new Date(iso + 'T12:00:00Z').toLocaleDateString('it-IT', { timeZone: 'UTC', day: 'numeric', month: 'short' });
    }

    function itSafeUrl(u) {
      return /^https?:\/\/[^\s"'<>]+$/i.test(u || '') ? escHtml(u) : '';
    }

    function itCard(t) {
      let state;
      if (t.ongoing) state = t.end && t.end !== t.start ? '🔴 In corso fino al ' + itDay(t.end) : '🔴 Oggi';
      else state = t.end && t.end !== t.start ? itDay(t.start) + ' – ' + itDay(t.end) : itDay(t.start);
      const place = [t.city, t.province && t.province !== t.city ? '(' + t.province + ')' : '', t.region ? '· ' + t.region : '']
        .filter(Boolean).join(' ');
      const kind = [t.type, t.time].filter(Boolean).join(' · ');
      const bando = itSafeUrl(t.bando);
      const site = itSafeUrl(t.site);
      return '<div class="bc-item"><span class="coord-label">' + escHtml(state) + '</span><h4>' + escHtml(t.name) + '</h4>' +
        (place ? '<span class="stream-handle">' + escHtml(place) + '</span>' : '') +
        (kind ? '<span class="stream-handle">' + escHtml(kind) + '</span>' : '') +
        '<div style="display:flex; gap:8px; flex-wrap:wrap;">' +
        (bando ? '<a class="btn btn-secondary btn-sm" href="' + bando + '" target="_blank" rel="noopener noreferrer">Bando</a>' : '') +
        (site ? '<a class="btn btn-secondary btn-sm" href="' + site + '" target="_blank" rel="noopener noreferrer">Sito del torneo</a>' : '') +
        '</div></div>';
    }

    function itCalLink(text) {
      return '<p class="deck-brass">' + text + ' <a href="' + FSI_CAL_URL + '" target="_blank" rel="noopener noreferrer">Apri il Calendario della Federscacchi</a>.</p>';
    }

    async function loadItalianTournaments() {
      const box = document.getElementById('broadcasts-italy-list');
      const more = document.getElementById('broadcasts-italy-more');
      if (!box) return;
      try {
        const res = await fetch('/api/tornei-italia');
        if (!res.ok) throw new Error('http ' + res.status);
        const data = await res.json();
        const items = data.items || [];
        if (data.error) {
          bcItalyCount = null;
          box.innerHTML = itCalLink('In questo momento non riusciamo a leggere il calendario dei tornei italiani.');
          if (more) more.innerHTML = '';
        } else if (!items.length) {
          bcItalyCount = 0;
          box.innerHTML = itCalLink('Nessun torneo italiano in calendario questa settimana.');
          if (more) more.innerHTML = '';
        } else {
          bcItalyCount = items.length;
          box.innerHTML = items.map(function(t, i) {
            const card = itCard(t);
            return i < IT_PRIMI ? card : card.replace('<div class="bc-item">', '<div class="bc-item it-extra" hidden>');
          }).join('');
          if (more) {
            more.innerHTML = items.length > IT_PRIMI
              ? '<button type="button" class="btn btn-secondary btn-sm" id="it-show-all">Mostra tutti i ' + items.length + ' tornei</button>'
              : '';
            const btn = document.getElementById('it-show-all');
            if (btn) btn.addEventListener('click', function() {
              box.querySelectorAll('.it-extra').forEach(function(el) { el.hidden = false; });
              more.innerHTML = '';
            });
          }
        }
      } catch (err) {
        bcItalyCount = null;
        box.innerHTML = itCalLink('In questo momento non riusciamo a leggere il calendario dei tornei italiani.');
        if (more) more.innerHTML = '';
      }
      updateTournamentsKpi();
    }

    async function loadBroadcasts() {
      const box = document.getElementById('broadcasts-list');
      if (!box) return;
      try {
        const res = await fetch('/api/broadcasts');
        if (!res.ok) throw new Error('http ' + res.status);
        const data = await res.json();
        const items = data.items || [];
        box.innerHTML = items.length
          ? items.map(function(b) {
              const when = bcDate(b.startsAt, true);
              return bcCard(b, b.ongoing ? '🔴 In corso' : (b.finished ? 'Concluso' : (when ? 'Inizia: ' + when : 'In programma')));
            }).join('')
          : '<p class="deck-brass">Nessun torneo in diretta su Lichess in questo momento.</p>';
        bcWorldActive = items.filter(function(b) { return !b.finished; }).length;
      } catch (err) {
        box.innerHTML = '<p class="deck-brass">Elenco delle dirette non disponibile al momento.</p>';
        bcWorldActive = null;
      }
      updateTournamentsKpi();
    }

    async function loadNews() {
      try {
        const res = await fetch('/api/news');
        if (!res.ok) throw new Error('http ' + res.status);
        const data = await res.json();
        NEWS_LIVE = { loaded: true, items: data.items || [] };
      } catch (err) {
        NEWS_LIVE = { loaded: true, items: [] };
      }
      renderNews();
    }

    document.addEventListener('DOMContentLoaded', function() {
      const ce = function(id) { return !!document.getElementById(id); };
      updateLiveStatusFromAPI();
      setInterval(updateLiveStatusFromAPI, 180000);
      if (ce('broadcasts-list')) { loadBroadcasts(); setInterval(loadBroadcasts, 300000); }
      if (ce('broadcasts-italy-list')) { loadItalianTournaments(); setInterval(loadItalianTournaments, 3600000); }
      if (ce('tournament-cards-grid')) setInterval(renderTournaments, 300000);
      if (ce('news-grid')) { loadNews(); setInterval(loadNews, 900000); }
    });
