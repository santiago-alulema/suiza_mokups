# Farmacias Suiza · Prototipo de la tienda en línea

Prototipo navegable de la tienda en línea de Farmacias Suiza. Funciona directo en GitHub Pages, sin servidor ni instalación.

- `index.html` es el inicio de la tienda. Los menús y botones llevan a las demás pantallas.
- El botón **Pantallas** (abajo a la izquierda) permite saltar a cualquier pantalla, incluidas la bienvenida, el login, el chat y la versión de celular.
- Funcionan: el modo oscuro, domicilio o retiro, el buscador con sugerencias, el menú de categorías, los filtros y pestañas, la compra completa (carrito › entrega › facturación › pago › pedido confirmado), el aviso de cookies, el chat con Suizito, la oferta del día, el visor de la revista, las secciones de Mi cuenta y las preguntas frecuentes.
- Cada página trae descripción para buscadores y redes sociales, y datos estructurados (farmacia, producto y migas de pan).
- Los precios, productos y direcciones son de ejemplo.

## Publicar o actualizar en GitHub Pages

1. En el repositorio, borra los archivos anteriores si quieres empezar limpio: `index.html`, `pantallas/`, etc.
2. **Add file › Upload files** y arrastra **todo el contenido** de esta carpeta (los `.html`, los `.js`, `README.md` y la carpeta `assets/`). Toca **Commit changes**.
3. En **Settings › Pages** debe estar: *Deploy from a branch*, rama **main**, carpeta **/ (root)**.
4. En uno o dos minutos se actualiza `https://TU-USUARIO.github.io/NOMBRE-DEL-REPO/`.

## Archivos

| Archivo | Pantalla |
|---|---|
| `index.html` | Inicio |
| `Ciudad.html` | Bienvenida: ciudad y entrega |
| `Login.html` | Ingresar / Crear cuenta |
| `Categorias.html` | Todas las categorías |
| `Categoria.html` | Listado de categoría |
| `Producto.html` | Detalle de producto |
| `Carrito.html` | Carrito |
| `Checkout.html` | Entrega, facturación y pago |
| `Confirmacion.html` | Pedido confirmado |
| `Promociones.html` | Promociones |
| `OfertaDia.html` | Oferta del día |
| `BabyDays.html` | Baby Days |
| `Revista.html` | Revista Mi Ahorro |
| `PlanSuiza.html` | Plan Suiza Contigo |
| `Cuenta.html` | Mi cuenta |
| `Sucursales.html` | Farmacias cercanas |
| `Chatbot.html` | Asistente Suizito |
| `Estados.html` | Estados y mensajes (sin resultados, agotado, errores, pago no aprobado…) |
| `404.html` | Página no encontrada (GitHub la muestra sola cuando un enlace no existe) |
| `Movil.html` | Inicio en el celular |
| `MovilListado.html` | Listado y filtros en el celular |
| `MovilProducto.html` | Producto en el celular |
| `MovilCheckout.html` | Finalizar compra en el celular |

`dc-lite.js` hace funcionar las pantallas y `proto-nav.js` dibuja el botón **Pantallas**, que no forma parte del diseño.

## Privacidad

En una cuenta gratuita, el repositorio de GitHub Pages es público: cualquiera con el enlace puede ver el prototipo. La página pide a los buscadores no indexarla, pero eso no la hace privada.

Cuando la tienda salga a producción hay que quitar la etiqueta `noindex` y completar los datos marcados entre corchetes, como [RAZÓN SOCIAL], [RUC] y [N.º DE REGISTRO SANITARIO].
