// Variables globales
const CODIGO_NORMAL = "castilla"; // Código normal
const CODIGO_ESPECIAL = "fernandez"; // Código especial que muestra resultado
let codigoUsado = ""; // Almacena qué código se usó
let intentosRojo = 0;
let tamanoBotoVerde = 150;

// Función para verificar el código
function verificarCodigo() {
    const codigo = document.getElementById('codigoInput').value.toLowerCase();
    const mensaje = document.getElementById('mensaje-error');
    
    if (codigo === CODIGO_NORMAL || codigo === CODIGO_ESPECIAL) {
        codigoUsado = codigo;
        mensaje.textContent = '';
        
        // Si es fernandez, ir a pantalla 6 (ver mensajes)
        if (codigo === CODIGO_ESPECIAL) {
            cargarMensajosGuardados();
            irAPantalla(6);
        } else {
            // Si es código normal, ir a pantalla 2 (juego)
            irAPantalla(2);
        }
    } else {
        mensaje.textContent = 'Código incorrecto. Intenta de nuevo.';
        document.getElementById('codigoInput').value = '';
        document.getElementById('codigoInput').focus();
    }
}

// Permitir entrar con la tecla Enter
document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('codigoInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            verificarCodigo();
        }
    });
});

// Función para ir a una pantalla específica
function irAPantalla(numero) {
    // Ocultar todas las pantallas
    document.querySelectorAll('.pantalla').forEach(pantalla => {
        pantalla.classList.remove('activa');
    });
    
    // Mostrar la pantalla específica
    document.getElementById('pantalla' + numero).classList.add('activa');
    
    // Reiniciar variables si es la pantalla 2
    if (numero === 2) {
        intentosRojo = 0;
        tamanoBotoVerde = 150;
        actualizarContador();
        resetearPosicionBotoRojo();
    }
    
    // Cambiar título si es pantalla 3
    if (numero === 3) {
        const titulo = document.getElementById('titulo-pantalla3');
        if (codigoUsado === CODIGO_ESPECIAL) {
            titulo.textContent = 'Agregar nuevo mensaje';
        } else {
            titulo.textContent = 'Sorprendeme';
        }
        document.getElementById('textArea').value = '';
        document.getElementById('confirmacion').textContent = '';
    }
}

// Función para actualizar el contador
function actualizarContador() {
    const contador = document.getElementById('contador');
    if (intentosRojo === 0) {
        contador.textContent = '';
    } else {
        contador.textContent = `Has intentado pulsar el botón incorrecto ${intentosRojo} veces`;
    }
}

// Función para resetear la posición del botón rojo
function resetearPosicionBotoRojo() {
    const botonRojo = document.getElementById('botonRojo');
    const botonVerde = document.getElementById('botonVerde');
    
    botonRojo.style.position = 'relative';
    botonRojo.style.left = '0px';
    botonRojo.style.top = '0px';
    
    // Resetear también el botón verde
    botonVerde.style.width = '150px';
    botonVerde.style.padding = '20px 40px';
}

// Función para escapar del botón rojo
function escaparRojo() {
    intentosRojo++;
    const botonRojo = document.getElementById('botonRojo');
    const botonVerde = document.getElementById('botonVerde');
    const contenedor = document.querySelector('.contenedor-botones');
    const pantalla = document.getElementById('pantalla2');
    
    // Aumentar el tamaño del botón verde
    tamanoBotoVerde += 20;
    botonVerde.style.width = tamanoBotoVerde + 'px';
    botonVerde.style.padding = (20 + (tamanoBotoVerde - 150) / 10) + 'px ' + (40 + (tamanoBotoVerde - 150) / 5) + 'px';
    
    // Obtener dimensiones reales de la ventana
    const windowWidth = window.innerWidth;
    const windowHeight = window.innerHeight;
    
    // Mover el botón rojo a una posición aleatoria pero dentro de la ventana
    let posX = (Math.random() * (windowWidth - 200)) - (windowWidth / 2 - 100);
    let posY = (Math.random() * (windowHeight - 200)) - (windowHeight / 2 - 100);
    
    // Limitar las posiciones para que no se salga
    posX = Math.max(-windowWidth / 2 + 100, Math.min(posX, windowWidth / 2 - 100));
    posY = Math.max(-windowHeight / 2 + 100, Math.min(posY, windowHeight / 2 - 100));
    
    botonRojo.style.position = 'fixed';
    botonRojo.style.left = (windowWidth / 2 + posX) + 'px';
    botonRojo.style.top = (windowHeight / 2 + posY) + 'px';
    botonRojo.style.transition = 'all 0.15s ease';
    
    // Actualizar el contador
    actualizarContador();
}

// Función para presionar el botón verde
function presionarVerde() {
    if (codigoUsado === CODIGO_ESPECIAL) {
        irAPantalla(3); // Ir a pantalla de texto
    } else {
        irAPantalla(3); // También ir a pantalla de texto
    }
}

// Función para enviar el texto
function enviarTexto() {
    const texto = document.getElementById('textArea').value;
    const confirmacion = document.getElementById('confirmacion');
    
    if (texto.trim() === '') {
        confirmacion.style.color = '#e74c3c';
        confirmacion.textContent = 'Por favor, escribe algo...';
        return;
    }
    
    // Guardar el mensaje (funciona para ambos códigos)
    guardarMensaje(texto);
    document.getElementById('textArea').value = '';
    confirmacion.textContent = '';
    
    // Siempre volver al inicio
    irAPantalla(1);
}

// Función para guardar mensajes en localStorage
function guardarMensaje(texto) {
    let mensajes = JSON.parse(localStorage.getItem('mensajesTodos')) || [];
    mensajes.push({
        texto: texto,
        fecha: new Date().toLocaleDateString()
    });
    localStorage.setItem('mensajesTodos', JSON.stringify(mensajes));
}

// Función para eliminar un mensaje
function eliminarMensaje(index) {
    let mensajes = JSON.parse(localStorage.getItem('mensajesTodos')) || [];
    mensajes.splice(index, 1);
    localStorage.setItem('mensajesTodos', JSON.stringify(mensajes));
    cargarMensajosGuardados();
}

// Función para cargar mensajes guardados
function cargarMensajosGuardados() {
    let mensajes = JSON.parse(localStorage.getItem('mensajesTodos')) || [];
    const contenedor = document.getElementById('contenedorMensajes');
    
    if (contenedor) {
        contenedor.innerHTML = '';
        
        if (mensajes.length === 0) {
            contenedor.innerHTML = '<p class="sin-mensajes">Aún no hay mensajes. ¡Sé el primero!</p>';
        } else {
            mensajes.forEach((msg, index) => {
                const div = document.createElement('div');
                div.className = 'mensaje-item';
                div.innerHTML = `
                    <div class="mensaje-contenido">
                        <p class="mensaje-texto">${msg.texto}</p>
                        <p class="mensaje-fecha">${msg.fecha}</p>
                    </div>
                    <button class="btn-eliminar" onclick="eliminarMensaje(${index})" title="Eliminar">🗑️</button>
                `;
                contenedor.appendChild(div);
            });
        }
    }
}

// Permitir enviar con Ctrl+Enter
document.addEventListener('DOMContentLoaded', function() {
    if (document.getElementById('textArea')) {
        document.getElementById('textArea').addEventListener('keydown', function(e) {
            if (e.ctrlKey && e.key === 'Enter') {
                enviarTexto();
            }
        });
    }
});
