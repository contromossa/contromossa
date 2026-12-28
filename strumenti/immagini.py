"""Le immagini del sito: pezzi degli scacchi e oggetti disegnati al computer per Contromossa (cartella immagini/).

Ogni immagine ha due misure: <nome>.webp (grande) e <nome>-p.webp (per il telefono e per le miniature).
Un articolo sceglie la sua con la riga «immagine: nome» in testa al file .md; se manca, si usa ALTRIMENTI.
"""
import os

RADICE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ALTRIMENTI = 'alfiere'

# nome -> (larghezza, altezza, larghezza della misura piccola, che cosa si vede)
IMMAGINI = {
    're': (1280, 1800, 480, 'Un re nero degli scacchi, in legno laccato'),
    'donna': (900, 1530, 360, 'Una donna nera degli scacchi, in legno laccato'),
    'torre': (1000, 1300, 420, 'Una torre nera degli scacchi, in legno laccato'),
    'alfiere': (1000, 1400, 420, 'Un alfiere nero degli scacchi, in legno laccato'),
    'pedone': (800, 1000, 400, 'Un pedone nero degli scacchi, in legno laccato'),
    'donna-sdraiata': (1800, 936, 720, 'Una donna nera degli scacchi, rovesciata sul fianco'),
    'orologio': (1600, 1040, 720, 'Un orologio digitale da scacchi: 3:02 da una parte, 3:00 dall\'altra'),
    'due-re': (1800, 1137, 720, 'Un re bianco in piedi accanto a un re nero rovesciato'),
    'torre-e-alfiere': (1400, 1240, 640, 'Una torre e un alfiere bianchi, l\'uno accanto all\'altra'),
    'torre-assediata': (1500, 1200, 640, 'Una torre bianca fra la donna nera e il re nero, come nella partita di Hastings del 1895'),
    'pedone-a-molla': (1300, 1200, 640, 'Un pedone nero con una chiavetta di ottone, come un giocattolo a molla'),
}
ALTE = {'re', 'donna', 'torre', 'alfiere', 'pedone'}  # pezzi in piedi: si mettono di lato; le altre sotto il titolo


def immagine(nome, classe='', misure='100vw', subito=False, decorativa=False):
    """Il codice di un'immagine. subito: è la prima cosa che si vede, quindi si carica per prima."""
    if nome not in IMMAGINI:
        raise SystemExit(f'ERRORE: immagine sconosciuta «{nome}» (l\'elenco è in strumenti/immagini.py)')
    w, h, p, testo = IMMAGINI[nome]
    for f in (f'{nome}.webp', f'{nome}-p.webp'):
        if not os.path.exists(os.path.join(RADICE, 'immagini', f)):
            raise SystemExit(f'ERRORE: manca il file immagini/{f}')
    alt = '' if decorativa else testo.replace('"', '&quot;')
    return (f'<img{f" class={chr(34)}{classe}{chr(34)}" if classe else ""} src="/immagini/{nome}.webp" '
            f'srcset="/immagini/{nome}-p.webp {p}w, /immagini/{nome}.webp {w}w" sizes="{misure}" width="{w}" height="{h}" alt="{alt}"'
            + (' fetchpriority="high"' if subito else ' loading="lazy" decoding="async"') + '>')


def forma(nome):
    return 'alta' if nome in ALTE else 'larga'
