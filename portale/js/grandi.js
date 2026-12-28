// I grandi tornei (contenuti/grandi-tornei.json): pagina /grandi-tornei/ ed elenco breve nella pagina iniziale.
// Le date sono scritte nella pagina; qui si calcola ciò che cambia ogni giorno: «In corso», «Tra 19 giorni», che cosa è finito.
(function () {
  var oggi = new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Rome' });

  function stato(el) {
    var dal = el.dataset.dal, al = el.dataset.al;
    if (al < oggi) return { finito: true, testo: 'Finito' };
    if (dal <= oggi) return { ora: true, testo: 'In corso' };
    var g = Math.round((Date.parse(dal + 'T12:00:00Z') - Date.parse(oggi + 'T12:00:00Z')) / 86400000);
    return { testo: g === 1 ? 'Domani' : 'Tra ' + g + ' giorni' };
  }

  // pagina iniziale: i primi quattro non ancora finiti
  function elencoBreve() {
    var visti = 0;
    document.querySelectorAll('#grandi .riga').forEach(function (el) {
      var s = stato(el), q = el.querySelector('.quando');
      el.hidden = !!s.finito || visti >= 4;
      if (!el.hidden) visti++;
      q.textContent = s.testo;
      q.classList.toggle('ora', !!s.ora);
    });
    var box = document.getElementById('grandi');
    if (box && !visti) box.insertAdjacentHTML('beforeend', '<li class="riga riga-nota">Nessun grande torneo in calendario.</li>');
  }

  // pagina /grandi-tornei/: lo stato davanti alla data; quelli finiti passano in cima a «Già giocati»
  function pagina() {
    var arrivo = document.getElementById('in-arrivo'), giocati = document.getElementById('giocati');
    if (!arrivo || !giocati) return;
    var inCorso = [];
    Array.prototype.slice.call(arrivo.children).forEach(function (el) {
      var s = stato(el), q = el.querySelector('.stato');
      if (s.finito) { q.textContent = ''; giocati.insertBefore(el, giocati.firstChild); return; }
      q.textContent = s.testo + ' · ';
      q.parentNode.classList.toggle('in-corso', !!s.ora);
      if (s.ora && el.dataset.diretta) inCorso.push(el);
    });
    if (inCorso.length) dirette(inCorso);
  }

  // per i tornei in corso, il collegamento alle partite su Lichess (se le trasmette)
  async function dirette(righe) {
    try {
      var res = await fetch('/api/broadcasts');
      if (!res.ok) return;
      var items = (await res.json()).items || [];
      righe.forEach(function (el) {
        var nome = el.dataset.diretta.toLowerCase();
        var b = items.filter(function (i) { return !i.finished && String(i.name || '').toLowerCase().indexOf(nome) >= 0 && /^https:\/\/lichess\.org\//.test(i.url || ''); })[0];
        if (!b) return;
        var a = document.createElement('a');
        a.href = b.url; a.target = '_blank'; a.rel = 'noopener noreferrer'; a.textContent = 'Segui le partite';
        var p = el.querySelector('.collegamenti');
        if (!p) { p = document.createElement('p'); p.className = 'collegamenti'; el.appendChild(p); }
        if (p.firstChild) p.insertBefore(document.createTextNode(' · '), p.firstChild);
        p.insertBefore(a, p.firstChild);
      });
    } catch (err) { /* restano gli altri collegamenti */ }
  }

  function avvia() { elencoBreve(); pagina(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', avvia); else avvia();
})();
