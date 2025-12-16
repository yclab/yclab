// Force header to always be visible during scroll
(function() {
    'use strict';
    
    const header = document.querySelector('.md-header');
    if (!header) return; // Exit early if no header
    
    let isUpdating = false;
    
    function ensureHeaderVisible() {
        if (isUpdating) return; // Prevent concurrent updates
        isUpdating = true;
        
        requestAnimationFrame(function() {
            // Remove any hidden attributes
            if (header.hasAttribute('hidden')) {
                header.removeAttribute('hidden');
            }
            if (header.getAttribute('aria-hidden') === 'true') {
                header.setAttribute('aria-hidden', 'false');
            }
            
            // Remove data-md-state attributes that cause hiding
            if (header.hasAttribute('data-md-state')) {
                const state = header.getAttribute('data-md-state');
                if (state === 'hidden' || state === 'shadow') {
                    header.removeAttribute('data-md-state');
                }
            }
            
            // Force visibility styles
            const computedStyle = window.getComputedStyle(header);
            if (computedStyle.position !== 'sticky' || 
                computedStyle.visibility === 'hidden' ||
                computedStyle.opacity === '0' ||
                computedStyle.display === 'none') {
                header.style.display = 'flex';
                header.style.visibility = 'visible';
                header.style.opacity = '1';
                header.style.position = 'sticky';
                header.style.top = '0';
                header.style.zIndex = '100';
                header.style.transform = 'translateY(0)';
                header.style.translate = '0 0';
            }
            
            // Ensure header inner is visible
            const headerInner = header.querySelector('.md-header__inner');
            if (headerInner) {
                headerInner.style.display = 'flex';
                headerInner.style.visibility = 'visible';
                headerInner.style.opacity = '1';
                headerInner.style.transform = 'translateY(0)';
            }
            
            // Ensure title is visible
            const title = header.querySelector('.md-header__title');
            if (title) {
                if (title.hasAttribute('hidden')) {
                    title.removeAttribute('hidden');
                }
                if (title.getAttribute('aria-hidden') === 'true') {
                    title.setAttribute('aria-hidden', 'false');
                }
                title.style.display = 'flex';
                title.style.visibility = 'visible';
                title.style.opacity = '1';
                
                // Ensure title text elements are visible
                const ellipsis = title.querySelector('.md-header__ellipsis');
                const topic = title.querySelector('.md-header__topic');
                if (ellipsis) {
                    ellipsis.style.display = 'inline';
                    ellipsis.style.visibility = 'visible';
                    ellipsis.style.opacity = '1';
                }
                if (topic) {
                    topic.style.display = 'inline';
                    topic.style.visibility = 'visible';
                    topic.style.opacity = '1';
                }
            }
            
            isUpdating = false;
        });
    }
    
    // Run on page load
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', ensureHeaderVisible);
    } else {
        ensureHeaderVisible();
    }
    
    // Run on scroll to ensure header stays visible - throttled for performance
    let lastScrollTime = 0;
    const throttleDelay = 100; // Throttle to 100ms
    
    window.addEventListener('scroll', function() {
        const now = Date.now();
        if (now - lastScrollTime >= throttleDelay) {
            lastScrollTime = now;
            ensureHeaderVisible();
        }
    }, { passive: true });
    
    // Use MutationObserver to watch for changes
    let mutationTimeout;
    const observer = new MutationObserver(function(mutations) {
        clearTimeout(mutationTimeout);
        mutationTimeout = setTimeout(function() {
            let shouldUpdate = false;
            mutations.forEach(function(mutation) {
                if (mutation.type === 'attributes') {
                    const target = mutation.target;
                    if (target.classList && (target.classList.contains('md-header') || target.closest('.md-header'))) {
                        shouldUpdate = true;
                    }
                    // Also watch for html/body data-md-state changes
                    if (target === document.documentElement || target === document.body) {
                        if (mutation.attributeName === 'data-md-state') {
                            shouldUpdate = true;
                        }
                    }
                }
            });
            if (shouldUpdate) {
                ensureHeaderVisible();
            }
        }, 50);
    });
    
    // Observe changes to header element and html/body
    if (header) {
        observer.observe(header, {
            attributes: true,
            attributeFilter: ['hidden', 'aria-hidden', 'data-md-state', 'style'],
            childList: false,
            subtree: true
        });
    }
    
    // Also observe html and body for data-md-state changes
    observer.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['data-md-state']
    });
    observer.observe(document.body, {
        attributes: true,
        attributeFilter: ['data-md-state']
    });
})();
