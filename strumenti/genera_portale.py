#!/usr/bin/env python3
"""Genera la pagina iniziale e le pagine «portale»: Dirette, Classifiche, Partite storiche, Tattica e lezioni, Notizie.

Un tempo tutto stava nella sola pagina iniziale, lunga più di venti schermate. Ora ogni blocco ha la sua pagina
e la pagina iniziale è una vetrina corta. I pezzi stanno in queste cartelle:

  portale/sezioni/*.html   i blocchi (streamer, tornei, classifiche, creator, partite, didattica, notizie, risorse, piede)
  portale/js/*.js          i programmi: chess.js (regole), partite.js (visore partite), nucleo1.js e nucleo2.js
                           (dirette, tornei, classifiche, creator, notizie, quiz), didattica.js (problema del giorno),
                           home.js (gli elenchi «di oggi» della pagina iniziale)
  portale.css              lo stile di tutte queste pagine

Si lancia da genera_pagine.py (python3 strumenti/genera_pagine.py), che prepara anche articoli, quiz, podcast e giocatori.
Le pagine scritte da questo programma (index.html, dirette/, classifiche/, partite/, impara/, notizie/) non vanno
modificate a mano: si cambia il blocco o questo programma e si rilancia.
"""
import datetime
import hashlib
import html
import json
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import genera_pagine as G  # noqa: E402
from menu_sito import MENU, SOTTOMENU, sottomenu_html, area_di, classe_area  # noqa: E402
from immagini import immagine, forma, ALTRIMENTI  # noqa: E402

RADICE = G.RADICE
SITO = G.SITO
e = G.e


NUOVE = []  # (indirizzo, data) delle pagine scritte, per la mappa del sito


def leggi(percorso):
    with open(os.path.join(RADICE, percorso), encoding='utf-8') as f:
        return f.read()


# Se Cloudflare conserva una copia vecchia di un file, cambiare questo numero dà a tutti i file un indirizzo nuovo.
SERIE = b'2'


def versione(percorso):
    """Un'impronta breve del file: cambia quando il file cambia, così i telefoni non tengono la copia vecchia."""
    return hashlib.md5(open(os.path.join(RADICE, percorso), 'rb').read() + SERIE).hexdigest()[:8]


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


def blocco_fissi():
    """I tre tornei di Chess.com che tornano ogni settimana (con il pulsante «Ricordami»)."""
    return '''    <section id="fissi" class="portal-section" aria-labelledby="fissi-title">
      <div class="section-header">
        <div class="section-title-group">
          <h2 class="section-title" id="fissi-title">Appuntamenti fissi della <em>settimana</em></h2>
          <p class="deck-brass">I tre tornei di Chess.com che tornano ogni settimana, con l'orario del prossimo.</p>
        </div>
      </div>
      <div id="tournament-cards-grid" class="tournament-highlight-grid"></div>
    </section>
'''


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
    attiva = area_di(pagina)
    voci = ''.join(
        f'<a href="{u}" class="nav-link {c}{" active" if k == attiva else ""}"' + (' aria-current="page"' if k == attiva else '') + f'>{t}</a>'
        for k, t, u, c in MENU)
    drawer = ''
    for k, t, u, c in MENU:
        sotto = ''.join(f'<a href="{su}">{st}</a>' for st, su, _ in SOTTOMENU[k])
        drawer += f'<div class="drawer-area {c}"><a href="{u}" class="nav-link{" active" if k == attiva else ""}">{t}</a><span class="drawer-sotto">{sotto}</span></div>'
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
        </div>
      </a>

      <nav class="nav-links" aria-label="Le tre aree del sito">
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
    # colonna «Contenuti di Contromossa» -> le tre aree con le loro pagine
    a = t.index('<nav aria-label="Contenuti di Contromossa">')
    b = t.index('</nav>', a) + len('</nav>')
    gruppi = ''
    for k, titolo, u, c in MENU:
        voci = ''.join(f'<li><a href="{su}">{st}</a></li>' for st, su, _ in SOTTOMENU[k])
        gruppi += f'<h4 class="footer-area {c}"><a href="{u}">{titolo}</a></h4><ul class="footer-list footer-pages">{voci}</ul>'
    t = t[:a] + f'<nav aria-label="Il sito" class="footer-aree"><h3 class="footer-title">Il sito</h3>{gruppi}</nav>' + t[b:]
    # tolta la colonna «Navigazione Rapida»: ora è dentro «Il sito»
    a = t.index('<h3 class="footer-title">Navigazione Rapida</h3>')
    a = t.rindex('<div>', 0, a)
    b = t.index('</div>', a) + len('</div>')
    t = t[:a].rstrip() + '\n\n      ' + t[b:].lstrip()
    return t


# ---------------------------------------------------------------- pagina completa

def testa_html(titolo, descrizione, percorso, dati_ld=''):
    url = SITO + percorso
    return f'''<!DOCTYPE html>
<html lang="it">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>{e(titolo)}</title>
  <meta name="description" content="{e(descrizione)}">
  <link rel="canonical" href="{url}">
  <meta name="robots" content="index, follow, max-image-preview:large">
  <meta name="theme-color" content="#7db4ea">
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
  {FONT_RIVISTA}
  <script src="https://unpkg.com/lucide@1.43.0/dist/umd/lucide.min.js"></script>
  <link rel="stylesheet" href="/portale.css?v={versione('portale.css')}">
  <link rel="stylesheet" href="/rivista-base.css?v={versione('rivista-base.css')}">
  <link rel="stylesheet" href="/rivista-pagine.css?v={versione('rivista-pagine.css')}">
{dati_ld}</head>
'''


def scrivi(percorso, chiave, titolo, descrizione, blocchi, js, dati_ld='', classe_corpo=None, principale='portal-shell'):
    """percorso: '' per la pagina iniziale, altrimenti 'dirette/'."""
    ordine = [x for x in js if x in ('chess', 'partite')] + ['nucleo1', 'nucleo2', 'rivista'] + [x for x in js if x in ('didattica', 'home')]
    scripts = ''.join(f'  <script src="/portale/js/{n}.js?v={versione(f"portale/js/{n}.js")}"></script>\n' for n in ordine)
    classe = classe_area(chiave) if classe_corpo is None else classe_corpo
    testo = (testa_html(titolo, descrizione, '/' + percorso, dati_ld)
             + f'<body class="{classe} rivista-pagine">\n' + testata_rivista(chiave) + blocchi[0] + f'\n  <main class="{principale}">\n'
             + '\n'.join(blocchi[1:]) + '\n  </main>\n\n' + piede_rivista()
             + '  <div id="toast-banner" class="toast-banner" role="status" aria-live="polite"></div>\n\n'
             + scripts + '</body>\n</html>\n')
    cartella = os.path.join(RADICE, percorso)
    os.makedirs(cartella, exist_ok=True)
    with open(os.path.join(cartella, 'index.html'), 'w', encoding='utf-8', newline='\n') as f:
        f.write(testo)
    if percorso:
        NUOVE.append((SITO + '/' + percorso, G.OGGI))


def intestazione(pagina, titolo, testo):
    return fascia(sottomenu_html(pagina), f'<h1>{titolo}</h1><p class="sommario">{testo}</p>', G.PEZZO_DI[pagina])


# ---------------------------------------------------------------- la pagina iniziale

def ultimi():
    """L'ultimo podcast, l'ultimo articolo e l'ultimo quiz: scritti già dentro la pagina (così li legge anche Google)."""
    podcast = sorted(json.loads(leggi('contenuti/podcast.json')), key=lambda p: p['data'], reverse=True)[0]
    articoli = json.loads(leggi('articoli/indice.json'))
    date = json.loads(leggi('articoli/date.json'))
    nome = sorted(articoli, key=lambda n: date.get(n, ''), reverse=True)[0]
    meta, _ = G.leggi_articolo(nome)
    quiz = sorted(json.loads(leggi('contenuti/quiz-elenco.json')), key=lambda q: q['data'], reverse=True)[0]
    dq = json.loads(leggi(quiz['file']))
    return {
        'podcast': (podcast['titolo'], G.corto(podcast.get('descrizione', ''), 130),
                    '/podcast/' + os.path.splitext(os.path.basename(podcast['file']))[0] + '/', podcast.get('durata', '')),
        'articolo': (meta['titolo'], G.corto(meta.get('riassunto', ''), 130), f'/articoli/{nome[:-3]}/', G.data_it(date.get(nome, G.OGGI))),
        'quiz': (dq['titolo'], G.corto(dq.get('introduzione', ''), 130), f'/quiz/{G.slug(dq["titolo"])}/', '10 domande'),
    }


def riga_nostra(tipo, voce):
    titolo, testo, url, extra = voce
    return (f'<li class="riga"><span class="quando">{e(tipo)}<small>{e(extra)}</small></span>'
            f'<span class="cosa"><a href="{url}"><strong>{e(titolo)}</strong></a><em>{e(testo)}</em></span></li>')


def home_blocchi():
    u = ultimi()
    n_partite = f"{json.loads(leggi('archivio/info.json'))['partite']:,}".replace(',', '.')
    vivo = f'''    <section id="vivo" class="area area-vivo" aria-labelledby="vivo-titolo">
      <div class="area-testa">
        <h2 id="vivo-titolo"><a href="/dirette/">Dal vivo</a></h2>
        <p>Chi gioca e commenta adesso, e cosa si gioca nei prossimi giorni.</p>
      </div>

      <h3 class="sotto">In onda adesso</h3>
      <div id="live-hub-grid" class="card-grid"></div>

      <h3 class="sotto">Prossimi appuntamenti</h3>
      <ol id="appuntamenti" class="righe"><li class="riga riga-nota">Carico gli appuntamenti…</li></ol>

      <p class="azioni">
        <a class="btn-area" href="/dirette/">Tutte le dirette</a>
        <a class="link-area" href="/tornei/">Tornei in Italia</a>
        <a class="link-area" href="/classifiche/">Classifiche</a>
      </p>
    </section>
'''
    imparare = f'''    <section id="imparare" class="area area-imparare" aria-labelledby="imparare-titolo">
      <div class="area-testa">
        <h2 id="imparare-titolo"><a href="/impara/">Imparare</a></h2>
        <p>Un problema di tattica e una lezione nuovi ogni giorno, e quiz per mettersi alla prova.</p>
      </div>

      <div class="tre-carte">
        <a class="carta" href="/impara/">
          <span class="carta-tipo">Lezione del giorno</span>
          <span class="carta-immagine" id="lezione-immagine" hidden></span>
          <strong id="lezione-titolo">Una lezione nuova ogni giorno</strong>
          <span class="carta-testo" id="lezione-corso">Scelta a mano tra i corsi migliori, in italiano e in inglese.</span>
        </a>
        <a class="carta" href="/impara/">
          <span class="carta-tipo">Problema del giorno</span>
          <strong>Trova la mossa migliore</strong>
          <span class="carta-testo" id="problema-info">Un problema di tattica nuovo ogni giorno, da risolvere sulla scacchiera.</span>
        </a>
        <a class="carta" href="{u['quiz'][2]}">
          <span class="carta-tipo">Ultimo quiz · {e(u['quiz'][3])}</span>
          <strong>{e(u['quiz'][0])}</strong>
          <span class="carta-testo">{e(u['quiz'][1])}</span>
        </a>
      </div>

      <p class="azioni">
        <a class="btn-area" href="/impara/">Tattica e lezioni</a>
        <a class="link-area" href="/quiz/">Tutti i quiz</a>
        <a class="link-area" href="/partite/">Partite storiche ({n_partite})</a>
      </p>
    </section>
'''
    notizie = f'''    <section id="notizie" class="area area-notizie" aria-labelledby="notizie-titolo">
      <div class="area-testa">
        <h2 id="notizie-titolo"><a href="/notizie/">Notizie e storie</a></h2>
        <p>Cosa succede negli scacchi, e le storie che raccontiamo noi.</p>
      </div>

      <h3 class="sotto">Ultime notizie</h3>
      <div id="news-grid" data-max="4"></div>

      <h3 class="sotto">Da Contromossa</h3>
      <ul class="righe">
        {riga_nostra('Podcast', u['podcast'])}
        {riga_nostra('Articolo', u['articolo'])}
      </ul>

      <p class="azioni">
        <a class="btn-area" href="/notizie/">Tutte le notizie</a>
        <a class="link-area" href="/podcast/">Podcast</a>
        <a class="link-area" href="/articoli/">Articoli</a>
        <a class="link-area" href="/giocatori/">Giocatori</a>
      </p>
    </section>
'''
    testa = '''    <header class="home-testa">
      <p class="data-oggi"><span id="oggi-data"></span></p>
      <h1>Tutti gli scacchi, in un posto solo</h1>
      <p>Dirette, lezioni e notizie in italiano. Si aggiorna ogni giorno.</p>
    </header>
'''
    return [testa, vivo, imparare, notizie]


# Un tempo la pagina iniziale conteneva tutto: i vecchi indirizzi con # (e quelli dei giocatori) portano alle pagine nuove.
VECCHI_INDIRIZZI = '''  <script>
    (function () {
      var h = location.hash, s = location.search;
      var dove = { '#live-hub': '/dirette/', '#creator-hub': '/dirette/', '#tornei': '/tornei/', '#classifiche': '/classifiche/',
                   '#partite': '/partite/', '#didattica': '/impara/', '#breaking-news': '/notizie/', '#risorse': '/notizie/' };
      if (/[?&]giocatore=/.test(s)) location.replace('/partite/' + s);
      else if (dove[h]) location.replace(dove[h]);
    })();
  </script>
'''


# ---------------------------------------------------------------- la pagina iniziale «rivista» (grafica scelta il 14 dicembre 2026)
# Stile in rivista.css. Le parti che cambiano ogni giorno (dirette, appuntamenti, classifica, problema, lezione,
# notizie, video) le riempie portale/js/home.js; quello che è nostro (articoli, podcast, quiz) è scritto qui,
# così lo legge anche Google.

SPOTIFY_SHOW = 'https://open.spotify.com/show/7eFf4XlZLatG2R0FZTaPUG'
YOUTUBE_NOSTRO = 'https://www.youtube.com/@contromossa.scacchi'


GIORNI_APERTURA = 4   # per quanti giorni un articolo resta in apertura nella pagina iniziale
GIORNI_PREAVVISO = 60  # i grandi eventi di contenuti/eventi.json entrano nella pagina, nascosti, con questo anticipo


def giorno_dopo(iso, n=1):
    return (datetime.date.fromisoformat(iso) + datetime.timedelta(days=n)).isoformat()


def eventi_in_apertura():
    """I grandi eventi da mettere in apertura: «dal» e «al» sono i giorni in cui il riquadro si vede, compresi."""
    ev = sorted(json.loads(leggi('contenuti/eventi.json')), key=lambda x: x['dal'])
    for x in ev:
        if not x['dal'] <= x['al']:
            raise SystemExit(f"contenuti/eventi.json: date al contrario in «{x['titolo']}»")
    return ev


def fine_articolo(iso, eventi):
    """Primo giorno in cui l'articolo non è più in apertura. I giorni occupati da un grande evento non contano."""
    giorno, visti = iso, 0
    while visti < GIORNI_APERTURA:
        if not any(x['dal'] <= giorno <= x['al'] for x in eventi):
            visti += 1
        giorno = giorno_dopo(giorno)
    return giorno


def grandi_tornei():
    """Le righe della pagina iniziale: i tornei non ancora finiti. Se ne vedono cinque; quali, lo decide portale/js/grandi.js."""
    tornei = sorted(json.loads(leggi('contenuti/grandi-tornei.json'))['tornei'], key=lambda t: (t['dal'], t['al']))
    return ''.join(
        f'<li class="riga" data-dal="{t["dal"]}" data-al="{t["al"]}"{" hidden" if i >= 5 else ""}>'
        f'<a href="/grandi-tornei/#{G.slug(t["nome"])}-{t["dal"][:4]}"><span class="date">{e(G.periodo(t["dal"], t["al"], anno=False))}<span class="quando"></span></span>'
        f'<strong>{e(t["nome"])}</strong><span class="luogo">{e(t["citta"] or "Sede da confermare")}</span></a></li>'
        for i, t in enumerate(x for x in tornei if x['al'] >= G.OGGI))


def nostri_contenuti():
    podcast = sorted(json.loads(leggi('contenuti/podcast.json')), key=lambda p: p['data'], reverse=True)
    pods = [{'titolo': p['titolo'], 'testo': p.get('descrizione', ''), 'durata': p.get('durata', ''),
             'url': '/podcast/' + os.path.splitext(os.path.basename(p['file']))[0] + '/', 'audio': '/' + p['file']} for p in podcast]
    date = json.loads(leggi('articoli/date.json'))
    arts = []
    for nome in sorted(json.loads(leggi('articoli/indice.json')), key=lambda n: date.get(n, ''), reverse=True):
        meta, _ = G.leggi_articolo(nome)
        arts.append({'titolo': meta['titolo'], 'testo': meta.get('riassunto', ''), 'etichetta': meta.get('etichetta', 'Articolo'),
                     'url': f'/articoli/{nome[:-3]}/', 'data': G.data_it(date.get(nome, G.OGGI)), 'iso': date.get(nome, G.OGGI),
                     'immagine': meta.get('immagine') or ALTRIMENTI})
    quiz = sorted(json.loads(leggi('contenuti/quiz-elenco.json')), key=lambda q: q['data'], reverse=True)[0]
    dq = json.loads(leggi(quiz['file']))
    q = {'titolo': dq['titolo'], 'testo': G.corto(dq.get('introduzione', ''), 130), 'url': f'/quiz/{G.slug(dq["titolo"])}/'}
    return pods, arts, q


FONT_RIVISTA = ('<link rel="preconnect" href="https://fonts.googleapis.com">\n'
                '  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n'
                '  <link href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:ital,wght@0,400..700;1,400..700'
                '&family=Libre+Caslon+Condensed:ital,wght@0,400..700;1,400..700&display=swap" rel="stylesheet">')

PULSANTE_MENU = '<button type="button" class="menu-btn" id="menu-btn" aria-expanded="false" aria-controls="menu">Menu</button>'


def menu_rivista(attiva=None):
    """Il pannello che si apre con il pulsante «Menu»: le tre aree con tutte le loro pagine."""
    voci = ''
    for k, t, u, c in MENU:
        link = ''.join(f'<li><a href="{su}"{" class=" + chr(34) + "attiva" + chr(34) + " aria-current=" + chr(34) + "page" + chr(34) if ch == attiva else ""}>{st}</a></li>'
                       for st, su, ch in SOTTOMENU[k])
        onda = '<p class="in-onda"><span class="pallino"></span><span id="topbar-live-count">… in onda</span></p>' if k == 'vivo' else ''
        voci += f'<div><h2>{t}</h2><ul>{link}</ul>{onda}</div>'
    return voci


def testata_rivista(pagina=None, h1=''):
    """La testata, uguale in tutte le pagine: il nome, il pulsante e il pannello del menu."""
    return f'''  <header class="testata" id="top">
    <div class="wrap testata-g">
      <a class="logo" href="/" aria-label="Contromossascacchi.it, pagina iniziale">Contromossascacchi.it</a>
      {h1}{PULSANTE_MENU}
    </div>
    <nav class="menu" id="menu" aria-label="Le pagine del sito"><div class="wrap menu-g">{menu_rivista(pagina)}</div></nav>
  </header>
'''


def pezzo_fascia(nome):
    return immagine(nome, f'fascia-pezzo {forma(nome)}', '(max-width: 760px) 240px, 700px' if forma(nome) == 'larga' else '(max-width: 760px) 110px, 300px', subito=True, decorativa=True)


def fascia(sottomenu, testo, pezzo):
    """La fascia azzurra in cima alle pagine interne: schede dell'area, titolo e un pezzo degli scacchi."""
    # con un titolo lungo l'immagine larga sta sotto il titolo, accanto al sommario: così non lo copre mai
    lungo = ''
    if forma(pezzo) == 'larga' and '</h1>' in testo and len(re.sub('<[^>]+>', '', re.search('<h1>.*?</h1>', testo, re.S).group(0))) > 24:
        prima, sotto = testo.split('</h1>', 1)
        testo, lungo = f'{prima}</h1><div class="fascia-sotto">{sotto}</div>', ' titolo-lungo'
    return f'''<div class="fascia con-{forma(pezzo)}{lungo}"><div class="wrap">
{sottomenu}
<div class="fascia-testo">{testo}</div>
{pezzo_fascia(pezzo)}
</div></div>'''


def piede_rivista():
    colonne = ''
    for k, t, u, c in MENU:
        voci = ''.join(f'<li><a href="{su}">{st}</a></li>' for st, su, _ in SOTTOMENU[k])
        colonne += f'<div><h2><a href="{u}">{t}</a></h2><ul>{voci}</ul></div>'
    return f'''  <footer class="piede">
    <div class="wrap">
      <div class="piede-g">
        <div>
          <div class="marchio">Contromossascacchi.it</div>
          <p>Gli scacchi in italiano, in un posto solo: dirette, tornei, lezioni, notizie e le storie che raccontiamo noi.</p>
          <p><a href="mailto:contromossa.it@gmail.com">contromossa.it@gmail.com</a></p>
        </div>
        {colonne}
        <div><h2>Seguici</h2><ul>
          <li><a href="{YOUTUBE_NOSTRO}" target="_blank" rel="noopener">YouTube</a></li>
          <li><a href="https://www.tiktok.com/@contromossa" target="_blank" rel="noopener">TikTok</a></li>
          <li><a href="https://www.twitch.tv/contromossait" target="_blank" rel="noopener">Twitch</a></li>
          <li><a href="{SPOTIFY_SHOW}" target="_blank" rel="noopener">Spotify</a></li>
        </ul></div>
      </div>
      <div class="fonti">
        <span>Fonti: Twitch, YouTube, Lichess, Chess.com, FIDE, Federscacchi, The Week in Chess, Scacchierando, UnoScacchista. Partite storiche: «Chess Database» di Ana Schaigorodsky (Figshare, CC BY 4.0). Pezzi della scacchiera: Colin M. L. Burnett, <a href="https://creativecommons.org/licenses/by-sa/3.0/deed.it" target="_blank" rel="noopener">CC BY-SA 3.0</a>.</span>
        <span>© 2026 Contromossascacchi.it</span>
      </div>
    </div>
  </footer>
'''


# Le regioni nella pagina iniziale: caselle di una scacchiera disposte come sulla carta d'Italia (riga, colonna)
CASELLE = {
    "Valle d'Aosta": (1, 1), 'Trentino-Alto Adige': (1, 3), 'Friuli-Venezia Giulia': (1, 4),
    'Piemonte': (2, 1), 'Lombardia': (2, 2), 'Veneto': (2, 3), 'Liguria': (3, 1), 'Emilia-Romagna': (3, 2),
    'Toscana': (4, 2), 'Umbria': (4, 3), 'Marche': (4, 4), 'Lazio': (5, 3), 'Abruzzo': (5, 4), 'Molise': (5, 5),
    'Sardegna': (6, 1), 'Campania': (6, 4), 'Basilicata': (6, 5), 'Puglia': (6, 6), 'Sicilia': (7, 4), 'Calabria': (7, 5),
}


def caselle_regioni():
    nomi = [n for n, _, _ in G.REGIONI]
    if sorted(nomi) != sorted(CASELLE):
        raise SystemExit('ERRORE: CASELLE (genera_portale.py) e REGIONI (genera_pagine.py) non hanno le stesse regioni')
    return ''.join(f'<li{" class=scura" if sum(CASELLE[n]) % 2 else ""} style="--r:{CASELLE[n][0]};--c:{CASELLE[n][1]}">'
                   f'<a href="/tornei/{G.slug(n)}/"><span>{e(n)}</span></a></li>' for n in nomi)


def scrivi_home(ld):
    pods, arts, q = nostri_contenuti()
    n_partite = f"{json.loads(leggi('archivio/info.json'))['partite']:,}".replace(',', '.')
    # In apertura: un grande evento in corso (contenuti/eventi.json); altrimenti l'ultimo articolo, ma solo per
    # GIORNI_APERTURA giorni; altrimenti i tornei della settimana. Se la pagina non viene rigenerata, lo scambio
    # lo fa portale/js/home.js.
    a0 = arts[0]
    eventi = eventi_in_apertura()
    fino = fine_articolo(a0['iso'], eventi)
    recente = G.OGGI < fino
    in_corso = next((x for x in eventi if x['dal'] <= G.OGGI <= x['al']), None)
    def riquadro(classe, attributi, link, nascosto, occhiello, titolo, testo, bottone, figura, id_titolo='', id_testo=''):
        lungo = ' lungo' if len(titolo) > 62 else ''
        misure = '(max-width: 820px) 240px, 640px' if forma(figura) == 'alta' else '(max-width: 820px) 92vw, 860px'
        return f'''<a class="copertina {classe} {forma(figura)}{lungo}"{attributi} href="{link}"{' hidden' if nascosto else ''}>
        {immagine(figura, 'copertina-figura', misure, subito=not nascosto)}
        <span class="occhiello">{e(occhiello)}</span>
        <h2{id_titolo}>{e(titolo)}</h2>
        <span class="copertina-sotto"><span class="testo"{id_testo}>{e(testo)}</span>
        <span class="bottone">{e(bottone)}</span></span>
      </a>
      '''

    copertina = riquadro('tornei', ' id="apertura-tornei"', '/tornei/', recente or in_corso, 'Dal calendario della Federscacchi, aggiornato ogni giorno',
                         'Dove si gioca questa settimana in Italia',
                         'I tornei di scacchi regione per regione: la città, il tempo di gioco e il bando, anche per i prossimi tre mesi.',
                         'Trova il torneo vicino a te', 'torre', ' id="apertura-tornei-titolo"', ' id="apertura-tornei-testo"')
    if recente:
        copertina = riquadro('articolo', f' id="apertura-articolo" data-fino="{fino}"', a0['url'], in_corso, f"{a0['etichetta']} · {a0['data']}",
                             a0['titolo'], G.corto(a0['testo'], 260), "Leggi l'articolo", a0['immagine']) + copertina
    for x in reversed([x for x in eventi if G.OGGI <= x['al'] and x['dal'] <= giorno_dopo(G.OGGI, GIORNI_PREAVVISO)]):
        copertina = riquadro('evento', f' data-dal="{x["dal"]}" data-fino="{giorno_dopo(x["al"])}" data-diretta="{e(x.get("diretta", ""))}"', e(x['link']),
                             x is not in_corso, x['occhiello'], x['titolo'], x['testo'], x['bottone'], x.get('immagine', 're')) + copertina
    p0 = pods[0]
    episodi = ''.join(
        f'<li><a class="ep" href="{p["url"]}"><strong>{e(p["titolo"])}</strong><span>{e(p["durata"]) or "Ascolta"}</span></a></li>' for p in pods[1:5])
    a1, *altri = arts[:4]
    articoli = (f'<a class="art grande" href="{a1["url"]}">{immagine(a1["immagine"], misure="(max-width: 820px) 92vw, 640px", decorativa=True)}'
                f'<span class="art-testo"><span class="data">{e(a1["data"])}</span><strong>{e(a1["titolo"])}</strong><span class="riassunto">{e(G.corto(a1["testo"], 150))}</span></span></a>'
                '<div class="art-altri">'
                + ''.join(f'<a class="art" href="{a["url"]}">{immagine(a["immagine"], misure="190px", decorativa=True)}'
                          f'<span class="art-testo"><span class="data">{e(a["data"])}</span><strong>{e(a["titolo"])}</strong></span></a>' for a in altri) + '</div>')
    scripts = ''.join(f'  <script src="/portale/js/{n}.js?v={versione(f"portale/js/{n}.js")}"></script>\n'
                      for n in ('chess', 'nucleo1', 'nucleo2', 'rivista', 'grandi', 'home'))
    testo = f'''<!DOCTYPE html>
<html lang="it">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Scacchi in Italia: tornei, dirette e 200.000 partite | Contromossa</title>
  <meta name="description" content="Gli scacchi italiani in un posto solo: streamer in diretta, tornei della settimana, classifiche FIDE, 200.000 partite storiche, quiz e podcast.">
  <link rel="canonical" href="{SITO}/">
  <meta name="robots" content="index, follow, max-image-preview:large">
  <meta name="theme-color" content="#7db4ea">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Contromossascacchi.it">
  <meta property="og:locale" content="it_IT">
  <meta property="og:title" content="Scacchi in Italia: tornei, dirette e 200.000 partite | Contromossa">
  <meta property="og:description" content="Gli scacchi italiani in un posto solo: streamer in diretta, tornei della settimana, classifiche FIDE, 200.000 partite storiche, quiz e podcast.">
  <meta property="og:url" content="{SITO}/">
  <meta property="og:image" content="{G.IMMAGINE}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="/favicon.ico" sizes="48x48">
  <link rel="icon" type="image/png" sizes="32x32" href="/icone/favicon-32.png">
  <link rel="icon" type="image/png" sizes="16x16" href="/icone/favicon-16.png">
  <link rel="apple-touch-icon" href="/icone/apple-touch-icon.png">
  {FONT_RIVISTA}
  <link rel="stylesheet" href="/rivista-base.css?v={versione('rivista-base.css')}">
  <link rel="stylesheet" href="/rivista.css?v={versione('rivista.css')}">
{ld}</head>
<body class="home rivista">
{testata_rivista(None, '<h1>Tutti gli scacchi, in un posto solo.</h1>')}
  <main>
    <section class="apertura" aria-label="In primo piano"><div class="wrap">
      {copertina}<div class="sotto-apertura">
        <section class="diretta" id="vivo" aria-labelledby="diretta-titolo">
          <h2 id="diretta-titolo">In onda adesso</h2>
          <a class="tutte" href="/dirette/">Tutte le dirette</a>
          <div class="canali" id="live-hub-grid"><p class="attesa">Controllo chi è in onda…</p></div>
        </section>
        <div><h2><a href="/tornei/">Tutti i tornei in Italia</a></h2><ol id="tornei-italia"><li class="attesa">Carico i tornei…</li></ol></div>
      </div>
    </div></section>

    <section class="italia" id="tornei" aria-labelledby="italia-titolo"><div class="wrap italia-g">
      <div>
        <h2 class="titolo" id="italia-titolo">Tornei di scacchi in Italia</h2>
        <p class="testo"><span id="italia-quanti"></span>Scegli la tua regione: trovi la città, il tempo di gioco e il bando, anche per i prossimi tre mesi.</p>
        <ol id="italia-settimana"></ol>
        <p class="collegamenti"><a href="/tornei/">Tutti i tornei di questa settimana</a></p>
      </div>
      <nav aria-label="Tornei di scacchi regione per regione">
        <ul class="caselle" id="caselle">{caselle_regioni()}</ul>
        <p class="nota" id="caselle-nota" hidden>Nelle caselle: quanti tornei si giocano questa settimana.</p>
      </nav>
    </div></section>

    <section class="notizie" id="notizie" aria-labelledby="notizie-titolo"><div class="wrap notizie-g">
      <div>
        <h2 class="titolo" id="notizie-titolo">Notizie</h2>
        <div class="news-g" id="news-grid" data-max="6"><p class="attesa">Carico le notizie…</p></div>
        <p class="collegamenti"><a href="/notizie/">Tutte le notizie</a></p>
      </div>
      <aside>
        <section class="rete" aria-labelledby="rete-titolo">
          <h2 id="rete-titolo">Appuntamenti in rete</h2>
          <ol id="appuntamenti"><li class="attesa">Carico gli appuntamenti…</li></ol>
        </section>
        <section class="classifica" aria-labelledby="fide-titolo">
          <h2 id="fide-titolo">Classifica FIDE</h2>
          <ol id="fide"><li class="attesa">Carico la classifica…</li></ol>
          <p class="collegamenti"><a href="/classifiche/">Tutte le classifiche</a></p>
        </section>
      </aside>
    </div></section>

    <section class="grandi" aria-labelledby="grandi-titolo"><div class="wrap grandi-g">
      {immagine('torre', 'pezzo', '(max-width: 820px) 200px, 520px', decorativa=True)}
      <div>
        <h2 class="titolo" id="grandi-titolo">I grandi tornei</h2>
        <ol id="grandi">{grandi_tornei()}</ol>
        <p class="collegamenti"><a href="/grandi-tornei/">Tutti i grandi tornei</a><a href="/tornei/">Trova il torneo vicino a te</a></p>
      </div>
    </div></section>

    <section class="imparare" id="imparare" aria-labelledby="problema-titolo"><div class="wrap imparare-g">
      <a class="problema" href="/impara/" aria-label="Problema del giorno: risolvilo"><div class="scacchiera" id="scacchiera" aria-hidden="true"></div></a>
      <div class="imparare-testo">
        <p class="occhiello">Problema del giorno</p>
        <h2 class="titolo" id="problema-titolo">Trova la mossa migliore</h2>
        <p class="testo">Un problema e una lezione nuovi ogni giorno, e i quiz per mettersi alla prova.</p>
        <p class="collegamenti"><a href="/impara/">Risolvi il problema</a></p>
        <div class="imparare-sotto">
          <div class="voci">
            <a class="voce" href="/impara/"><strong id="lezione-titolo">Una lezione nuova ogni giorno</strong><span>Lezione del giorno<span id="lezione-corso"></span></span></a>
            <a class="voce" href="{q['url']}"><strong>{e(q['titolo'])}</strong><span>Ultimo quiz, dieci domande</span></a>
            <a class="voce" href="/partite/"><strong>Partite storiche</strong><span>{n_partite} partite da rivedere mossa per mossa</span></a>
          </div>
          {immagine('pedone', 'pezzo', '330px', decorativa=True)}
        </div>
      </div>
    </div></section>

    <section class="storie" id="storie" aria-labelledby="storie-titolo"><div class="wrap">
      <h2 class="titolo" id="storie-titolo">Le storie di Contromossa</h2>
      <div class="art-g">{articoli}</div>
      <p class="collegamenti"><a href="/articoli/">Tutti gli articoli</a><a href="/giocatori/">I grandi giocatori</a></p>
    </div></section>

    <section class="ascolta" aria-labelledby="podcast-titolo"><div class="wrap">
      <div class="ascolta-g">
        <div>
          <h2 class="titolo" id="podcast-titolo">Podcast</h2>
          <p class="data">Ultimo episodio{(', ' + e(p0['durata'])) if p0['durata'] else ''}</p>
          <h3><a href="{p0['url']}">{e(p0['titolo'])}</a></h3>
          <p class="testo">{e(G.corto(p0['testo'], 160))}</p>
          <audio controls preload="none" src="{p0['audio']}"></audio>
        </div>
        <div>
          <ul class="episodi">{episodi}</ul>
          <p class="collegamenti"><a href="/podcast/">Tutti gli episodi</a><a href="{SPOTIFY_SHOW}" target="_blank" rel="noopener">Ascolta su Spotify</a></p>
        </div>
      </div>
      <h2 class="titolo minore" id="video-titolo">Video</h2>
      <div class="vid-g" id="video-nostri"><p class="attesa">Carico i video… <a href="{YOUTUBE_NOSTRO}" target="_blank" rel="noopener">Apri il canale YouTube</a></p></div>
    </div></section>
  </main>

{piede_rivista()}
{scripts}</body>
</html>
'''
    with open(os.path.join(RADICE, 'index.html'), 'w', encoding='utf-8', newline='\n') as f:
        f.write(testo)


def genera():
    """Scrive le pagine e restituisce l'elenco (indirizzo, data) di quelle da mettere nella mappa del sito."""
    del NUOVE[:]
    testa_orig = leggi('portale/testa-originale.html')
    ld = re.search(r'  <script type="application/ld\+json">.*?</script>\n', testa_orig, re.S).group(0)
    ld += VECCHI_INDIRIZZI
    scrivi_home(ld)
    scrivi('dirette/', 'dirette', 'Dirette di scacchi: chi è in onda su Twitch e YouTube | Contromossa',
           'Chi gioca e commenta scacchi in diretta adesso su Twitch e YouTube, i tornei trasmessi su Lichess e i creator italiani e internazionali da seguire.',
           [intestazione('dirette', 'Dirette',
                         'Chi è in onda adesso, i tornei trasmessi in diretta e i creator da seguire. Tutto si aggiorna da solo.'),
            blocco_live(), blocco_fissi(), blocco_diretta_mondo(), blocco_creator()], [])
    scrivi('classifiche/', 'classifiche', 'Classifiche di scacchi: FIDE, Chess.com e Lichess | Contromossa',
           'Le classifiche FIDE mondiali e italiane, e quelle online di Chess.com e Lichess, nei ritmi classico, rapid e blitz.',
           [intestazione('classifiche', 'Classifiche',
                         'Le classifiche ufficiali della FIDE e quelle online, lette dai siti originali ogni pochi minuti.'),
            blocco_classifiche()], [])
    scrivi('partite/', 'partite', 'Partite di scacchi storiche: 200.000 partite da rivedere | Contromossa',
           'Un archivio di partite storiche da rivedere mossa per mossa: cerca un giocatore, filtra per avversario, anno o apertura.',
           [intestazione('partite', 'Partite storiche',
                         'Rivedi mossa per mossa le partite dei grandi giocatori, senza uscire dal sito.'),
            blocco_partite()], ['chess', 'partite'])
    scrivi('impara/', 'impara', 'Impara gli scacchi: problema del giorno, lezioni e quiz | Contromossa',
           'Il problema di tattica del giorno, una lezione video al giorno dai canali italiani, quiz e un dossier sulla storia dei computer che giocano a scacchi.',
           [intestazione('impara', 'Tattica e lezioni',
                         'Un problema di tattica ogni giorno, lezioni video scelte a mano e quiz per mettersi alla prova.'),
            blocco_impara()], ['chess', 'partite', 'didattica'])
    scrivi('notizie/', 'notizie', 'Notizie di scacchi e siti utili: le ultime dal mondo | Contromossa',
           'Le ultime notizie dal mondo degli scacchi, prese dalle fonti originali, e i siti più utili per giocare, studiare e seguire i tornei.',
           [intestazione('notizie', 'Notizie',
                         'Le notizie dalle fonti originali e i siti a cui rimandiamo per giocare e studiare.'),
            blocco_notizie(), blocco_risorse()], [])
    return list(NUOVE)


if __name__ == '__main__':
    genera()
    print('(Per avere anche la mappa del sito aggiornata, lancia genera_pagine.py.)')
    print('Pagina iniziale e pagine portale scritte.')
