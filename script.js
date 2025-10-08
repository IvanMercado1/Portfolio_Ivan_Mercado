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


    // Smooth scrolling para todos los enlaces internos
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

    // Toggle para el menú de navegación móvil
    const menuToggle = document.querySelector('.menu-toggle');
    const navbarLinks = document.querySelector('.navbar-links');

    if (menuToggle && navbarLinks) {
        menuToggle.addEventListener('click', () => {
            // Alterna la clase 'active' para mostrar/ocultar el menú móvil
            navbarLinks.classList.toggle('active');
        });
    }


    // Botón "Volver arriba" que aparece al hacer scroll
    const backToTopButton = document.getElementById('back-to-top');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) { // Muestra el botón después de 300px de scroll
            backToTopButton.classList.add('show');
        } else {
            backToTopButton.classList.remove('show');
        }
    });

    backToTopButton.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Validación del formulario de contacto
    const contactForm = document.getElementById('contactoForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault(); // Previene el envío por defecto del formulario para validar

            let isValid = true; // Se inicializa isValid dentro del evento submit

            // Limpiar mensajes de error previos
            document.querySelectorAll('.error-message').forEach(errorDiv => {
                errorDiv.textContent = '';
                errorDiv.style.display = 'none';
            });

            // Validar Nombre Completo
            const nameInput = document.getElementById('name');
            const nameError = document.getElementById('name-error');
            if (nameInput.value.trim() === '') {
                nameError.textContent = 'El nombre es obligatorio.';
                nameError.style.display = 'block';
                isValid = false;
            }

            // Validar Correo Electrónico
            const emailInput = document.getElementById('email');
            const emailError = document.getElementById('email-error');
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (emailInput.value.trim() === '') {
                emailError.textContent = 'El correo electrónico es obligatorio.';
                emailError.style.display = 'block';
                isValid = false;
            } else if (!emailPattern.test(emailInput.value.trim())) {
                emailError.textContent = 'Por favor, introduce un correo electrónico válido.';
                emailError.style.display = 'block';
                isValid = false;
            }

            // Validar Mensaje
            const messageInput = document.getElementById('message');
            const messageError = document.getElementById('message-error');
            if (messageInput.value.trim() === '') {
                messageError.textContent = 'El mensaje no puede estar vacío.';
                messageError.style.display = 'block';
                isValid = false;
            }

            if (isValid) {
                // Si el formulario es válido, se puede enviar.

                const subjectInput = document.getElementById('subject'); 

                localStorage.setItem('contact_name', nameInput.value.trim());
                localStorage.setItem('contact_email', emailInput.value.trim());
                if (subjectInput) { // Guardar solo si el campo de asunto existe
                    localStorage.setItem('contact_subject', subjectInput.value.trim());
                }
                localStorage.setItem('contact_message', messageInput.value.trim());

                alert('¡Gracias por tu mensaje! Me pondré en contacto contigo pronto.');
                contactForm.submit(); // Envía el formulario si es válido
                contactForm.reset(); // Limpia los campos del formulario
            }
        });
    }

    // Efecto dinámico: mostrar/ocultar testimonios
    document.querySelectorAll('.btn-toggle-testimonio').forEach(button => {
        button.addEventListener('click', () => {
            const parentTarjeta = button.closest('.tarjeta-referencia');
            const testimonioCompleto = parentTarjeta.querySelector('.testimonio-completo');

            if (testimonioCompleto.style.display === 'none' || testimonioCompleto.style.display === '') {
                testimonioCompleto.style.display = 'block';
                button.textContent = 'Ver menos';
            } else {
                testimonioCompleto.style.display = 'none';
                button.textContent = 'Ver más';
            }
        });
    });

    // Mostrar la fecha actual en el pie de página
    const currentDateSpan = document.getElementById('current-date');
    const currentYearSpan = document.getElementById('current-year');
    if (currentDateSpan) {
        const today = new Date();
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        currentDateSpan.textContent = today.toLocaleDateString('es-ES', options);
    }
    if (currentYearSpan) {
        const today = new Date();
        currentYearSpan.textContent = today.getFullYear();
    }

    // Cargar datos guardados en localStorage al cargar la página
    window.addEventListener('load', () => {
        const savedName = localStorage.getItem('contact_name');
        const savedEmail = localStorage.getItem('contact_email');
        const savedSubject = localStorage.getItem('contact_subject');
        const savedMessage = localStorage.getItem('contact_message');
        if (savedName) document.getElementById('name').value = savedName;
        if (savedEmail) document.getElementById('email').value = savedEmail;
        const subjectInput = document.getElementById('subject');
        if (savedSubject && subjectInput) {
            subjectInput.value = savedSubject;
        }
        if (savedMessage) document.getElementById('message').value = savedMessage;
    });

    const themeToggleBtn = document.getElementById('theme-toggle');
    const body = document.body;

    // Cargar tema guardado o usar preferencia del sistema
    function loadTheme() {
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme) {
            if (savedTheme === 'dark') {
                body.classList.add('dark-theme');
                themeToggleBtn.innerHTML = '<i class="fas fa-sun"></i>';
            } else {
                body.classList.remove('dark-theme');
                themeToggleBtn.innerHTML = '<i class="fas fa-moon"></i>';
            }
        } else {
            // Detectar preferencia del sistema
            if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
                body.classList.add('dark-theme');
                themeToggleBtn.innerHTML = '<i class="fas fa-sun"></i>';
            } else {
                body.classList.remove('dark-theme');
                themeToggleBtn.innerHTML = '<i class="fas fa-moon"></i>';
            }
        }
    }

    loadTheme();

    // Alternar tema claro/oscuro al hacer clic en el botón
    themeToggleBtn.addEventListener('click', () => {
        body.classList.toggle('dark-theme');
        if (body.classList.contains('dark-theme')) {
            themeToggleBtn.innerHTML = '<i class="fas fa-sun"></i>';
            localStorage.setItem('theme', 'dark');
        } else {
            themeToggleBtn.innerHTML = '<i class="fas fa-moon"></i>';
            localStorage.setItem('theme', 'light');
        }
    });
});



    