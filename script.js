document.addEventListener('DOMContentLoaded', () => {
    // Efecto de escritura automática para el texto de la sección de inicio
    const typedStrings = ["Estudiante", "Entusiasta de la Tecnología"];
    let currentString = 0;
    let currentChar = 0;
    let isDeleting = false;
    const typedTextElement = document.getElementById('tipeado-texto');

    function typeWriter() {
        if (!typedTextElement) return; 

        const fullString = typedStrings[currentString];

        // Lógica para simular la escritura y borrado de texto
        if (isDeleting) {
            typedTextElement.textContent = fullString.substring(0, currentChar - 1);
            currentChar--;
        } else {
            typedTextElement.textContent = fullString.substring(0, currentChar + 1);
            currentChar++;
        }

        // Control de la velocidad y el cambio entre escribir y borrar
        if (!isDeleting && currentChar === fullString.length) {
            isDeleting = true;
            setTimeout(typeWriter, 1500); // Pausa antes de borrar
        } else if (isDeleting && currentChar === 0) {
            isDeleting = false;
            currentString = (currentString + 1) % typedStrings.length; // Pasa a la siguiente cadena
            setTimeout(typeWriter, 500); // Pausa antes de escribir la siguiente
        } else {
            setTimeout(typeWriter, isDeleting ? 50 : 100); // Velocidad de escritura/borrado
        }
    }

    // Iniciar el efecto de escritura automática cuando la página cargue
    setTimeout(typeWriter, 1000);

    // Smooth scrolling para todos los enlaces internos (anclas)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault(); // Previene el comportamiento de salto instantáneo
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                // Desplazamiento suave a la sección objetivo
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });

                // Cierra el menú de navegación móvil si está abierto después de hacer clic en un enlace
                const navbarLinks = document.querySelector('.navbar-links');
                if (navbarLinks && navbarLinks.classList.contains('active')) {
                    navbarLinks.classList.remove('active');
                }
            }
        });
    });

    // Manejo del formulario de contacto
    const contactForm = document.getElementById('contactoForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            //e.preventDefault(); // Previene el envío por defecto del formulario
            //alert('¡Gracias por tu mensaje! Me pondré en contacto contigo pronto.');
            //contactForm.reset(); // Limpia los campos del formulario
        }); 
    }

    // Toggle para el menú de navegación móvil
    const menuToggle = document.querySelector('.menu-toggle');
    const navbarLinks = document.querySelector('.navbar-links');

    if (menuToggle && navbarLinks) {
        menuToggle.addEventListener('click', () => {
            // Alterna la clase 'active' para mostrar/ocultar el menú móvil
            navbarLinks.classList.toggle('active');
        });
    }
});

