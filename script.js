document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle logic
    const menuToggle = document.querySelector('.mobile-menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            menuToggle.classList.toggle('active');
        });
    }

    // Scroll Reveal Animation (Native Intersection Observer)
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const animateOnScroll = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal');
                animateOnScroll.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Apply reveal to elements
    const elementsToAnimate = document.querySelectorAll('.bake-card, .specials-wrapper, .hero-text, .hero-image-container');
    elementsToAnimate.forEach(el => {
        el.style.opacity = '0';
        animateOnScroll.observe(el);
    });

    // Nav Background change on scroll
    const header = document.querySelector('#main-header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.boxShadow = '0 10px 30px rgba(61, 43, 31, 0.05)';
            header.style.padding = '16px 0';
        } else {
            header.style.boxShadow = 'none';
            header.style.padding = '24px 0';
        }
    });

    // Simple smooth scroll (in addition to CSS)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});
