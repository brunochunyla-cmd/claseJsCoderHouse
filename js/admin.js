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

const mensaje = document.querySelector("#mensaje");

const cargarProductos = () => JSON.parse(localStorage.getItem("productos"))?.map(({ id, nombre, precio, stock, categoria }) => new Producto(id, nombre, precio, stock, categoria)) ?? productosIniciales

const productos = cargarProductos();

const guardarInStorage = (clave, datos) => localStorage.setItem(clave, JSON.stringify(datos));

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
    Toastify({ text: "producto agregado correctamente", duration: 3000, position: "left", style: { background: "linear-gradient(to right, #00b09b, #96c93d)" } }).showToast()
    formAgregar.reset();
})