document.addEventListener('DOMContentLoaded', () => {
    // 1. Efecto Máquina de Escribir (Typewriter Effect)
    const sloganElement = document.querySelector('.slogan-text');
    if (sloganElement) {
        const text = sloganElement.textContent.trim();
        sloganElement.textContent = ''; // Limpiar el texto original
        let i = 0;
        
        function typeWriter() {
            if (i < text.length) {
                sloganElement.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 50); // Velocidad de escritura: 50ms
            }
        }
        
        // Inicia el efecto después de un breve retraso
        setTimeout(typeWriter, 500); 
    }

    // 2. Manejo Básico de Formulario (Solo para demostración/UX)
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Simulación de envío exitoso
            alert('¡Gracias por tu interés! Nos pondremos en contacto contigo pronto para tu diagnóstico de seguridad.');
            this.reset(); // Limpiar el formulario
            
            // NOTA: Para un uso real, aquí se debe usar fetch() o AJAX para enviar los datos a un servidor o a un servicio de correo (como EmailJS o un backend).
        });
    }

    // 3. Resaltar enlace de navegación activo al hacer scroll
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.main-nav a');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            // Detecta cuando la sección está en el 20% superior del viewport
            if (scrollY >= sectionTop - 150) { 
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(a => {
            a.classList.remove('active');
            if (a.getAttribute('href').includes(current)) {
                a.classList.add('active');
            }
        });
    });
});