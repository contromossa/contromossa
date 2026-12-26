// Pagine pubbliche: /tornei/<regione>/  (Cloudflare Pages), per esempio /tornei/lombardia/
// I tornei dei prossimi tre mesi in una regione, divisi per mese. Come /tornei/, si preparano sul server a ogni visita.
// L'elenco delle regioni sta in strumenti/genera_pagine.py (REGIONI), che lo scrive in cloudflare/testata-rivista.js.
import { REGIONI } from '../../cloudflare/testata-rivista.js';
import {
  MESI, PIEDE_FONTE, e, annullato, nomeRegione, parti, piuGiorni, intervalloLungo, aggiornato,
  scheda, eventi, altreRegioni, paginaCompleta, paginaErrore,
} from './index.js';

const GIORNI = 90;

function tornei(n) { return n === 1 ? '1 torneo' : n + ' tornei'; }

// «Milano (5), Bergamo (2)»: prima le province con più tornei.
function province(elenco) {
  const conta = new Map();
  elenco.forEach((t) => { if (t.province) conta.set(t.province, (conta.get(t.province) || 0) + 1); });
  return [...conta].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'it')).map(([p, n]) => p + ' (' + n + ')').join(', ');
}

export function costruisciRegione(data, regione) {
  const oggi = data.today;
  const lungo = intervalloLungo(oggi, piuGiorni(oggi, GIORNI));
  const tutti = data.items.map((t) => Object.assign({}, t, { region: nomeRegione(t.region) })).filter((t) => t.region === regione.nome);
  const validi = tutti.filter((t) => !annullato(t));
  const annullati = tutti.filter(annullato);
  const h1 = '<h1>Tornei di scacchi ' + e(regione.dove) + '</h1>';
  const titolo = 'Tornei di scacchi ' + regione.dove + ': calendario dei prossimi mesi | Contromossa';
  const altre = altreRegioni('Le altre regioni', regione);

  if (!validi.length) {
    return paginaCompleta({
      titolo,
      descrizione: 'I tornei di scacchi ' + regione.dove + ' dei prossimi tre mesi, dal Calendario della Federscacchi, aggiornati ogni giorno.',
      corpo: h1 + '<p class="sommario">Per ora non c\'è nessun torneo in calendario ' + e(lungo) + '. L\'elenco si aggiorna ogni giorno.</p>' +
        '<p><a href="/tornei/">I tornei di questa settimana in tutta Italia</a></p>' + altre + PIEDE_FONTE,
      regione,
    });
  }

  const gruppi = new Map();
  validi.forEach((t) => {
    const p = parti(t.start);
    const chiave = t.ongoing ? 'In corso' : MESI[p.m - 1][0].toUpperCase() + MESI[p.m - 1].slice(1) + ' ' + p.a;
    if (!gruppi.has(chiave)) gruppi.set(chiave, []);
    gruppi.get(chiave).push(t);
  });
  const sezioni = [...gruppi].map(([mese, elenco], i) =>
    '<section aria-labelledby="gruppo-' + i + '"><h2 id="gruppo-' + i + '">' + e(mese) + ' <span class="conta">' + tornei(elenco.length) + '</span></h2>' +
    '<ul class="elenco">' + elenco.map(scheda).join('') + '</ul></section>').join('');
  const sezioneAnnullati = annullati.length
    ? '<section aria-labelledby="annullati"><h2 id="annullati">Annullati</h2><ul class="elenco">' + annullati.map(scheda).join('') + '</ul></section>'
    : '';
  const prov = province(validi);

  return paginaCompleta({
    titolo,
    descrizione: tornei(validi.length) + ' di scacchi ' + regione.dove + ' ' + lungo + ': date, città, tempo di gioco e bando. Dal Calendario della Federscacchi, aggiornato ogni giorno.',
    corpo: h1 +
      '<p class="sommario">' + tornei(validi.length) + ' ' + e(lungo) + ', mese per mese. Per ogni torneo: la città, il tempo di gioco e il bando.</p>' +
      (prov ? '<p>Dove si gioca, per provincia: ' + e(prov) + '.</p>' : '') +
      '<p class="meta-riga">Aggiornato il ' + e(aggiornato(data.updatedAt)) + '. L\'elenco cambia ogni giorno.</p>' +
      sezioni + sezioneAnnullati + altre + PIEDE_FONTE,
    dati: eventi(validi.concat(annullati), 'Tornei di scacchi ' + regione.dove),
    regione,
  });
}

export async function onRequestGet(ctx) {
  const url = new URL(ctx.request.url);
  const regione = REGIONI.find((r) => r.slug === ctx.params.regione);
  if (!regione) return ctx.next();   // indirizzo che non esiste: pagina «non trovata»
  const percorso = '/tornei/' + regione.slug + '/';
  if (url.pathname !== percorso) return Response.redirect(url.origin + percorso + url.search, 301);
  let data;
  try {
    const m = await import('../../netlify/functions/tornei-italia.js');
    data = await (m.calendario || m.default.calendario)(GIORNI, { waitUntil: (lavoro) => ctx.waitUntil(lavoro) }, regione.codici);
  } catch (err) {
    console.error('Calendario Federscacchi:', err.message);
    return new Response(paginaErrore(), {
      status: 503,
      headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'Retry-After': '600' },
    });
  }
  return new Response(costruisciRegione(data, regione), {
    headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'public, max-age=600' },
  });
}

export async function onRequestHead(ctx) {
  const r = await onRequestGet(ctx);
  return new Response(null, { status: r.status, headers: r.headers });
}
