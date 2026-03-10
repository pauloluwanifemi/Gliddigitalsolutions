/* ===== script.js - Glid Digital Solutions ===== */
/* All interactive functionality: mobile menu, counters, form, FAQ, etc. */

document.addEventListener('DOMContentLoaded', function() {
    "use strict";

    // ----- Set current year in footer -----
    const yearSpan = document.getElementById('current-year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // ----- Mobile menu toggle -----
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', function(e) {
            e.stopPropagation();
            navMenu.classList.toggle('active');
        });

        // Close menu when clicking outside
        document.addEventListener('click', function(event) {
            if (navMenu.classList.contains('active') &&
                !navMenu.contains(event.target) &&
                !menuToggle.contains(event.target)) {
                navMenu.classList.remove('active');
            }
        });

        // Close menu on window resize (if menu is open and screen becomes larger)
        window.addEventListener('resize', function() {
            if (window.innerWidth > 992 && navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
            }
        });
    }

    // ----- Animated Counters (only once) -----
    const counters = document.querySelectorAll('.counter');
    let counted = false;

    function animateCounters() {
        counters.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            const count = +counter.innerText;
            const speed = 200;
            const increment = target / speed;

            if (count < target) {
                counter.innerText = Math.ceil(count + increment);
                setTimeout(animateCounters, 10);
            } else {
                counter.innerText = target;
            }
        });
    }

    function checkCounterVisibility() {
        if (counted) return;
        const countersSection = document.querySelector('.about-stats');
        if (!countersSection) return;

        const sectionPosition = countersSection.getBoundingClientRect().top;
        const screenPosition = window.innerHeight / 1.3;

        if (sectionPosition < screenPosition) {
            animateCounters();
            counted = true;
        }
    }

    // Run once on load, then on scroll
    checkCounterVisibility();

    // ----- Contact Form Submission (Demo) -----
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // Hide form, show success message
            contactForm.style.display = 'none';
            const successMessage = document.getElementById('formSuccess');
            if (successMessage) {
                successMessage.style.display = 'block';
            }

            // Reset after 5 seconds (for demo – remove in production)
            setTimeout(() => {
                contactForm.reset();
                contactForm.style.display = 'block';
                if (successMessage) {
                    successMessage.style.display = 'none';
                }
            }, 5000);
        });
    }

    // ----- Lead Form Submission (demo) -----
    const leadForm = document.getElementById('leadForm');
    if (leadForm) {
        leadForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Thank you! We’ll contact you shortly with your free website audit.');
            leadForm.reset();
        });
    }

    // ----- FAQ Accordion -----
    const faqQuestions = document.querySelectorAll('.faq-question');
    faqQuestions.forEach(question => {
        question.addEventListener('click', function() {
            const faqItem = this.parentElement;
            faqItem.classList.toggle('active');

            // Close other open FAQ items
            faqQuestions.forEach(other => {
                if (other !== this) {
                    other.parentElement.classList.remove('active');
                }
            });
        });
    });

    // ----- Smooth Scroll for Anchor Links -----
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;

            e.preventDefault();
            const targetElement = document.querySelector(href);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });

                // Close mobile menu if open
                if (navMenu && navMenu.classList.contains('active')) {
                    navMenu.classList.remove('active');
                }
            }
        });
    });

    // ----- Sticky Header (hide on scroll down, show on scroll up) -----
    const header = document.querySelector('.header');
    let lastScrollTop = 0;

    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

        if (scrollTop > lastScrollTop && scrollTop > 100) {
            // Scrolling down
            header.style.transform = 'translateY(-100%)';
        } else {
            // Scrolling up
            header.style.transform = 'translateY(0)';
        }
        lastScrollTop = scrollTop;

        // Check counter visibility again (if not counted yet)
        checkCounterVisibility();
    });

    // ----- Active Navigation Link Based on Current Page -----
    const currentPath = window.location.pathname;
    const pageName = currentPath.split('/').pop() || 'index.html'; // Get filename
    const navLinks = document.querySelectorAll('.nav-link');

    navLinks.forEach(link => {
        const linkHref = link.getAttribute('href');
        // Remove leading ./ if present
        const cleanLink = linkHref.replace(/^\.\//, '');

        if (cleanLink === pageName) {
            link.classList.add('active');
        } else if (pageName === '' || pageName === 'index.html') {
            if (cleanLink === 'index.html' || cleanLink === '') {
                link.classList.add('active');
            }
        }
    });

    // ----- Lazy Loading for Sample Gallery Images (optional) -----
    const lazyImages = document.querySelectorAll('.sample-item img');
    if (lazyImages.length && 'IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.classList.add('loaded'); // Add class if needed for styling
                    observer.unobserve(img);
                }
            });
        });

        lazyImages.forEach(img => imageObserver.observe(img));
    }

    // ----- Hover Effects for Service Cards (Home) -----
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
        });
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });

    // ----- WhatsApp Button Hover Animation -----
    const whatsappButtons = document.querySelectorAll('.btn-whatsapp, .btn-whatsapp-large');
    whatsappButtons.forEach(btn => {
        btn.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px)';
        });
        btn.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
});