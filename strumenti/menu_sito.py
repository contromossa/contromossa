"""Il menu del sito: tre aree, uguali in tutte le pagine.

  Dal vivo          (corallo)  chi è in onda, tornei, classifiche
  Imparare          (azzurro)  problema e lezione del giorno, quiz, partite storiche
  Notizie e storie  (oro)      notizie, podcast, articoli, schede dei giocatori

Ogni area ha un colore, usato da menu, titoli e schede: così il colore dice dove si è.
Sotto ogni voce ci sono delle schede (il «sottomenu») per passare da una pagina all'altra della stessa area.

Se si cambia qualcosa qui, vanno rilanciati i generatori (python3 strumenti/genera_pagine.py)
e va cambiata a mano la testata in functions/tornei/index.js, che è scritta in JavaScript.
"""

# (chiave, testo del menu, indirizzo, classe di colore)
MENU = [
    ('vivo', 'Dal vivo', '/dirette/', 'area-vivo'),
    ('imparare', 'Imparare', '/impara/', 'area-imparare'),
    ('notizie', 'Notizie e storie', '/notizie/', 'area-notizie'),
]

# chiave dell'area -> schede (testo, indirizzo, chiave della pagina)
SOTTOMENU = {
    'vivo': [('Dirette', '/dirette/', 'dirette'),
             ('Tornei', '/tornei/', 'tornei'),
             ('Grandi tornei', '/grandi-tornei/', 'grandi-tornei'),
             ('Classifiche', '/classifiche/', 'classifiche')],
    'imparare': [('Tattica e lezioni', '/impara/', 'impara'),
                 ('Quiz', '/quiz/', 'quiz'),
                 ('Partite storiche', '/partite/', 'partite')],
    'notizie': [('Notizie', '/notizie/', 'notizie'),
                ('Podcast', '/podcast/', 'podcast'),
                ('Articoli', '/articoli/', 'articoli'),
                ('Giocatori', '/giocatori/', 'giocatori')],
}

# pagina -> area a cui appartiene (la pagina iniziale e la 404 non ne hanno)
AREA_DI_PAGINA = {
    'dirette': 'vivo', 'tornei': 'vivo', 'grandi-tornei': 'vivo', 'classifiche': 'vivo',
    'impara': 'imparare', 'quiz': 'imparare', 'partite': 'imparare',
    'notizie': 'notizie', 'podcast': 'notizie', 'articoli': 'notizie', 'giocatori': 'notizie',
}


def area_di(pagina):
    return AREA_DI_PAGINA.get(pagina, '')


def classe_area(pagina):
    """Classe di colore da mettere sul <body>: area-vivo, area-imparare, area-notizie (o vuota)."""
    a = area_di(pagina)
    return f'area-{a}' if a else ''


def sottomenu_html(pagina, classe='sottomenu'):
    """Le schede sotto la testata, se l'area le ha. Vuoto altrimenti."""
    schede = SOTTOMENU.get(area_di(pagina))
    if not schede:
        return ''
    link = ''.join(
        f'<a href="{u}"' + (' class="attiva" aria-current="page"' if k == pagina else '') + f'>{t}</a>'
        for t, u, k in schede)
    return f'<nav class="{classe}" aria-label="In questa area">{link}</nav>'
