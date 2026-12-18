/* Farmacias Suiza · prototipo. Botón flotante para saltar entre pantallas (no forma parte del diseño). */
(function () {
  var pages = [
    ['Entrada', [['index.html', 'Inicio'], ['Ciudad.html', 'Bienvenida: ciudad y entrega'], ['Login.html', 'Ingresar / Crear cuenta']]],
    ['Comprar', [['Categorias.html', 'Todas las categorías'], ['Categoria.html', 'Listado de categoría'], ['Producto.html', 'Detalle de producto'], ['Carrito.html', 'Carrito'], ['Checkout.html', 'Entrega, factura y pago'], ['Confirmacion.html', 'Pedido confirmado']]],
    ['Ahorrar', [['Promociones.html', 'Promociones'], ['OfertaDia.html', 'Oferta del día'], ['BabyDays.html', 'Baby Days'], ['Revista.html', 'Revista Mi Ahorro']]],
    ['Cuenta y ayuda', [['Cuenta.html', 'Mi cuenta'], ['PlanSuiza.html', 'Plan Suiza Contigo'], ['Sucursales.html', 'Farmacias cercanas'], ['Chatbot.html', 'Asistente Suizito'], ['Estados.html', 'Estados y mensajes'], ['404.html', 'Página no encontrada']]],
    ['Celular', [['Movil.html', 'Inicio en el celular'], ['MovilListado.html', 'Listado y filtros'], ['MovilProducto.html', 'Producto'], ['MovilCheckout.html', 'Finalizar compra']]]
  ];
  var here = location.pathname.split('/').pop() || 'index.html';
  var css = document.createElement('style');
  css.textContent =
    '.pz-btn{position:fixed;left:18px;bottom:18px;z-index:9999;display:flex;align-items:center;gap:8px;height:46px;padding:0 16px;border-radius:999px;border:2px solid #fff;background:#1C2241;color:#fff;font:700 14px Asap,system-ui,sans-serif;cursor:pointer;box-shadow:0 10px 30px rgba(28,34,65,.35)}' +
    '.pz-panel{position:fixed;left:18px;bottom:76px;z-index:9999;width:300px;max-height:70vh;overflow:auto;background:#fff;color:#1C2241;border-radius:20px;box-shadow:0 20px 60px rgba(28,34,65,.35);padding:14px;font:15px Asap,system-ui,sans-serif}' +
    '.pz-panel[hidden]{display:none}' +
    '.pz-panel h2{margin:4px 8px 6px;font-size:16px}' +
    '.pz-panel p{margin:0 8px 8px;font-size:12.5px;color:#5B5F73}' +
    '.pz-panel h3{margin:12px 8px 4px;font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:#AD191C}' +
    '.pz-panel a{display:block;padding:9px 10px;border-radius:10px;text-decoration:none;color:#1C2241;font-weight:600}' +
    '.pz-panel a:hover{background:#F4F3F3}.pz-panel a[aria-current="page"]{background:#FDECEC;color:#E52E30}';
  document.head.appendChild(css);
  var btn = document.createElement('button');
  btn.className = 'pz-btn'; btn.type = 'button';
  btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-controls', 'pz-panel');
  btn.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/></svg>Pantallas';
  var panel = document.createElement('nav');
  panel.className = 'pz-panel'; panel.id = 'pz-panel'; panel.hidden = true;
  panel.setAttribute('aria-label', 'Pantallas del prototipo');
  var html = '<h2>Prototipo Farmacias Suiza</h2><p>Los precios y datos son de ejemplo.</p>';
  pages.forEach(function (g) {
    html += '<h3>' + g[0] + '</h3>';
    g[1].forEach(function (p) { html += '<a href="' + p[0] + '"' + (p[0] === here ? ' aria-current="page"' : '') + '>' + p[1] + '</a>'; });
  });
  panel.innerHTML = html;
  btn.addEventListener('click', function () { panel.hidden = !panel.hidden; btn.setAttribute('aria-expanded', String(!panel.hidden)); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { panel.hidden = true; btn.setAttribute('aria-expanded', 'false'); } });
  document.addEventListener('click', function (e) { if (!panel.hidden && !panel.contains(e.target) && !btn.contains(e.target)) { panel.hidden = true; btn.setAttribute('aria-expanded', 'false'); } });
  document.body.appendChild(panel);
  document.body.appendChild(btn);
})();
