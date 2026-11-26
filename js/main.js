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


cardsProductos(productos, contenedorProductos);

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
        <p>${item.nombre} x ${item.cantidad} = $${item.precio * item.cantidad}</p>
        <button id="eliminar-${item.id}">✕</button>`
        contenedor.appendChild(linea);
        const eliminar = document.getElementById(`eliminar-${item.id}`)
        eliminar.addEventListener("click", () => {
            let posicion = carrito.findIndex(elemento => elemento.id === item.id);
            carrito.splice(posicion, 1);
            guardarInStorage("carrito", carrito);
            renderCarrito(carrito, contenedorCarrito, totalCompra, descuento)
        })

    });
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
    guardarInStorage("productos", productos)
    mensaje.textContent = `se agregó ${nuevo.nombre} al catalogo`;
    formAgregar.reset();
    actualizarCatalogo();
})

const inputCupon = document.querySelector("#cupon");
const btnCupon = document.querySelector("#btn-cupon");

btnCupon.addEventListener("click", () => {
    esCuponValido(cupones, inputCupon.value) ? descuento = 10 : descuento = 0;
    descuento > 0 ? mensaje.textContent = "cupon aplicado : 10% de descuento" : mensaje.textContent = "cupon invalido!!!"

    renderCarrito(carrito, contenedorCarrito, totalCompra, descuento);
})

renderCarrito(carrito, contenedorCarrito, totalCompra, descuento)

