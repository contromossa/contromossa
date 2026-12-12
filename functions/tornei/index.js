// Pagina pubblica: /tornei/  (Cloudflare Pages)
// «Tornei di scacchi in Italia questa settimana», divisi per regione.
//
// La pagina viene preparata qui, sul server, con i tornei già dentro: così Google la legge tutta
// (nella pagina iniziale, invece, l'elenco arriva dopo l'apertura e Google non lo vede).
// I dati sono gli stessi della sezione 02: il codice che legge il Calendario della Federscacchi
// è uno solo, in netlify/functions/tornei-italia.js, e tiene il risultato per un'ora.
//
// Testata e piede sono gli stessi delle pagine fatte da strumenti/genera_pagine.py:
// se si cambiano là, vanno cambiati anche qui.

const SITO = 'https://contromossascacchi.it';
const PERCORSO = '/tornei/';
const CAL_URL = 'https://www.federscacchi.com/fsi/index.php/calendario/calendario';
const MESI = ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio',
  'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'];
const GIORNI = ['domenica', 'lunedì', 'martedì', 'mercoledì', 'giovedì', 'venerdì', 'sabato'];

function e(t) {
  return String(t == null ? '' : t)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#x27;');
}

// La Federscacchi abbrevia alcune regioni: sulla pagina vanno i nomi completi, come si cercano.
function nomeRegione(r) {
  const k = String(r || '').toLowerCase().replace(/[^a-z]/g, '');
  if (k.startsWith('friuli')) return 'Friuli-Venezia Giulia';
  if (k.startsWith('emilia')) return 'Emilia-Romagna';
  if (k.startsWith('trentino')) return 'Trentino-Alto Adige';
  if (k.startsWith('valle')) return "Valle d'Aosta";
  return r;
}

function linkSicuro(u) {
  return /^https?:\/\/[^\s"'<>]+$/i.test(u || '') ? u : '';
}

function slug(t) {
  return String(t || '').normalize('NFKD').replace(/[̀-ͯ]/g, '').toLowerCase()
    .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'altro';
}

function parti(iso) {
  const [a, m, g] = iso.split('-').map(Number);
  return { a, m, g, sett: new Date(Date.UTC(a, m - 1, g, 12)).getUTCDay() };
}

function piuGiorni(iso, n) {
  const d = new Date(iso + 'T12:00:00Z');
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

// Il primo del mese si scrive «1°».
function num(g) { return g === 1 ? '1°' : String(g); }
// «al 5», ma «all'8» e «all'11» (stessa regola per «dal»).
function art(prep, g) { return (g === 8 || g === 11) ? prep + "ll'" + g : prep + 'l ' + num(g); }

// «2–8 dicembre» oppure «29 novembre – 5 dicembre»
function intervalloBreve(da, a) {
  const x = parti(da), y = parti(a);
  if (x.m === y.m) return num(x.g) + '–' + num(y.g) + ' ' + MESI[y.m - 1];
  return num(x.g) + ' ' + MESI[x.m - 1] + ' – ' + num(y.g) + ' ' + MESI[y.m - 1];
}

// «dal 2 all'8 dicembre 2026» oppure «dal 29 novembre al 5 dicembre 2026»
function intervalloLungo(da, a) {
  const x = parti(da), y = parti(a);
  if (x.m === y.m) return art('da', x.g) + ' ' + art('a', y.g) + ' ' + MESI[y.m - 1] + ' ' + y.a;
  return art('da', x.g) + ' ' + MESI[x.m - 1] + (x.a !== y.a ? ' ' + x.a : '') + ' ' + art('a', y.g) + ' ' + MESI[y.m - 1] + ' ' + y.a;
}

// Data o periodo di un torneo, in parole.
function quando(t) {
  const x = parti(t.start);
  const y = parti(t.end || t.start);
  if (t.ongoing) {
    return t.end && t.end !== t.start ? 'In corso, fino ' + art('a', y.g) + ' ' + MESI[y.m - 1] : 'Oggi';
  }
  if (!t.end || t.end === t.start) return GIORNI[x.sett] + ' ' + num(x.g) + ' ' + MESI[x.m - 1];
  return intervalloBreve(t.start, t.end);
}

function aggiornato(isoTime) {
  try {
    const f = new Intl.DateTimeFormat('it-IT', { timeZone: 'Europe/Rome', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' })
      .formatToParts(new Date(isoTime));
    const p = Object.fromEntries(f.map((x) => [x.type, x.value]));
    return num(Number(p.day)) + ' ' + p.month + ' alle ' + p.hour + ':' + p.minute;
  } catch (err) {
    return '';
  }
}

function scheda(t) {
  const luogo = [t.city, t.province && t.province !== t.city ? '(' + t.province + ')' : ''].filter(Boolean).join(' ');
  const tipo = [t.type, t.time].filter(Boolean).join(' · ');
  const bando = linkSicuro(t.bando);
  const sito = linkSicuro(t.site);
  const bottoni = [
    bando ? '<a href="' + e(bando) + '" target="_blank" rel="noopener noreferrer nofollow">Bando</a>' : '',
    sito ? '<a href="' + e(sito) + '" target="_blank" rel="noopener noreferrer nofollow">Sito del torneo</a>' : '',
  ].filter(Boolean).join(' · ');
  return '<li class="scheda torneo">' +
    '<p class="quando' + (t.ongoing ? ' in-corso' : '') + '">' + e(quando(t)) + '</p>' +
    '<h3>' + e(t.name) + '</h3>' +
    (luogo ? '<p>' + e(luogo) + '</p>' : '') +
    (tipo ? '<p class="meta-riga">' + e(tipo) + '</p>' : '') +
    (bottoni ? '<p class="collegamenti">' + bottoni + '</p>' : '') +
    '</li>';
}

// Dati per Google: un evento per torneo.
function eventi(tornei) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Tornei di scacchi in Italia questa settimana',
    itemListElement: tornei.map((t, i) => {
      const ev = {
        '@type': 'Event',
        name: t.name,
        startDate: t.start,
        endDate: t.end || t.start,
        eventStatus: 'https://schema.org/EventScheduled',
        eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
        location: {
          '@type': 'Place',
          name: t.city || t.region || 'Italia',
          address: {
            '@type': 'PostalAddress',
            addressLocality: t.city || undefined,
            addressRegion: t.region || undefined,
            addressCountry: 'IT',
          },
        },
      };
      const u = linkSicuro(t.site) || linkSicuro(t.bando);
      if (u) ev.url = u;
      return { '@type': 'ListItem', position: i + 1, item: ev };
    }),
  };
}

function ld(obj) {
  return '<script type="application/ld+json">' + JSON.stringify(obj).replace(/</g, '\\u003c') + '</script>';
}

function paginaCompleta({ titolo, descrizione, corpo, dati }) {
  const url = SITO + PERCORSO;
  const briciole = {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Contromossa', item: SITO + '/' },
      { '@type': 'ListItem', position: 2, name: 'Tornei in Italia', item: url },
    ],
  };
  return `<!DOCTYPE html>
<html lang="it">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${e(titolo)}</title>
<meta name="description" content="${e(descrizione)}">
<link rel="canonical" href="${url}">
<meta name="robots" content="index, follow, max-image-preview:large">
<meta name="theme-color" content="#0a101d">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Contromossascacchi.it">
<meta property="og:locale" content="it_IT">
<meta property="og:title" content="${e(titolo)}">
<meta property="og:description" content="${e(descrizione)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITO}/icone/anteprima.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" type="image/png" sizes="32x32" href="/icone/favicon-32.png">
<link rel="apple-touch-icon" href="/icone/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,400..700;1,400..600&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/stile-pagine.css">
${dati ? ld(dati) : ''}${ld(briciole)}
</head>
<body class="area-vivo">
<header class="testata">
  <a class="marchio" href="/" aria-label="Contromossascacchi.it, pagina iniziale">
    <img src="/icone/icon-192.png" alt="" width="36" height="36">
    <span>Contromossascacchi<em>.it</em></span>
  </a>
  <nav class="menu" aria-label="Sezioni">
    <a href="/dirette/" class="area-vivo attiva">Dal vivo</a>
    <a href="/impara/" class="area-imparare">Imparare</a>
    <a href="/notizie/" class="area-notizie">Notizie e storie</a>
  </nav>
</header>
<main class="contenuto">
<nav class="sottomenu" aria-label="Dal vivo"><a href="/dirette/">Dirette</a><a href="/tornei/" class="attiva" aria-current="page">Tornei</a><a href="/classifiche/">Classifiche</a></nav>
<nav class="briciole" aria-label="Percorso"><a href="/">Contromossa</a> <span aria-hidden="true">›</span> <span aria-current="page">Tornei in Italia</span></nav>
${corpo}
</main>
<footer class="piede">
  <p><a href="/">Contromossascacchi.it</a>: gli scacchi italiani in un posto solo. Dirette, tornei, classifiche, 200.000 partite storiche, quiz e podcast.</p>
  <p class="social"><a href="https://www.youtube.com/@contromossa.scacchi" rel="me">YouTube</a> · <a href="https://www.instagram.com/contromossa.it" rel="me">Instagram</a> · <a href="https://www.tiktok.com/@contromossa" rel="me">TikTok</a> · <a href="https://open.spotify.com/show/7eFf4XlZLatG2R0FZTaPUG" rel="me">Spotify</a> · <a href="mailto:contromossa.it@gmail.com">contromossa.it@gmail.com</a></p>
</footer>
</body>
</html>
`;
}

const PIEDE_FONTE = '<div class="riquadro"><p class="fonte">Fonte: <a href="' + CAL_URL + '" target="_blank" rel="noopener noreferrer">Calendario nazionale della Federscacchi</a>. ' +
  'Sono esclusi i corsi per istruttori e dirigenti. Prima di partire controllate sempre il bando: date e orari li decide l\'organizzatore.</p>' +
  '<p class="fonte">Gli appuntamenti settimanali di Chess.com sono nella <a href="/#tornei">pagina iniziale</a>, i tornei del mondo in diretta nella pagina <a href="/dirette/">Dirette</a>.</p></div>';

export function costruisciPagina(data) {
  const oggi = data.today;
  const ultimo = piuGiorni(oggi, 6);
  const breve = intervalloBreve(oggi, ultimo);
  const lungo = intervalloLungo(oggi, ultimo);
  const titolo = 'Tornei di scacchi in Italia questa settimana (' + breve + ') | Contromossa';
  const tornei = data.items || [];

  if (!tornei.length) {
    const corpo = '<h1>Tornei di scacchi in Italia questa settimana</h1>' +
      '<p class="sommario">Nessun torneo in calendario ' + e(lungo) + '.</p>' + PIEDE_FONTE;
    return paginaCompleta({
      titolo,
      descrizione: 'I tornei di scacchi in Italia ' + lungo + ', dal Calendario della Federscacchi, aggiornati ogni giorno.',
      corpo,
    });
  }

  // Raggruppa per regione, in ordine alfabetico; dentro ogni regione resta l'ordine della funzione
  // (prima i tornei in corso, poi dal più vicino).
  const gruppi = new Map();
  tornei.forEach((t) => {
    t.region = nomeRegione(t.region);
    const r = t.region || 'Regione non indicata';
    if (!gruppi.has(r)) gruppi.set(r, []);
    gruppi.get(r).push(t);
  });
  const regioni = [...gruppi.keys()].sort((a, b) => {
    if (a === 'Regione non indicata') return 1;
    if (b === 'Regione non indicata') return -1;
    return a.localeCompare(b, 'it');
  });

  const nT = tornei.length;
  const nR = regioni.length;
  const inCorso = tornei.filter((t) => t.ongoing).length;
  const descrizione = nT + ' tornei di scacchi in Italia ' + lungo + ', divisi per regione: date, città, tempo di gioco e bando. Dal Calendario della Federscacchi, aggiornato ogni giorno.';

  const indice = '<nav aria-label="Regioni"><ul class="regioni">' +
    regioni.map((r) => '<li><a href="#' + slug(r) + '">' + e(r) + ' <span>' + gruppi.get(r).length + '</span></a></li>').join('') +
    '</ul></nav>';

  const sezioni = regioni.map((r) =>
    '<section aria-labelledby="' + slug(r) + '">' +
    '<h2 id="' + slug(r) + '">' + e(r) + ' <span class="conta">' + gruppi.get(r).length + (gruppi.get(r).length === 1 ? ' torneo' : ' tornei') + '</span></h2>' +
    '<ul class="elenco">' + gruppi.get(r).map(scheda).join('') + '</ul></section>'
  ).join('');

  const quandoAgg = data.updatedAt ? aggiornato(data.updatedAt) : '';
  const corpo = '<h1>Tornei di scacchi in Italia questa settimana</h1>' +
    '<p class="sommario">' + nT + (nT === 1 ? ' torneo' : ' tornei') + ' ' + e(lungo) + ' in ' + nR + (nR === 1 ? ' regione' : ' regioni') +
    (inCorso ? ', di cui ' + inCorso + ' già in corso' : '') + '. Per ogni torneo: la città, il tempo di gioco e il bando.</p>' +
    (quandoAgg ? '<p class="meta-riga">Aggiornato il ' + e(quandoAgg) + '. L\'elenco cambia ogni giorno.</p>' : '') +
    indice + sezioni + PIEDE_FONTE;

  return paginaCompleta({ titolo, descrizione, corpo, dati: eventi(tornei) });
}

function paginaErrore() {
  const corpo = '<h1>Tornei di scacchi in Italia questa settimana</h1>' +
    '<p class="sommario">In questo momento non riusciamo a leggere il calendario dei tornei. Riprova tra qualche minuto, oppure apri direttamente il ' +
    '<a href="' + CAL_URL + '" target="_blank" rel="noopener noreferrer">Calendario della Federscacchi</a>.</p>';
  return paginaCompleta({
    titolo: 'Tornei di scacchi in Italia questa settimana | Contromossa',
    descrizione: 'I tornei di scacchi in Italia della settimana, divisi per regione, dal Calendario della Federscacchi.',
    corpo,
  });
}

export async function onRequestGet(ctx) {
  const url = new URL(ctx.request.url);
  // Un solo indirizzo, con la barra finale: /tornei porta a /tornei/
  if (url.pathname !== PERCORSO) {
    return Response.redirect(url.origin + PERCORSO + url.search, 301);
  }
  let data = null;
  try {
    const m = await import('../../netlify/functions/tornei-italia.js');
    const handler = m.handler || (m.default && m.default.handler);
    const r = await handler({});
    data = JSON.parse(r.body);
  } catch (err) {
    data = null;
  }
  if (!data || data.error || !data.today) {
    // 503: Google capisce che è un problema passeggero e non sostituisce la pagina buona con quella vuota.
    return new Response(paginaErrore(), {
      status: 503,
      headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'Retry-After': '600' },
    });
  }
  return new Response(costruisciPagina(data), {
    status: 200,
    headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'public, max-age=600' },
  });
}

// Le richieste «HEAD» (solo intestazioni, usate da alcuni controlli automatici) ricevono la stessa risposta, senza il testo.
export async function onRequestHead(ctx) {
  const r = await onRequestGet(ctx);
  return new Response(null, { status: r.status, headers: r.headers });
}
