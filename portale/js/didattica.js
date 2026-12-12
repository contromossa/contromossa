  // ======================================================================
  // DIDATTICA: problema del giorno, lezioni dei canali italiani, contenuti nostri
  // ======================================================================
  (function () {
    var TEMI = {
      mateIn1: 'Matto in 1', mateIn2: 'Matto in 2', mateIn3: 'Matto in 3', mateIn4: 'Matto in 4', mateIn5: 'Matto in 5 o più', mate: 'Matto',
      fork: 'Forchetta', pin: 'Inchiodatura', skewer: 'Infilata', sacrifice: 'Sacrificio', discoveredAttack: 'Attacco di scoperta',
      doubleCheck: 'Scacco doppio', deflection: 'Deviazione', attraction: 'Adescamento', clearance: 'Sgombero', interference: 'Interferenza',
      intermezzo: 'Mossa intermedia', hangingPiece: 'Pezzo indifeso', trappedPiece: 'Pezzo intrappolato', backRankMate: 'Matto sulla traversa',
      smotheredMate: 'Matto affogato', kingsideAttack: 'Attacco sull\'ala di Re', queensideAttack: 'Attacco sull\'ala di Donna',
      promotion: 'Promozione', underPromotion: 'Sottopromozione', enPassant: 'Presa en passant', castling: 'Arrocco', zugzwang: 'Zugzwang',
      quietMove: 'Mossa silenziosa', defensiveMove: 'Mossa difensiva', xRayAttack: 'Attacco ai raggi X', exposedKing: 'Re esposto',
      capturingDefender: 'Eliminazione del difensore', advancedPawn: 'Pedone avanzato', opening: 'Apertura', middlegame: 'Mediogioco',
      endgame: 'Finale', rookEndgame: 'Finale di Torri', pawnEndgame: 'Finale di pedoni', queenEndgame: 'Finale di Donne',
      bishopEndgame: 'Finale di Alfieri', knightEndgame: 'Finale di Cavalli', crushing: 'Vantaggio decisivo', advantage: 'Vantaggio',
      equality: 'Verso la patta', short: 'Breve', long: 'Lungo', veryLong: 'Molto lungo', oneMove: 'Una mossa', master: 'Partita di maestri'
    };
    function $(id) { return document.getElementById(id); }
    function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

    // ------------------------------------------------ problema del giorno
    var pz = { chess: null, fen: '', sol: [], step: 0, color: 'w', sel: null, hint: null, last: null, startLast: null, done: false, busy: false };

    function sqName(col, rank) { return 'abcdefgh'[col] + (rank + 1); }

    function drawPuzzle() {
      var el = $('pz-board'); if (!el || !pz.chess) return;
      var board = pz.chess.board(), flip = pz.color === 'b', P = window.CM_PIECES || {}, html = '';
      for (var r = 0; r < 8; r++) for (var c = 0; c < 8; c++) {
        var row = flip ? 7 - r : r, col = flip ? 7 - c : c, cell = board[row][col], rank = 7 - row, name = sqName(col, rank);
        var cls = 'gv-sq ' + ((row + col) % 2 === 0 ? 'gv-l' : 'gv-d');
        if (pz.last && (name === pz.last[0] || name === pz.last[1])) cls += ' gv-hl';
        if (name === pz.sel) cls += ' pz-sel';
        if (name === pz.hint) cls += ' pz-hint';
        var coord = (c === 0 ? '<span class="gv-rank">' + (rank + 1) + '</span>' : '') + (r === 7 ? '<span class="gv-file">' + 'abcdefgh'[col] + '</span>' : '');
        var piece = cell ? '<img alt="" draggable="false" src="' + P[cell.color + cell.type] + '">' : '';
        html += '<div class="' + cls + '" data-sq="' + name + '">' + coord + piece + '</div>';
      }
      el.innerHTML = html;
    }
    function say(text, kind) { var m = $('pz-msg'); m.textContent = text; m.className = 'pz-msg' + (kind ? ' ' + kind : ''); }
    function toMove() { return pz.chess.turn() === 'w' ? 'al Bianco' : 'al Nero'; }

    function playUci(uci) {
      var mv = pz.chess.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] || 'q' });
      pz.last = [mv.from, mv.to];
      return mv;
    }
    function replyThenContinue() {
      if (pz.step >= pz.sol.length) { finish('Esatto! Problema risolto.'); return; }
      pz.busy = true;
      setTimeout(function () {
        playUci(pz.sol[pz.step]); pz.step++; pz.busy = false; drawPuzzle();
        if (pz.step >= pz.sol.length) finish('Esatto! Problema risolto.');
        else say('Bene! Continua: tocca di nuovo ' + toMove() + '.', 'ok');
      }, 500);
    }
    function finish(text) { pz.done = true; pz.sel = null; pz.hint = null; drawPuzzle(); say(text, 'ok'); }

    function onSquare(name) {
      if (!pz.chess || pz.done || pz.busy) return;
      var piece = pz.chess.get(name);
      if (pz.sel && pz.sel !== name) {
        var legal = pz.chess.moves({ square: pz.sel, verbose: true }).filter(function (m) { return m.to === name; });
        if (legal.length) {
          var expected = pz.sol[pz.step] || '';
          var uci = pz.sel + name;
          var promo = legal[0].promotion ? (expected.slice(0, 4) === uci && expected[4] ? expected[4] : 'q') : '';
          uci += promo;
          pz.sel = null; pz.hint = null;
          if (uci === expected) {
            playUci(uci); pz.step++; drawPuzzle(); say('Giusto!', 'ok'); replyThenContinue();
          } else {
            // anche un altro matto vale come soluzione
            var mv = pz.chess.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: promo || 'q' });
            if (pz.chess.isCheckmate()) { pz.last = [mv.from, mv.to]; finish('Scacco matto! Problema risolto.'); return; }
            pz.chess.undo(); drawPuzzle(); say('Non è la mossa giusta. Riprova.', 'ko');
          }
          return;
        }
      }
      if (piece && piece.color === pz.chess.turn()) { pz.sel = name; drawPuzzle(); }
      else { pz.sel = null; drawPuzzle(); }
    }

    function resetPuzzle() {
      if (!pz.fen) return;
      pz.chess.load(pz.fen); pz.step = 0; pz.sel = null; pz.hint = null; pz.done = false; pz.busy = false; pz.last = pz.startLast;
      drawPuzzle(); say('Tocca ' + toMove() + '. Clicca un tuo pezzo e poi la casa di arrivo.');
    }
    function showSolution() {
      if (!pz.chess || pz.busy) return;
      if (pz.done) resetPuzzle();
      pz.busy = true; pz.sel = null; pz.hint = null;
      (function next() {
        if (pz.step >= pz.sol.length) { pz.busy = false; pz.done = true; drawPuzzle(); say('Questa è la soluzione. Premi «Ricomincia» per riprovare.', 'ok'); return; }
        playUci(pz.sol[pz.step]); pz.step++; drawPuzzle(); setTimeout(next, 700);
      })();
    }

    function setupPuzzle(p) {
      if (!window.Chess || !p || !p.sol && !p.soluzione) throw new Error('dati mancanti');
      var c = new window.Chess();
      var moves = String(p.pgn || '').replace(/\{[^}]*\}/g, ' ').replace(/\d+\.(\.\.)?/g, ' ').split(/\s+/).filter(function (t) { return t && !/^(1-0|0-1|1\/2-1\/2|\*)$/.test(t); });
      var last = null;
      moves.forEach(function (m) { var mv = c.move(m); last = [mv.from, mv.to]; });
      var sol = p.soluzione || [];
      var ok = function () { try { var t = new window.Chess(c.fen()); t.move({ from: sol[0].slice(0, 2), to: sol[0].slice(2, 4), promotion: sol[0][4] || 'q' }); return true; } catch (e) { return false; } };
      if (!ok()) { c.undo(); last = null; if (!ok()) throw new Error('soluzione non valida'); }
      pz.chess = c; pz.fen = c.fen(); pz.sol = sol; pz.color = c.turn(); pz.startLast = last;
      var temi = (p.temi || []).map(function (t) { return TEMI[t]; }).filter(Boolean).slice(0, 4);
      $('pz-title').textContent = 'Muove ' + (pz.color === 'w' ? 'il Bianco' : 'il Nero');
      $('pz-info').textContent = 'Difficoltà ' + p.rating + (temi.length ? ' · ' + temi.join(' · ') : '');
      resetPuzzle();
    }

    // ------------------------------------------------ video
    function fmtData(iso) { try { return new Date(iso).toLocaleDateString('it-IT', { day: 'numeric', month: 'short', year: 'numeric' }); } catch (e) { return ''; } }
    function videoCards(list) {
      return list.map(function (v) {
        return '<button type="button" class="dd-video" data-v="' + esc(v.id) + '" data-t="' + esc(v.titolo) + '" data-vert="' + (v.durata && v.durata <= 180 ? 1 : 0) + '">' +
          '<img loading="lazy" alt="" src="' + esc(v.immagine) + '"><strong>' + esc(v.titolo) + '</strong><span>' + esc(v.canale) + ' · ' + fmtData(v.data) + '</span></button>';
      }).join('');
    }
    // Percorsi di studio: playlist scelte a mano (elenco in netlify/functions/didattica.js)
    function pathCards(list) {
      return list.map(function (p) {
        var img = p.immagine ? '<img loading="lazy" alt="" src="' + esc(p.immagine) + '">' : '<span class="dd-noimg"></span>';
        var info = (p.video ? p.video + ' video' : '') + (p.video && p.livello ? ' · ' : '') + (p.livello ? esc(p.livello) : '');
        return '<button type="button" class="dd-video dd-path" data-p="' + esc(p.id) + '" data-t="' + esc(p.titolo + ' · ' + p.autore) + '">' + img +
          '<strong><a href="/podcast/' + esc(String(p.file).split("/").pop().replace(/\.[a-z0-9]+$/i, "")) + '/" style="color: inherit;">' + esc(p.titolo) + '</a></strong>' +
          '<span><i class="dd-lang">' + esc(p.lingua) + '</i>' + esc(p.autore) + (info ? ' · ' + info : '') + '</span></button>';
      }).join('');
    }
    // Lezione del giorno e archivio: la scelta del giorno la fa il server (netlify/functions/didattica.js)
    function dailyCard(l) {
      var corsoUrl = 'https://www.youtube.com/playlist?list=' + encodeURIComponent(l.corso.id);
      return '<button type="button" class="dd-play" data-v="' + esc(l.id) + '" data-t="' + esc(l.titolo) + '" aria-label="Guarda: ' + esc(l.titolo) + '"><img alt="" src="' + esc(l.immagine) + '"></button>' +
        '<div class="dd-daily-text"><span class="coord-label">Oggi · ' + fmtData(l.data) + '</span>' +
        '<h4>' + esc(l.titolo) + '</h4>' +
        '<span class="deck-brass" style="margin:0;"><i class="dd-lang">' + esc(l.corso.lingua) + '</i>' + esc(l.corso.autore) + ' · ' + esc(l.corso.titolo) + ' · lezione ' + l.numero + ' di ' + l.totale + '</span>' +
        '<div class="dd-daily-actions"><button type="button" class="btn btn-sky btn-sm dd-go" data-v="' + esc(l.id) + '" data-t="' + esc(l.titolo) + '">Guarda la lezione</button>' +
        '<a class="btn btn-secondary btn-sm" href="' + corsoUrl + '" target="_blank" rel="noopener noreferrer">Vai al corso completo</a></div></div>';
    }
    function archiveCards(list) {
      return list.map(function (l) {
        return '<button type="button" class="dd-video" data-v="' + esc(l.id) + '" data-t="' + esc(l.titolo) + '">' +
          '<img loading="lazy" alt="" src="' + esc(l.immagine) + '"><strong>' + esc(l.titolo) + '</strong>' +
          '<span><i class="dd-lang">' + esc(l.corso.lingua) + '</i>' + esc(l.corso.autore) + ' · lez. ' + l.numero + ' · ' + fmtData(l.data) + '</span></button>';
      }).join('');
    }
    function openPlaylist(id, title) {
      $('dd-modal-title').textContent = title;
      var pl = $('dd-player'); pl.className = 'dd-player';
      pl.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/videoseries?list=' + encodeURIComponent(id) + '&autoplay=1&rel=0" title="' + esc(title) + '" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>';
      $('dd-modal-link').href = 'https://www.youtube.com/playlist?list=' + encodeURIComponent(id);
      $('dd-modal-note').hidden = false;
      $('dd-modal').hidden = false; $('dd-modal-close').focus();
    }
    function openVideo(id, title, vert) {
      $('dd-modal-note').hidden = true;
      $('dd-modal-title').textContent = title;
      var pl = $('dd-player'); pl.className = 'dd-player' + (vert ? ' verticale' : '');
      pl.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(id) + '?autoplay=1&rel=0" title="' + esc(title) + '" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>';
      $('dd-modal').hidden = false; $('dd-modal-close').focus();
    }
    function closeVideo() { $('dd-modal').hidden = true; $('dd-player').innerHTML = ''; }

    function loadPodcasts() {
      if (!$('dd-podcasts')) return;
      fetch('contenuti/podcast.json').then(function (r) { return r.json(); }).then(function (list) {
        $('dd-podcasts').innerHTML = list.map(function (p) {
          return '<div class="dd-podcast"><span class="coord-label">Podcast · ' + esc(p.durata) + '</span><strong>' + esc(p.titolo) + '</strong>' +
            (p.descrizione ? '<span class="deck-brass" style="margin:0;font-size:.85rem;">' + esc(p.descrizione) + '</span>' : '') +
            '<audio controls preload="none" src="' + esc(p.file) + '"></audio></div>';
        }).join('');
      }).catch(function () { $('dd-podcasts').hidden = true; });
    }

    function init() {
      if (!$('pz-board')) return;
      $('pz-board').addEventListener('click', function (e) { var sq = e.target.closest('[data-sq]'); if (sq) onSquare(sq.getAttribute('data-sq')); });
      $('pz-reset').addEventListener('click', resetPuzzle);
      $('pz-solve').addEventListener('click', showSolution);
      $('pz-hint').addEventListener('click', function () {
        if (!pz.chess || pz.done || pz.busy) return;
        pz.hint = (pz.sol[pz.step] || '').slice(0, 2); drawPuzzle(); say('Il pezzo da muovere è evidenziato in verde.');
      });
      document.addEventListener('click', function (e) {
        var pl = e.target.closest('.dd-play, .dd-go'); if (pl) { openVideo(pl.getAttribute('data-v'), pl.getAttribute('data-t'), false); return; }
        var v = e.target.closest('.dd-video'); if (v && v.getAttribute('data-p')) { openPlaylist(v.getAttribute('data-p'), v.getAttribute('data-t')); return; }
        if (v) { openVideo(v.getAttribute('data-v'), v.getAttribute('data-t'), v.getAttribute('data-vert') === '1'); return; }
        if (e.target.id === 'dd-modal') closeVideo();
      });
      $('dd-modal-close').addEventListener('click', closeVideo);
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !$('dd-modal').hidden) closeVideo(); });
      fetch('/api/didattica').then(function (r) { return r.json(); }).then(function (d) {
        try { setupPuzzle(d.problema); }
        catch (e) {
          $('pz-info').innerHTML = 'Il problema di oggi non è disponibile. <a href="https://lichess.org/training/daily" target="_blank" rel="noopener noreferrer">Aprilo su Lichess</a>.';
          ['pz-hint', 'pz-solve', 'pz-reset'].forEach(function (id) { $(id).hidden = true; });
        }
        $('dd-lessons').innerHTML = (d.lezioni && d.lezioni.length) ? videoCards(d.lezioni) : '<p class="deck-brass">Le lezioni e i video non sono disponibili in questo momento.</p>';
        if (d.lezioneDelGiorno) $('dd-daily').innerHTML = dailyCard(d.lezioneDelGiorno);
        if (d.archivio && d.archivio.length) { $('dd-archive').innerHTML = archiveCards(d.archivio); $('dd-archive-wrap').hidden = false; }
        if (d.percorsi && d.percorsi.length) {
          $('dd-paths').innerHTML = pathCards(d.percorsi); $('dd-paths-count').textContent = d.percorsi.length;
          if (!d.lezioneDelGiorno) $('dd-all-paths').open = true; // se la lezione del giorno manca, i corsi restano comunque a portata di mano
        } else { $('dd-all-paths').hidden = true; if (!d.lezioneDelGiorno) $('dd-paths').closest('.dd-paths-block').hidden = true; }
        if (d.nostri && d.nostri.length) { $('dd-ours').innerHTML = videoCards(d.nostri); $('dd-ours-wrap').hidden = false; }
      }).catch(function () {
        $('dd-lessons').innerHTML = '<p class="deck-brass">Le lezioni e i video non sono disponibili in questo momento.</p>';
        $('dd-paths').closest('.dd-paths-block').hidden = true;
        $('pz-info').textContent = 'Il problema di oggi non è disponibile.';
      });
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
  })();
