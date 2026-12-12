"""Il menu del sito: un elenco solo, usato da tutte le pagine.

Il menu ha sei voci, uguali ovunque. Alcune voci hanno un sottomenu (le «schede» sotto la testata),
che serve a passare da una pagina all'altra della stessa voce.

Se si cambia qualcosa qui, vanno rilanciati i generatori (python3 strumenti/genera_pagine.py)
e va cambiata a mano la testata in functions/tornei/index.js, che è scritta in JavaScript.
"""

# (chiave, testo del menu, indirizzo)
MENU = [
    ('dirette', 'Dirette', '/dirette/'),
    ('tornei', 'Tornei', '/tornei/'),
    ('giocatori', 'Giocatori', '/giocatori/'),
    ('impara', 'Impara', '/impara/'),
    ('contenuti', 'Podcast e articoli', '/podcast/'),
    ('risorse', 'Risorse', '/risorse/'),
]

# chiave della voce -> schede (testo, indirizzo, chiave della pagina)
SOTTOMENU = {
    'giocatori': [('Giocatori', '/giocatori/', 'giocatori'),
                  ('Classifiche', '/classifiche/', 'classifiche'),
                  ('Partite storiche', '/partite/', 'partite')],
    'impara': [('Tattica e lezioni', '/impara/', 'impara'),
               ('Quiz', '/quiz/', 'quiz')],
    'contenuti': [('Podcast', '/podcast/', 'podcast'),
                  ('Articoli', '/articoli/', 'articoli')],
}

# pagina -> voce di menu a cui appartiene (le pagine che non sono nell'elenco non evidenziano nulla)
VOCE_DI_PAGINA = {
    'dirette': 'dirette', 'tornei': 'tornei',
    'giocatori': 'giocatori', 'classifiche': 'giocatori', 'partite': 'giocatori',
    'impara': 'impara', 'quiz': 'impara',
    'podcast': 'contenuti', 'articoli': 'contenuti',
    'risorse': 'risorse',
}


def voce_attiva(pagina):
    return VOCE_DI_PAGINA.get(pagina, '')


def sottomenu_html(pagina, classe='sottomenu'):
    """Le schede sotto la testata, se la voce di menu ne ha. Vuoto altrimenti."""
    voce = voce_attiva(pagina)
    schede = SOTTOMENU.get(voce)
    if not schede:
        return ''
    link = ''.join(
        f'<a href="{u}"' + (' class="attiva" aria-current="page"' if k == pagina else '') + f'>{t}</a>'
        for t, u, k in schede)
    return f'<nav class="{classe}" aria-label="In questa sezione">{link}</nav>'
