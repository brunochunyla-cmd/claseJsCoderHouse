class Producto {
    constructor(id, nombre, precio, stock, categoria) {
        this.id = id;
        this.nombre = nombre;
        this.precio = precio;
        this.stock = stock;
        this.categoria = categoria;
    }
    vender(cantidad) {
        if (!Number.isInteger(cantidad) || cantidad <= 0) {
            return { ok: false, msg: `La cantidad debe ser un número entero positivo` };
        }
        if (cantidad > this.stock) {
            return { ok: false, msg: `no hay suficiente stock` };
        }
        this.stock = this.stock - cantidad;
        return { ok: true, msg: `Se agregaron ${cantidad} unidades de ${this.nombre} al carrito` };
    }
}

const productos = [
    new Producto(1, "zapatilla", 100, 10, "calzado"),
    new Producto(2, "remera", 50, 20, "indumentaria"),
    new Producto(3, "short", 30, 15, "indumentaria"),
    new Producto(4, "medias", 20, 25, "media"),
    new Producto(5, "pelota", 15, 33, "accesorio")
]
const filtrarProductos = (lista, texto, categoria) => {
    return lista.filter(producto => producto.nombre.toLowerCase().includes(texto.toLowerCase()) && (categoria === "todas" || producto.categoria === categoria))
}

const buscarPorId = (lista, id) => {
    return lista.find(producto => producto.id === id);
}

const calcularTotal = (carrito) => {
    return carrito.reduce((total, producto) => total + producto.precio * producto.cantidad, 0)
}
const aplicarDescuento = (total, porcentaje) => {
    return total - (total * porcentaje / 100);
}

const cupones = ["coder", "pipzas", "caballedo", "pefeto"];
let descuento = 0;

const esCuponValido = (lista, codigo) => {
    return lista.includes(codigo.trim().toLowerCase());
}



const contenedorProductos = document.querySelector("#productos");

const cardsProductos = (lista, contenedor) => {
    contenedor.innerHTML = "";
    for (const producto of lista) {
        let card = document.createElement("div");
        card.className = "card";
        card.innerHTML = `
        <article class="card-product">
        <h3>${producto.nombre}</h3>
        <p> precio: $${producto.precio}</p>
        <p> stock: ${producto.stock}</p>
        <p> categoria: ${producto.categoria}</p>
        <button data-id=${producto.id} class="btn-agregar">Agregar al carrito</button>
        </article>`
        contenedor.appendChild(card);
    }
}

cardsProductos(productos, contenedorProductos);

const inputBusqueda = document.querySelector("#input-busqueda");
const selectCategoria = document.querySelector("#categoria-filtro");

const actualizarCatalogo = () => {
    const textoBusqueda = inputBusqueda.value;
    const categoria = selectCategoria.value;
    const productosFiltrados = filtrarProductos(productos, textoBusqueda, categoria);
    cardsProductos(productosFiltrados, contenedorProductos);
}

const carrito = [];

inputBusqueda.addEventListener("keyup", actualizarCatalogo)
selectCategoria.addEventListener("change", actualizarCatalogo);

const mensaje = document.querySelector("#mensaje");

contenedorProductos.addEventListener("click", (evento) => {
    if (evento.target.matches(".btn-agregar")) {
        const id = Number(evento.target.dataset.id);
        const producto = buscarPorId(productos, id);
        const resultado = producto.vender(1);
        if (resultado.ok) {
            agregarAlCarrito(carrito, producto, 1);
            renderCarrito(carrito, contenedorCarrito, totalCompra, descuento);
        }
        mensaje.textContent = resultado.msg;
        actualizarCatalogo();
    }
})

const agregarAlCarrito = (carrito, producto, cantidad) => {
    const existente = carrito.find(item => item.id === producto.id)
    if (existente) {
        existente.cantidad = existente.cantidad + cantidad
    } else {
        carrito.push({ id: producto.id, nombre: producto.nombre, precio: producto.precio, cantidad: cantidad })
    }
}

const contenedorCarrito = document.querySelector("#items");
const totalCompra = document.querySelector(".total-compra");



const renderCarrito = (carrito, contenedor, totalElemento, descuento) => {
    contenedor.innerHTML = "";
    for (const item of carrito) {
        const linea = document.createElement("p");
        linea.textContent = `${item.nombre} x ${item.cantidad} = $${item.precio * item.cantidad}`;
        contenedor.appendChild(linea)
    }
    const total = calcularTotal(carrito)
    const totalFinal = aplicarDescuento(total, descuento);
    totalElemento.textContent = `total: $${totalFinal}`;
}

const formAgregar = document.querySelector("#form-agregar");
const inputNombre = document.querySelector("#input-nombre");
const inputPrecio = document.querySelector("#input-precio");
const inputStock = document.querySelector("#input-stock");
const selectNuevaCategoria = document.querySelector("#s-categoria");

formAgregar.addEventListener("submit", (evento) => {
    evento.preventDefault();
    const nuevoId = productos.length + 1;
    const nuevo = new Producto(nuevoId, inputNombre.value, Number(inputPrecio.value), Number(inputStock.value), selectNuevaCategoria.value)

    productos.push(nuevo);
    mensaje.textContent = `se agregó ${nuevo.nombre} al catalogo`;
    formAgregar.reset();
    actualizarCatalogo();
})

const inputCupon = document.querySelector("#cupon");
const btnCupon = document.querySelector("#btn-cupon");

btnCupon.addEventListener("click", () => {
    if (esCuponValido(cupones, inputCupon.value)) {
        descuento = 10;
        mensaje.textContent = "cupon aplicado : 10% de descuento";
    } else {
        mensaje.textContent = "cupon invalido!!!"
    }
    renderCarrito(carrito, contenedorCarrito, totalCompra, descuento);
})
