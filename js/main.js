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
                mostrarToast(resultado.msg, 1500, "linear-gradient(to right, #00b09b, #96c93d)");
            } else {
                mostrarToast(resultado.msg, 1500, "linear-gradient(to right, #f50606, #520f0f)");
            }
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

const cargarProductos = () => JSON.parse(localStorage.getItem("productos"))?.map(({ id, nombre, precio, stock, categoria }) => new Producto(id, nombre, precio, stock, categoria)) ?? [];

const productos = cargarProductos()

const guardarInStorage = (clave, datos) => localStorage.setItem(clave, JSON.stringify(datos));

const cargarCarrito = (clave) => JSON.parse(localStorage.getItem(clave)) ?? []


let carrito = cargarCarrito("carrito")


const cargarCatalogo = (lista) => { cardsProductos(lista, contenedorProductos) };

inputBusqueda.addEventListener("keyup", actualizarCatalogo)
selectCategoria.addEventListener("change", actualizarCatalogo);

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
            mostrarToast(`se elimino ${item.nombre} del carrito`, 1500, "linear-gradient(to right, #f50606, #520f0f)");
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
                mostrarToast(venta.msg, 1500, "linear-gradient(to right, #00b09b, #96c93d)");
                guardarInStorage("carrito", carrito);
                guardarInStorage("productos", productos);
                renderCarrito(carrito, contenedorCarrito, totalCompra, descuento);
                actualizarCatalogo();
            } else {
                mostrarToast(venta.msg, 1500, "linear-gradient(to right, #f50606, #520f0f)");
            }
        })
        btnRestar.addEventListener("click", () => {
            const bajar = buscarPorId(productos, item.id);
            if (item.cantidad > 1) {
                const quitar = bajar.vender(-1);
                item.cantidad = item.cantidad - 1;
                mostrarToast(`se quito 1 unidad de ${item.nombre} del carrito`, 1000, "linear-gradient(to right, #f50606, #520f0f)");
                guardarInStorage("carrito", carrito);
                guardarInStorage("productos", productos);
                renderCarrito(carrito, contenedorCarrito, totalCompra, descuento);
                actualizarCatalogo();
            } else {
                mostrarToast("no se pueden quitar mas unidades, si desea eliminar el producto del carrito haga click en la X", 1500, "linear-gradient(to right, #ff6b1a, #ff8a45)");
            }
        })

    });
    const total = calcularTotal(carrito)
    const totalFinal = aplicarDescuento(total, descuento);
    totalElemento.textContent = `total: $${totalFinal}`;
}

const estado = document.getElementById('estado');

const inputCupon = document.querySelector("#cupon");
const btnCupon = document.querySelector("#btn-cupon");

btnCupon.addEventListener("click", () => {
    esCuponValido(cupones, inputCupon.value) ? descuento = 10 : descuento = 0;
    descuento > 0 ? mostrarToast("cupon aplicado : 10% de descuento", 1000, "linear-gradient(to right, #00b09b, #96c93d)") : mostrarToast("cupon invalido!", 1500, "linear-gradient(to right, #f50606, #520f0f)")


    renderCarrito(carrito, contenedorCarrito, totalCompra, descuento);
})

renderCarrito(carrito, contenedorCarrito, totalCompra, descuento)



const obtenerProductos = async () => {
    const respuesta = await fetch("./json/data.json");
    if (!respuesta.ok) {
        throw new Error("Error al obtener productos");
    }
    const produ = await respuesta.json();
    return produ.map(({ id, nombre, precio, stock, categoria }) => new Producto(id, nombre, precio, stock, categoria));

}

const mostrarToast = (texto, duracion, color) => {
    Toastify({ text: texto, duration: duracion, position: "left", style: { background: color } }).showToast()
}
const mostrarProductos = async () => {
    try {
        estado.textContent = "cargando productos..."
        const productosTraidos = await obtenerProductos();
        if (productos.length === 0) {
            productosTraidos.forEach(producto => productos.push(producto));
            guardarInStorage("productos", productos);
        }
        cargarCatalogo(productos);
        mostrarToast("catalogo cargado correctamente", 3000, "linear-gradient(to right, #00b09b, #96c93d)")
    } catch {

        mostrarToast("error al cargar el catalogo", 3000, "linear-gradient(to right, #f50606, #520f0f)")

    } finally {
        estado.textContent = "";
    };
}
mostrarProductos()

