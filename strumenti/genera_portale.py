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
import hashlib
import html
import json
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import genera_pagine as G  # noqa: E402
from menu_sito import MENU, SOTTOMENU, sottomenu_html, area_di, classe_area  # noqa: E402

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


def scrivi(percorso, chiave, titolo, descrizione, blocchi, js, dati_ld='', classe_corpo=None, principale='portal-shell'):
    """percorso: '' per la pagina iniziale, altrimenti 'dirette/'."""
    ordine = [x for x in js if x in ('chess', 'partite')] + ['nucleo1', 'nucleo2'] + [x for x in js if x in ('didattica', 'home')]
    scripts = ''.join(f'  <script src="/portale/js/{n}.js?v={versione(f"portale/js/{n}.js")}"></script>\n' for n in ordine)
    sotto = sottomenu_html(chiave)
    sotto = f'    {sotto}\n\n' if sotto and not any('pagina-testa' in b for b in blocchi) else ''
    testo = (testa_html(titolo, descrizione, '/' + percorso, dati_ld)
             + f'<body class="{classe_area(chiave) if classe_corpo is None else classe_corpo}">\n' + testata(chiave) + f'\n  <main class="{principale}">\n' + sotto
             + '\n'.join(blocchi) + '\n  </main>\n\n  ' + piede().lstrip() + '\n'
             + scripts + '</body>\n</html>\n')
    cartella = os.path.join(RADICE, percorso)
    os.makedirs(cartella, exist_ok=True)
    with open(os.path.join(cartella, 'index.html'), 'w', encoding='utf-8') as f:
        f.write(testo)
    if percorso:
        NUOVE.append((SITO + '/' + percorso, G.OGGI))


def intestazione(pagina, titolo, testo):
    area = area_di(pagina)
    nome = next(t for k, t, u, c in MENU if k == area)
    return f'''    <header class="pagina-testa">
      {sottomenu_html(pagina)}
      <span class="area-etichetta">{nome}</span>
      <h1 class="pagina-titolo">{titolo}</h1>
      <p class="pagina-testo">{testo}</p>
    </header>
'''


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
      <p class="data-oggi"><span id="today-label"></span></p>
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


def genera():
    """Scrive le pagine e restituisce l'elenco (indirizzo, data) di quelle da mettere nella mappa del sito."""
    del NUOVE[:]
    testa_orig = leggi('portale/testa-originale.html')
    ld = re.search(r'  <script type="application/ld\+json">.*?</script>\n', testa_orig, re.S).group(0)
    ld += VECCHI_INDIRIZZI
    scrivi('', 'home', 'Scacchi in Italia: tornei, dirette e 200.000 partite | Contromossa',
           'Gli scacchi italiani in un posto solo: streamer in diretta, tornei della settimana, classifiche FIDE, 200.000 partite storiche, quiz e podcast.',
           home_blocchi(), ['home'], ld, classe_corpo='home', principale='portal-shell home-shell')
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
