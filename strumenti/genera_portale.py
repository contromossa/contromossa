#!/usr/bin/env python3
"""Genera la pagina iniziale e le pagine «portale»: Dirette, Classifiche, Partite storiche, Impara, Risorse.

Un tempo tutto stava nella sola pagina iniziale, lunga più di venti schermate. Ora ogni blocco ha la sua pagina
e la pagina iniziale è una vetrina corta. I pezzi stanno in queste cartelle:

  portale/sezioni/*.html   i blocchi (streamer, tornei, classifiche, creator, partite, didattica, notizie, risorse, piede)
  portale/js/*.js          i programmi: chess.js (regole), partite.js (visore partite), nucleo1.js e nucleo2.js
                           (dirette, tornei, classifiche, creator, notizie, quiz), didattica.js (problema del giorno)
  portale.css              lo stile di tutte queste pagine

Si lancia da genera_pagine.py (python3 strumenti/genera_pagine.py), che prepara anche articoli, quiz, podcast e giocatori.
Le pagine scritte da questo programma (index.html, dirette/, classifiche/, partite/, impara/, risorse/) non vanno
modificate a mano: si cambia il blocco o questo programma e si rilancia.
"""
import hashlib
import html
import json
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import genera_pagine as G  # noqa: E402
from menu_sito import MENU, sottomenu_html, voce_attiva  # noqa: E402

RADICE = G.RADICE
SITO = G.SITO
e = G.e


NUOVE = []  # (indirizzo, data) delle pagine scritte, per la mappa del sito


def leggi(percorso):
    with open(os.path.join(RADICE, percorso), encoding='utf-8') as f:
        return f.read()


def versione(percorso):
    """Un'impronta breve del file: cambia quando il file cambia, così i telefoni non tengono la copia vecchia."""
    return hashlib.md5(open(os.path.join(RADICE, percorso), 'rb').read()).hexdigest()[:8]


def sezione(nome):
    return leggi(f'portale/sezioni/{nome}.html')


def sost(testo, coppie, nome=''):
    for a, b in coppie:
        if a not in testo:
            raise SystemExit(f'ERRORE in {nome}: testo non trovato: {a[:70]!r}')
        testo = testo.replace(a, b)
    return testo


def senza_numeri(testo):
    """Toglie i numeri 01, 02, 03... davanti ai titoli: facevano credere a un percorso da leggere in ordine."""
    return re.sub(r'<span class="sec-num">\d+</span>', '', testo)


# ---------------------------------------------------------------- blocchi, adattati alle nuove pagine

def blocco_live():
    t = sost(senza_numeri(sezione('live-hub')), [
        ('Live Hub · Twitch &amp; YouTube', 'Twitch &amp; YouTube · Si aggiorna da solo'),
        ('Streamer in <em>Onda</em>', 'Chi è in <em>diretta</em> adesso'),
    ], 'live-hub')
    return t


def blocco_tornei_home():
    t = senza_numeri(sezione('tornei'))
    a = t.index('<div id="broadcasts-block">')
    b = t.index('</section>')
    t = t[:a].rstrip() + '\n    ' + t[b:]
    return sost(t, [
        ('Tornei · Agenda', 'Tornei · Si aggiornano da soli'),
        ('Calendario <em>Tornei</em> &amp; Appuntamenti Settimanali', 'Tornei della <em>settimana</em>'),
        ('I tre appuntamenti settimanali di Chess.com, i tornei italiani della settimana presi dal Calendario della Federscacchi\n'
         '            e i tornei trasmessi in diretta su Lichess. Gli elenchi si aggiornano da soli.',
         'I tre appuntamenti settimanali di Chess.com e i tornei italiani della settimana, presi dal Calendario della Federscacchi.\n'
         '            Gli elenchi si aggiornano da soli.'),
    ], 'tornei')


def blocco_diretta_mondo():
    t = sezione('tornei')
    a = t.index('<div id="broadcasts-block">')
    b = t.index('</section>')
    interno = t[a:b].rstrip()
    interno = interno.replace('<span class="coord-label">In diretta dal mondo · Lichess Broadcast</span>', '')
    return f'''    <section id="diretta-mondo" class="portal-section" aria-labelledby="diretta-mondo-title">
      <div class="section-header">
        <div class="section-title-group">
          <span class="coord-label">Lichess Broadcast · Si aggiorna da solo</span>
          <h2 class="section-title" id="diretta-mondo-title">Tornei in <em>diretta</em> dal mondo</h2>
          <p class="deck-brass">Le partite dei tornei più importanti, trasmesse in diretta su Lichess.</p>
        </div>
      </div>

      {interno}
    </section>
'''


def blocco_creator():
    return sost(senza_numeri(sezione('creator-hub')), [
        ('Creator <em>Hub</em>', 'I creator da <em>seguire</em>'),
    ], 'creator-hub')


def blocco_classifiche():
    return senza_numeri(sezione('classifiche'))


def blocco_partite():
    return senza_numeri(sezione('partite'))


def blocco_impara():
    t = senza_numeri(sezione('didattica'))
    # tolti i podcast e gli articoli: hanno le loro pagine (/podcast/ e /articoli/)
    a = t.index('<div class="panel dd-ours">')
    b = t.index('<div id="dd-modal"')
    nuovo = '''<div class="panel dd-ours" id="dd-ours-wrap" hidden>
        <div class="dd-head">
          <div>
            <span class="coord-label">Dal nostro canale</span>
            <h3 style="font-family: var(--font-headline); font-size: 1.5rem; font-weight: 500; margin: var(--space-xs) 0 0;">Video di <em>Contromossa</em></h3>
          </div>
        </div>
        <div id="dd-ours" class="dd-videos"></div>
      </div>

      '''
    t = t[:a] + nuovo + t[b:]
    return sost(t, [
        ('Didattica · Si aggiorna da sola', 'Si aggiorna da sola'),
        ('Impara &amp; <em>Allenati</em>', 'Problema del <em>giorno</em> e lezioni'),
        ('Ogni giorno un nuovo problema di tattica da risolvere qui, le ultime lezioni e i video dei canali italiani\n'
         '            e i contenuti di Contromossa: podcast, video e approfondimenti.',
         'Ogni giorno un nuovo problema di tattica da risolvere qui, le ultime lezioni e i video dei canali italiani,\n'
         '            e un quiz per mettersi alla prova.'),
    ], 'didattica')


def blocco_notizie():
    return sost(senza_numeri(sezione('notizie')), [
        ('Notizie in <em>Evidenza</em> (Breaking News)', 'Notizie dal mondo degli <em>scacchi</em>'),
    ], 'notizie')


def blocco_risorse():
    return senza_numeri(sezione('risorse'))


# ---------------------------------------------------------------- testata e piede

def testata(pagina):
    attiva = voce_attiva(pagina)
    voci = ''.join(
        f'<a href="{u}" class="nav-link{" active" if k == attiva else ""}"' + (' aria-current="page"' if k == attiva else '') + f'>{t}</a>'
        for k, t, u in MENU)
    drawer = ''.join(f'<a href="{u}" class="nav-link{" active" if k == attiva else ""}">{t}</a>' for k, t, u in MENU)
    return f'''  <header class="site-topbar" id="top">
    <div class="topbar-inner">
      <a href="/" class="brand-mark" aria-label="Contromossascacchi.it, pagina iniziale">
        <svg width="34" height="34" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect x="2" y="2" width="32" height="32" rx="4" fill="#111b2e" stroke="#dfaa5b" stroke-width="1.5"/>
          <rect x="6" y="6" width="12" height="12" fill="#17243c"/>
          <rect x="18" y="18" width="12" height="12" fill="#17243c"/>
          <path d="M12 27H24V24.5H12V27ZM13.5 23H22.5L21 15.5L23.5 13.5L21.5 9.5L18 11.5L15 9.5L12.5 13.5L15.5 15.5L13.5 23Z" fill="#dfaa5b"/>
        </svg>
        <div class="brand-wordmark">
          <span class="brand-name">Contromossascacchi<em>.it</em></span>
          <span class="brand-tag">Osservatorio Scacchi Italia</span>
        </div>
      </a>

      <nav class="nav-links" aria-label="Sezioni del sito">
        {voci}
      </nav>

      <div class="topbar-actions">
        <button type="button" class="live-pill" onclick="jumpToLiveFilter()">
          <i data-lucide="radio" width="14" height="14"></i>
          <span id="topbar-live-count">… In Onda</span>
        </button>
        <button type="button" class="mobile-menu-btn" id="mobile-menu-toggle" aria-label="Apri il menu" aria-expanded="false" onclick="toggleMobileMenu()">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg>
        </button>
      </div>
    </div>

    <nav class="mobile-nav-drawer" id="mobile-nav" aria-label="Menu sul telefono">
      {drawer}
    </nav>
  </header>
'''


def piede():
    t = sezione('piede')
    # colonna «Contenuti di Contromossa»
    a = t.index('<nav aria-label="Contenuti di Contromossa">')
    b = t.index('</nav>', a) + len('</nav>')
    t = t[:a] + '''<nav aria-label="Fatto da noi">
        <h3 class="footer-title">Fatto da noi</h3>
        <ul class="footer-list footer-pages">
          <li><a href="/podcast/">Podcast</a></li>
          <li><a href="/articoli/">Articoli</a></li>
          <li><a href="/quiz/">Quiz di scacchi</a></li>
          <li><a href="/giocatori/">Grandi giocatori: partite e statistiche</a></li>
        </ul>
      </nav>''' + t[b:]
    # colonna «Navigazione Rapida»
    a = t.index('<h3 class="footer-title">Navigazione Rapida</h3>')
    a = t.rindex('<div>', 0, a)
    b = t.index('</div>', a) + len('</div>')
    voci = ''.join(f'<li><a href="{u}" class="footer-link-btn">{x}</a></li>' for _, x, u in MENU)
    voci += '<li><a href="/classifiche/" class="footer-link-btn">Classifiche</a></li>'
    voci += '<li><a href="/partite/" class="footer-link-btn">Partite storiche</a></li>'
    t = t[:a] + f'''<div>
        <h3 class="footer-title">Il sito</h3>
        <ul class="footer-list">{voci}</ul>
      </div>''' + t[b:]
    return t


# ---------------------------------------------------------------- pagina completa

def testa_html(titolo, descrizione, percorso, dati_ld=''):
    url = SITO + percorso
    testa_orig = leggi('portale/testa-originale.html')
    fonts = re.search(r'<link href="https://fonts\.googleapis\.com[^>]*>', testa_orig).group(0)
    return f'''<!DOCTYPE html>
<html lang="it">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>{e(titolo)}</title>
  <meta name="description" content="{e(descrizione)}">
  <link rel="canonical" href="{url}">
  <meta name="robots" content="index, follow, max-image-preview:large">
  <meta name="theme-color" content="#0a101d">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Contromossascacchi.it">
  <meta property="og:locale" content="it_IT">
  <meta property="og:title" content="{e(titolo)}">
  <meta property="og:description" content="{e(descrizione)}">
  <meta property="og:url" content="{url}">
  <meta property="og:image" content="{G.IMMAGINE}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="/favicon.ico" sizes="48x48">
  <link rel="icon" type="image/png" sizes="32x32" href="/icone/favicon-32.png">
  <link rel="icon" type="image/png" sizes="16x16" href="/icone/favicon-16.png">
  <link rel="apple-touch-icon" href="/icone/apple-touch-icon.png">
  {fonts}
  <script src="https://unpkg.com/lucide@1.43.0/dist/umd/lucide.min.js"></script>
  <link rel="stylesheet" href="/portale.css?v={versione('portale.css')}">
{dati_ld}</head>
'''


def scrivi(percorso, chiave, titolo, descrizione, blocchi, js, dati_ld=''):
    """percorso: '' per la pagina iniziale, altrimenti 'dirette/'."""
    ordine = [x for x in js if x in ('chess', 'partite')] + ['nucleo1', 'nucleo2'] + (['didattica'] if 'didattica' in js else [])
    scripts = ''.join(f'  <script src="/portale/js/{n}.js?v={versione(f"portale/js/{n}.js")}"></script>\n' for n in ordine)
    sotto = sottomenu_html(chiave)
    sotto = f'    {sotto}\n\n' if sotto else ''
    testo = (testa_html(titolo, descrizione, '/' + percorso, dati_ld)
             + '<body>\n' + testata(chiave) + '\n  <main class="portal-shell">\n' + sotto
             + '\n'.join(blocchi) + '\n  </main>\n\n  ' + piede().lstrip() + '\n'
             + scripts + '</body>\n</html>\n')
    cartella = os.path.join(RADICE, percorso)
    os.makedirs(cartella, exist_ok=True)
    with open(os.path.join(cartella, 'index.html'), 'w', encoding='utf-8') as f:
        f.write(testo)
    if percorso:
        NUOVE.append((SITO + '/' + percorso, G.OGGI))


def intestazione(etichetta, titolo, testo):
    return f'''    <header class="pagina-testa">
      <span class="coord-label">{etichetta}</span>
      <h1 class="pagina-titolo">{titolo}</h1>
      <p class="hero-lede">{testo}</p>
    </header>
'''


# ---------------------------------------------------------------- la pagina iniziale

def contenuti_nostri():
    """I tre contenuti più recenti fatti da noi, scritti già dentro la pagina (così li legge anche Google)."""
    podcast = sorted(json.loads(leggi('contenuti/podcast.json')), key=lambda p: p['data'], reverse=True)
    articoli = json.loads(leggi('articoli/indice.json'))
    date = json.loads(leggi('articoli/date.json'))
    articolo = sorted(articoli, key=lambda n: date.get(n, ''), reverse=True)[0]
    meta, _ = G.leggi_articolo(articolo)
    quiz = sorted(json.loads(leggi('contenuti/quiz-elenco.json')), key=lambda q: q['data'], reverse=True)[0]
    dq = json.loads(leggi(quiz['file']))
    p = podcast[0]
    sp = os.path.splitext(os.path.basename(p['file']))[0]
    schede = [
        ('Podcast', f'{p.get("durata", "")} · {G.data_it(p["data"])}', p['titolo'], G.corto(p.get('descrizione', ''), 150),
         f'/podcast/{sp}/', 'Ascolta'),
        ('Articolo', G.data_it(date.get(articolo, G.OGGI)), meta['titolo'], G.corto(meta.get('riassunto', ''), 150),
         f'/articoli/{articolo[:-3]}/', 'Leggi'),
        ('Quiz', f'10 domande · {G.data_it(quiz["data"])}', dq['titolo'], G.corto(dq.get('introduzione', ''), 150),
         f'/quiz/{G.slug(dq["titolo"])}/', 'Fai il quiz'),
    ]
    carte = ''.join(
        f'''
        <a class="atlante-card" href="{u}">
          <span class="origine origine-nostro">{e(tipo)} · {e(quando)}</span>
          <strong>{e(titolo)}</strong>
          <span class="testo">{e(testo)}</span>
          <span class="vedi-tutto">{e(azione)} →</span>
        </a>'''
        for tipo, quando, titolo, testo, u, azione in schede)
    return f'''    <section id="da-contromossa" class="portal-section" aria-labelledby="da-contromossa-title">
      <div class="section-header">
        <div class="section-title-group">
          <span class="coord-label">Fatto da noi</span>
          <h2 class="section-title" id="da-contromossa-title">Da <em>Contromossa</em></h2>
          <p class="deck-brass">L'ultimo podcast, l'ultimo articolo e l'ultimo quiz.</p>
        </div>
      </div>
      <div class="atlante-grid">{carte}
      </div>
      <p class="vedi-righe"><a class="vedi-tutto" href="/podcast/">Tutti i podcast →</a> <a class="vedi-tutto" href="/articoli/">Tutti gli articoli →</a> <a class="vedi-tutto" href="/quiz/">Tutti i quiz →</a></p>
    </section>
'''


def atlante():
    n_partite = json.loads(leggi('archivio/info.json'))['partite']
    n_partite = f'{n_partite:,}'.replace(',', '.')
    carte = [
        ('Dirette', 'Chi è in onda adesso su Twitch e YouTube, i tornei trasmessi su Lichess e i creator da seguire.', '/dirette/', 'fonti'),
        ('Tornei', 'Gli appuntamenti della settimana in Italia e su Chess.com, regione per regione.', '/tornei/', 'fonti'),
        ('Giocatori', f'Le schede dei grandi campioni, le classifiche FIDE e {n_partite} partite storiche da rivedere mossa per mossa.', '/giocatori/', 'fonti'),
        ('Impara', 'Il problema di tattica del giorno, una lezione video al giorno e i quiz per mettersi alla prova.', '/impara/', 'misto'),
        ('Podcast e articoli', 'Storie, campioni e curiosità degli scacchi, raccontate da noi.', '/podcast/', 'nostro'),
        ('Risorse', 'Le notizie dal mondo degli scacchi e i siti utili per giocare, studiare e seguire i tornei.', '/risorse/', 'fonti'),
    ]
    etichette = {'nostro': ('Fatto da noi', 'origine-nostro'), 'fonti': ('Dalle fonti originali', 'origine-fonti'),
                 'misto': ('In parte nostro', 'origine-nostro')}
    html_c = ''.join(
        f'''
        <a class="atlante-card" href="{u}">
          <span class="origine {etichette[o][1]}">{etichette[o][0]}</span>
          <strong>{t}</strong>
          <span class="testo">{d}</span>
          <span class="vedi-tutto">Apri →</span>
        </a>'''
        for t, d, u, o in carte)
    return f'''    <section id="cosa-trovi" class="portal-section" aria-labelledby="cosa-trovi-title">
      <div class="section-header">
        <div class="section-title-group">
          <span class="coord-label">Le sei parti del sito</span>
          <h2 class="section-title" id="cosa-trovi-title">Cosa <em>trovi</em> qui</h2>
          <p class="deck-brass">
            Podcast, articoli e quiz li facciamo noi. Dirette, tornei, classifiche e notizie le raccogliamo dalle fonti originali
            e ti rimandiamo lì: ogni scheda dice da dove viene.
          </p>
        </div>
      </div>
      <div class="atlante-grid">{html_c}
      </div>
    </section>
'''


def hero():
    t = sost(sezione('hero'), [
        ('<section id="hero" class="hero-section"', '<section id="hero" class="hero-section hero-semplice"'),
        ('<a href="#live-hub" class="btn btn-primary">', '<a href="/dirette/" class="btn btn-primary">'),
        ('Vai agli Streamer in Onda', 'Vai alle dirette'),
        ('<a href="#tornei" class="btn btn-secondary">', '<a href="/tornei/" class="btn btn-secondary">'),
        ('Calendario Tornei', 'Tornei in Italia'),
        ('<a href="#didattica" class="btn btn-sky">', '<a href="/impara/" class="btn btn-sky">'),
        ('Allena la Tattica', 'Allena la tattica'),
    ], 'hero')
    a = t.index('<div class="hero-kpi-grid"')
    b = t.index('</section>')
    return t[:a].rstrip() + '\n    ' + t[b:]


# Un tempo la pagina iniziale conteneva tutto: i vecchi indirizzi con # (e quelli dei giocatori) portano alle pagine nuove.
VECCHI_INDIRIZZI = '''  <script>
    (function () {
      var h = location.hash, s = location.search;
      var dove = { '#live-hub': '/dirette/', '#creator-hub': '/dirette/', '#classifiche': '/classifiche/', '#partite': '/partite/',
                   '#didattica': '/impara/', '#breaking-news': '/risorse/', '#risorse': '/risorse/' };
      if (/[?&]giocatore=/.test(s)) location.replace('/partite/' + s);
      else if (dove[h]) location.replace(dove[h]);
    })();
  </script>
'''


def genera():
    """Scrive le pagine e restituisce l'elenco (indirizzo, data) di quelle da mettere nella mappa del sito."""
    del NUOVE[:]
    testa_orig = leggi('portale/testa-originale.html')
    ld = re.search(r'  <script type="application/ld\+json">.*?</script>\n', testa_orig, re.S).group(0)
    ld += VECCHI_INDIRIZZI
    # pagina iniziale
    scrivi('', 'home', 'Scacchi in Italia: tornei, dirette e 200.000 partite | Contromossa',
           'Gli scacchi italiani in un posto solo: streamer in diretta, tornei della settimana, classifiche FIDE, 200.000 partite storiche, quiz e podcast.',
           [hero(), atlante(), contenuti_nostri(), blocco_live(), blocco_tornei_home()], [], ld)
    scrivi('dirette/', 'dirette', 'Dirette di scacchi: chi è in onda su Twitch e YouTube | Contromossa',
           'Chi gioca e commenta scacchi in diretta adesso su Twitch e YouTube, i tornei trasmessi su Lichess e i creator italiani e internazionali da seguire.',
           [intestazione('Twitch · YouTube · Lichess', 'Dirette',
                         'Chi è in onda adesso, i tornei trasmessi in diretta e l\'elenco dei creator da seguire. Tutto si aggiorna da solo.'),
            blocco_live(), blocco_diretta_mondo(), blocco_creator()], [])
    scrivi('classifiche/', 'classifiche', 'Classifiche di scacchi: FIDE, Chess.com e Lichess | Contromossa',
           'Le classifiche FIDE mondiali e italiane, e quelle online di Chess.com e Lichess, nei ritmi classico, rapid e blitz.',
           [intestazione('FIDE · Chess.com · Lichess', 'Classifiche',
                         'Le classifiche ufficiali della FIDE e quelle online, lette dai siti originali ogni pochi minuti.'),
            blocco_classifiche()], [])
    scrivi('partite/', 'partite', 'Partite di scacchi storiche: 200.000 partite da rivedere | Contromossa',
           'Un archivio di partite storiche da rivedere mossa per mossa: cerca un giocatore, filtra per avversario, anno o apertura.',
           [intestazione('Archivio', 'Partite storiche',
                         'Rivedi mossa per mossa le partite dei grandi giocatori, senza uscire dal sito.'),
            blocco_partite()], ['chess', 'partite'])
    scrivi('impara/', 'impara', 'Impara gli scacchi: problema del giorno, lezioni e quiz | Contromossa',
           'Il problema di tattica del giorno, una lezione video al giorno dai canali italiani, quiz e un dossier sulla storia dei computer che giocano a scacchi.',
           [intestazione('Tattica · Lezioni · Quiz', 'Impara',
                         'Un problema di tattica ogni giorno, lezioni video scelte a mano e quiz per mettersi alla prova.'),
            blocco_impara()], ['chess', 'partite', 'didattica'])
    scrivi('risorse/', 'risorse', 'Notizie e risorse sugli scacchi: siti utili e ultime notizie | Contromossa',
           'Le ultime notizie dal mondo degli scacchi, prese dalle fonti originali, e i siti più utili per giocare, studiare e seguire i tornei.',
           [intestazione('Notizie · Siti utili', 'Notizie e risorse',
                         'Le notizie dalle fonti originali e i siti a cui rimandiamo per giocare e studiare.'),
            blocco_notizie(), blocco_risorse()], [])
    return list(NUOVE)


if __name__ == '__main__':
    genera()
    print('(Per avere anche la mappa del sito aggiornata, lancia genera_pagine.py.)')
    print('Pagina iniziale e pagine portale scritte.')
