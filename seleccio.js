(function () {
  var el = document.getElementById('calendari-dades');
  var selMes = document.getElementById('sel-mes');
  var selDia = document.getElementById('sel-dia');
  if (!el || !selMes || !selDia) return;

  var dades = JSON.parse(el.textContent);
  var parts = (document.body.getAttribute('data-dia') || '').split('-');
  var anyActual = parseInt(parts[0], 10);
  var mesActual = parseInt(parts[1], 10);
  var diaActual = parseInt(parts[2], 10);

  function mesDe(mes) {
    for (var i = 0; i < dades.mesos.length; i++) {
      if (dades.mesos[i].mes === mes) return dades.mesos[i];
    }
    return null;
  }

  dades.mesos.forEach(function (m) {
    var o = document.createElement('option');
    o.value = m.mes;
    o.textContent = m.nom;
    if (m.mes === mesActual) o.selected = true;
    selMes.appendChild(o);
  });

  function ompleDies(mes, tria) {
    var m = mesDe(mes);
    selDia.innerHTML = '';
    if (!m) return;
    m.dies.forEach(function (d) {
      var o = document.createElement('option');
      o.value = d;
      o.textContent = d;
      if (d === tria) o.selected = true;
      selDia.appendChild(o);
    });
  }

  ompleDies(mesActual, diaActual);

  function ves(any, mes, dia) {
    var mm = (mes < 10 ? '0' : '') + mes;
    var dd = (dia < 10 ? '0' : '') + dia;
    location.href = '/' + any + '-' + mm + '-' + dd + '/';
  }

  selMes.addEventListener('change', function () {
    var mes = parseInt(selMes.value, 10);
    var m = mesDe(mes);
    if (!m) return;
    var tria = mes === mesActual ? diaActual : m.dies[m.dies.length - 1];
    ompleDies(mes, tria);
    ves(m.any, mes, tria);
  });

  selDia.addEventListener('change', function () {
    var m = mesDe(mesActual);
    ves(m ? m.any : anyActual, mesActual, parseInt(selDia.value, 10));
  });
})();
