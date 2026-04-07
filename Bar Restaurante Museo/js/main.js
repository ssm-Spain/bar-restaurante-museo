document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Sticky Header
    const header = document.getElementById('main-header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 2. Mobile Menu Toggle
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    mobileBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = mobileBtn.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
            // Ensure header text color is dark when menu is open and we are at the top
            header.classList.add('scrolled'); 
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
            if (window.scrollY <= 50) {
                header.classList.remove('scrolled');
            }
        }
    });

    // Close mobile menu when clicking a link
    const links = document.querySelectorAll('.nav-links a');
    links.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            const icon = mobileBtn.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        });
    });

    // 3. Formulario de Reservas - Simulación de Envío
    const form = document.getElementById('reserva-form');
    const formMsg = document.getElementById('form-msg');

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Simular carga
        const btn = form.querySelector('button[type="submit"]');
        const originalText = btn.innerHTML;
        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Procesando...';
        btn.disabled = true;

        setTimeout(() => {
            // Mostrar mensaje de éxito
            formMsg.innerHTML = '¡Gracias por tu reserva! Nos pondremos en contacto pronto para confirmar.';
            formMsg.classList.add('success');
            
            // Resetear formulario
            form.reset();
            btn.innerHTML = originalText;
            btn.disabled = false;

            // Limpiar mensaje después de 5 segundos
            setTimeout(() => {
                formMsg.innerHTML = '';
                formMsg.classList.remove('success');
            }, 5000);

        }, 1500); // 1.5s delay falso para simular red
    });

    // 4. Input de Fecha: Restringir a fechas futuras
    const today = new Date().toISOString().split('T')[0];
    const dateInput = document.getElementById('fecha');
    if(dateInput) {
        dateInput.setAttribute('min', today);
    }
});
