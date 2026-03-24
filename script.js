document.addEventListener('DOMContentLoaded', () => {
    // Initialize Animate On Scroll (AOS)
    AOS.init({
        duration: 800,
        easing: 'ease-in-out',
        once: true,
        offset: 50
    });

    // Navbar Scroll Effect
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const closeMenuBtn = document.getElementById('close-menu-btn');
    const mobileNav = document.getElementById('mobile-nav');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    const toggleMenu = () => {
        mobileNav.classList.toggle('active');
        // Prevent body scroll when menu is open
        document.body.style.overflow = mobileNav.classList.contains('active') ? 'hidden' : 'auto';
    };

    mobileMenuBtn.addEventListener('click', toggleMenu);
    closeMenuBtn.addEventListener('click', toggleMenu);

    mobileLinks.forEach(link => {
        link.addEventListener('click', toggleMenu);
    });

    // Scroll Aware Sticky Mobile CTA
    const stickyCta = document.getElementById('sticky-cta');
    const heroCtaContainer = document.querySelector('.hero-ctas');

    if (stickyCta && heroCtaContainer) {
        // Intersection Observer to track if the hero CTAs are visible
        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                // If the hero CTA is NOT intersecting (out of view), show sticky CTA
                if (!entry.isIntersecting) {
                    // Make sure we are in mobile view
                    if (window.innerWidth <= 768) {
                        stickyCta.classList.add('show');
                    }
                } else {
                    stickyCta.classList.remove('show');
                }
            });
        }, observerOptions);

        observer.observe(heroCtaContainer);
        
        // Handle window resize
        window.addEventListener('resize', () => {
            if (window.innerWidth > 768) {
                stickyCta.classList.remove('show');
            }
        });
    }

    // Form Submission Handling (Optional UX improvement for Formspree/Netlify)
    const callbackForm = document.getElementById('callbackForm');
    if (callbackForm) {
        callbackForm.addEventListener('submit', (e) => {
            // Uncomment the following line to handle via fetch if needed
            // e.preventDefault();
            console.log("Form Submitted");
        });
    }
});
