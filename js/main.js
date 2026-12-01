class Producto {
    constructor(id, nombre, precio, stock, categoria) {
        this.id = id;
        this.nombre = nombre;
        this.precio = precio;
        this.stock = stock;
        this.categoria = categoria;
    }
    vender(cantidad) {
        if (cantidad > this.stock) {
            return { ok: false, msg: `no hay suficiente stock` };
        }
        this.stock = this.stock - cantidad;
        return { ok: true, msg: `Se agregaron ${cantidad} unidades de ${this.nombre} al carrito` };
    }
}

const productosIniciales = [
    new Producto(1, "zapatilla", 100, 10, "calzado"),
    new Producto(2, "remera", 50, 20, "indumentaria"),
    new Producto(3, "short", 30, 15, "indumentaria"),
    new Producto(4, "medias", 20, 25, "media"),
    new Producto(5, "pelota", 15, 33, "accesorio")
]

const filtrarProductos = (lista, texto, categoria) => lista.filter(producto => producto.nombre.toLowerCase().includes(texto.toLowerCase()) && (categoria === "todas" || producto.categoria === categoria))


const buscarPorId = (lista, id) => lista.find(producto => producto.id === id);


const calcularTotal = (carrito) => carrito.reduce((total, producto) => total + producto.precio * producto.cantidad, 0)

const aplicarDescuento = (total, porcentaje) => total - (total * porcentaje / 100);


const cupones = ["coder", "pipzas", "caballedo", "pefeto"];
let descuento = 0;

setTimeout(() => {
    const cpn = document.getElementById("cpn-timeout")
    const indice = Math.floor(Math.random() * cupones.length);
    cpn.innerHTML = `
        <p>cupon de descuento solo para vos!😉</p>
        <p>"${cupones[indice]}"</p> `;
}, 3000);

const esCuponValido = (lista, codigo) => lista.includes(codigo.trim().toLowerCase());


const contenedorProductos = document.querySelector("#productos");

const cardsProductos = (lista, contenedor) => {
    contenedor.innerHTML = "";
    lista.forEach(producto => {
        let card = document.createElement("div");
        card.id = ("card" + producto.id);
        card.innerHTML = `
        <article id="card-product${producto.id}">
        <h3>${producto.nombre}</h3>
        <p> precio: $${producto.precio}</p>
        <p> stock: ${producto.stock}</p>
        <p> categoria: ${producto.categoria}</p>
        <button id="${producto.id}">Agregar al carrito</button>
        </article>`
        contenedor.appendChild(card);
        const btnAgregar = document.getElementById(producto.id)
        btnAgregar.addEventListener("click", () => {

            const resultado = producto.vender(1);
            if (resultado.ok) {
                agregarAlCarrito(carrito, producto, 1);
                guardarInStorage("carrito", carrito)
                guardarInStorage("productos", productos)
                renderCarrito(carrito, contenedorCarrito, totalCompra, descuento);
            }
            mensaje.textContent = resultado.msg;
            actualizarCatalogo();
        }
        )
    })
}




const inputBusqueda = document.querySelector("#input-busqueda");
const selectCategoria = document.querySelector("#categoria-filtro");

const actualizarCatalogo = () => {
    const textoBusqueda = inputBusqueda.value;
    const categoria = selectCategoria.value;
    const productosFiltrados = filtrarProductos(productos, textoBusqueda, categoria);
    cardsProductos(productosFiltrados, contenedorProductos);
}

const cargarProductos = () => JSON.parse(localStorage.getItem("productos"))?.map(({ id, nombre, precio, stock, categoria }) => new Producto(id, nombre, precio, stock, categoria)) ?? productosIniciales

const productos = cargarProductos()

const guardarInStorage = (clave, datos) => localStorage.setItem(clave, JSON.stringify(datos));

const cargarCarrito = (clave) => JSON.parse(localStorage.getItem(clave)) ?? []


let carrito = cargarCarrito("carrito")


const cargarCatalogo = (lista) => { cardsProductos(lista, contenedorProductos) };

inputBusqueda.addEventListener("keyup", actualizarCatalogo)
selectCategoria.addEventListener("change", actualizarCatalogo);

const mensaje = document.querySelector("#mensaje");


const agregarAlCarrito = (carrito, producto, cantidad) => {
    const existente = carrito.find(item => item.id === producto.id)
    if (existente) {
        existente.cantidad = existente.cantidad + cantidad
    } else {
        carrito.push({ id: producto.id, nombre: producto.nombre, precio: producto.precio, cantidad: cantidad })
    }
}

const contenedorCarrito = document.querySelector("#items");
const totalCompra = document.querySelector("#total-compra");



const renderCarrito = (cart, contenedor, totalElemento, descuento) => {
    contenedor.innerHTML = "";
    cart.forEach(item => {
        const linea = document.createElement("article");
        linea.innerHTML = `
        <p>${item.nombre} = $${item.precio * item.cantidad}</p>
        <div id="botones-${item.id}">
        <button id="sumar-${item.id}">+</button>
        <p>${item.cantidad}</p>
        <button id="restar-${item.id}">-</button>
        </div>
        <button id="eliminar-${item.id}">✕</button>`
        contenedor.appendChild(linea);
        const eliminar = document.getElementById(`eliminar-${item.id}`)
        eliminar.addEventListener("click", () => {
            let posicion = carrito.findIndex(elemento => elemento.id === item.id);
            let stockProducto = buscarPorId(productos, item.id);
            stockProducto.stock = stockProducto.stock + item.cantidad;
            mensaje.textContent = `se elimino ${item.nombre} del carrito`;
            carrito.splice(posicion, 1);
            guardarInStorage("carrito", carrito);
            guardarInStorage("productos", productos);
            renderCarrito(carrito, contenedorCarrito, totalCompra, descuento)
            actualizarCatalogo();
        })
        const btnSumar = document.getElementById(`sumar-${item.id}`);
        const btnRestar = document.getElementById(`restar-${item.id}`);

        btnSumar.addEventListener("click", () => {
            const subir = buscarPorId(productos, item.id);
            const venta = subir.vender(1);
            if (venta.ok) {
                item.cantidad = item.cantidad + 1;
                mensaje.textContent = venta.msg;
                guardarInStorage("carrito", carrito);
                guardarInStorage("productos", productos);
                renderCarrito(carrito, contenedorCarrito, totalCompra, descuento);
                actualizarCatalogo();
            } else {
                mensaje.textContent = venta.msg;
            }
        })
        btnRestar.addEventListener("click", () => {
            const bajar = buscarPorId(productos, item.id);
            if (item.cantidad > 1) {
                const quitar = bajar.vender(-1);
                item.cantidad = item.cantidad - 1;
                mensaje.textContent = "se quito 1 unidad del carrito";
                guardarInStorage("carrito", carrito);
                guardarInStorage("productos", productos);
                renderCarrito(carrito, contenedorCarrito, totalCompra, descuento);
                actualizarCatalogo();
            } else {
                mensaje.textContent = "no se pueden quitar mas unidades, si desea eliminar el producto del carrito haga click en la X";
            }
        })

    });
    const total = calcularTotal(carrito)
    const totalFinal = aplicarDescuento(total, descuento);
    totalElemento.textContent = `total: $${totalFinal}`;
}



// aca se quito el listener que agregaba productos al catalogo, ya que se encuentra en el archivo admin.js

const estado = document.getElementById('estado');

const inputCupon = document.querySelector("#cupon");
const btnCupon = document.querySelector("#btn-cupon");

btnCupon.addEventListener("click", () => {
    esCuponValido(cupones, inputCupon.value) ? descuento = 10 : descuento = 0;
    descuento > 0 ? mensaje.textContent = "cupon aplicado : 10% de descuento" : mensaje.textContent = "cupon invalido!!!"

    renderCarrito(carrito, contenedorCarrito, totalCompra, descuento);
})

renderCarrito(carrito, contenedorCarrito, totalCompra, descuento)



const obtenerProductos = () => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve(productos);
            if (productos.length === 0) {
                reject(new Error("Error al recibir datos!"))
            }
        }, 2000);
    });
};

const mostrarProductos = async () => {
    try {
        mensaje.textContent = "cargando productos..."
        const produ = await obtenerProductos();
        cargarCatalogo(produ);
        mensaje.textContent = `Se cargaron ${produ.length} productos!`
    } catch {
        mensaje.textContent = "Error al cargar catalogo!"
    } finally {
        estado.textContent = "carga finalizada"
    }
};

mostrarProductos()
