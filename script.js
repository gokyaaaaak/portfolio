document.addEventListener('DOMContentLoaded', () => {
    // Reveal Animations with Intersection Observer
    const revealElements = document.querySelectorAll('.reveal, .reveal-delay-1, .reveal-delay-2, .reveal-delay-3, .reveal-delay-4, .reveal-delay-5');

    const revealCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Optional: Stop observing once revealed
                // observer.unobserve(entry.target);
            }
        });
    };

    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver(revealCallback, revealOptions);

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    // Subtly parallax background shapes based on scroll
    const shape1 = document.querySelector('.bg-shape-1');
    const shape2 = document.querySelector('.bg-shape-2');
    
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        shape1.style.transform = `translateY(${scrolled * 0.2}px)`;
        shape2.style.transform = `translateY(${scrolled * 0.1}px)`;
    });

    // Make Navbar background solid on scroll
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(10, 14, 23, 0.95)';
            navbar.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.background = 'rgba(10, 14, 23, 0.7)';
            navbar.style.boxShadow = 'none';
        }
    });

    // Trigger hero text active state on load
    setTimeout(() => {
        const heroText = document.querySelector('.hero-content.reveal');
        if (heroText) {
            heroText.classList.add('active');
        }
    }, 100);
});
