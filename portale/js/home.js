// Pagina iniziale «rivista»: riempie le parti che cambiano ogni giorno.
// Usa le funzioni e i dati di nucleo1.js e nucleo2.js (dirette, notizie, tornei fissi): va caricato dopo.
// Qui si ridisegnano dirette e notizie nella grafica della pagina iniziale (rivista.css).
(function () {
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function $(id) { return document.getElementById(id); }
  function oggiRoma() { return new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Rome' }); }
  function https(u) { if (!u) return ''; if (!/^https?:\/\//.test(u)) u = 'https://' + u; return /^https:\/\/[^\s"'<>]+$/.test(u) ? u : ''; }

  var nastro = { dirette: [], appuntamenti: [], notizie: [] };

  // ------------------------------------------------ nastro in alto
  function aggiornaNastro() {
    var box = $('nastro');
    if (!box) return;
    var voci = [].concat(nastro.dirette, nastro.appuntamenti, nastro.notizie);
    if (!voci.length) return;
    var giro = voci.map(function (v) { return '<span>' + v + '</span>'; }).join('');
    box.innerHTML = giro + giro;              // due giri uguali: il nastro scorre senza salti
    box.classList.add('scorre');
    box.style.animationDuration = Math.max(30, voci.length * 6) + 's';
    box.querySelectorAll('span:nth-child(n+' + (voci.length + 1) + ')').forEach(function (s) { s.setAttribute('aria-hidden', 'true'); });
  }

  // ------------------------------------------------ dirette (sostituisce il disegno di nucleo1.js)
  var COLORI = [['#7a2d1c', '#c2492f'], ['#3b2a5c', '#8a5bb5'], ['#1d4d43', '#2f8f7a'], ['#1f3550', '#245d86'], ['#5a4312', '#b88a2e'], ['#4a1f33', '#a8456e']];
  function spettatori(s) { var m = /^([\d.]+) spettatori/.exec(s.scheduleOrViewers || ''); return m ? m[1] : ''; }

  var CREATOR_SUBITO = 4, CREATOR_IN_PIU = 4;
  function creatorDaSeguire() {
    var tutti = STREAMS_DATA.filter(function (s) { return s.region === 'it'; })
      .concat(STREAMS_DATA.filter(function (s) { return s.region !== 'it'; }))
      .slice(0, CREATOR_SUBITO + CREATOR_IN_PIU);
    return tutti.map(function (s, i) {
      var url = https(s.channelDomain);
      var col = COLORI[i % COLORI.length];
      var iniz = s.name.replace(/^(GM|IM|FM|WGM|WIM|WFM) /, '').slice(0, 1).toUpperCase();
      return '<a class="streamer spento" href="' + esc(url || '/dirette/') + '"' + (url ? ' target="_blank" rel="noopener noreferrer"' : '') + (i >= CREATOR_SUBITO ? ' hidden' : '') + '>' +
        '<span class="avatar" style="background:linear-gradient(135deg,' + col[0] + ',' + col[1] + ')" aria-hidden="true">' + esc(iniz) + '</span>' +
        '<span><b>' + esc(s.name) + '</b><small>' + esc(s.titleBadge) + '</small></span>' +
        '<span class="piattaforma">' + (s.platform === 'youtube' ? 'YouTube' : 'Twitch') + '</span></a>';
    }).join('') + (tutti.length > CREATOR_SUBITO ? '<button type="button" class="altri-creator" id="altri-creator">Mostra altri creator ↓</button>' : '');
  }

  window.renderStreams = function () {
    var box = $('live-hub-grid');
    if (!box) return;
    var live = STREAMS_DATA.filter(function (s) { return s.isLive; });
    var n = live.length;
    if ($('topbar-live-count')) $('topbar-live-count').textContent = (liveState === 'loading' ? '…' : n) + ' in onda';
    if ($('diretta-conta')) $('diretta-conta').innerHTML = n ? '<span class="pallino"></span>' + n + (n === 1 ? ' diretta' : ' dirette') : '';
    if (!n) {
      nastro.dirette = [];
      aggiornaNastro();
      if (liveState === 'loading') { box.innerHTML = '<p class="vuoto">Controllo chi è in onda…</p>'; return; }
      // nessuno in diretta: al posto dello spazio vuoto, alcuni creator da seguire (prima gli italiani)
      box.innerHTML = '<p class="vuoto">' + (liveState === 'fail' ? 'In questo momento non riesco a controllare le dirette.' : 'Nessuno è in onda in questo momento.') +
        ' Ecco alcuni creator da seguire:</p>' + creatorDaSeguire();
      var altri = $('altri-creator');
      if (altri) altri.addEventListener('click', function () {
        box.querySelectorAll('.streamer[hidden]').forEach(function (el) { el.hidden = false; });
        altri.remove();
      });
      return;
    }
    box.innerHTML = live.slice(0, 5).map(function (s, i) {
      var url = https(s.liveUrl) || https(s.channelDomain);
      var col = COLORI[i % COLORI.length];
      var iniz = s.name.replace(/^(GM|IM|FM|WGM|WIM|WFM) /, '').slice(0, 1).toUpperCase();
      var sp = spettatori(s);
      return '<a class="streamer" href="' + esc(url || '/dirette/') + '"' + (url ? ' target="_blank" rel="noopener noreferrer"' : '') + '>' +
        '<span class="avatar" style="background:linear-gradient(135deg,' + col[0] + ',' + col[1] + ')" aria-hidden="true">' + esc(iniz) + '</span>' +
        '<span><b>' + esc(s.name) + '</b><small>' + esc(s.streamTitle) + '</small></span>' +
        '<span class="spettatori">' + (sp ? esc(sp) + '<span class="sr"> spettatori</span>' : 'in onda') + '</span></a>';
    }).join('');
    nastro.dirette = live.slice(0, 6).map(function (s) {
      var sp = spettatori(s);
      return '<i class="pallino"></i><b>' + esc(s.name) + '</b> in diretta' + (sp ? ' · ' + esc(sp) + ' spettatori' : '');
    });
    aggiornaNastro();
  };

  // ------------------------------------------------ notizie (sostituisce il disegno di nucleo1.js)
  window.renderNews = function () {
    var box = $('news-grid');
    if (!box) return;
    if (!NEWS_LIVE.loaded) { box.innerHTML = '<p class="riga-nota">Carico le notizie…</p>'; return; }
    var items = NEWS_LIVE.items || [];
    if (!items.length) { box.innerHTML = '<p class="riga-nota">Nessuna notizia disponibile al momento. <a href="/notizie/">Apri la pagina delle notizie</a>.</p>'; return; }
    var max = Number(box.dataset.max) || 6;
    box.innerHTML = items.slice(0, max).map(function (n) {
      var link = https(n.link);
      var quando = n.date ? new Date(n.date).toLocaleDateString('it-IT', { day: 'numeric', month: 'long' }) : '';
      var titolo = '<h3>' + esc(n.title) + '</h3>';
      return '<article class="notizia"><span class="fonte">' + esc(n.source) + '</span>' +
        (link ? '<a href="' + esc(link) + '" target="_blank" rel="noopener noreferrer">' + titolo + '</a>' : titolo) +
        '<small>' + (n.category === 'it' ? 'Italia' : 'Dal mondo, in inglese') + (quando ? ' · ' + esc(quando) : '') + '</small></article>';
    }).join('');
    nastro.notizie = items.slice(0, 2).map(function (n) { return '<b>' + esc(n.source) + '</b> · ' + esc(n.title); });
    aggiornaNastro();
  };

  // ------------------------------------------------ prossimi appuntamenti: tornei fissi di Chess.com e tornei italiani
  function minutiAlSettimanale(w) {
    var c = romeClock(new Date());
    var start = w.hour * 60 + w.minute;
    if (c.weekday === w.weekday && c.minutes >= start && c.minutes < start + w.durationMin) return -1;
    var giorni = (w.weekday - c.weekday + 7) % 7;
    if (giorni === 0 && c.minutes >= start + w.durationMin) giorni = 7;
    return giorni * 1440 + start - c.minutes;
  }

  function riga(cosa, sotto, quando, ora, url) {
    var interno = '<strong>' + esc(cosa) + '</strong>' + (sotto ? '<em>' + esc(sotto) + '</em>' : '');
    return '<li class="riga">' + (url ? '<a class="cosa" href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' + interno + '</a>' : '<span class="cosa">' + interno + '</span>') +
      '<span class="quando' + (ora ? ' ora' : '') + '">' + esc(quando) + '</span></li>';
  }

  function rigaSettimanale(t) {
    var st = weeklyStatus(t.weekly);
    var quando = st.live ? 'In corso ora' : st.text.replace(/^Prossimo: /, '');
    var link = (t.liveLinks && t.liveLinks[0]) ? t.liveLinks[0].url : t.liveDomain;
    return { chiave: minutiAlSettimanale(t.weekly), testo: t.name + ' · ' + quando,
      html: riga(t.name, 'Chess.com · ' + t.format, quando, st.live, https(link)) };
  }

  function rigaItaliana(t, oggi) {
    var giorni = Math.round((Date.parse((t.start || oggi) + 'T12:00:00Z') - Date.parse(oggi + 'T12:00:00Z')) / 86400000);
    var quando = t.ongoing ? 'In corso' : itDay(t.start) + (t.end && t.end !== t.start ? ' – ' + itDay(t.end) : '');
    var luogo = [t.city, t.region].filter(Boolean).join(', ');
    return { chiave: t.ongoing ? -0.5 : Math.max(giorni, 0) * 1440 + 720, testo: t.name + ' · ' + quando,
      html: riga(t.name, 'In Italia' + (luogo ? ' · ' + luogo : ''), quando, t.ongoing, https(t.bando) || https(t.site)) };
  }

  // ------------------------------------------------ apertura: un grande evento in corso, se no l'articolo recente, se no i tornei
  function apertura() {
    var art = $('apertura-articolo'), tor = $('apertura-tornei'), oggi = oggiRoma();
    if (!tor) return;
    var eventi = Array.prototype.slice.call(document.querySelectorAll('.copertina.evento'));
    var scelta = eventi.filter(function (x) { return x.dataset.dal <= oggi && oggi < x.dataset.fino; })[0] ||
      (art && oggi < art.dataset.fino ? art : tor);
    eventi.concat(art || [], tor).forEach(function (x) { x.hidden = x !== scelta; });
  }

  // Il riquadro dell'evento porta alla diretta su Lichess, se c'è; altrimenti resta il collegamento scritto nella pagina.
  function aperturaDiretta(items) {
    document.querySelectorAll('.copertina.evento').forEach(function (x) {
      var nome = x.dataset.diretta;
      var b = nome && items.filter(function (i) { return String(i.name || '').indexOf(nome) >= 0 && /^https:\/\/lichess\.org\//.test(i.url || ''); })[0];
      if (b) { x.href = b.url; x.target = '_blank'; x.rel = 'noopener noreferrer'; }
    });
  }

  function aperturaTornei(tornei) {
    var titolo = $('apertura-tornei-titolo'), testo = $('apertura-tornei-testo');
    if (!titolo || !testo || tornei.length < 2) return;   // restano le parole già scritte nella pagina
    var regioni = {};
    tornei.forEach(function (t) { if (t.region) regioni[t.region] = 1; });
    var n = Object.keys(regioni).length;
    titolo.textContent = 'Questa settimana in Italia si giocano ' + tornei.length + ' tornei di scacchi';
    if (n > 1) testo.textContent = 'In ' + n + ' regioni. Scegli la tua: trovi la città, il tempo di gioco e il bando, anche per i prossimi tre mesi.';
  }

  async function appuntamenti() {
    var box = $('appuntamenti');
    if (!box) return;
    var righe = TOURNAMENTS_DATA.filter(function (t) { return t.weekly; }).map(rigaSettimanale);
    var oggi = oggiRoma();
    try {
      var res = await fetch('/api/tornei-italia');
      if (res.ok) {
        var d = await res.json();
        // prima quelli che devono ancora cominciare, poi quelli già in corso (senza quelli annullati)
        var validi = (d.items || []).filter(function (t) { return !/\bannullat[oa]\b/i.test(t.name); });
        aperturaTornei(validi);
        var it = validi.map(function (t) { return rigaItaliana(t, oggi); });
        var futuri = it.filter(function (r) { return r.chiave >= 0; }).slice(0, 3);
        var inCorso = it.filter(function (r) { return r.chiave < 0; }).slice(0, 1);
        righe = righe.concat(futuri, inCorso);
      }
    } catch (err) { /* restano i tornei fissi */ }
    righe.sort(function (a, b) { return a.chiave - b.chiave; });
    righe = righe.slice(0, 5);
    box.innerHTML = righe.map(function (r) { return r.html; }).join('');
    nastro.appuntamenti = righe.slice(0, 3).map(function (r) { return '<b>' + esc(r.testo.split(' · ')[0]) + '</b> · ' + esc(r.testo.split(' · ').slice(1).join(' · ')); });
    aggiornaNastro();
  }

  // ------------------------------------------------ tornei del mondo in diretta (Lichess)
  async function mondo() {
    var box = $('mondo');
    if (!box) return;
    try {
      var res = await fetch('/api/broadcasts');
      if (!res.ok) throw new Error('http ' + res.status);
      var items = ((await res.json()).items || []).filter(function (b) { return !b.finished; });
      aperturaDiretta(items);
      items.sort(function (a, b) { return (b.ongoing ? 1 : 0) - (a.ongoing ? 1 : 0) || (a.startsAt || 0) - (b.startsAt || 0); });
      if (!items.length) { box.innerHTML = '<li class="riga riga-nota">Nessun torneo in diretta su Lichess in questo momento.</li>'; return; }
      box.innerHTML = items.slice(0, 5).map(function (b) {
        var url = /^https:\/\/lichess\.org\//.test(b.url || '') ? b.url : '';
        var quando = b.ongoing ? 'In corso' : (b.startsAt ? bcDate(b.startsAt, false) : '');
        return riga(b.name, b.location || b.round || 'Lichess', quando, b.ongoing, url);
      }).join('');
    } catch (err) {
      box.innerHTML = '<li class="riga riga-nota">Elenco non disponibile al momento.</li>';
    }
  }

  // ------------------------------------------------ classifica FIDE (i primi cinque)
  async function fide() {
    var box = $('fide');
    if (!box) return;
    try {
      var res = await fetch('/api/rankings');
      if (!res.ok) throw new Error('http ' + res.status);
      var d = await res.json();
      var lista = (d.fide && d.fide.standard) || [];
      if (!lista.length) throw new Error('vuota');
      box.innerHTML = lista.slice(0, 5).map(function (r, i) {
        return '<li class="riga"><span class="cosa"><span class="pos">' + (i + 1) + '</span>' + esc(r.name) + '</span><span class="quando">' + esc(r.rating) + '</span></li>';
      }).join('');
    } catch (err) {
      box.innerHTML = '<li class="riga riga-nota">Classifica non disponibile al momento. <a href="https://ratings.fide.com/" target="_blank" rel="noopener noreferrer">Apri quella ufficiale</a>.</li>';
    }
  }

  // ------------------------------------------------ problema del giorno sulla scacchiera, lezione del giorno, video nostri
  var PEZZI = { k: '♚', q: '♛', r: '♜', b: '♝', n: '♞', p: '♟' };

  function disegnaScacchiera(p) {
    var box = $('scacchiera');
    if (!box || !window.Chess || !p) return;
    var c = new window.Chess();
    var mosse = String(p.pgn || '').replace(/\{[^}]*\}/g, ' ').replace(/\d+\.(\.\.)?/g, ' ').split(/\s+/)
      .filter(function (t) { return t && !/^(1-0|0-1|1\/2-1\/2|\*)$/.test(t); });
    var ultima = null;
    mosse.forEach(function (m) { var mv = c.move(m); if (mv) ultima = [mv.from, mv.to]; });
    var sol = p.soluzione || [];
    var valida = function () { try { var t = new window.Chess(c.fen()); return !!t.move({ from: sol[0].slice(0, 2), to: sol[0].slice(2, 4), promotion: sol[0][4] || 'q' }); } catch (e) { return false; } };
    if (sol.length && !valida()) { c.undo(); ultima = null; if (!valida()) return; }
    var tocca = c.turn();
    var righe = c.fen().split(' ')[0].split('/');
    if (tocca === 'b') righe = righe.reverse().map(function (r) { return r.split('').reverse().join(''); });
    var html = '';
    righe.forEach(function (r, ri) {
      var col = 0;
      r.split('').forEach(function (ch) {
        if (/\d/.test(ch)) { for (var k = 0; k < +ch; k++) { html += casa(ri, col, ''); col++; } }
        else { html += casa(ri, col, ch); col++; }
      });
    });
    function casa(ri, ci, ch) {
      var file = tocca === 'w' ? 'abcdefgh'[ci] : 'hgfedcba'[ci];
      var rank = tocca === 'w' ? 8 - ri : ri + 1;
      var nome = file + rank;
      var cls = ((ri + ci) % 2 ? 's' : 'c') + (ultima && (ultima[0] === nome || ultima[1] === nome) ? ' ultima' : '');
      if (!ch) return '<div class="' + cls + '"></div>';
      var bianco = ch === ch.toUpperCase();
      return '<div class="' + cls + ' ' + (bianco ? 'pb' : 'pn') + '">' + PEZZI[ch.toLowerCase()] + '</div>';
    }
    box.innerHTML = html;
    if ($('problema-chi')) $('problema-chi').textContent = (tocca === 'w' ? 'Il Bianco' : 'Il Nero') + ' muove e vince →';
  }

  function videoNostri(lista) {
    var box = $('video-nostri');
    if (!box) return;
    if (!lista || !lista.length) {
      box.innerHTML = '<p class="vid-nota">I nostri video sono sul canale YouTube. <a href="https://www.youtube.com/@contromossa.scacchi" target="_blank" rel="noopener">Apri il canale →</a></p>';
      return;
    }
    box.innerHTML = lista.slice(0, 4).map(function (v) {
      var img = /^https:\/\//.test(v.immagine || '') ? ' style="background-image:url(\'' + esc(v.immagine).replace(/'/g, '') + '\')"' : '';
      return '<a class="vid" href="https://www.youtube.com/watch?v=' + encodeURIComponent(v.id) + '" target="_blank" rel="noopener noreferrer">' +
        '<div class="img"' + img + '><span aria-hidden="true">▶</span></div><div class="t">' + esc(v.titolo) + '</div></a>';
    }).join('');
  }

  async function oggiDidattica() {
    try {
      var res = await fetch('/api/didattica');
      if (!res.ok) return;
      var d = await res.json();
      var l = d.lezioneDelGiorno;
      if (l) {
        var img = $('lezione-immagine');
        if (img && /^https:\/\//.test(l.immagine || '')) { img.style.backgroundImage = 'url("' + l.immagine.replace(/"/g, '') + '")'; img.hidden = false; }
        $('lezione-titolo').textContent = l.titolo;
        var c = l.corso || {};
        var lingua = { EN: 'In inglese', ES: 'In spagnolo', FR: 'In francese', DE: 'In tedesco' }[String(c.lingua || '').toUpperCase()] || '';
        $('lezione-corso').textContent = [lingua, c.autore, c.titolo, l.numero ? 'lezione ' + l.numero + ' di ' + l.totale : ''].filter(Boolean).join(' · ');
      }
      try { disegnaScacchiera(d.problema); } catch (e) { /* resta la scacchiera vuota */ }
      videoNostri(d.nostri);
    } catch (err) { /* restano i testi di base */ }
  }

  // (data nella barra alta e menu sul telefono: rivista.js)

  // vuota la scacchiera finché non arriva il problema (64 case)
  function scacchieraVuota() {
    var box = $('scacchiera');
    if (!box || box.children.length) return;
    var h = '';
    for (var i = 0; i < 64; i++) h += '<div class="' + ((Math.floor(i / 8) + i % 8) % 2 ? 's' : 'c') + '"></div>';
    box.innerHTML = h;
  }

  function avvia() { apertura(); scacchieraVuota(); appuntamenti(); mondo(); fide(); oggiDidattica(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', avvia); else avvia();
})();
