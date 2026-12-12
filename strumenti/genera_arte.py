"""Genera le illustrazioni del sito (arte/*.svg): pezzi degli scacchi grandi su scacchiera in prospettiva."""
import os
RAD = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'arte')

PEZZI = {
 'pedone': '<circle cx="50" cy="34" r="15"/><path d="M40 50 H60 L57 60 Q72 74 76 112 L82 118 V130 H18 V118 L24 112 Q28 74 43 60 Z"/>',
 'torre': '<path d="M22 14 H36 V28 H44 V14 H56 V28 H64 V14 H78 V44 L68 52 V100 L80 112 V130 H20 V112 L32 100 V52 L22 44 Z"/>',
 'regina': '<path d="M18 130 V114 L30 104 L38 62 L16 38 L36 50 L42 26 L50 48 L58 26 L64 50 L84 38 L62 62 L70 104 L82 114 V130 Z"/><circle cx="16" cy="34" r="6"/><circle cx="42" cy="21" r="6"/><circle cx="58" cy="21" r="6"/><circle cx="84" cy="34" r="6"/><circle cx="50" cy="14" r="6"/>',
 're': '<path d="M18 130 V114 L30 104 Q32 72 42 58 Q26 52 26 38 Q28 24 50 30 Q72 24 74 38 Q74 52 58 58 Q68 72 70 104 L82 114 V130 Z"/><rect x="45" y="2" width="10" height="30" rx="2"/><rect x="36" y="11" width="28" height="9" rx="2"/>',
 'cavallo': '<path d="M22 130 V114 Q24 96 34 82 Q42 66 32 60 L16 68 Q10 58 22 44 L42 20 L48 6 L56 20 Q82 28 84 68 Q86 100 80 114 V130 Z"/>',
 'alfiere': '<path d="M50 6 Q64 18 62 34 Q60 44 56 50 H66 V60 H56 Q70 76 72 104 L82 114 V130 H18 V114 L28 104 Q30 76 44 60 H34 V50 H44 Q40 44 38 34 Q36 18 50 6 Z"/>',
}

def pezzo(nome, x, y, s, col, vetro):
    """pezzo con sfumatura e bordo luminoso; (x,y)=base al centro"""
    return (f'<g transform="translate({x - 50*s:.1f},{y - 130*s:.1f}) scale({s})" fill="url(#{vetro})" stroke="{col}" stroke-width="1.6" stroke-opacity=".9">'
            f'{PEZZI[nome]}</g>')

def scacchiera(w, y0, h, col):
    """pavimento a scacchi in prospettiva (trapezio), caselle alternate leggere"""
    out = []
    n = 14; righe = 6
    # prospettiva: a y0 la larghezza e' w*1.0, in basso allarga
    for r in range(righe):
        t0 = r / righe; t1 = (r + 1) / righe
        ya = y0 + h * (t0 ** 1.6); yb = y0 + h * (t1 ** 1.6)
        sa = 0.55 + 0.9 * t0; sb = 0.55 + 0.9 * t1
        for c in range(n):
            if (r + c) % 2: continue
            xa0 = w/2 + (c - n/2) * (w/n) * sa; xa1 = w/2 + (c + 1 - n/2) * (w/n) * sa
            xb0 = w/2 + (c - n/2) * (w/n) * sb; xb1 = w/2 + (c + 1 - n/2) * (w/n) * sb
            out.append(f'<polygon points="{xa0:.0f},{ya:.0f} {xa1:.0f},{ya:.0f} {xb1:.0f},{yb:.0f} {xb0:.0f},{yb:.0f}" fill="{col}" fill-opacity=".13"/>')
    return ''.join(out)

def scena(nome, col, chiaro, gruppo, extra=''):
    W, H = 1400, 520
    pezzi = ''.join(pezzo(n, x, y, s, col, 'vetro') for n, x, y, s in gruppo)
    svg = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" preserveAspectRatio="xMaxYMid slice">
<defs>
<radialGradient id="luce" cx="72%" cy="45%" r="55%"><stop offset="0" stop-color="{col}" stop-opacity=".42"/><stop offset=".55" stop-color="{col}" stop-opacity=".1"/><stop offset="1" stop-color="{col}" stop-opacity="0"/></radialGradient>
<linearGradient id="vetro" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{chiaro}" stop-opacity=".95"/><stop offset=".55" stop-color="{col}" stop-opacity=".55"/><stop offset="1" stop-color="#0b1222" stop-opacity=".95"/></linearGradient>
<linearGradient id="dissolve" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".3" stop-color="#fff" stop-opacity="1"/></linearGradient>
<mask id="m"><rect width="{W}" height="{H}" fill="url(#dissolve)"/></mask>
<filter id="alone" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="9"/></filter>
</defs>
<g mask="url(#m)">
<rect width="{W}" height="{H}" fill="url(#luce)"/>
{scacchiera(W, 300, 230, col)}
{extra}
<g filter="url(#alone)" opacity=".5">{pezzi}</g>
{pezzi}
</g>
</svg>'''
    open(os.path.join(RAD, nome + '.svg'), 'w', encoding='utf-8').write(svg)

def linee_cavallo(col):
    # le due direzioni di una forchetta di cavallo: tratteggi a "L" verso due bersagli
    return (f'<g fill="none" stroke="{col}" stroke-width="3" stroke-dasharray="3 9" stroke-linecap="round" opacity=".85">'
            '<path d="M980 300 L980 220 L1060 220"/><path d="M980 300 L980 220 L900 220"/></g>'
            f'<g fill="{col}"><circle cx="1060" cy="220" r="9"/><circle cx="900" cy="220" r="9"/></g>')

os.makedirs(RAD, exist_ok=True)
scena('home', '#e0b25a', '#fff1c9', [('pedone',760,450,1.0),('alfiere',850,430,1.5),('cavallo',1000,440,2.2),('regina',1165,440,2.4),('re',1310,432,2.2)])
scena('vivo', '#ee7b66', '#ffd9d0', [('torre',900,440,2.4),('pedone',1040,450,1.2),('pedone',1130,448,1.2),('pedone',1220,446,1.2)])
scena('imparare', '#7cc4e8', '#e0f4ff', [('cavallo',1040,440,3.0),('pedone',840,455,1.1),('pedone',1240,455,1.1)], linee_cavallo('#7cc4e8'))
scena('notizie', '#dfaa5b', '#ffefc6', [('re',1000,440,2.8),('regina',1190,440,2.8)])
print('illustrazioni create')
