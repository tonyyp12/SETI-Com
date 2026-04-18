// Menú Hamburguesa (Actualizado y más limpio)
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
const navItems = document.querySelectorAll('.nav-item');

// Activa o desactiva la visibilidad del menú
menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Cierra el menú móvil automáticamente al tocar un enlace
navItems.forEach(item => {
    item.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// Enviar Formulario por WhatsApp
const whatsappForm = document.getElementById('whatsappForm');

if(whatsappForm) {
    whatsappForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const nombre = document.getElementById('nombre').value;
        const mensaje = document.getElementById('mensaje').value;
        
        const urlWhatsApp = 'https://wa.me/529992384648?text=Hola,%20mi%20nombre%20es%20' + encodeURIComponent(nombre) + '.%20' + encodeURIComponent(mensaje);
        
        window.open(urlWhatsApp, '_blank');
    });
}

// Animación Fade-In al hacer scroll
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.fade-in').forEach(element => {
    observer.observe(element);
});

// =========================================
// LÓGICA: Carrusel de Imágenes para Tienda
// =========================================
const carousels = {};

function initCarousels() {
    const tracks = document.querySelectorAll('.carousel-track');
    tracks.forEach(track => {
        carousels[track.id] = {
            index: 0,
            slidesCount: track.querySelectorAll('.carousel-slide').length
        };
        
        // Cambio automático cada 4 segundos
        setInterval(() => {
            moveCarousel(track.id, 1);
        }, 4000);
    });
}

function moveCarousel(trackId, direction) {
    const track = document.getElementById(trackId);
    if (!track) return;

    const data = carousels[trackId];
    data.index += direction;

    if (data.index < 0) {
        data.index = data.slidesCount - 1;
    } else if (data.index >= data.slidesCount) {
        data.index = 0;
    }

    track.style.transform = `translateX(-${data.index * 100}%)`;
}

// Inicializar los carruseles solo si existen en la página
document.addEventListener('DOMContentLoaded', () => {
    if(document.querySelector('.carousel-track')) {
        initCarousels();
    }
});


// =========================================
// LÓGICA: Modal de Servicios de Papelería
// =========================================

// Esta es la base de datos de tus servicios. 
// Aquí cambias el texto y pones el nombre de tus propias fotos.
const modalData = {
    'impresiones': {
        title: 'Copias e Impresiones',
        img: 'foto-impresiones.jpg', // <- Cambia esto por tu imagen de la impresora
        desc: 'Ofrecemos impresiones a color y blanco/negro de alta resolución. Además, contamos con servicio de escaneo de documentos, engargolados y enmicados para proteger tus trabajos importantes. ¡Todo al instante!',
        whatsapp: 'Hola, necesito cotizar unas impresiones/copias.'
    },
    'fotos': {
        title: 'Fotos Infantiles',
        img: 'foto-infantiles.jpg', // <- Cambia esto por tu foto de ejemplo
        desc: 'Fotografías tamaño infantil, credencial, título y pasaporte. Incluye retoque profesional para que salgas excelente. Te entregamos tus fotos impresas y en formato digital en cuestión de minutos.',
        whatsapp: 'Hola, me interesa el servicio de fotos infantiles.'
    },
    'invitaciones': {
        title: 'Diseño de Invitaciones',
        img: 'foto-invitaciones.jpg', // <- Cambia esto por tu foto de invitaciones
        desc: 'Diseñamos y editamos invitaciones personalizadas para tus eventos: bodas, XV años, bautizos, presentaciones y fiestas infantiles. Diseños únicos digitales para enviar por WhatsApp o listas para imprimir.',
        whatsapp: 'Hola, quisiera cotizar el diseño de unas invitaciones.'
    },
    'utiles': {
        title: 'Útiles Escolares',
        img: 'foto-utiles.jpg', // <- Cambia esto por tu foto de papelería
        desc: 'Surtimos tu lista escolar completa. Contamos con una gran variedad de libretas, lápices, colores, pegamentos, cartulinas, mochilas y mucho más, con los mejores precios de la zona.',
        whatsapp: 'Hola, quisiera saber si tienen disponibles algunos útiles escolares.'
    }
};

// Variables del Modal
const modalOverlay = document.getElementById('serviceModal');

function openModal(serviceId) {
    if(!modalOverlay) return;
    
    // Obtener los datos del servicio seleccionado
    const data = modalData[serviceId];
    
    // Rellenar el modal con los datos correspondientes
    document.getElementById('modalImage').src = data.img;
    document.getElementById('modalTitle').textContent = data.title;
    document.getElementById('modalDesc').textContent = data.desc;
    document.getElementById('modalBtn').href = `https://wa.me/529992384648?text=${encodeURIComponent(data.whatsapp)}`;
    
    // Mostrar el modal con una leve animación
    modalOverlay.style.display = 'flex';
    setTimeout(() => {
        modalOverlay.classList.add('active');
    }, 10);
}

function closeModal() {
    if(!modalOverlay) return;
    
    // Ocultar suavemente
    modalOverlay.classList.remove('active');
    setTimeout(() => {
        modalOverlay.style.display = 'none';
    }, 300);
}

// Cerrar el modal si el usuario da clic afuera de la caja blanca (en lo oscuro)
window.addEventListener('click', function(event) {
    if (event.target === modalOverlay) {
        closeModal();
    }
});
