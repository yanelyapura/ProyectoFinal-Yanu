// Datos de productos (simulando API remota)
const productos = [
    {
        id: 1,
        nombre: "MacBook Pro 14\"",
        descripcion: "Potente laptop con chip M2 Pro, 16GB RAM, 512GB SSD",
        precio: 2499.99,
        categoria: "laptops",
        stock: 15,
        imagen: "💻",
        imagenUrl: "https://www.notebookcheck.org/fileadmin/Notebooks/Apple/MacBook_Pro_14_2024_M4/IMG_7747.JPG",
        imagenPageUrl: "https://www.notebookcheck.org/fileadmin/Notebooks/Apple/MacBook_Pro_14_2024_M4/IMG_7747.JPG",
        destacado: true
    },
    {
        id: 2,
        nombre: "Dell XPS 13",
        descripcion: "Ultrabook premium con pantalla InfinityEdge, Intel i7, 16GB RAM",
        precio: 1299.99,
        categoria: "laptops",
        stock: 8,
        imagen: "💻",
        imagenUrl: "https://media.wired.com/photos/60f72daa3b922f01a2083b7e/master/w_1920,c_limit/Gear-Dell-XPS-13-2021.jpg",
        imagenPageUrl: "https://media.wired.com/photos/60f72daa3b922f01a2083b7e/master/w_1920,c_limit/Gear-Dell-XPS-13-2021.jpg",
        destacado: false
    },
    {
        id: 3,
        nombre: "iPhone 15 Pro",
        descripcion: "Smartphone flagship con chip A17 Pro, cámara triple 48MP",
        precio: 999.99,
        categoria: "smartphones",
        stock: 25,
        imagen: "📱",
        imagenUrl: "https://cdsassets.apple.com/live/7WUAS350/images/tech-specs/iphone_15_pro.png",
        imagenPageUrl: "https://cdsassets.apple.com/live/7WUAS350/images/tech-specs/iphone_15_pro.png",
        destacado: true
    },
    {
        id: 4,
        nombre: "Samsung Galaxy S24",
        descripcion: "Android premium con Snapdragon 8 Gen 3, pantalla AMOLED 6.2\"",
        precio: 899.99,
        categoria: "smartphones",
        stock: 20,
        imagen: "📱",
        imagenUrl: "https://acdn-us.mitiendanube.com/stores/001/555/911/products/1588-jpg-90224487018af6b7f117424820489155-1024-1024.webp",
        imagenPageUrl: "https://acdn-us.mitiendanube.com/stores/001/555/911/products/1588-jpg-90224487018af6b7f117424820489155-1024-1024.webp",
        destacado: false
    },
    {
        id: 5,
        nombre: "AirPods Pro",
        descripcion: "Auriculares inalámbricos con cancelación de ruido activa",
        precio: 249.99,
        categoria: "accesorios",
        stock: 30,
        imagen: "🎧",
        imagenUrl: "https://www.notebookcheck.org/fileadmin/Notebooks/News/_nc3/airpods_pro_2_jason_cipriani_zdnet.jpg",
        imagenPageUrl: "https://www.notebookcheck.org/fileadmin/Notebooks/News/_nc3/airpods_pro_2_jason_cipriani_zdnet.jpg",
        destacado: true
    },
    {
        id: 6,
        nombre: "Apple Watch Series 9",
        descripcion: "Reloj inteligente con monitor cardíaco y GPS integrado",
        precio: 399.99,
        categoria: "accesorios",
        stock: 12,
        imagen: "⌚",
        imagenUrl: "https://acdn-us.mitiendanube.com/stores/001/397/378/products/ftgr5etgr5g-4f060daec1b5c5573d17246901029977-1024-1024.webp",
        imagenPageUrl: "https://acdn-us.mitiendanube.com/stores/001/397/378/products/ftgr5etgr5g-4f060daec1b5c5573d17246901029977-1024-1024.webp",
        destacado: false
    },
    {
        id: 7,
        nombre: "iPad Air",
        descripcion: "Tablet versátil con chip M1, pantalla Liquid Retina 10.9\"",
        precio: 599.99,
        categoria: "laptops",
        stock: 18,
        imagen: "📱",
        imagenUrl: "https://buenosairesimport.com/7618-large_default/ipad-air-7-13-128-gb-wi-fi.jpg",
        imagenPageUrl: "https://buenosairesimport.com/7618-large_default/ipad-air-7-13-128-gb-wi-fi.jpg",
        destacado: false
    },
    {
        id: 8,
        nombre: "Sony WH-1000XM5",
        descripcion: "Auriculares over-ear con la mejor cancelación de ruido del mercado",
        precio: 349.99,
        categoria: "accesorios",
        stock: 10,
        imagen: "🎧",
        imagenUrl: "https://preview.redd.it/wh-1000xm5-review-after-2-years-the-good-the-bad-and-why-i-v0-iepcicejcg6e1.jpg?width=1080&crop=smart&auto=webp&s=56cb8c7f104ea9b8762826b4417b22f89c618773",
        imagenPageUrl: "https://preview.redd.it/wh-1000xm5-review-after-2-years-the-good-the-bad-and-why-i-v0-iepcicejcg6e1.jpg?width=1080&crop=smart&auto=webp&s=56cb8c7f104ea9b8762826b4417b22f89c618773",
        destacado: true
    },
    {
        id: 9,
        nombre: "Google Pixel 8",
        descripcion: "Smartphone con la mejor cámara de Google y Android puro",
        precio: 699.99,
        categoria: "smartphones",
        stock: 15,
        imagen: "📱",
        imagenUrl: "https://www.dpreview.com/files/p/articles/3382512956/both_back.jpeg",
        imagenPageUrl: "https://www.dpreview.com/files/p/articles/3382512956/both_back.jpeg",
        destacado: false
    },
    {
        id: 10,
        nombre: "Microsoft Surface Laptop 5",
        descripcion: "Laptop elegante con Windows 11, Intel i7, 16GB RAM",
        precio: 1199.99,
        categoria: "laptops",
        stock: 6,
        imagen: "💻",
        imagenUrl: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1200&q=80",
        imagenPageUrl: "https://www.google.com/url?sa=i&url=https%3A%2F%2Fwww.microsoft.com%2Fes-mx%2Fsurface%2Fdevices%2Fsurface-laptop-5&psig=AOvVaw34IiJ-RhS5__hNKrTTsCU0&ust=1755953687572000&source=images&cd=vfe&opi=89978449&ved=0CBUQjRxqFwoTCMjplrK7no8DFQAAAAAdAAAAABAK",
        destacado: false
    }
];

// Clase principal del Ecommerce
class TechStore {
    constructor() {
        this.productos = productos;
        this.carrito = this.cargarCarrito();
        this.filtros = {
            categoria: 'todos',
            busqueda: '',
            orden: 'default'
        };
        this.checkoutStep = 1;
        this.ogImageCache = new Map();
        this.inicializar();
    }

    // Inicializar la aplicación
    inicializar() {
        this.renderizarProductos();
        this.actualizarCarrito();
        this.configurarEventos();
        this.precargarDatosFormulario();
        this.prepararImagenesOg();
    }

    // Configurar todos los event listeners
    configurarEventos() {
        // Eventos del carrito
        document.getElementById('cartIcon').addEventListener('click', () => this.mostrarCarrito());
        document.getElementById('closeCart').addEventListener('click', () => this.ocultarCarrito());
        document.getElementById('clearCart').addEventListener('click', () => this.vaciarCarrito());
        document.getElementById('checkoutBtn').addEventListener('click', () => this.iniciarCheckout());

        // Eventos de filtros
        document.getElementById('searchInput').addEventListener('input', (e) => {
            this.filtros.busqueda = e.target.value;
            this.aplicarFiltros();
        });

        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                this.filtros.categoria = e.target.dataset.category;
                this.aplicarFiltros();
            });
        });

        document.getElementById('sortSelect').addEventListener('change', (e) => {
            this.filtros.orden = e.target.value;
            this.aplicarFiltros();
        });

        // Eventos del checkout
        document.getElementById('closeCheckout').addEventListener('click', () => this.ocultarCheckout());
        document.getElementById('nextStep').addEventListener('click', () => this.siguientePasoCheckout());
        document.getElementById('prevStep').addEventListener('click', () => this.pasoAnteriorCheckout());

        // Eventos de métodos de pago
        document.querySelectorAll('input[name="payment"]').forEach(radio => {
            radio.addEventListener('change', (e) => this.toggleDetallesTarjeta(e.target.value));
        });

        // Cerrar modales al hacer clic fuera
        window.addEventListener('click', (e) => {
            if (e.target.classList.contains('cart-modal')) {
                this.ocultarCarrito();
            }
            if (e.target.classList.contains('checkout-modal')) {
                this.ocultarCheckout();
            }
        });

        // Formulario de contacto
        const contactForm = document.getElementById('contactForm');
        if (contactForm) {
            contactForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const nombre = document.getElementById('nombreContacto').value.trim();
                const email = document.getElementById('emailContacto').value.trim();
                const mensaje = document.getElementById('mensajeContacto').value.trim();

                if (!nombre || !email || !mensaje) {
                    Swal.fire({
                        icon: 'error',
                        title: 'Campos incompletos',
                        text: 'Por favor completa todos los campos del formulario'
                    });
                    return;
                }

                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(email)) {
                    Swal.fire({
                        icon: 'error',
                        title: 'Email inválido',
                        text: 'Ingresa un email válido'
                    });
                    return;
                }

                Swal.fire({
                    icon: 'success',
                    title: 'Mensaje enviado',
                    text: 'Gracias por contactarnos, responderemos a la brevedad.'
                });

                contactForm.reset();
            });
        }
    }

    // Renderizar productos en la grilla
    renderizarProductos(productosFiltrados = this.productos) {
        const grid = document.getElementById('productsGrid');
        grid.innerHTML = '';

        if (productosFiltrados.length === 0) {
            grid.innerHTML = `
                <div style="grid-column: 1 / -1; text-align: center; padding: 2rem;">
                    <h3>No se encontraron productos</h3>
                    <p>Intenta con otros filtros de búsqueda</p>
                </div>
            `;
            return;
        }

        productosFiltrados.forEach(producto => {
            const card = this.crearTarjetaProducto(producto);
            grid.appendChild(card);
        });
    }

    // Extraer URL final desde un enlace de redirección (como los de Google)
    extraerUrlFinal(redirectUrl) {
        try {
            const u = new URL(redirectUrl);
            const final = u.searchParams.get('url');
            return final ? decodeURIComponent(final) : redirectUrl;
        } catch (_) {
            return redirectUrl;
        }
    }

    // Resolver imagen Open Graph desde una página usando un proxy sin CORS
    async resolverOgImagen(paginaUrl) {
        const finalUrl = this.extraerUrlFinal(paginaUrl);
        if (this.ogImageCache.has(finalUrl)) return this.ogImageCache.get(finalUrl);
        try {
            const proxyUrl = `https://r.jina.ai/http/${finalUrl.replace(/^https?:\/\//, '')}`;
            const res = await fetch(proxyUrl);
            const html = await res.text();
            const match = html.match(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["'][^>]*>/i) ||
                    html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:image["'][^>]*>/i) ||
                    html.match(/<meta[^>]+name=["']og:image["'][^>]+content=["']([^"']+)["'][^>]*>/i);
            const og = match ? match[1] : '';
            if (og) this.ogImageCache.set(finalUrl, og);
            return og || '';
        } catch (e) {
            return '';
        }
    }

    // Preparar imágenes OG para los productos que traen página
    prepararImagenesOg() {
        this.productos.forEach(async (p) => {
            if (!p.imagenUrl && p.imagenPageUrl) {
                const og = await this.resolverOgImagen(p.imagenPageUrl);
                if (og) {
                    p.imagenUrl = og;
                    // Re-render para reflejar la imagen real
                    this.aplicarFiltros();
                }
            }
        });
    }

    // Utilidad: obtener URL de imagen realista desde Picsum por nombre
    obtenerImagenUrl(producto) {
        if (producto.imagenUrl && producto.imagenUrl.trim().length > 0) {
            return producto.imagenUrl.trim();
        }
        if (producto.imagenPageUrl) {
            const url = this.extraerUrlFinal(producto.imagenPageUrl.trim());
            if (/\.(png|jpe?g|webp)(\?.*)?$/i.test(url)) {
                return url;
            }
        }
        const seed = encodeURIComponent(producto.nombre.toLowerCase());
        return `https://picsum.photos/seed/${seed}/600/400`;
    }

    // Fallback de imagen por nombre
    generarFallbackImagen(nombre) {
        const seed = encodeURIComponent((nombre || 'producto').toLowerCase());
        return `https://picsum.photos/seed/${seed}/600/400`;
    }

    // Crear tarjeta de producto individual
    crearTarjetaProducto(producto) {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="product-image">
                <img src="${this.obtenerImagenUrl(producto)}" alt="${producto.nombre}"
                        onerror="this.onerror=null; this.src='${this.generarFallbackImagen(producto.nombre)}'">
            </div>
            <div class="product-info">
                <h3 class="product-title">${producto.nombre}</h3>
                <p class="product-description">${producto.descripcion}</p>
                <div class="product-price">$${producto.precio.toFixed(2)}</div>
                <div class="product-stock">
                    <i class="fas fa-check-circle"></i> ${producto.stock} unidades disponibles
                </div>
                <div class="product-actions">
                    <div class="quantity-controls">
                        <button class="quantity-btn" onclick="techStore.cambiarCantidad(${producto.id}, -1)">-</button>
                        <input type="number" class="quantity-input" value="1" min="1" max="${producto.stock}" 
                            onchange="techStore.actualizarCantidad(${producto.id}, this.value)">
                        <button class="quantity-btn" onclick="techStore.cambiarCantidad(${producto.id}, 1)">+</button>
                    </div>
                    <button class="add-to-cart" onclick="techStore.agregarAlCarrito(${producto.id})" 
                            ${producto.stock === 0 ? 'disabled' : ''}>
                        ${producto.stock === 0 ? 'Sin Stock' : 'Agregar al Carrito'}
                    </button>
                </div>
            </div>
        `;
        return card;
    }

    // Aplicar filtros y ordenamiento
    aplicarFiltros() {
        let productosFiltrados = [...this.productos];

        // Filtro por categoría
        if (this.filtros.categoria !== 'todos') {
            productosFiltrados = productosFiltrados.filter(p => p.categoria === this.filtros.categoria);
        }

        // Filtro por búsqueda
        if (this.filtros.busqueda) {
            const busqueda = this.filtros.busqueda.toLowerCase();
            productosFiltrados = productosFiltrados.filter(p => 
                p.nombre.toLowerCase().includes(busqueda) || 
                p.descripcion.toLowerCase().includes(busqueda)
            );
        }

        // Ordenamiento
        switch (this.filtros.orden) {
            case 'price-asc':
                productosFiltrados.sort((a, b) => a.precio - b.precio);
                break;
            case 'price-desc':
                productosFiltrados.sort((a, b) => b.precio - a.precio);
                break;
            case 'name-asc':
                productosFiltrados.sort((a, b) => a.nombre.localeCompare(b.nombre));
                break;
            case 'name-desc':
                productosFiltrados.sort((a, b) => b.nombre.localeCompare(a.nombre));
                break;
        }

        this.renderizarProductos(productosFiltrados);
    }

    // Gestión del carrito
    agregarAlCarrito(productoId) {
        const producto = this.productos.find(p => p.id === productoId);
        if (!producto || producto.stock === 0) return;

        const cantidad = parseInt(document.querySelector(`[onclick*="${productoId}"]`).parentElement.querySelector('.quantity-input').value);
        
        if (cantidad > producto.stock) {
            Swal.fire({
                icon: 'error',
                title: 'Stock insuficiente',
                text: `Solo hay ${producto.stock} unidades disponibles`
            });
            return;
        }

        const itemExistente = this.carrito.find(item => item.id === productoId);
        
        if (itemExistente) {
            itemExistente.cantidad += cantidad;
        } else {
            this.carrito.push({
                id: producto.id,
                nombre: producto.nombre,
                precio: producto.precio,
                imagenUrl: this.obtenerImagenUrl(producto),
                cantidad: cantidad
            });
        }

        // Actualizar stock
        producto.stock -= cantidad;
        
        this.guardarCarrito();
        this.actualizarCarrito();
        this.renderizarProductos();

        Swal.fire({
            icon: 'success',
            title: 'Producto agregado',
            text: `${producto.nombre} agregado al carrito`,
            timer: 1500,
            showConfirmButton: false
        });
    }

    cambiarCantidad(productoId, cambio) {
        const input = document.querySelector(`[onclick*="${productoId}"]`).parentElement.querySelector('.quantity-input');
        const nuevaCantidad = Math.max(1, Math.min(parseInt(input.value) + cambio, this.productos.find(p => p.id === productoId).stock));
        input.value = nuevaCantidad;
    }

    actualizarCantidad(productoId, nuevaCantidad) {
        const producto = this.productos.find(p => p.id === productoId);
        const cantidad = Math.max(1, Math.min(parseInt(nuevaCantidad), producto.stock));
        document.querySelector(`[onclick*="${productoId}"]`).parentElement.querySelector('.quantity-input').value = cantidad;
    }

    actualizarCarrito() {
        const cartCount = document.getElementById('cartCount');
        const totalItems = this.carrito.reduce((total, item) => total + item.cantidad, 0);
        cartCount.textContent = totalItems;

        this.renderizarItemsCarrito();
        this.actualizarTotalCarrito();
    }

    renderizarItemsCarrito() {
        const cartItems = document.getElementById('cartItems');
        cartItems.innerHTML = '';

        if (this.carrito.length === 0) {
            cartItems.innerHTML = '<p style="text-align: center; color: #6c757d;">El carrito está vacío</p>';
            return;
        }

        this.carrito.forEach(item => {
            const itemElement = document.createElement('div');
            itemElement.className = 'cart-item';
            itemElement.innerHTML = `
                <div class="cart-item-image">
                    <img src="${item.imagenUrl || this.obtenerImagenUrl(this.productos.find(p=>p.id===item.id) || {nombre: item.nombre})}" alt="${item.nombre}"
                            onerror="this.onerror=null; this.src='${this.generarFallbackImagen(item.nombre)}'">
                </div>
                <div class="cart-item-info">
                    <div class="cart-item-title">${item.nombre}</div>
                    <div class="cart-item-price">$${item.precio.toFixed(2)} x ${item.cantidad}</div>
                </div>
                <div class="cart-item-actions">
                    <button class="quantity-btn" onclick="techStore.cambiarCantidadCarrito(${item.id}, -1)">-</button>
                    <span>${item.cantidad}</span>
                    <button class="quantity-btn" onclick="techStore.cambiarCantidadCarrito(${item.id}, 1)">+</button>
                    <button class="quantity-btn" onclick="techStore.eliminarDelCarrito(${item.id})" style="background: #ff4757; color: white;">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            `;
            cartItems.appendChild(itemElement);
        });
    }

    cambiarCantidadCarrito(productoId, cambio) {
        const item = this.carrito.find(item => item.id === productoId);
        const producto = this.productos.find(p => p.id === productoId);
        
        if (!item) return;

        const nuevaCantidad = item.cantidad + cambio;
        
        if (nuevaCantidad <= 0) {
            this.eliminarDelCarrito(productoId);
            return;
        }

        if (nuevaCantidad > item.cantidad + producto.stock) {
            Swal.fire({
                icon: 'error',
                title: 'Stock insuficiente',
                text: `Solo hay ${producto.stock} unidades adicionales disponibles`
            });
            return;
        }

        // Actualizar stock
        producto.stock -= cambio;
        item.cantidad = nuevaCantidad;

        this.guardarCarrito();
        this.actualizarCarrito();
        this.renderizarProductos();
    }

    eliminarDelCarrito(productoId) {
        const item = this.carrito.find(item => item.id === productoId);
        const producto = this.productos.find(p => p.id === productoId);
        
        if (item) {
            // Restaurar stock
            producto.stock += item.cantidad;
            
            // Eliminar del carrito
            this.carrito = this.carrito.filter(item => item.id !== productoId);
            
            this.guardarCarrito();
            this.actualizarCarrito();
            this.renderizarProductos();

            Swal.fire({
                icon: 'success',
                title: 'Producto eliminado',
                text: 'El producto ha sido removido del carrito',
                timer: 1500,
                showConfirmButton: false
            });
        }
    }

    actualizarTotalCarrito() {
        const total = this.carrito.reduce((sum, item) => sum + (item.precio * item.cantidad), 0);
        document.getElementById('cartTotal').textContent = total.toFixed(2);
    }

    vaciarCarrito() {
        Swal.fire({
            title: '¿Estás seguro?',
            text: "Se vaciará todo el carrito de compras",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Sí, vaciar carrito',
            cancelButtonText: 'Cancelar'
        }).then((result) => {
            if (result.isConfirmed) {
                // Restaurar stock
                this.carrito.forEach(item => {
                    const producto = this.productos.find(p => p.id === item.id);
                    if (producto) {
                        producto.stock += item.cantidad;
                    }
                });

                this.carrito = [];
                this.guardarCarrito();
                this.actualizarCarrito();
                this.renderizarProductos();

                Swal.fire(
                    'Carrito vaciado',
                    'Todos los productos han sido removidos del carrito',
                    'success'
                );
            }
        });
    }

    // Gestión de modales
    mostrarCarrito() {
        document.getElementById('cartModal').style.display = 'block';
    }

    ocultarCarrito() {
        document.getElementById('cartModal').style.display = 'none';
    }

    // Checkout
    iniciarCheckout() {
        if (this.carrito.length === 0) {
            Swal.fire({
                icon: 'warning',
                title: 'Carrito vacío',
                text: 'Agrega productos al carrito antes de proceder al pago'
            });
            return;
        }

        this.ocultarCarrito();
        this.checkoutStep = 1;
        this.actualizarPasosCheckout();
        this.mostrarPasoCheckout(1);
        document.getElementById('checkoutModal').style.display = 'block';
    }

    ocultarCheckout() {
        document.getElementById('checkoutModal').style.display = 'none';
    }

    siguientePasoCheckout() {
        if (this.checkoutStep === 1) {
            if (!this.validarDatosPersonales()) return;
            this.checkoutStep = 2;
        } else if (this.checkoutStep === 2) {
            if (!this.validarMetodoPago()) return;
            this.checkoutStep = 3;
            this.generarResumenPedido();
        } else if (this.checkoutStep === 3) {
            this.finalizarCompra();
            return;
        }

        this.actualizarPasosCheckout();
        this.mostrarPasoCheckout(this.checkoutStep);
        this.actualizarBotonesCheckout();
    }

    pasoAnteriorCheckout() {
        if (this.checkoutStep > 1) {
            this.checkoutStep--;
            this.actualizarPasosCheckout();
            this.mostrarPasoCheckout(this.checkoutStep);
            this.actualizarBotonesCheckout();
        }
    }

    actualizarPasosCheckout() {
        document.querySelectorAll('.step').forEach((step, index) => {
            step.classList.toggle('active', index + 1 === this.checkoutStep);
        });
    }

    mostrarPasoCheckout(paso) {
        document.querySelectorAll('.checkout-step-content').forEach((content, index) => {
            content.classList.toggle('hidden', index + 1 !== paso);
        });
    }

    actualizarBotonesCheckout() {
        const prevBtn = document.getElementById('prevStep');
        const nextBtn = document.getElementById('nextStep');

        prevBtn.style.display = this.checkoutStep === 1 ? 'none' : 'block';
        nextBtn.textContent = this.checkoutStep === 3 ? 'Confirmar Compra' : 'Siguiente';
    }

    validarDatosPersonales() {
        const form = document.getElementById('personalDataForm');
        const formData = new FormData(form);
        
        for (let [key, value] of formData.entries()) {
            if (!value.trim()) {
                Swal.fire({
                    icon: 'error',
                    title: 'Datos incompletos',
                    text: `Por favor completa el campo ${key}`
                });
                return false;
            }
        }

        // Validar email
        const email = formData.get('email');
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            Swal.fire({
                icon: 'error',
                title: 'Email inválido',
                text: 'Por favor ingresa un email válido'
            });
            return false;
        }

        return true;
    }

    validarMetodoPago() {
        const metodoPago = document.querySelector('input[name="payment"]:checked');
        if (!metodoPago) {
            Swal.fire({
                icon: 'error',
                title: 'Método de pago requerido',
                text: 'Por favor selecciona un método de pago'
            });
            return false;
        }

        if (metodoPago.value === 'tarjeta') {
            const cardNumber = document.getElementById('cardNumber').value;
            const expiry = document.getElementById('expiry').value;
            const cvv = document.getElementById('cvv').value;

            if (!cardNumber || !expiry || !cvv) {
                Swal.fire({
                    icon: 'error',
                    title: 'Datos de tarjeta incompletos',
                    text: 'Por favor completa todos los campos de la tarjeta'
                });
                return false;
            }
        }

        return true;
    }

    toggleDetallesTarjeta(metodo) {
        const cardDetails = document.getElementById('cardDetails');
        cardDetails.style.display = metodo === 'tarjeta' ? 'block' : 'none';
    }

    generarResumenPedido() {
        const summaryItems = document.getElementById('summaryItems');
        const subtotal = this.carrito.reduce((sum, item) => sum + (item.precio * item.cantidad), 0);
        const shipping = subtotal > 100 ? 0 : 15;
        const total = subtotal + shipping;

        summaryItems.innerHTML = '';
        this.carrito.forEach(item => {
            const itemElement = document.createElement('div');
            itemElement.className = 'summary-item';
            itemElement.innerHTML = `
                <span>${item.nombre} x${item.cantidad}</span>
                <span>$${(item.precio * item.cantidad).toFixed(2)}</span>
            `;
            summaryItems.appendChild(itemElement);
        });

        document.getElementById('summarySubtotal').textContent = `$${subtotal.toFixed(2)}`;
        document.getElementById('summaryShipping').textContent = shipping === 0 ? 'Gratis' : `$${shipping.toFixed(2)}`;
        document.getElementById('summaryTotal').textContent = `$${total.toFixed(2)}`;
    }

    finalizarCompra() {
        Swal.fire({
            title: 'Procesando pago...',
            text: 'Por favor espera mientras procesamos tu compra',
            allowOutsideClick: false,
            didOpen: () => {
                Swal.showLoading();
            }
        });

        // Simular procesamiento de pago
        setTimeout(() => {
            Swal.fire({
                icon: 'success',
                title: '¡Compra exitosa!',
                text: 'Tu pedido ha sido procesado correctamente. Recibirás un email de confirmación.',
                confirmButtonText: 'Continuar'
            }).then(() => {
                // Limpiar carrito y cerrar checkout
                this.carrito = [];
                this.guardarCarrito();
                this.actualizarCarrito();
                this.ocultarCheckout();
                
                // Resetear formulario
                document.getElementById('personalDataForm').reset();
                this.precargarDatosFormulario();
            });
        }, 2000);
    }

    // Persistencia de datos
    guardarCarrito() {
        localStorage.setItem('techStore_carrito', JSON.stringify(this.carrito));
    }

    cargarCarrito() {
        const carritoGuardado = localStorage.getItem('techStore_carrito');
        return carritoGuardado ? JSON.parse(carritoGuardado) : [];
    }

    // Precargar datos del formulario
    precargarDatosFormulario() {
        const datosGuardados = localStorage.getItem('techStore_datosUsuario');
        if (datosGuardados) {
            const datos = JSON.parse(datosGuardados);
            document.getElementById('nombre').value = datos.nombre || '';
            document.getElementById('email').value = datos.email || '';
            document.getElementById('telefono').value = datos.telefono || '';
            document.getElementById('direccion').value = datos.direccion || '';

            // Precargar en contacto si existen esos campos
            const nombreContacto = document.getElementById('nombreContacto');
            const emailContacto = document.getElementById('emailContacto');
            if (nombreContacto) nombreContacto.value = datos.nombre || '';
            if (emailContacto) emailContacto.value = datos.email || '';
        }
    }

    // Guardar datos del formulario
    guardarDatosFormulario() {
        const formData = new FormData(document.getElementById('personalDataForm'));
        const datos = {
            nombre: formData.get('nombre'),
            email: formData.get('email'),
            telefono: formData.get('telefono'),
            direccion: formData.get('direccion')
        };
        localStorage.setItem('techStore_datosUsuario', JSON.stringify(datos));
    }
}

// Función global para scroll suave
function scrollToProducts() {
    document.getElementById('productos').scrollIntoView({ 
        behavior: 'smooth' 
    });
}

// Inicializar la aplicación cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    window.techStore = new TechStore();
});

// Guardar datos del formulario cuando se complete
document.getElementById('personalDataForm').addEventListener('change', () => {
    techStore.guardarDatosFormulario();
});
