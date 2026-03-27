/* ============================================================
   RIGA SPECIALTY DENTAL CLINIC – MOBILE-FIRST JAVASCRIPT
   Clean, Professional, Medical-Grade Interactions
   ============================================================ */

'use strict';

/* ── 1. PAGE TRANSITION ENGINE ── */
const overlay = document.getElementById('pageTransition');

function triggerEnterAnimation() {
    if (!overlay) return;
    overlay.classList.remove('slide-in');
    overlay.classList.add('slide-out');
    overlay.addEventListener('animationend', () => {
        overlay.classList.remove('slide-out');
    }, { once: true });
}

function triggerLeaveAnimation(href) {
    if (!overlay) { window.location.href = href; return; }
    overlay.classList.remove('slide-out');
    overlay.classList.add('slide-in');
    overlay.addEventListener('animationend', () => {
        window.location.href = href;
    }, { once: true });
}

// Intercept all internal page links
document.querySelectorAll('a[data-page], a[href="index.html"], a[href="services.html"], a[href="doctors.html"], a[href="testimonials.html"], a[href="contact.html"]').forEach(link => {
    // Skip external links and anchors-only
    const href = link.getAttribute('href');
    if (!href || href.startsWith('http') || href.startsWith('mailto') || href.startsWith('tel') || href.startsWith('#')) return;

    link.addEventListener('click', (e) => {
        const dest = link.getAttribute('data-page') || href;
        // Same page? Skip transition
        if (window.location.pathname.endsWith(dest) || (dest === 'index.html' && (window.location.pathname === '/' || window.location.pathname.endsWith('index.html')))) return;
        e.preventDefault();
        triggerLeaveAnimation(dest);
    });
});

// On page load, play slide-out
window.addEventListener('DOMContentLoaded', () => {
    triggerEnterAnimation();
});

/* ── 2. MOBILE NAVIGATION ── */
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });

    // Close menu when clicking on a link
    navMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

/* ── 3. NAVBAR SCROLL BEHAVIOR ── */
const navbar = document.getElementById('navbar');
let lastScrollY = 0;

function updateNavbarOnScroll() {
    const currentScrollY = window.scrollY;

    if (currentScrollY > lastScrollY && currentScrollY > 100) {
        navbar.style.transform = 'translateY(-100%)';
    } else {
        navbar.style.transform = 'translateY(0)';
    }

    lastScrollY = currentScrollY;
}

// Throttle scroll events
let scrollTimer;
window.addEventListener('scroll', () => {
    if (scrollTimer) return;
    scrollTimer = setTimeout(() => {
        updateNavbarOnScroll();
        scrollTimer = null;
    }, 16);
});

/* ── 4. SCROLL ANIMATIONS ── */
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const animateOnScroll = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-up');
        }
    });
}, observerOptions);

// Observe all elements with animate-on-scroll class
document.addEventListener('DOMContentLoaded', () => {
    const elementsToAnimate = document.querySelectorAll('.animate-on-scroll');
    elementsToAnimate.forEach(el => {
        animateOnScroll.observe(el);
    });
});

/* ── 5. COUNTER ANIMATIONS ── */
function animateCounter(element, target, duration = 2000) {
    if (!element) return;

    const start = 0;
    const increment = target / (duration / 16);
    let current = start;

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current);
    }, 16);
}

// Initialize counters when they come into view
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.dataset.animated) {
            const target = parseInt(entry.target.dataset.target);
            animateCounter(entry.target, target);
            entry.target.dataset.animated = 'true';
        }
    });
}, { threshold: 0.5 });

document.addEventListener('DOMContentLoaded', () => {
    const counters = document.querySelectorAll('.counter');
    counters.forEach(counter => {
        counterObserver.observe(counter);
    });
});

/* ── 6. DARK MODE TOGGLE ── */
const darkModeToggle = document.getElementById('darkModeToggle');
const body = document.body;

// Check for saved dark mode preference
const savedDarkMode = localStorage.getItem('darkMode');
if (savedDarkMode === 'enabled') {
    body.classList.add('dark-mode');
}

if (darkModeToggle) {
    darkModeToggle.addEventListener('click', () => {
        body.classList.toggle('dark-mode');

        // Save preference
        if (body.classList.contains('dark-mode')) {
            localStorage.setItem('darkMode', 'enabled');
        } else {
            localStorage.removeItem('darkMode');
        }
    });
}

/* ── 7. SMOOTH SCROLL FOR ANCHOR LINKS ── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = anchor.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);

        if (targetElement) {
            const offsetTop = targetElement.getBoundingClientRect().top + window.scrollY - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

/* ── 8. FORM ENHANCEMENTS ── */
document.addEventListener('DOMContentLoaded', () => {
    const forms = document.querySelectorAll('form');

    forms.forEach(form => {
        form.addEventListener('submit', (e) => {
            // Simple form validation
            const requiredFields = form.querySelectorAll('[required]');
            let isValid = true;

            requiredFields.forEach(field => {
                if (!field.value.trim()) {
                    isValid = false;
                    field.classList.add('error');
                } else {
                    field.classList.remove('error');
                }
            });

            if (!isValid) {
                e.preventDefault();
                // Show error message
                const errorDiv = document.createElement('div');
                errorDiv.className = 'form-error';
                errorDiv.textContent = 'Please fill in all required fields.';
                errorDiv.style.color = '#e74c3c';
                errorDiv.style.marginTop = '1rem';
                form.insertBefore(errorDiv, form.firstChild);

                // Remove error message after 5 seconds
                setTimeout(() => {
                    if (errorDiv.parentNode) {
                        errorDiv.parentNode.removeChild(errorDiv);
                    }
                }, 5000);
            }
        });
    });
});

/* ── 9. LAZY LOADING FOR IMAGES ── */
const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src;
            imageObserver.unobserve(img);
        }
    });
}, { rootMargin: '50px' });

document.addEventListener('DOMContentLoaded', () => {
    const lazyImages = document.querySelectorAll('img[data-src]');
    lazyImages.forEach(img => {
        imageObserver.observe(img);
    });
});

/* ── 10. ACCESSIBILITY ENHANCEMENTS ── */
document.addEventListener('DOMContentLoaded', () => {
    // Add focus indicators
    const focusableElements = document.querySelectorAll('a, button, input, textarea, select');

    focusableElements.forEach(element => {
        element.addEventListener('focus', () => {
            element.classList.add('focused');
        });

        element.addEventListener('blur', () => {
            element.classList.remove('focused');
        });
    });

    // Skip to main content for keyboard users
    const skipLink = document.createElement('a');
    skipLink.href = '#main';
    skipLink.textContent = 'Skip to main content';
    skipLink.className = 'skip-link';
    skipLink.style.cssText = `
    position: absolute;
    top: -40px;
    left: 6px;
    background: var(--primary-blue);
    color: white;
    padding: 8px 16px;
    text-decoration: none;
    border-radius: 4px;
    z-index: 10000;
    transition: top 0.3s;
  `;

    document.body.insertBefore(skipLink, document.body.firstChild);

    // Show skip link when focused
    skipLink.addEventListener('focus', () => {
        skipLink.style.top = '6px';
    });

    skipLink.addEventListener('blur', () => {
        skipLink.style.top = '-40px';
    });
});

/* ── 11. PERFORMANCE MONITORING ── */
window.addEventListener('load', () => {
    // Log performance metrics in development
    if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
        const loadTime = performance.now();
        console.log(`Page loaded in ${loadTime.toFixed(2)}ms`);

        // Monitor Core Web Vitals
        if ('PerformanceObserver' in window) {
            const perfObserver = new PerformanceObserver((list) => {
                list.getEntries().forEach(entry => {
                    console.log(`${entry.name}: ${entry.value.toFixed(2)}ms`);
                });
            });

            perfObserver.observe({ entryTypes: ['largest-contentful-paint', 'first-input', 'cumulative-layout-shift'] });
        }
    }
});

/* ── 12. ERROR HANDLING ── */
window.addEventListener('error', (e) => {
    console.error('JavaScript error:', e.error);

    // In production, you might want to send errors to a monitoring service
    if (window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1') {
        // Example: Send error to analytics service
        // sendErrorToAnalytics(e.error);
    }
});

window.addEventListener('unhandledrejection', (e) => {
    console.error('Unhandled promise rejection:', e.reason);

    // Handle unhandled promise rejections
    if (window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1') {
        // Example: Send to analytics service
        // sendErrorToAnalytics(e.reason);
    }
});
