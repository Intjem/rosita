
 

let carrito = JSON.parse(localStorage.getItem('carrito')) || [];


document.addEventListener('DOMContentLoaded', () => {
    actualizarContador();
    renderizarCarrito();
});


function agregarAlCarrito(id, nombre, precio, imagen) {
    const productoExistente = carrito.find(item => item.id === id);

    if (productoExistente) {
        productoExistente.cantidad++;
    } else {
        carrito.push({
            id,
            nombre,
            precio,
            imagen,
            cantidad: 1
        });
    }

    guardarCarrito();
    actualizarContador();
    renderizarCarrito();
    
    
    alertaProductoAñadido(nombre);
}


function guardarCarrito() {
    localStorage.setItem('carrito', JSON.stringify(carrito));
}


function actualizarContador() {
    const contador = document.getElementById('cart-count');
    if (contador) {
        const total = carrito.reduce((acc, item) => acc + item.cantidad, 0);
        contador.innerText = total;
        contador.style.display = total > 0 ? 'flex' : 'none';
    }
}


function toggleCarrito() {
    const cartSidebar = document.getElementById('cart-sidebar');
    if (cartSidebar) {
        cartSidebar.classList.toggle('translate-x-full');
    }
}


function renderizarCarrito() {
    const cartItemsContainer = document.getElementById('cart-items');
    const cartTotalElement = document.getElementById('cart-total');
    
    if (!cartItemsContainer) return;

    cartItemsContainer.innerHTML = '';
    let total = 0;

    if (carrito.length === 0) {
        cartItemsContainer.innerHTML = '<p class="text-gray-500 text-center py-8">Tu carrito está vacío.</p>';
    } else {
        carrito.forEach(item => {
            const subtotal = item.precio * item.cantidad;
            total += subtotal;

            const div = document.createElement('div');
            div.className = 'flex items-center gap-4 mb-4 pb-4 border-b border-gray-200';
            div.innerHTML = `
                <img src="${item.imagen}" class="w-16 h-16 object-cover rounded" alt="${item.nombre}">
                <div class="flex-1">
                    <h4 class="font-bold text-sm uppercase">${item.nombre}</h4>
                    <p class="text-orange-600 text-sm">Bs. ${item.precio.toFixed(2)} x ${item.cantidad}</p>

                </div>
                <button onclick="eliminarDelCarrito('${item.id}')" class="text-red-500 hover:text-red-700">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                </button>
            `;
            cartItemsContainer.appendChild(div);
        });
    }

    if (cartTotalElement) {
        cartTotalElement.innerText = `Bs. ${total.toFixed(2)}`;
    }
}


function eliminarDelCarrito(id) {
    carrito = carrito.filter(item => item.id !== id);
    guardarCarrito();
    actualizarContador();
    renderizarCarrito();
}


function vaciarCarrito() {
    if (confirm('¿Estás seguro de vaciar el carrito?')) {
        carrito = [];
        guardarCarrito();
        actualizarContador();
        renderizarCarrito();
    }
}


function alertaProductoAñadido(nombre) {
    const toast = document.createElement('div');
    toast.className = 'fixed bottom-5 left-5 bg-green-600 text-white px-6 py-3 rounded shadow-xl z-50 animate-bounce';
    toast.innerHTML = `🛒 <strong>${nombre}</strong> añadido al carrito`;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 2500);
}
