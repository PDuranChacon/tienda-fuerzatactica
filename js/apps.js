
// apps.js - Ecommerce Fuerza Táctica 

// Variables globales
let productos = [];
let carrito = [];
let productosFiltrados = [];

// Base de datos de productos
const productosData = [
    {
        id: 1,
        nombre: "Botas Tácticas 01",
        precio: 300,
        categoria: "botas",
        imagen: "img/botas/botas1.jpeg",
        descripcion: "Botas tácticas de alta resistencia"
    },
    {
        id: 2,
        nombre: "Botas Tácticas 02",
        precio: 350,
        categoria: "botas",
        imagen: "img/botas/botas2.jpeg",
        descripcion: "Botas con soporte mejorado"
    },
    {
        id: 3,
        nombre: "Botas Tácticas 03",
        precio: 320,
        categoria: "botas",
        imagen: "img/botas/botas3.jpg",
        descripcion: "Botas ligeras para movimiento rápido"
    },
    {
        id: 4,
        nombre: "Botas Tácticas 04",
        precio: 400,
        categoria: "botas",
        imagen: "img/botas/botas4.jpg",
        descripcion: "Botas profesionales de combate"
    },
    {
        id: 5,
        nombre: "Uniforme Táctico 01",
        precio: 450,
        categoria: "uniformes",
        imagen: "img/uniforme_militares/uni2.avif",
        descripcion: "Uniforme camuflaje estándar"
    },
    {
        id: 6,
        nombre: "Uniforme Táctico 02",
        precio: 500,
        categoria: "uniformes",
        imagen: "img/uniforme_militares/uni3.avif",
        descripcion: "Uniforme de misión especial"
    },
    {
        id: 7,
        nombre: "Chaleco Táctico 01",
        precio: 600,
        categoria: "chalecos",
        imagen: "img/chalecos_tacticos/chale1.jpg",
        descripcion: "Chaleco portacargadores modular"
    },
    {
        id: 8,
        nombre: "Chaleco Táctico 02",
        precio: 750,
        categoria: "chalecos",
        imagen: "img/chalecos_tacticos/chale2.jpg",
        descripcion: "Chaleco antibalas táctico"
    },
    {
        id: 9,
        nombre: "Chaleco Táctico 03",
        precio: 890,
        categoria: "chalecos",
        imagen: "img/chalecos_tacticos/chale3.jpg",
        descripcion: "Gorra táctica ajustable"
    },
    {
        id: 10,
        nombre: "Chaleco Táctico 04",
        precio: 435,
        categoria: "chalecos",
        imagen: "img/chalecos_tacticos/chale3.jpg",
        descripcion: "Gorra táctica ajustable"
    },
    {
        id: 11,
        nombre: "Chaleco Táctico 05",
        precio: 450,
        categoria: "chalecos",
        imagen: "img/chalecos_tacticos/chale4.jpg",
        descripcion: "Gorra táctica ajustable"
    },
    {
        id: 12,
        nombre: "Chaleco Táctico 06",
        precio: 190,
        categoria: "chalecos",
        imagen: "img/chalecos_tacticos/chale5.jpg",
        descripcion: "Gorra táctica ajustable"
    },
    {
        id: 13,
        nombre: "Sombrero Táctico 01",
        precio: 150,
        categoria: "sombreros",
        imagen: "img/sombreros_militares/som1.webp",
        descripcion: "Gorra táctica ajustable"
    },
    {
        id: 14,
        nombre: "Sombrero Táctico 02",
        precio: 180,
        categoria: "sombreros",
        imagen: "img/sombreros_militares/som2.webp",
        descripcion: "Gorra táctica ajustable"
    },
    {
        id: 15,
        nombre: "Sombrero Táctico 03",
        precio: 125,
        categoria: "sombreros",
        imagen: "img/sombreros_militares/som3.jpeg",
        descripcion: "Gorra táctica ajustable"
    },
    {
        id: 16,
        nombre: "Sombrero Táctico 04",
        precio: 200,
        categoria: "sombreros",
        imagen: "img/sombreros_militares/som4.jpg",
        descripcion: "Boina táctica profesional"
    }
];

// Inicialización
document.addEventListener('DOMContentLoaded', () => {
    // Determinar en qué página estamos
    const esPaginaCarrito = window.location.pathname.includes('carrito.html');
    const esPaginaPrincipal = !esPaginaCarrito;
    
    if (esPaginaPrincipal) {
        inicializarPaginaPrincipal();
    } else if (esPaginaCarrito) {
        inicializarPaginaCarrito();
    }
});

function inicializarPaginaPrincipal() {
    // Elementos específicos de index.html
    const contenedorProductos = document.getElementById('contenedor-productos');
    const botonesCategoria = document.querySelectorAll('.boton-categoria');
    const tituloCategoria = document.getElementById('titulo-categoria');
    const buscadorInput = document.querySelector('.buscador__input');
    const modalCarrito = document.getElementById('modal-carrito');
    const botonCerrarModal = document.querySelector('.modal__cerrar');
    const botonComprarModal = document.querySelector('.boton-comprar');

    productos = productosData;
    productosFiltrados = [...productos];
    
    // Cargar carrito desde localStorage
    cargarCarrito();
    
    // Renderizar productos
    renderizarProductos();
    
    // Actualizar contador
    actualizarContadorCarrito();
    
    // Configurar event listeners específicos de index.html
    if (botonesCategoria) {
        botonesCategoria.forEach(boton => {
            boton.addEventListener('click', (e) => {
                const categoria = e.currentTarget.dataset.categoria;
                filtrarProductos(categoria);
                actualizarBotonActivo(e.currentTarget);
            });
        });
    }

    if (buscadorInput) {
        buscadorInput.addEventListener('input', (e) => {
            buscarProductos(e.target.value);
        });
    }

    if (botonCerrarModal) {
        botonCerrarModal.addEventListener('click', cerrarModalCarrito);
    }

    if (modalCarrito) {
        window.addEventListener('click', (e) => {
            if (e.target === modalCarrito) {
                cerrarModalCarrito();
            }
        });
    }

    if (botonComprarModal) {
        botonComprarModal.addEventListener('click', finalizarCompra);
    }
}

function inicializarPaginaCarrito() {
    // Cargar carrito desde localStorage
    cargarCarrito();
    
    // Renderizar carrito
    renderizarCarrito();
    
    // Actualizar contador
    actualizarContadorCarrito();
    
    // Configurar event listeners específicos de carrito.html
    const vaciarCarritoBtn = document.querySelector('.vaciar-carrito');
    const comprarAhoraBtn = document.querySelector('.comprar-ahora');

    if (vaciarCarritoBtn) {
        vaciarCarritoBtn.addEventListener('click', vaciarCarrito);
    }

    if (comprarAhoraBtn) {
        comprarAhoraBtn.addEventListener('click', finalizarCompraCarrito);
    }
}

// Renderizar productos en el grid (solo para index.html)
function renderizarProductos() {
    const contenedorProductos = document.getElementById('contenedor-productos');
    if (!contenedorProductos) return;

    contenedorProductos.innerHTML = '';

    if (productosFiltrados.length === 0) {
        contenedorProductos.innerHTML = `
            <div class="producto-vacio">
                <i class="bi bi-search"></i>
                <p>No se encontraron productos</p>
            </div>
        `;
        return;
    }

    productosFiltrados.forEach(producto => {
        const productoHTML = `
            <div class="producto-tipo" data-id="${producto.id}">
                <img class="producto-imagen" src="${producto.imagen}" alt="${producto.nombre}" onerror="this.onerror=null; this.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjMWMyODMzIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzRiYzk4MiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkltYWdlbiBubyBlbmNvbnRyYWRhPC90ZXh0Pjwvc3ZnPg=='">
                <div class="producto">
                    <h3 class="producto__titulo">${producto.nombre}</h3>
                    <p class="producto__precio">${producto.precio} bs</p>
                    <button class="producto__agregar" data-id="${producto.id}">
                        Agregar Carrito
                    </button>
                </div>
            </div>
        `;
        contenedorProductos.innerHTML += productoHTML;
    });

    // Agregar event listeners a los botones de agregar
    document.querySelectorAll('.producto__agregar').forEach(boton => {
        boton.addEventListener('click', (e) => {
            const id = parseInt(e.currentTarget.dataset.id);
            agregarAlCarrito(id);
        });
    });
}

// Filtrar productos por categoría (solo para index.html)
function filtrarProductos(categoria) {
    const tituloCategoria = document.getElementById('titulo-categoria');
    if (!tituloCategoria) return;

    if (categoria === 'todos') {
        productosFiltrados = [...productos];
        tituloCategoria.textContent = 'Todos los Productos';
    } else {
        productosFiltrados = productos.filter(producto => producto.categoria === categoria);
        const botonCategoria = document.querySelector(`[data-categoria="${categoria}"]`);
        if (botonCategoria) {
            tituloCategoria.textContent = botonCategoria.textContent.replace(/<i[^>]*><\/i>/, '').trim();
        }
    }
    renderizarProductos();
}

// Buscar productos (solo para index.html)
function buscarProductos(termino) {
    const terminoLower = termino.toLowerCase().trim();
    
    if (terminoLower === '') {
        productosFiltrados = [...productos];
    } else {
        productosFiltrados = productos.filter(producto => 
            producto.nombre.toLowerCase().includes(terminoLower) ||
            (producto.descripcion && producto.descripcion.toLowerCase().includes(terminoLower))
        );
    }
    renderizarProductos();
}

// Actualizar botón activo (solo para index.html)
function actualizarBotonActivo(botonActivo) {
    const botonesCategoria = document.querySelectorAll('.boton-categoria');
    if (!botonesCategoria.length) return;

    botonesCategoria.forEach(boton => {
        boton.classList.remove('activo');
        const icono = boton.querySelector('i');
        if (icono) {
            icono.className = 'bi bi-arrow-right-square';
        }
    });
    
    botonActivo.classList.add('activo');
    const iconoActivo = botonActivo.querySelector('i');
    if (iconoActivo) {
        iconoActivo.className = 'bi bi-arrow-right-square-fill';
    }
}

// Funciones del Carrito (comunes a ambas páginas)
function agregarAlCarrito(id) {
    const producto = productos.find(p => p.id === id);
    if (!producto) return;

    const productoEnCarrito = carrito.find(item => item.id === id);

    if (productoEnCarrito) {
        productoEnCarrito.cantidad++;
    } else {
        carrito.push({
            ...producto,
            cantidad: 1
        });
    }

    guardarCarrito();
    actualizarContadorCarrito();
    mostrarNotificacion(`${producto.nombre} agregado al carrito`);
    
    // Si estamos en la página del carrito, actualizar la vista
    if (window.location.pathname.includes('carrito.html')) {
        renderizarCarrito();
    }
}

function eliminarDelCarrito(id) {
    carrito = carrito.filter(item => item.id !== id);
    guardarCarrito();
    actualizarContadorCarrito();
    
    // Actualizar la vista según la página
    if (window.location.pathname.includes('carrito.html')) {
        renderizarCarrito();
    } else {
        renderizarModalCarrito();
    }
    
    mostrarNotificacion('Producto eliminado del carrito');
}

function actualizarCantidad(id, nuevaCantidad) {
    if (nuevaCantidad < 1) {
        eliminarDelCarrito(id);
        return;
    }

    const producto = carrito.find(item => item.id === id);
    if (producto) {
        producto.cantidad = nuevaCantidad;
        guardarCarrito();
        actualizarContadorCarrito();
        
        // Actualizar la vista según la página
        if (window.location.pathname.includes('carrito.html')) {
            renderizarCarrito();
        } else {
            renderizarModalCarrito();
        }
    }
}

function vaciarCarrito() {
    if (carrito.length === 0) {
        mostrarNotificacion('El carrito ya está vacío', 'info');
        return;
    }
    
    if (confirm('¿Estás seguro de que quieres vaciar el carrito?')) {
        carrito = [];
        guardarCarrito();
        actualizarContadorCarrito();
        
        // Actualizar la vista según la página
        if (window.location.pathname.includes('carrito.html')) {
            renderizarCarrito();
        } else {
            renderizarModalCarrito();
        }
        
        mostrarNotificacion('Carrito vaciado');
    }
}

function finalizarCompra() {
    if (carrito.length === 0) {
        alert('Tu carrito está vacío');
        return;
    }

    const total = calcularTotal();
    
    mostrarNotificacion('Procesando compra...', 'info');
    
    setTimeout(() => {
        alert(`¡Compra realizada exitosamente!\nTotal: ${total} bs\nGracias por tu compra.`);
        
        carrito = [];
        guardarCarrito();
        actualizarContadorCarrito();
        cerrarModalCarrito();
        
        mostrarNotificacion('¡Compra exitosa!');
    }, 2000);
}

function finalizarCompraCarrito() {
    if (carrito.length === 0) {
        mostrarNotificacion('Tu carrito está vacío', 'info');
        return;
    }

    const total = calcularTotal();
    const carritoLoading = document.querySelector('.carrito-loading');
    const compraExitosa = document.querySelector('.compra-exitosa');
    
    if (carritoLoading) carritoLoading.classList.add('mostrar');
    
    setTimeout(() => {
        if (carritoLoading) carritoLoading.classList.remove('mostrar');
        
        // Alert más elegante y profesional
        const mensaje = `🎉 ¡COMPRA EXITOSA! 🎉\n\nFuerza Táctica agradece tu preferencia.\n\n📦 Resumen de tu compra:\nTotal: ${total} bs\n\n📞 Nos contactaremos contigo en las próximas 24 horas para coordinar la entrega.\n\n¡Gracias por confiar en nosotros!`;
        
        alert(mensaje);
        
        // Mostrar también el mensaje en la página
        if (compraExitosa) compraExitosa.classList.add('mostrar');
        
        // Limpiar carrito
        carrito = [];
        guardarCarrito();
        actualizarContadorCarrito();
        renderizarCarrito();
        
        // Ocultar mensaje de éxito después de 5 segundos
        setTimeout(() => {
            if (compraExitosa) compraExitosa.classList.remove('mostrar');
        }, 5000);
        
    }, 2000);
}

// Renderizar carrito en página de carrito
function renderizarCarrito() {
    const carritoProductos = document.querySelector('.carrito-productos');
    const carritoVacio = document.querySelector('.carrito-vacio');
    const totalElement = document.getElementById('total');

    if (!carritoProductos || !carritoVacio) return;

    if (carrito.length === 0) {
        carritoProductos.innerHTML = '';
        carritoVacio.classList.add('mostrar');
        if (totalElement) totalElement.textContent = '0 bs';
        return;
    }

    carritoVacio.classList.remove('mostrar');
    carritoProductos.innerHTML = '';

    carrito.forEach(item => {
        const subtotal = item.precio * item.cantidad;
        const productoHTML = `
            <div class="carrito-producto" data-id="${item.id}">
                <img class="imagen-carrito" src="${item.imagen}" alt="${item.nombre}" onerror="this.onerror=null; this.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjMWMyODMzIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzRiYzk4MiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkltYWdlbiBubyBlbmNvbnRyYWRhPC90ZXh0Pjwvc3ZnPg=='">
                <div class="carrito-producto-titulo">
                    <small>Producto</small>
                    <h3>${item.nombre}</h3>
                </div>
                <div class="carrito-producto-cantidad">
                    <small>Cantidad</small>
                    <div class="controles-cantidad">
                        <button class="disminuir" data-id="${item.id}">-</button>
                        <span>${item.cantidad}</span>
                        <button class="aumentar" data-id="${item.id}">+</button>
                    </div>
                </div>
                <div class="carrito-producto-precio">
                    <small>Precio Unit.</small>
                    <p>${item.precio} bs</p>
                </div>
                <div class="carrito-producto-subtotal">
                    <small>Subtotal</small>
                    <p>${subtotal} bs</p>
                </div>
                <button class="carrito-producto-eliminar" data-id="${item.id}" title="Eliminar producto">
                    <i class="bi bi-trash3-fill"></i>
                </button>
            </div>
        `;
        carritoProductos.innerHTML += productoHTML;
    });

    // Actualizar total
    if (totalElement) {
        totalElement.textContent = `${calcularTotal()} bs`;
    }

    // Agregar event listeners usando delegación
    carritoProductos.addEventListener('click', (e) => {
        if (e.target.classList.contains('disminuir') || e.target.closest('.disminuir')) {
            const boton = e.target.classList.contains('disminuir') ? e.target : e.target.closest('.disminuir');
            const id = parseInt(boton.dataset.id);
            const item = carrito.find(item => item.id === id);
            if (item) {
                actualizarCantidad(id, item.cantidad - 1);
            }
        }
        
        if (e.target.classList.contains('aumentar') || e.target.closest('.aumentar')) {
            const boton = e.target.classList.contains('aumentar') ? e.target : e.target.closest('.aumentar');
            const id = parseInt(boton.dataset.id);
            const item = carrito.find(item => item.id === id);
            if (item) {
                actualizarCantidad(id, item.cantidad + 1);
            }
        }
        
        if (e.target.classList.contains('carrito-producto-eliminar') || e.target.closest('.carrito-producto-eliminar')) {
            const boton = e.target.classList.contains('carrito-producto-eliminar') ? e.target : e.target.closest('.carrito-producto-eliminar');
            const id = parseInt(boton.dataset.id);
            eliminarDelCarrito(id);
        }
    });
}

// Funciones de utilidad
function calcularTotal() {
    return carrito.reduce((total, item) => total + (item.precio * item.cantidad), 0);
}

function actualizarContadorCarrito() {
    const contadores = document.querySelectorAll('.carrito-contador');
    const totalItems = carrito.reduce((total, item) => total + item.cantidad, 0);
    
    contadores.forEach(contador => {
        contador.textContent = totalItems;
    });
}

function guardarCarrito() {
    localStorage.setItem('carritoFuerzaTactica', JSON.stringify(carrito));
}

function cargarCarrito() {
    const carritoGuardado = localStorage.getItem('carritoFuerzaTactica');
    if (carritoGuardado) {
        carrito = JSON.parse(carritoGuardado);
    }
}

function mostrarNotificacion(mensaje, tipo = 'success') {
    const notificacion = document.createElement('div');
    notificacion.className = `notificacion notificacion-${tipo}`;
    notificacion.innerHTML = `
        <i class="bi bi-${tipo === 'success' ? 'check-circle' : 'info-circle'}"></i>
        <span>${mensaje}</span>
    `;
    
    document.body.appendChild(notificacion);
    
    setTimeout(() => {
        notificacion.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            if (document.body.contains(notificacion)) {
                document.body.removeChild(notificacion);
            }
        }, 300);
    }, 3000);
}

// Funciones del Modal (solo para index.html)
function abrirModalCarrito() {
    const modalCarrito = document.getElementById('modal-carrito');
    if (modalCarrito) {
        renderizarModalCarrito();
        modalCarrito.style.display = 'block';
    }
}

function cerrarModalCarrito() {
    const modalCarrito = document.getElementById('modal-carrito');
    if (modalCarrito) {
        modalCarrito.style.display = 'none';
    }
}

function renderizarModalCarrito() {
    const carritoItems = document.getElementById('carrito-items');
    const carritoTotal = document.getElementById('carrito-total');
    
    if (!carritoItems) return;

    carritoItems.innerHTML = '';

    if (carrito.length === 0) {
        carritoItems.innerHTML = `
            <div class="carrito-vacio mostrar">
                <i class="bi bi-emoji-frown"></i>
                <p>Tu carrito está vacío</p>
            </div>
        `;
        if (carritoTotal) carritoTotal.textContent = '0 bs';
        return;
    }

    carrito.forEach(item => {
        const subtotal = item.precio * item.cantidad;
        const itemHTML = `
            <div class="carrito-item" data-id="${item.id}">
                <div class="carrito-item-info">
                    <h4>${item.nombre}</h4>
                    <p class="carrito-item-precio">${item.precio} bs c/u</p>
                </div>
                <div class="carrito-item-cantidad">
                    <button class="disminuir" data-id="${item.id}">-</button>
                    <span>${item.cantidad}</span>
                    <button class="aumentar" data-id="${item.id}">+</button>
                </div>
                <p class="carrito-item-subtotal">${subtotal} bs</p>
                <button class="carrito-item-eliminar" data-id="${item.id}">
                    <i class="bi bi-trash3"></i>
                </button>
            </div>
        `;
        carritoItems.innerHTML += itemHTML;
    });

    if (carritoTotal) carritoTotal.textContent = `${calcularTotal()} bs`;

    // Event listeners para controles del modal
    carritoItems.addEventListener('click', (e) => {
        if (e.target.classList.contains('disminuir') || e.target.closest('.disminuir')) {
            const boton = e.target.classList.contains('disminuir') ? e.target : e.target.closest('.disminuir');
            const id = parseInt(boton.dataset.id);
            const item = carrito.find(item => item.id === id);
            if (item) {
                actualizarCantidad(id, item.cantidad - 1);
                renderizarModalCarrito();
            }
        }
        
        if (e.target.classList.contains('aumentar') || e.target.closest('.aumentar')) {
            const boton = e.target.classList.contains('aumentar') ? e.target : e.target.closest('.aumentar');
            const id = parseInt(boton.dataset.id);
            const item = carrito.find(item => item.id === id);
            if (item) {
                actualizarCantidad(id, item.cantidad + 1);
                renderizarModalCarrito();
            }
        }
        
        if (e.target.classList.contains('carrito-item-eliminar') || e.target.closest('.carrito-item-eliminar')) {
            const boton = e.target.classList.contains('carrito-item-eliminar') ? e.target : e.target.closest('.carrito-item-eliminar');
            const id = parseInt(boton.dataset.id);
            eliminarDelCarrito(id);
        }
    });
}

// Hacer funciones globales para HTML
window.agregarAlCarrito = agregarAlCarrito;
window.abrirModalCarrito = abrirModalCarrito;
window.cerrarModalCarrito = cerrarModalCarrito;
window.finalizarCompra = finalizarCompra;
window.vaciarCarrito = vaciarCarrito;