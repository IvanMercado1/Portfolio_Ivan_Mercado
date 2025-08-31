document.addEventListener('DOMContentLoaded', () => {
    // Efecto de escritura automática
    const typedStrings = ["Estudiante", "Entusiasta de la Tecnología"];
    let currentString = 0;
    let currentChar = 0;
    let isDeleting = false;
    const typedTextElement = document.getElementById('tipeado-texto');

    function typeWriter() {
        if (!typedTextElement) return; // Asegurarse de que el elemento existe

        const fullString = typedStrings[currentString];

        if (isDeleting) {
            typedTextElement.textContent = fullString.substring(0, currentChar - 1);
            currentChar--;
        } else {
            typedTextElement.textContent = fullString.substring(0, currentChar + 1);
            currentChar++;
        }

        if (!isDeleting && currentChar === fullString.length) {
            isDeleting = true;
            setTimeout(typeWriter, 1500);
        } else if (isDeleting && currentChar === 0) {
            isDeleting = false;
            currentString = (currentString + 1) % typedStrings.length;
            setTimeout(typeWriter, 500);
        } else {
            setTimeout(typeWriter, isDeleting ? 50 : 100);
        }
    }

    // Iniciar el efecto cuando la página cargue
    setTimeout(typeWriter, 1000);

    // Smooth scrolling para enlaces internos
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });

                // Cerrar el menú móvil si está abierto
                const navbarLinks = document.querySelector('.navbar-links');
                if (navbarLinks && navbarLinks.classList.contains('active')) {
                    navbarLinks.classList.remove('active');
                }
            }
        });
    });

    // Formulario de contacto
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('¡Gracias por tu mensaje! Me pondré en contacto contigo pronto.');
            contactForm.reset();
        });
    }

    // Toggle para el menú de navegación móvil
    const menuToggle = document.querySelector('.menu-toggle');
    const navbarLinks = document.querySelector('.navbar-links');

    if (menuToggle && navbarLinks) {
        menuToggle.addEventListener('click', () => {
            navbarLinks.classList.toggle('active');
        });
    }
});

