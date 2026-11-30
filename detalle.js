const urlParams = new URLSearchParams(window.location.search);
const idProducto = urlParams.get("id");

const nroTelefono = "5491128574431";

function mostrarProductoNoEncontrado() {
    const contenedor = document.querySelector(".detalle-container");
    if (!contenedor) return;

    contenedor.innerHTML = `
        <div class="info-texto" style="text-align: center; width: 100%; padding: 40px 20px;">
            <h1>Producto no encontrado</h1>
            <p style="color: #6e6e73; margin-top: 10px;">
                El equipo que estás buscando no existe o ya no está disponible.
            </p>
            <a href="catalogo.html" class="btn-comprar">Volver al catálogo</a>
        </div>
    `;
}

if (!idProducto) {
    mostrarProductoNoEncontrado();
} else {
    fetch("productos.json")
        .then((response) => {
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`);
            }
            return response.json();
        })
        .then((productos) => {
            const producto = productos.find((p) => p.id === idProducto);

            if (!producto) {
                mostrarProductoNoEncontrado();
                return;
            }

            const precioFormateado =
                typeof producto.precio === "number"
                    ? `USD ${producto.precio.toLocaleString("en-US")}`
                    : `$${producto.precio}`;

            document.title = `${producto.nombre} | Applecheck`;
            document.getElementById("nombre-producto").innerText = producto.nombre;
            document.getElementById("precio-producto").innerText = precioFormateado;

            const fotoEl = document.getElementById("foto-producto");
            fotoEl.src = producto.imagen;
            fotoEl.alt = producto.nombre;

            document.getElementById("bateria").innerText = producto.salud_bateria;
            document.getElementById("capacidad").innerText = producto.capacidad;
            document.getElementById("estado").innerText = producto.estado;
            document.getElementById("detalles-tecnicos").innerText = producto.detalles;

            const mensaje = `Hola! Me interesa el ${producto.nombre} (${producto.capacidad}) de color ${producto.color} que vi en Applecheck.`;
            const btnWhatsapp = document.getElementById("btn-whatsapp");
            btnWhatsapp.href = `https://wa.me/${nroTelefono}?text=${encodeURIComponent(mensaje)}`;
            btnWhatsapp.target = "_blank";
            btnWhatsapp.rel = "noopener noreferrer";
        })
        .catch((error) => {
            console.error("Error cargando el JSON:", error);
            mostrarProductoNoEncontrado();
        });
}