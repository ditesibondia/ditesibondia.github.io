(function () {
  var out = document.getElementById('resultats');
  if (!out) return;

  var input = document.querySelector('input[name="q"]');
  var norm = function (s) {
    return (s || '').toString().toLowerCase()
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  };

  var data = [];
  var inicial = new URLSearchParams(location.search).get('q') || '';
  if (input) input.value = inicial;

  function missatge(text) {
    var p = document.createElement('p');
    p.className = 'ajuda';
    p.textContent = text;
    out.innerHTML = '';
    out.appendChild(p);
  }

  function pinta(q) {
    var qn = norm(q.trim());
    if (!qn) {
      missatge('Escriu una paraula per començar: una paraula de la dita, un lloc o una data.');
      return;
    }
    var res = data.filter(function (e) {
      return norm([e.q, e.e, e.l, e.dt, e.d].join(' ')).indexOf(qn) !== -1;
    });
    if (!res.length) {
      missatge('Cap dita amb «' + q.trim() + '». Prova amb una paraula sola.');
      return;
    }
    out.innerHTML = '';
    var cap = document.createElement('p');
    cap.className = 'ajuda';
    cap.textContent = res.length + (res.length === 1 ? ' resultat' : ' resultats');
    out.appendChild(cap);

    res.forEach(function (e) {
      var a = document.createElement('a');
      a.className = 'resultat';
      a.href = e.u;

      var data = document.createElement('span');
      data.className = 'sub';
      data.textContent = (e.t === 'mati' ? '☀️ Bon dia · ' : '🌙 Bona nit · ') + e.dt;

      var dita = document.createElement('span');
      dita.className = 'resultat-dita';
      dita.textContent = '«' + e.q + '»';

      var exp = document.createElement('span');
      exp.className = 'resultat-exp';
      exp.textContent = e.e;

      a.appendChild(data);
      a.appendChild(dita);
      a.appendChild(exp);
      out.appendChild(a);
    });
  }

  fetch('/data/cerca.json')
    .then(function (r) { return r.json(); })
    .then(function (d) {
      data = d || [];
      pinta(inicial);
      if (!input) return;

      // El formulari envia pel seu compte (intro o la lupa del teclat): no el frenem.
      // Mentre s'escriu, els resultats es van actualitzant igualment.
      input.addEventListener('input', function () { pinta(input.value); });

      // Els exemples omplen el camp i busquen de seguida.
      document.querySelectorAll('.exemple').forEach(function (b) {
        b.addEventListener('click', function () {
          input.value = b.getAttribute('data-q') || b.textContent;
          history.replaceState(null, '', '/cercar/?q=' + encodeURIComponent(input.value));
          pinta(input.value);
          input.focus();
        });
      });

      // El cursor sempre al camp: si s'arriba amb una cerca feta, al final del text.
      input.focus();
      if (inicial) {
        try { input.setSelectionRange(inicial.length, inicial.length); } catch (err) {}
      }
    })
    .catch(function () { missatge('El cercador no ha pogut carregar les dades.'); });
})();
