CODERSPORT
==========

Este es mi proyecto de la pre-entrega de DOM y eventos del curso de JavaScript. Es una tienda de articulos deportivos que armé de cero.

La versión anterior funcionaba con prompt y console.log. Esta vez la reescribí entera para que todo se vea y se maneje desde la página, sin recargar.


QUE SE PUEDE HACER
------------------
- Ver el catálogo de productos (se dibuja solo a partir de un array).
- Buscar productos escribiendo en el buscador. Se va filtrando mientras escribís.
- Filtrar por categoría con el selector.
- Agregar productos al carrito. Si no hay stock, avisa.
- Ver el carrito con el subtotal de cada producto y el total.
- Aplicar un cupón de descuento del 10%. Para probarlo: coder
- Agregar un producto nuevo al catálogo desde el formulario.
- Cada acción muestra un mensaje en pantalla (producto agregado, sin stock, cupón válido o inválido).


COMO ESTA ARMADO
----------------
Los productos son objetos creados con la clase Producto y guardados en un array. Cada uno tiene:
id, nombre, precio, stock y categoria.

La clase tiene un método vender(cantidad) que revisa que la cantidad sea válida y que alcance el stock. Devuelve un objeto con ok (true o false) y un mensaje para mostrar en pantalla.

Las funciones que calculan y buscan reciben todo por parámetro y devuelven un resultado, sin usar variables de afuera. Esto lo corregí porque en la entrega anterior la profe me marcó que no era buena práctica.

- filtrarProductos: usa filter para buscar por nombre y categoría.
- buscarPorId: usa find para encontrar un producto por su id.
- calcularTotal: usa reduce para sumar el total del carrito.
- aplicarDescuento: calcula el total con el descuento.
- esCuponValido: revisa si el cupón existe.

Después hay dos funciones que dibujan en pantalla con innerHTML: cardsProductos (el catálogo) y renderCarrito (el carrito y el total).


EVENTOS QUE USE
---------------
- keyup en el buscador: filtra mientras se escribe.
- change en el selector de categoría: filtra por categoría.
- click en el catálogo: agrega el producto al carrito. Lo puse en el contenedor y no en cada botón porque las cards se vuelven a dibujar todo el tiempo.
- submit en el formulario: agrega un producto nuevo (con preventDefault para que no se recargue la página).
- click en el botón del cupón: aplica el descuento.


ARCHIVOS
--------
index.html
css/styles.css
js/main.js
README.txt


COMO USARLO
-----------
Descargar el repo, abrir index.html en el navegador y listo.


TECNOLOGIAS
-----------
HTML, CSS, JavaScript y una animacion de AOS.

Mensaje para el profesor: profe quite el metodo matches del simulador como se solicito, el programa sigue funcionando con normalidad, pero hay un problema
que no se como resolver; al hacer click en el boton de comprar producto, se suma al carrito sin problema, pero si hago click en cualquier parte del producto
siempre y cuando no sea en el boton, me tira un error de consola main.js:86 Uncaught TypeError: evento.target is not a function
    at HTMLDivElement.<anonymous> (main.js:86:16)
﻿
no afecta el funcionamiento del simulador, pero me gustaria saber que me recomendarian para solucionarlo.
quedo atento a su devolución!

Hecho por Bruno Diaz 