
// Referencias al DOM
const productsGrid = document.getElementById('products-grid');
const searchInput = document.getElementById('search-input');
const categoryFilter = document.getElementById('category-filter');
const cartCountElement = document.getElementById('cart-count');

// Estado del Carrito (se inicializa leyendo localStorage si existe)
let carrito = JSON.parse(localStorage.getItem('cart_hipertech')) || [];

// --- FUNCIONES DEL CATÁLOGO ---

// Renderizar productos dinámicamente
function mostrarProductos(listaProductos) {
    if (!productsGrid) return; // Evita errores si no estamos en index.html
    
    productsGrid.innerHTML = '';
    
    if (listaProductos.length === 0) {
        productsGrid.innerHTML = '<p>No se encontraron productos de computación que coincidan.</p>';
        return;
    }

    listaProductos.forEach(producto => {
        // PASO 4: cada tarjeta va dentro de su propia columna del grid de
        // Bootstrap (1 col en móvil, 2 en tablet, 3 en escritorio).
        const columna = document.createElement('div');
        columna.classList.add('col-12', 'col-md-6', 'col-lg-4');

        const card = document.createElement('article');
        card.classList.add('product-card', 'h-100'); // h-100 = tarjetas parejas en altura

        // PASO 5 (rediseño): la imagen usa srcset + sizes para que el propio
        // navegador descargue la versión de 480px en un celular y la de
        // 800px (o más) en una laptop/PC, en vez de servir siempre el
        // archivo más pesado a todos los dispositivos por igual.
        const srcsetAttr = producto.imagenSrcset
            ? `srcset="${producto.imagenSrcset}" sizes="(max-width: 767px) 100vw, (max-width: 991px) 50vw, 33vw"`
            : '';

        card.innerHTML = `
            <div class="product-card__media">
                <span class="product-card__badge">${producto.categoria}</span>
                <img src="${producto.imagen}" ${srcsetAttr} alt="${producto.nombre}" loading="lazy" decoding="async">
            </div>
            <div class="product-card__body">
                <h4>${producto.nombre}</h4>
                <p class="price">$${producto.precio.toFixed(2)}</p>
                <button class="btn-view" onclick="verDetalle(${producto.id})">Ver Detalles</button>
                <button class="btn-add" onclick="agregarAlCarrito(${producto.id})">Agregar al Carrito</button>
            </div>
        `;
        columna.appendChild(card);
        productsGrid.appendChild(columna);
    });
}

// Filtrado combinado (Input de texto + Select de categoría)
function filtrarProductos() {
    const textoBusqueda = searchInput.value.toLowerCase();
    const categoriaSeleccionada = categoryFilter.value;

    const productosFiltrados = productosTecnologicos.filter(producto => {
        const coincideTexto = producto.nombre.toLowerCase().includes(textoBusqueda) || 
                              producto.descripcion.toLowerCase().includes(textoBusqueda);
        const coincideCategoria = categoriaSeleccionada === 'todos' || producto.categoria === categoriaSeleccionada;
        
        return coincideTexto && coincideCategoria;
    });

    mostrarProductos(productosFiltrados);
}

// --- FUNCIONES DEL CARRITO (Punto d) ---

function agregarAlCarrito(id) {
    const productoEncontrado = productosTecnologicos.find(p => p.id === id);
    
    // Verificamos si ya existe en el carrito para aumentar cantidad
    const itemEnCarrito = carrito.find(item => item.id === id);
    
    if (itemEnCarrito) {
        itemEnCarrito.cantidad += 1;
    } else {
        carrito.push({ ...productoEncontrado, cantidad: 1 });
    }
    
    guardarYActualizarCarrito();
}

function guardarYActualizarCarrito() {
    // Guardar en localStorage
    localStorage.setItem('cart_hipertech', JSON.stringify(carrito));
    
    // Calcular cantidad total de items
    const totalItems = carrito.reduce((acumulador, item) => acumulador + item.cantidad, 0);
    cartCountElement.textContent = totalItems;
}

// Redirección simulada para Vista de Detalle (Punto c)
function verDetalle(id) {
    localStorage.setItem('producto_detalle_id', id);
    window.location.href = 'detalle.html';
}
// --- FUNCIÓN DEL CARRUSEL ---
function cargarCarruselDestacados() {
    const carouselContainer = document.getElementById('featured-carousel');
    if (!carouselContainer) return; // Evita errores si no estamos en la página de inicio

    // 1. Filtrar y ordenar: tomamos los 6 productos con mayor precio
    const productosDestacados = [...productosTecnologicos]
        .sort((a, b) => b.precio - a.precio)
        .slice(0, 6);

    // 2. Limpiar contenedor
    carouselContainer.innerHTML = '';

    // 3. Inyectar HTML
    productosDestacados.forEach(producto => {
        // Mantenemos la lógica responsiva de las imágenes
        const srcsetAttr = producto.imagenSrcset
            ? `srcset="${producto.imagenSrcset}" sizes="(max-width: 767px) 100vw, 300px"`
            : '';

        const card = document.createElement('article');
        card.classList.add('product-card'); 
        
        card.innerHTML = `
            <div class="product-card__media">
                <span class="product-card__badge" style="background-color: #f59e0b; color: white;">★ Top</span>
                <img src="${producto.imagen}" ${srcsetAttr} alt="${producto.nombre}" loading="lazy" decoding="async">
            </div>
            <div class="product-card__body">
                <h4>${producto.nombre}</h4>
                <p class="price">$${producto.precio.toFixed(2)}</p>
                <button class="btn-view" onclick="verDetalle(${producto.id})">Ver Detalles</button>
                <button class="btn-add" onclick="agregarAlCarrito(${producto.id})">Agregar al Carrito</button>
            </div>
        `;
        carouselContainer.appendChild(card);
    });
}

// --- ESCUCHADORES DE EVENTOS ---
if (searchInput && categoryFilter) {
    searchInput.addEventListener('input', filtrarProductos);
    categoryFilter.addEventListener('change', filtrarProductos);
}

// Inicialización de la App al cargar
document.addEventListener('DOMContentLoaded', () => {
    mostrarProductos(productosTecnologicos);
    cargarCarruselDestacados();
    guardarYActualizarCarrito(); // Carga la cantidad correcta guardada en localStorage
});