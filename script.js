/**
 * Premium Executive Portfolio - Interactions
 * Subtle scroll animations with accessibility support
 */

(function() {
    'use strict';
    
    // Respect user's motion preferences
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    /**
     * Intersection Observer for fade-in-up animations
     */
    function initScrollAnimations() {
        if (prefersReducedMotion) {
            // Skip animations if user prefers reduced motion
            document.querySelectorAll('.fade-in-up').forEach(element => {
                element.style.opacity = '1';
                element.style.transform = 'none';
            });
            return;
        }
        
        const observerOptions = {
            root: null,
            rootMargin: '0px 0px -100px 0px',
            threshold: 0.1
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    // Optional: unobserve after animation to improve performance
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);
        
        // Observe all fade-in-up elements
        document.querySelectorAll('.fade-in-up').forEach(element => {
            observer.observe(element);
        });
    }
    
    /**
     * Smooth scroll for anchor links
     */
    function initSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                const href = this.getAttribute('href');
                
                // Skip if it's just "#"
                if (href === '#') return;
                
                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    
                    const offsetTop = target.getBoundingClientRect().top + window.pageYOffset;
                    const offset = 20; // Small offset from top
                    
                    window.scrollTo({
                        top: offsetTop - offset,
                        behavior: prefersReducedMotion ? 'auto' : 'smooth'
                    });
                }
            });
        });
    }
    
    /**
     * Add keyboard navigation enhancements
     */
    function initAccessibility() {
        // Focus visible styles are handled in CSS
        // This function can be extended for additional a11y features
        
        // Skip to main content (optional enhancement)
        const skipLink = document.createElement('a');
        skipLink.href = '#profile';
        skipLink.textContent = 'Skip to main content';
        skipLink.className = 'skip-link';
        skipLink.style.cssText = `
            position: absolute;
            top: -40px;
            left: 0;
            background: var(--color-accent);
            color: white;
            padding: 8px;
            text-decoration: none;
            z-index: 100;
        `;
        
        skipLink.addEventListener('focus', function() {
            this.style.top = '0';
        });
        
        skipLink.addEventListener('blur', function() {
            this.style.top = '-40px';
        });
        
        document.body.insertBefore(skipLink, document.body.firstChild);
    }
    
    /**
     * Initialize all functionality when DOM is ready
     */
    function init() {
        initScrollAnimations();
        initSmoothScroll();
        initAccessibility();
        
        // Optional: Log for debugging (remove in production)
        if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
            console.log('Portfolio initialized');
            console.log('Reduced motion:', prefersReducedMotion);
        }
    }
    
    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
    
})();