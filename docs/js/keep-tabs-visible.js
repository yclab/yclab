// Force tabs to always be visible during scroll - optimized version
(function() {
    'use strict';
    
    const tabs = document.querySelector('.md-tabs');
    if (!tabs) return; // Exit early if no tabs
    
    let isUpdating = false;
    
    function ensureTabsVisible() {
        if (isUpdating) return; // Prevent concurrent updates
        isUpdating = true;
        
        requestAnimationFrame(function() {
            // Remove any hidden attributes
            if (tabs.hasAttribute('hidden')) {
                tabs.removeAttribute('hidden');
            }
            if (tabs.getAttribute('aria-hidden') === 'true') {
                tabs.setAttribute('aria-hidden', 'false');
            }
            
            // Only update styles if needed
            const computedStyle = window.getComputedStyle(tabs);
            if (computedStyle.position !== 'sticky' || 
                computedStyle.visibility === 'hidden' ||
                computedStyle.opacity === '0') {
                tabs.style.display = 'block';
                tabs.style.visibility = 'visible';
                tabs.style.opacity = '1';
                tabs.style.position = 'sticky';
                tabs.style.top = '4.5rem';
                tabs.style.zIndex = '99';
            }
            
            isUpdating = false;
        });
    }
    
    // Run on page load
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', ensureTabsVisible);
    } else {
        ensureTabsVisible();
    }
    
    // Run on scroll to ensure tabs stay visible - throttled for performance
    let lastScrollTime = 0;
    const throttleDelay = 200; // Throttle to 200ms for better performance
    
    window.addEventListener('scroll', function() {
        const now = Date.now();
        if (now - lastScrollTime >= throttleDelay) {
            lastScrollTime = now;
            ensureTabsVisible();
        }
    }, { passive: true });
    
    // Use MutationObserver to watch for changes - optimized
    let mutationTimeout;
    const observer = new MutationObserver(function(mutations) {
        clearTimeout(mutationTimeout);
        mutationTimeout = setTimeout(function() {
            let shouldUpdate = false;
            mutations.forEach(function(mutation) {
                if (mutation.type === 'attributes') {
                    const target = mutation.target;
                    if (target.classList && (target.classList.contains('md-tabs') || target.closest('.md-tabs'))) {
                        shouldUpdate = true;
                    }
                }
            });
            if (shouldUpdate) {
                ensureTabsVisible();
            }
        }, 50);
    });
    
    // Observe changes to tabs element only
    const tabsElement = document.querySelector('.md-tabs');
    if (tabsElement) {
        observer.observe(tabsElement, {
            attributes: true,
            attributeFilter: ['hidden', 'aria-hidden'],
            childList: false,
            subtree: false
        });
    }
})();
