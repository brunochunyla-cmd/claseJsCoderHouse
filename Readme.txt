CODERSPORT
==========

Simulador interactivo de una tienda de artículos deportivos, desarrollado en JavaScript como Pre-Entrega 6: Interactuando con Funciones de Orden Superior.

El usuario interactúa con el simulador mediante prompt y los resultados se muestran en la consola del navegador (console.log).


QUE HACE
--------
- Permite comprar productos indicando la cantidad, con control de stock.
- Calcula el subtotal de cada compra y el total acumulado.
- Aplica un cupón de descuento del 10%.
- Busca un producto por nombre (sin importar mayúsculas, minúsculas o espacios de más).
- Filtra productos por categoría.
- Muestra una lista de precios de todo el catálogo.


ESTRUCTURA DE DATOS
-------------------
Los productos son instancias de la clase Producto, guardadas en el array "productos". Cada objeto tiene 4 propiedades:

- producto:  nombre del producto
- stock:     unidades disponibles
- precio:    precio por unidad
- categoria: categoría (calzado, indumentaria, accesorio, medias)

La clase también incluye el método vender(cantidad), que valida la cantidad ingresada y descuenta el stock.


FUNCIONES DE ORDEN SUPERIOR UTILIZADAS
--------------------------------------
- find:   en buscarProducto(). Busca un producto puntual por su nombre.
- filter: en filtroCategoria(). Se queda con los productos de la categoría que elige el usuario.
- map:    en listaPrecios(). Transforma el array de productos en una lista de textos con nombre y precio.


MENU DE OPCIONES
----------------
1 a 5: Comprar Zapatillas, Remeras, Pelotas, Shorts o Medias
6:     Ingresar un cupón
7:     Ver checklist de productos con sus categorías
8:     Buscar un producto
9:     Filtrar por categoría
10:    Ver lista de precios
0:     Finalizar la compra




TECNOLOGÍAS
-----------
- HTML5
- JavaScript


ESTRUCTURA DEL REPOSITORIO
--------------------------
index.html
script.js
README.txt


ESTUDIANTE
-----
Bruno Diaz - Proyecto del curso de JavaScript.

PD
-----
Ya no se me ocurren cases para agregarle 😅.