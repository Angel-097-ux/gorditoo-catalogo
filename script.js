import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getDatabase, ref, onValue } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";
import { firebaseConfig } from "./firebase-config.js";

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

// --- PRELOADER: SEGURO DE VIDA ---
function quitarLoader() {
    const loader = document.getElementById('preloader');
    if (loader) loader.classList.add('fade-out');
}
window.addEventListener('load', () => setTimeout(quitarLoader, 800));
setTimeout(quitarLoader, 4000); 

// --- ESTRUCTURA ---
const estructuraGorditoo = [
    { nombre: "Victoria" }, { nombre: "Gala" }, { nombre: "Don Valentin" }, 
    { nombre: "Set Otoñal" }, { nombre: "Clasicos" }, { nombre: "Guillerminas" },
    { nombre: "Zapatos Bebas" }, { nombre: "Botinetas Bebas" }, { nombre: "Balerinas Orejitas" },
    { nombre: "Zapatillas" }, { nombre: "Mocasines Nautik" }, { nombre: "Botinetas Bebes" },
    { nombre: "Pequeñas Princesas" }, { nombre: "Esperando por ti" }, { nombre: "Zapatillas Urbanas" },
    { nombre: "Botinetas" }, { nombre: "Botas" }
];

let carrito = [];

// --- GENERAR MENÚ ---
const gridCategorias = document.getElementById('categorias-grid');
if (gridCategorias) {
    estructuraGorditoo.forEach(linea => {
        const btn = document.createElement('button');
        btn.innerText = `Línea ${linea.nombre}`;
        btn.onclick = () => cargarProductos(linea.nombre);
        gridCategorias.appendChild(btn);
    });
}

// --- CARGAR PRODUCTOS ---
function cargarProductos(nombreLinea) {
    document.getElementById('seccion-menu').classList.add('seccion-oculta');
    document.getElementById('seccion-productos').classList.remove('seccion-oculta');
    document.getElementById('titulo-categoria').innerText = `Línea ${nombreLinea}`;
    
    const contenedor = document.getElementById('contenedor-productos');
    contenedor.innerHTML = "<p>Cargando...</p>";

    const dbRef = ref(db, 'productos');
    onValue(dbRef, (snapshot) => {
        const data = snapshot.val();
        contenedor.innerHTML = "";
        for (let id in data) {
            const p = data[id];
            if (p.linea === nombreLinea) {
                let numeracionHTML = p.talles.map(n => 
                    `<button class="talle-btn selected" onclick="toggleTalle(this)">${n}</button>`
                ).join('');

                const precioReal = parseFloat(p.precio) || 0;
                contenedor.innerHTML += `
                    <div class="producto-card">
                        <img src="fotos/OTOÑO-INVIERNO 2026/${p.imagen}" onclick="window.agrandarFoto(this.src, 'Art. ${id}')">
                        <div class="info">
                            <h3>Art. ${id}</h3>
                            <p>${p.descripcion}</p>
                            <p class="precio-card"><strong>$${precioReal.toLocaleString('es-AR')}</strong></p>
                            <div class="talles-selector" id="talles-${id}">${numeracionHTML}</div>
                            <button class="btn-agregar" onclick="window.agregarAlPedido('${id}', '${p.descripcion}', ${precioReal})">Agregar Curva</button>
                        </div>
                    </div>`;
            }
        }
    });
}

// --- FUNCIONES GLOBALES ---
window.toggleTalle = (btn) => btn.classList.toggle('selected');

window.agregarAlPedido = (id, desc, precio) => {
    const selector = document.getElementById(`talles-${id}`);
    const seleccionados = selector.querySelectorAll('.talle-btn.selected');
    if (seleccionados.length === 0) return alert("Seleccioná talles");

    seleccionados.forEach(btn => {
        carrito.push({ id, desc, talle: btn.innerText, precio });
    });
    actualizarCarrito();
};

function actualizarCarrito() {
    const total = carrito.reduce((acc, i) => acc + i.precio, 0);
    document.getElementById('cart-count').innerText = carrito.length;
    document.getElementById('total-precio-footer').innerText = total.toLocaleString('es-AR');
    
    const lista = document.getElementById('cart-items');
    lista.innerHTML = carrito.map((item, idx) => `
        <li>Art. ${item.id} (${item.talle}) - $${item.precio.toLocaleString('es-AR')} 
        <button onclick="window.eliminar(${idx})">❌</button></li>
    `).join('');
}

window.eliminar = (idx) => { carrito.splice(idx, 1); actualizarCarrito(); };

// --- NAVEGACIÓN ---
document.getElementById('btn-volver').onclick = () => {
    document.getElementById('seccion-menu').classList.remove('seccion-oculta');
    document.getElementById('seccion-productos').classList.add('seccion-oculta');
};

const toggleCart = () => document.getElementById('cart-sidebar').classList.toggle('open');
document.getElementById('btn-carrito-header').onclick = toggleCart;
document.getElementById('btn-cerrar-pedido').onclick = toggleCart;

// --- ENVÍO WHATSAPP CORREGIDO ---
document.getElementById('btn-enviar-wa').onclick = () => {
    if (carrito.length === 0) return alert("Tu pedido está vacío");
    
    let totalPedido = carrito.reduce((acc, i) => acc + i.precio, 0);
    
    let msg = "👟 *NUEVO PEDIDO - GORDITOO*\n";
    msg += "--------------------------\n";
    
    carrito.forEach(i => {
        msg += `• Art ${i.id} (Talle ${i.talle}) - $${i.precio.toLocaleString('es-AR')}\n`;
    });
    
    msg += "--------------------------\n";
    msg += `*TOTAL ESTIMADO: $${totalPedido.toLocaleString('es-AR')}*\n\n`;
    msg += "_(Precios sujetos a IVA según corresponda)_";

    window.open(`https://wa.me/5493426112097?text=${encodeURIComponent(msg)}`);
};

// --- MODAL DE FOTOS ---
window.agrandarFoto = (src, titulo) => {
    const modal = document.getElementById("modal-foto");
    const imgModal = document.getElementById("foto-grande");
    const captionText = document.getElementById("caption");
    
    if (modal && imgModal) {
        modal.style.display = "block";
        imgModal.src = src;
        captionText.innerText = titulo;
    }
};

const cerrarModal = () => {
    const modal = document.getElementById("modal-foto");
    if (modal) modal.style.display = "none";
};

document.getElementById('btn-cerrar-modal').onclick = cerrarModal;

window.onclick = (event) => {
    const modal = document.getElementById("modal-foto");
    if (event.target === modal) cerrarModal();
};

document.addEventListener('keydown', (e) => {
    if (e.key === "Escape") cerrarModal();
});

// BUSCADOR
document.getElementById('input-busqueda').oninput = (e) => {
    const t = e.target.value.toLowerCase();
    document.querySelectorAll('.producto-card').forEach(c => {
        c.style.display = c.querySelector('h3').innerText.toLowerCase().includes(t) ? "block" : "none";
    });
};

document.getElementById('btn-continuar').onclick = toggleCart;