// Pagina iniziale: riempie le parti che cambiano ogni giorno.
// Usa le funzioni e i dati di nucleo1.js e nucleo2.js (dirette, notizie, tornei fissi): va caricato dopo.
// Qui si ridisegnano dirette e notizie nella grafica della pagina iniziale (rivista.css).
(function () {
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function $(id) { return document.getElementById(id); }
  function oggiRoma() { return new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Rome' }); }
  function https(u) { if (!u) return ''; if (!/^https?:\/\//.test(u)) u = 'https://' + u; return /^https:\/\/[^\s"'<>]+$/.test(u) ? u : ''; }

  // ------------------------------------------------ dirette (sostituisce il disegno di nucleo1.js)
  function spettatori(s) { var m = /^([\d.]+) spettatori/.exec(s.scheduleOrViewers || ''); return m ? m[1] : ''; }

  function quanti(s) { return Number(spettatori(s).replace(/\./g, '')) || 0; }

  function canale(s, url, sotto, inOnda) {
    return '<a class="streamer' + (inOnda ? ' in-onda-ora' : '') + '" href="' + esc(url || '/dirette/') + '"' + (url ? ' target="_blank" rel="noopener noreferrer"' : '') + '>' +
      '<b>' + esc(s.name) + '</b><small>' + esc(sotto) + '</small></a>';
  }

  window.renderStreams = function () {
    var box = $('live-hub-grid');
    if (!box) return;
    // chi è in onda: prima gli italiani, poi chi ha più spettatori
    function primaItaliani(a, b) { return (b.region === 'it') - (a.region === 'it') || quanti(b) - quanti(a); }
    var live = STREAMS_DATA.filter(function (s) { return s.isLive; }).sort(primaItaliani);
    if ($('topbar-live-count')) $('topbar-live-count').textContent = (liveState === 'loading' ? '…' : live.length) + ' in onda';
    if (!live.length && liveState === 'loading') { box.innerHTML = '<p class="attesa">Controllo chi è in onda…</p>'; return; }
    $('diretta-titolo').textContent = live.length ? 'In onda adesso' : liveState === 'fail' ? 'Dirette: ora non riesco a controllarle' : 'Nessuno in onda in questo momento';
    var tutte = document.querySelector('.diretta .tutte');
    if (tutte) tutte.textContent = live.length > 3 ? 'Tutte le ' + live.length + ' dirette' : 'Tutte le dirette';
    // il riquadro ha sempre tre posti: quelli liberi vanno ai creator da seguire
    var altri = STREAMS_DATA.filter(function (s) { return !s.isLive; }).sort(function (a, b) { return (b.region === 'it') - (a.region === 'it'); });
    box.innerHTML = live.slice(0, 3).map(function (s) {
      var sp = spettatori(s);
      return canale(s, https(s.liveUrl) || https(s.channelDomain), [sp ? sp + ' spettatori' : 'In onda', s.streamTitle].filter(Boolean).join(', '), true);
    }).concat(altri.map(function (s) {
      return canale(s, https(s.channelDomain), (live.length ? 'Ora non in onda, da seguire su ' : 'Da seguire su ') + (s.platform === 'youtube' ? 'YouTube' : 'Twitch'));
    })).slice(0, 3).join('');
  };

  // ------------------------------------------------ notizie (sostituisce il disegno di nucleo1.js)
  window.renderNews = function () {
    var box = $('news-grid');
    if (!box) return;
    function nota(t) { box.innerHTML = '<p class="attesa">' + t + '</p>'; }
    if (!NEWS_LIVE.loaded) return nota('Carico le notizie…');
    var items = NEWS_LIVE.items || [];
    if (!items.length) return nota('Nessuna notizia al momento. <a href="/notizie/">Apri la pagina delle notizie</a>');
    var max = Number(box.dataset.max) || 6;
    function sotto(n) { return esc(n.source) + (n.category === 'it' ? '' : ', in inglese'); }
    // la più recente apre la sezione, in grande
    box.innerHTML = items.slice(0, max + 1).map(function (n, i) {
      var link = https(n.link);
      var quando = n.date ? new Date(n.date).toLocaleDateString('it-IT', { day: 'numeric', month: 'long' }) : '';
      var titolo = '<h3>' + esc(n.title) + '</h3>';
      return '<article class="news' + (i ? '' : ' prima') + '">' +
        (link ? '<a href="' + esc(link) + '" target="_blank" rel="noopener noreferrer">' + titolo + '</a>' : titolo) +
        (!i && n.summary ? '<p>' + esc(n.summary) + '</p>' : '') +
        '<small>' + sotto(n) + (quando ? ', ' + esc(quando) : '') + '</small></article>';
    }).join('');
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

  function riga(cosa, sotto, url) {
    var interno = '<strong>' + esc(cosa) + '</strong><small>' + esc(sotto) + '</small>';
    return '<li>' + (url ? '<a href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' + interno + '</a>' : '<span>' + interno + '</span>') + '</li>';
  }

  function rigaSettimanale(t) {
    var st = weeklyStatus(t.weekly);
    var quando = st.live ? 'In corso ora' : st.text.replace(/^Prossimo: /, '');
    var link = (t.liveLinks && t.liveLinks[0]) ? t.liveLinks[0].url : t.liveDomain;
    return { chiave: minutiAlSettimanale(t.weekly), html: riga(t.name, 'Chess.com, ' + quando, https(link)) };
  }

  function rigaItaliana(t) {
    var quando = t.ongoing ? (t.end ? 'fino al ' + itDay(t.end) : 'in corso') : itDay(t.start) + (t.end && t.end !== t.start ? ' – ' + itDay(t.end) : '');
    return '<li><a href="' + esc(paginaRegione(t)) + '"><strong>' + esc(nomeTorneo(t.name)) + '</strong><small>' + esc([t.city, quando].filter(Boolean).join(', ')) + '</small></a></li>';
  }

  // Dalla regione scritta dalla Federscacchi («Friuli Venezia G.») alla sua pagina sul sito
  function slugRegione(r) {
    var k = String(r || '').toLowerCase().replace(/[^a-z]/g, '');
    if (k.indexOf('friuli') === 0) return 'friuli-venezia-giulia';
    if (k.indexOf('emilia') === 0) return 'emilia-romagna';
    if (k.indexOf('trentino') === 0 || k === 'altoadige') return 'trentino-alto-adige';
    if (k.indexOf('valle') === 0) return 'valle-d-aosta';
    return k;
  }
  function casella(t) { return document.querySelector('#caselle a[href="/tornei/' + slugRegione(t.region) + '/"]'); }
  function paginaRegione(t) { var c = casella(t); return c ? c.getAttribute('href') : '/tornei/'; }

  // Gli organizzatori scrivono spesso i nomi in maiuscolo o con avvisi fra asterischi: qui li rendo leggibili
  var PICCOLE = /^(di|del|dello|della|dei|degli|delle|da|dal|dalla|a|al|alla|e|ed|il|lo|la|i|gli|le|in|nel|nella|con|per|su|sul|sulla|un|una|l|d|all|dall|dell|nell|sull)$/;
  function nomeTorneo(n) {
    n = String(n || '').trim();
    n = n.replace(/\*{2,}[^*]*\*{2,}/g, ' ').replace(/\s+/g, ' ').trim() || n;
    var tutto = !/[a-zà-ü]/.test(n), prima = true;
    return n.replace(/[A-ZÀ-Üa-zà-ü]+(?:'(?=\s|$))?/g, function (p, dove) {
      var inizio = prima || dove + p.length === n.length; prima = false;
      if (/[a-zà-ü]/.test(p) || /^(FIDE|FSI|ELO|CIG|CIS|ASD|UISP|[IVXLC]+)$/.test(p) || !(tutto || p.length >= 5)) return p;
      var q = p.toLowerCase().replace(/([aeiou])'$/, function (_, v) { return { a: 'à', e: 'è', i: 'ì', o: 'ò', u: 'ù' }[v]; });
      return PICCOLE.test(q) && !inizio ? q : q.charAt(0).toUpperCase() + q.slice(1);
    });
  }

  function giornoMese(iso, conMese) {
    var d = new Date(iso + 'T12:00:00Z'), g = d.getUTCDate();
    return (g === 1 ? '1°' : g) + (conMese ? ' ' + d.toLocaleDateString('it-IT', { timeZone: 'UTC', month: 'long' }) : '');
  }
  function date(t) {
    var fine = t.end || t.start, oggi = oggiRoma();
    if (t.ongoing) return fine <= oggi ? 'Oggi' : 'In corso, fino al ' + giornoMese(fine, true);
    if (fine === t.start) return giornoMese(t.start, true);
    return giornoMese(t.start, t.start.slice(0, 7) !== fine.slice(0, 7)) + (t.start.slice(0, 7) === fine.slice(0, 7) ? '–' : ' – ') + giornoMese(fine, true);
  }

  // ------------------------------------------------ la sezione dei tornei italiani: quanti per regione e i prossimi
  function sezioneItalia(tornei, giaVisti) {
    var elenco = $('italia-settimana'), quanti = {}, n = 0;
    if (!elenco) return;
    tornei.forEach(function (t) { var c = casella(t); if (c) { var h = c.getAttribute('href'); quanti[h] = (quanti[h] || 0) + 1; } });
    Object.keys(quanti).forEach(function (h) {
      n++;
      var b = document.createElement('b'); b.textContent = quanti[h];
      document.querySelector('#caselle a[href="' + h + '"]').appendChild(b);
    });
    $('caselle-nota').hidden = !n;
    if (tornei.length > 1) $('italia-quanti').textContent = 'Questa settimana se ne giocano ' + tornei.length + (n > 1 ? ', in ' + n + ' regioni' : '') + '. ';
    // al massimo uno per regione, finché ce ne sono, poi in ordine di data
    var viste = {}, primi = [], altri = [];
    giaVisti.forEach(function (t) { viste[slugRegione(t.region)] = 1; });
    tornei.forEach(function (t) {
      if (giaVisti.indexOf(t) >= 0) return;
      var r = slugRegione(t.region); (viste[r] ? altri : primi).push(t); viste[r] = 1;
    });
    var ordine = tornei.slice();
    elenco.innerHTML = primi.concat(altri).slice(0, 5).sort(function (a, b) { return ordine.indexOf(a) - ordine.indexOf(b); }).map(function (t) {
      var c = casella(t);
      return '<li><a href="' + esc(paginaRegione(t)) + '"><span class="date">' + esc(date(t)) + '</span><strong>' + esc(nomeTorneo(t.name)) + '</strong><span class="luogo">' +
        esc([t.city, c && c.firstChild.textContent].filter(Boolean).join(', ')) + '</span></a></li>';
    }).join('');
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
    var fissi = $('appuntamenti'), italia = $('tornei-italia');
    if (fissi) {
      var righe = TOURNAMENTS_DATA.filter(function (t) { return t.weekly; }).map(rigaSettimanale);
      righe.sort(function (a, b) { return a.chiave - b.chiave; });
      fissi.innerHTML = righe.slice(0, 3).map(function (r) { return r.html; }).join('');
    }
    if (!italia) return;
    try {
      var res = await fetch('/api/tornei-italia');
      if (!res.ok) throw new Error('http ' + res.status);
      var d = await res.json();
      // prima quelli che devono ancora cominciare, poi quelli già in corso (senza quelli annullati)
      var validi = (d.items || []).filter(function (t) { return !/\bannullat[oa]\b/i.test(t.name); });
      aperturaTornei(validi);
      var ordinati = validi.filter(function (t) { return !t.ongoing; }).concat(validi.filter(function (t) { return t.ongoing; }));
      var scelti = ordinati.slice(0, 2);
      if (!scelti.length) throw new Error('nessuno');
      sezioneItalia(ordinati, scelti);
      italia.innerHTML = scelti.map(rigaItaliana).join('');
    } catch (err) {
      italia.innerHTML = '<li><a href="/tornei/"><strong>I tornei di questa settimana</strong><small>Regione per regione</small></a></li>';
    }
  }

  // ------------------------------------------------ se in apertura c'è un grande evento, cerco la sua diretta su Lichess
  async function direttaEvento() {
    if (!document.querySelector('.copertina.evento:not([hidden])')) return;
    try {
      var res = await fetch('/api/broadcasts');
      if (res.ok) aperturaDiretta(((await res.json()).items || []).filter(function (b) { return !b.finished; }));
    } catch (err) { /* resta il collegamento scritto nella pagina */ }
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
        return '<li><span>' + (i + 1) + '</span><b>' + esc(r.name) + '</b><span>' + esc(r.rating) + '</span></li>';
      }).join('');
    } catch (err) {
      box.innerHTML = '<li class="attesa">Classifica non disponibile al momento. <a href="https://ratings.fide.com/" target="_blank" rel="noopener noreferrer">Apri quella ufficiale</a>.</li>';
    }
  }

  // ------------------------------------------------ problema del giorno sulla scacchiera, lezione del giorno, video nostri
  var ORDINE = 'kqrbnp';   // l'ordine dei pezzi in immagini/pezzi.svg: sopra i bianchi, sotto i neri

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
      return '<div class="' + cls + '"><i style="background-position:' + ORDINE.indexOf(ch.toLowerCase()) * 20 + '% ' + (bianco ? 0 : 100) + '%"></i></div>';
    }
    box.innerHTML = html;
    if ($('problema-titolo')) $('problema-titolo').textContent = (tocca === 'w' ? 'Il Bianco' : 'Il Nero') + ' muove e vince';
  }

  function videoNostri(lista) {
    var box = $('video-nostri');
    if (!box) return;
    if (!lista || !lista.length) {
      box.innerHTML = '<p class="attesa">I nostri video sono sul canale YouTube. <a href="https://www.youtube.com/@contromossa.scacchi" target="_blank" rel="noopener">Apri il canale</a></p>';
      return;
    }
    box.innerHTML = lista.slice(0, 4).map(function (v) {
      var img = /^https:\/\//.test(v.immagine || '') ? ' style="background-image:url(\'' + esc(v.immagine).replace(/'/g, '') + '\')"' : '';
      return '<a class="vid" href="https://www.youtube.com/watch?v=' + encodeURIComponent(v.id) + '" target="_blank" rel="noopener noreferrer">' +
        '<span class="img"' + img + '></span><span class="t">' + esc(v.titolo) + '</span></a>';
    }).join('');
  }

  async function oggiDidattica() {
    try {
      var res = await fetch('/api/didattica');
      if (!res.ok) return;
      var d = await res.json();
      var l = d.lezioneDelGiorno;
      if (l) {
        $('lezione-titolo').textContent = l.titolo;
        var c = l.corso || {};
        var lingua = { EN: 'In inglese', ES: 'In spagnolo', FR: 'In francese', DE: 'In tedesco' }[String(c.lingua || '').toUpperCase()] || '';
        $('lezione-corso').textContent = [lingua.toLowerCase(), c.autore].filter(Boolean).map(function (x) { return ', ' + x; }).join('');
      }
      try { disegnaScacchiera(d.problema); } catch (e) { /* resta la scacchiera vuota */ }
      videoNostri(d.nostri);
    } catch (err) { /* restano i testi di base */ }
  }

  // vuota la scacchiera finché non arriva il problema (64 case)
  function scacchieraVuota() {
    var box = $('scacchiera');
    if (!box || box.children.length) return;
    var h = '';
    for (var i = 0; i < 64; i++) h += '<div class="' + ((Math.floor(i / 8) + i % 8) % 2 ? 's' : 'c') + '"></div>';
    box.innerHTML = h;
  }

  function avvia() { apertura(); scacchieraVuota(); appuntamenti(); direttaEvento(); fide(); oggiDidattica(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', avvia); else avvia();
})();
