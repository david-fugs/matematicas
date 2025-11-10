// Datos del carrito de compras
const carritoInicial = [
    { id: 1, nombre: "Laptop", stock: 5, icon: "💻" },
    { id: 2, nombre: "Mouse", stock: 15, icon: "🖱️" },
    { id: 3, nombre: "Teclado", stock: 0, icon: "⌨️" },
    { id: 4, nombre: "Monitor", stock: 8, icon: "🖥️" },
    { id: 5, nombre: "Audífonos", stock: 12, icon: "🎧" },
    { id: 6, nombre: "Webcam", stock: 3, icon: "📷" }
];

let carrito = [...carritoInicial];
let validacionRealizada = false;

// Datos de estudiantes
const estudiantesInicial = [
    { id: 1, nombre: "Ana García", nota: 85, avatar: "👩‍🎓" },
    { id: 2, nombre: "Carlos López", nota: 72, avatar: "👨‍🎓" },
    { id: 3, nombre: "María Silva", nota: 45, avatar: "👩‍🎓" },
    { id: 4, nombre: "Pedro Ruiz", nota: 90, avatar: "👨‍🎓" },
    { id: 5, nombre: "Lucía Torres", nota: 68, avatar: "👩‍🎓" },
    { id: 6, nombre: "Diego Mora", nota: 78, avatar: "👨‍🎓" }
];

let estudiantes = [...estudiantesInicial];
let validacionEstudiantes = false;

// Inicializar la aplicación
function init() {
    renderizarCarrito();
    renderizarEstudiantes();
    
    document.getElementById('validateBtn').addEventListener('click', validarCarrito);
    document.getElementById('resetBtn').addEventListener('click', reiniciar);
    document.getElementById('validateStudents').addEventListener('click', validarEstudiantes);
    document.getElementById('resetStudents').addEventListener('click', reiniciarEstudiantes);
}

// Renderizar items del carrito
function renderizarCarrito() {
    const cartItemsContainer = document.getElementById('cartItems');
    cartItemsContainer.innerHTML = '';
    
    carrito.forEach(producto => {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'cart-item';
        itemDiv.id = `item-${producto.id}`;
        
        itemDiv.innerHTML = `
            <div class="item-icon">${producto.icon}</div>
            <div class="item-name">${producto.nombre}</div>
            <div class="item-stock">
                <span class="stock-label">Stock</span>
                <div class="stock-value ${producto.stock === 0 ? 'zero' : ''}">${producto.stock}</div>
            </div>
        `;
        
        cartItemsContainer.appendChild(itemDiv);
    });
}

// Función principal de validación (implementa el cuantificador ∀)
function validarCarrito() {
    if (validacionRealizada) {
        return;
    }
    
    // Ocultar resultado anterior
    document.getElementById('resultSection').style.display = 'none';
    
    // Animación de validación
    validarConAnimacion();
}

// Validar con animación item por item
function validarConAnimacion() {
    let index = 0;
    let todosValidos = true;
    let productoFallido = null;
    
    const interval = setInterval(() => {
        if (index >= carrito.length) {
            clearInterval(interval);
            mostrarResultado(todosValidos, productoFallido);
            validacionRealizada = true;
            return;
        }
        
        const producto = carrito[index];
        const itemElement = document.getElementById(`item-${producto.id}`);
        
        // Resaltar item actual
        itemElement.style.transform = 'scale(1.05)';
        itemElement.style.boxShadow = '0 15px 40px rgba(102, 126, 234, 0.5)';
        
        setTimeout(() => {
            // Validar: stock > 0
            if (producto.stock > 0) {
                itemElement.classList.add('valid');
                itemElement.innerHTML += '<div class="status-badge valid">✓ Stock Disponible</div>';
            } else {
                itemElement.classList.add('invalid');
                itemElement.innerHTML += '<div class="status-badge invalid">✗ Sin Stock</div>';
                todosValidos = false;
                productoFallido = producto;
            }
            
            itemElement.style.transform = '';
            itemElement.style.boxShadow = '';
            
            index++;
        }, 300);
        
    }, 800);
}

// Mostrar resultado final
function mostrarResultado(exito, productoFallido) {
    const resultSection = document.getElementById('resultSection');
    const resultCard = document.getElementById('resultCard');
    const resultTitle = document.getElementById('resultTitle');
    const resultMessage = document.getElementById('resultMessage');
    
    resultSection.style.display = 'block';
    
    if (exito) {
        resultCard.className = 'result-card success';
        resultTitle.textContent = '¡Validación Exitosa!';
        resultMessage.innerHTML = `
            <strong>∀ producto ∈ carrito: stock > 0</strong><br><br>
            Todos los productos en el carrito tienen stock disponible.<br>
            La condición se cumple para <strong>TODOS</strong> los elementos.
        `;
        
        // Animación de confeti
        lanzarConfeti();
    } else {
        resultCard.className = 'result-card error';
        resultTitle.textContent = '¡Validación Fallida!';
        resultMessage.innerHTML = `
            <strong>∃ producto ∈ carrito: stock ≤ 0</strong><br><br>
            El producto <strong>"${productoFallido.nombre}"</strong> no tiene stock disponible.<br>
            Basta con que <strong>UNO SOLO</strong> no cumpla para que la validación falle.
        `;
    }
    
    // Scroll suave al resultado
    resultSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

// Función de confeti (efecto visual)
function lanzarConfeti() {
    const colors = ['#667eea', '#764ba2', '#4caf50', '#ffd89b', '#ff6b6b'];
    const confettiCount = 50;
    
    for (let i = 0; i < confettiCount; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.style.position = 'fixed';
            confetti.style.left = Math.random() * window.innerWidth + 'px';
            confetti.style.top = '-10px';
            confetti.style.width = '10px';
            confetti.style.height = '10px';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.borderRadius = '50%';
            confetti.style.pointerEvents = 'none';
            confetti.style.zIndex = '9999';
            confetti.style.transition = 'all 3s ease-out';
            
            document.body.appendChild(confetti);
            
            setTimeout(() => {
                confetti.style.top = window.innerHeight + 'px';
                confetti.style.left = (parseFloat(confetti.style.left) + (Math.random() - 0.5) * 200) + 'px';
                confetti.style.opacity = '0';
            }, 50);
            
            setTimeout(() => {
                confetti.remove();
            }, 3000);
        }, i * 30);
    }
}

// Reiniciar la demostración
function reiniciar() {
    carrito = [...carritoInicial];
    validacionRealizada = false;
    
    document.getElementById('resultSection').style.display = 'none';
    renderizarCarrito();
    
    // Scroll al inicio
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Implementación del algoritmo de validación (para mostrar)
// Esta es la función que se explica en el código mostrado
function validarCarritoAlgoritmo(carrito) {
    // ∀ producto ∈ carrito
    for (let i = 0; i < carrito.length; i++) {
        const producto = carrito[i];
        
        // Verificar: stock > 0
        if (producto.stock <= 0) {
            // Si UNO no cumple, retorna false
            return false;
        }
    }
    
    // Si TODOS cumplen, retorna true
    return true;
}

// ==================== SEGUNDO EJEMPLO: ESTUDIANTES ====================

// Renderizar estudiantes
function renderizarEstudiantes() {
    const studentsGrid = document.getElementById('studentsGrid');
    studentsGrid.innerHTML = '';
    
    estudiantes.forEach(estudiante => {
        const card = document.createElement('div');
        card.className = 'student-card';
        card.id = `student-${estudiante.id}`;
        
        card.innerHTML = `
            <div class="student-avatar">${estudiante.avatar}</div>
            <div class="student-name">${estudiante.nombre}</div>
            <div class="student-grade ${estudiante.nota < 60 ? 'low' : ''}">
                <span class="grade-label">Nota Final</span>
                ${estudiante.nota}
            </div>
        `;
        
        studentsGrid.appendChild(card);
    });
}

// Validar estudiantes
function validarEstudiantes() {
    if (validacionEstudiantes) {
        return;
    }
    
    document.getElementById('resultSection2').style.display = 'none';
    validarEstudiantesConAnimacion();
}

// Validar con animación
function validarEstudiantesConAnimacion() {
    let index = 0;
    let todosAprobados = true;
    let estudiantesReprobados = [];
    
    const interval = setInterval(() => {
        if (index >= estudiantes.length) {
            clearInterval(interval);
            mostrarResultadoEstudiantes(todosAprobados, estudiantesReprobados);
            validacionEstudiantes = true;
            return;
        }
        
        const estudiante = estudiantes[index];
        const card = document.getElementById(`student-${estudiante.id}`);
        
        card.style.transform = 'scale(1.1)';
        card.style.boxShadow = '0 15px 40px rgba(0, 172, 193, 0.5)';
        
        setTimeout(() => {
            if (estudiante.nota >= 60) {
                card.classList.add('approved');
                card.innerHTML += '<div class="status-badge-2 approved">✓ Aprobado</div>';
            } else {
                card.classList.add('failed');
                card.innerHTML += '<div class="status-badge-2 failed">✗ Reprobado</div>';
                todosAprobados = false;
                estudiantesReprobados.push(estudiante);
            }
            
            card.style.transform = '';
            card.style.boxShadow = '';
            index++;
        }, 300);
        
    }, 800);
}

// Mostrar resultado estudiantes
function mostrarResultadoEstudiantes(exito, reprobados) {
    const resultSection = document.getElementById('resultSection2');
    const resultCard = document.getElementById('resultCard2');
    const resultTitle = document.getElementById('resultTitle2');
    const resultMessage = document.getElementById('resultMessage2');
    
    resultSection.style.display = 'block';
    
    if (exito) {
        resultCard.className = 'result-card-2 success';
        resultTitle.textContent = '¡Curso Aprobado!';
        resultMessage.innerHTML = `
            <strong>∀ estudiante ∈ Curso: nota ≥ 60</strong><br><br>
            Todos los estudiantes aprobaron con nota mayor o igual a 60.<br>
            El curso puede ser <strong>CERRADO EXITOSAMENTE</strong>.
        `;
        lanzarConfeti();
    } else {
        resultCard.className = 'result-card-2 error';
        resultTitle.textContent = 'Curso No Puede Cerrarse';
        const nombresReprobados = reprobados.map(e => `<strong>${e.nombre}</strong> (${e.nota})`).join(', ');
        resultMessage.innerHTML = `
            <strong>∃ estudiante ∈ Curso: nota < 60</strong><br><br>
            ${reprobados.length === 1 ? 'El estudiante' : 'Los estudiantes'}: ${nombresReprobados}<br>
            ${reprobados.length === 1 ? 'no cumple' : 'no cumplen'} con la nota mínima.<br>
            Basta que <strong>UNO SOLO</strong> repruebe para no poder cerrar el curso.
        `;
    }
    
    resultSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

// Reiniciar estudiantes
function reiniciarEstudiantes() {
    estudiantes = [...estudiantesInicial];
    validacionEstudiantes = false;
    
    document.getElementById('resultSection2').style.display = 'none';
    renderizarEstudiantes();
    
    window.scrollTo({ top: document.querySelector('.second-example-section').offsetTop - 100, behavior: 'smooth' });
}

// Iniciar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', init);
