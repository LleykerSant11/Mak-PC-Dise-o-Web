document.addEventListener('DOMContentLoaded', () => {
    // Seleccionamos los elementos
    const botonesNav = document.querySelectorAll('.btn-nav');
    const paneles = document.querySelectorAll('.panel-info');
    const overlay = document.getElementById('overlay');

    // Función para cerrar todo
    function cerrarTodo() {
        paneles.forEach(panel => panel.classList.remove('mostrar'));
        botonesNav.forEach(btn => btn.classList.remove('activo'));
        overlay.classList.add('oculto');
    }

    // Evento click para cada botón del menú
    botonesNav.forEach(boton => {
        boton.addEventListener('click', (e) => {
            const targetId = boton.getAttribute('data-target');
            const panelTarget = document.getElementById(targetId);
            
            // Si el botón ya estaba activo, cerramos todo (toggle off)
            if (boton.classList.contains('activo')) {
                cerrarTodo();
            } else {
                // 1. Cerramos cualquier otro panel abierto primero
                cerrarTodo(); 
                
                // 2. Activamos el actual
                boton.classList.add('activo');
                if (panelTarget) {
                    panelTarget.classList.add('mostrar');
                    overlay.classList.remove('oculto');
                }
            }
        });
    });

    // Cerrar si se hace click en el overlay (fuera del menú)
    overlay.addEventListener('click', cerrarTodo);

    // Cerrar si se presiona la tecla ESC
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            cerrarTodo();
        }
    });
});


document.addEventListener('DOMContentLoaded', () => {
    // 1. Selecciona los elementos clave usando sus IDs
    const botonAbrirCarrito = document.getElementById('abrir-carrito'); 
    const carritoLateral = document.getElementById('carrito-lateral'); 
    const botonCerrarCarrito = document.getElementById('cerrar-carrito');
    const overlay = document.getElementById('overlay');

    // 2. Función para abrir el carrito
    const abrirCarrito = (e) => {
        // Previene la acción por defecto del enlace (evita que se recargue la página o vaya a #)
        e.preventDefault(); 
        
        // Muestra el carrito deslizándolo (clase 'abierto' en CSS)
        carritoLateral.classList.add('abierto');
        
        // Muestra el fondo oscuro
        overlay.classList.add('activo');
        overlay.classList.remove('oculto');
        
        // Opcional: Bloquea el scroll en el cuerpo de la página principal
        document.body.style.overflow = 'hidden'; 
    };

    // 3. Función para cerrar el carrito
    const cerrarCarrito = () => {
        // Oculta el carrito
        carritoLateral.classList.remove('abierto');
        
        // Oculta el fondo oscuro
        overlay.classList.remove('activo');
        overlay.classList.add('oculto');
        
        // Restaura el scroll en el cuerpo
        document.body.style.overflow = ''; 
    };

    // 4. Asignar Event Listeners

    // Abre el carrito cuando se hace clic en el enlace del carrito en el encabezado
    if (botonAbrirCarrito) {
        botonAbrirCarrito.addEventListener('click', abrirCarrito);
    }

    // Cierra el carrito cuando se hace clic en el botón 'X'
    if (botonCerrarCarrito) {
        botonCerrarCarrito.addEventListener('click', cerrarCarrito);
    }
    
    // Cierra el carrito al hacer clic en el fondo oscuro (overlay)
    if (overlay) {
        overlay.addEventListener('click', cerrarCarrito);
    }
});