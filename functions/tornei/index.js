// Pagina pubblica: /tornei/  (Cloudflare Pages)
// «Tornei di scacchi in Italia questa settimana», divisi per regione.
//
// La pagina viene preparata qui, sul server, con i tornei già dentro: così Google la legge tutta
// (nella pagina iniziale, invece, l'elenco arriva dopo l'apertura e Google non lo vede).
// I dati sono gli stessi della sezione 02: il codice che legge il Calendario della Federscacchi
// è uno solo, in netlify/functions/tornei-italia.js, e lo rilegge al massimo una volta all'ora.
//
// Testata, piede e fogli di stile sono gli stessi delle pagine fatte da strumenti/genera_pagine.py,
// che li scrive in cloudflare/testata-rivista.js: si cambiano là, non qui.
import { TESTA, TESTATA, PEZZO, PIEDE, REGIONI } from '../../cloudflare/testata-rivista.js';

const SITO = 'https://contromossascacchi.it';
const PERCORSO = '/tornei/';
const CAL_URL = 'https://www.federscacchi.com/fsi/index.php/calendario/calendario';
export const MESI = ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio',
  'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'];
const GIORNI = ['domenica', 'lunedì', 'martedì', 'mercoledì', 'giovedì', 'venerdì', 'sabato'];

export function e(t) {
  return String(t == null ? '' : t)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#x27;');
}

// La Federscacchi abbrevia alcune regioni: sulla pagina vanno i nomi completi, come si cercano.
export function nomeRegione(r) {
  const k = String(r || '').toLowerCase().replace(/[^a-z]/g, '');
  if (k.startsWith('friuli')) return 'Friuli-Venezia Giulia';
  if (k.startsWith('emilia')) return 'Emilia-Romagna';
  if (k.startsWith('trentino') || k === 'altoadige') return 'Trentino-Alto Adige';
  if (k.startsWith('valle')) return "Valle d'Aosta";
  return r;
}

function linkSicuro(u) {
  if (!/^https?:\/\/[^\s"'<>]+$/i.test(u || '')) return '';
  try {
    // il nome del sito deve finire con un'estensione vera (.it, .com…): Google scarta gli altri
    return /^([a-z0-9-]+\.)+[a-z]{2,}$/.test(new URL(u).hostname) ? u : '';
  } catch (err) {
    return '';
  }
}

// Gli organizzatori segnano l'annullamento nel nome: «***ANNULLATO*** 7° Torneo…».
export function annullato(t) {
  return /(^|[^\p{L}])annullat[oa](?!\p{L})/iu.test(t.name || '');
}

function nomePulito(t) {
  return t.name
    .replace(/^[\s*(\[!-]*annullat[oa](?!\p{L})[\s*)\]!:.–-]*/iu, '')
    .replace(/[\s*(\[!:–-]+annullat[oa][\s*)\]!.-]*$/iu, '') || t.name;
}

function slug(t) {
  return String(t || '').normalize('NFKD').replace(/[̀-ͯ]/g, '').toLowerCase()
    .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'altro';
}

export function parti(iso) {
  const [a, m, g] = iso.split('-').map(Number);
  return { a, m, g, sett: new Date(Date.UTC(a, m - 1, g, 12)).getUTCDay() };
}

export function piuGiorni(iso, n) {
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
export function intervalloLungo(da, a) {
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

export function aggiornato(isoTime) {
  try {
    const f = new Intl.DateTimeFormat('it-IT', { timeZone: 'Europe/Rome', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' })
      .formatToParts(new Date(isoTime));
    const p = Object.fromEntries(f.map((x) => [x.type, x.value]));
    return num(Number(p.day)) + ' ' + p.month + ' alle ' + p.hour + ':' + p.minute;
  } catch (err) {
    return '';
  }
}

export function scheda(t) {
  const luogo = [t.city, t.province && t.province !== t.city ? '(' + t.province + ')' : ''].filter(Boolean).join(' ');
  const tipo = [t.type, t.time].filter(Boolean).join(' · ');
  const bando = linkSicuro(t.bando);
  const sito = linkSicuro(t.site);
  const bottoni = [
    bando ? '<a href="' + e(bando) + '" target="_blank" rel="noopener noreferrer nofollow">Bando</a>' : '',
    sito ? '<a href="' + e(sito) + '" target="_blank" rel="noopener noreferrer nofollow">Sito del torneo</a>' : '',
  ].filter(Boolean).join(' · ');
  return '<li class="scheda torneo">' +
    '<p class="quando' + (t.ongoing && !annullato(t) ? ' in-corso' : '') + '">' + e((annullato(t) ? 'Annullato · ' : '') + quando(t)) + '</p>' +
    '<h3>' + e(nomePulito(t)) + '</h3>' +
    (luogo ? '<p>' + e(luogo) + '</p>' : '') +
    (tipo ? '<p class="meta-riga">' + e(tipo) + '</p>' : '') +
    (bottoni ? '<p class="collegamenti">' + bottoni + '</p>' : '') +
    '</li>';
}

// Dati per Google: un evento per torneo.
export function eventi(tornei, nome = 'Tornei di scacchi in Italia questa settimana') {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: nome,
    itemListElement: tornei.map((t, i) => {
      const ev = {
        '@type': 'Event',
        name: nomePulito(t),
        startDate: t.start,
        endDate: t.end || t.start,
        eventStatus: 'https://schema.org/' + (annullato(t) ? 'EventCancelled' : 'EventScheduled'),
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

// regione: una voce di REGIONI, per le pagine /tornei/<regione>/; senza, la pagina è /tornei/.
export function paginaCompleta({ titolo, descrizione, corpo, dati, regione }) {
  const url = SITO + PERCORSO + (regione ? regione.slug + '/' : '');
  // titolo e sommario vanno nella fascia azzurra, come nelle pagine fatte da strumenti/genera_pagine.py
  const testa = (corpo.match(/^<h1>[\s\S]*?<\/h1>(?:<p class="(?:sommario|meta-riga)">[\s\S]*?<\/p>)*/) || [''])[0];
  const briciole = {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Contromossa', item: SITO + '/' },
      { '@type': 'ListItem', position: 2, name: 'Tornei in Italia', item: SITO + PERCORSO },
    ].concat(regione ? [{ '@type': 'ListItem', position: 3, name: regione.nome, item: url }] : []),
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
<meta name="theme-color" content="#7db4ea">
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
${TESTA}
${dati ? ld(dati) : ''}${ld(briciole)}
</head>
<body class="area-vivo">
${TESTATA}
<div class="fascia con-alta"><div class="wrap">
<nav class="sottomenu" aria-label="In questa area"><a href="/dirette/">Dirette</a><a href="/tornei/" class="attiva" aria-current="page">Tornei</a><a href="/grandi-tornei/">Grandi tornei</a><a href="/classifiche/">Classifiche</a></nav>
<div class="fascia-testo"><nav class="briciole" aria-label="Percorso"><a href="/">Contromossa</a> <span aria-hidden="true">›</span> ${regione ? '<a href="/tornei/">Tornei in Italia</a> <span aria-hidden="true">›</span> <span aria-current="page">' + e(regione.nome) + '</span>' : '<span aria-current="page">Tornei in Italia</span>'}</nav>
${testa}</div>
${PEZZO}
</div></div>
<main class="contenuto">
${corpo.slice(testa.length)}
</main>
${PIEDE}
</body>
</html>
`;
}

// I collegamenti alle pagine delle regioni.
export function altreRegioni(titolo, esclusa) {
  return '<section aria-labelledby="regioni"><h2 id="regioni">' + e(titolo) + '</h2><ul class="regioni">' +
    REGIONI.filter((r) => r !== esclusa).map((r) => '<li><a href="/tornei/' + r.slug + '/">' + e(r.nome) + '</a></li>').join('') +
    '</ul></section>';
}

export const PIEDE_FONTE = '<div class="riquadro"><p class="fonte">Fonte: <a href="' + CAL_URL + '" target="_blank" rel="noopener noreferrer">Calendario nazionale della Federscacchi</a>. ' +
  'Sono esclusi i corsi per istruttori e dirigenti. Prima di partire controllate sempre il bando: date e orari li decide l\'organizzatore.</p>' +
  '<p class="fonte">Gli appuntamenti settimanali di Chess.com e i tornei del mondo in diretta sono nella pagina <a href="/dirette/">Dirette</a>.</p></div>';

export function costruisciPagina(data) {
  const oggi = data.today;
  const ultimo = piuGiorni(oggi, 6);
  const breve = intervalloBreve(oggi, ultimo);
  const lungo = intervalloLungo(oggi, ultimo);
  const titolo = 'Tornei di scacchi in Italia questa settimana (' + breve + ') | Contromossa';
  const tutti = (data.items || []).map((t) => Object.assign({}, t, { region: nomeRegione(t.region) }));
  const tornei = tutti.filter((t) => !annullato(t));
  const annullati = tutti.filter(annullato);

  if (!tornei.length) {
    const corpo = '<h1>Tornei di scacchi in Italia questa settimana</h1>' +
      '<p class="sommario">Nessun torneo in calendario ' + e(lungo) + '.</p>' + altreRegioni('I prossimi tre mesi, regione per regione') + PIEDE_FONTE;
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
    const r = t.region || 'Regione non indicata';
    if (!gruppi.has(r)) gruppi.set(r, []);
    gruppi.get(r).push(t);
  });
  const regioni = [...gruppi.keys()].sort((a, b) => {
    if (a === 'Regione non indicata') return 1;
    if (b === 'Regione non indicata') return -1;
    return a.localeCompare(b, 'it');
  });

  const prossimiMesi = (nome) => {
    const r = REGIONI.find((x) => x.nome === nome);
    return r ? '<p><a href="/tornei/' + r.slug + '/">I prossimi tre mesi ' + e(r.dove) + '</a></p>' : '';
  };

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
    '<ul class="elenco">' + gruppi.get(r).map(scheda).join('') + '</ul>' + prossimiMesi(r) + '</section>'
  ).join('');

  const sezioneAnnullati = annullati.length
    ? '<section aria-labelledby="annullati"><h2 id="annullati">Annullati</h2>' +
      '<ul class="elenco">' + annullati.map(scheda).join('') + '</ul></section>'
    : '';

  const quandoAgg = data.updatedAt ? aggiornato(data.updatedAt) : '';
  const corpo = '<h1>Tornei di scacchi in Italia questa settimana</h1>' +
    '<p class="sommario">' + nT + (nT === 1 ? ' torneo' : ' tornei') + ' ' + e(lungo) + ' in ' + nR + (nR === 1 ? ' regione' : ' regioni') +
    (inCorso ? ', di cui ' + inCorso + ' già in corso' : '') + '. Per ogni torneo: la città, il tempo di gioco e il bando.</p>' +
    (quandoAgg ? '<p class="meta-riga">Aggiornato il ' + e(quandoAgg) + '. L\'elenco cambia ogni giorno.</p>' : '') +
    indice + sezioni + sezioneAnnullati + altreRegioni('I prossimi tre mesi, regione per regione') + PIEDE_FONTE;

  return paginaCompleta({ titolo, descrizione, corpo, dati: eventi(tornei.concat(annullati)) });
}

export function paginaErrore() {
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
    const r = await handler({}, { waitUntil: (lavoro) => ctx.waitUntil(lavoro) });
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
