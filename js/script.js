/* Intersection Observer for Reveal animations */
document.addEventListener('DOMContentLoaded', () => {
    const reveals = document.querySelectorAll('.reveal');

    const revealOnScroll = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // stop observing once it's revealed
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15
    });

    reveals.forEach(reveal => {
        revealOnScroll.observe(reveal);
    });

    /* Smooth Scrolling for Anchor Links */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    /* Sticky Header opacity on scroll */
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('py-4');
            header.classList.remove('py-6');
            header.classList.add('shadow-sm');
        } else {
            header.classList.add('py-6');
            header.classList.remove('py-4');
            header.classList.remove('shadow-sm');
        }
    });

    /* Console message for curiosity */
    console.log('Portfolio de Helton Smith cargado con éxito. ¡Bienvenido Reclutador!');
});
