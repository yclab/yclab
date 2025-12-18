// Fix mobile header button position - ensure menu button is always on the left
(function() {
    'use strict';
    
    function fixMobileHeaderButton() {
        // Only run on mobile
        if (window.innerWidth > 1219) return; // Material theme breakpoint
        
        const headerInner = document.querySelector('.md-header__inner');
        if (!headerInner) return;
        
        const drawerButton = headerInner.querySelector('label[for="__drawer"], .md-header__button[for="__drawer"], .md-header__button[data-md-toggle="drawer"]');
        const logo = headerInner.querySelector('.md-logo');
        const title = headerInner.querySelector('.md-header__title');
        
        if (!drawerButton) return;
        
        // Force button to be first child
        if (drawerButton !== headerInner.firstElementChild) {
            headerInner.insertBefore(drawerButton, headerInner.firstChild);
        }
        
        // Ensure button styles - use negative margin to align to left edge
        drawerButton.style.setProperty('order', '-9999', 'important');
        // Get computed padding-left of header inner to offset
        const computedStyle = window.getComputedStyle(headerInner);
        const paddingLeft = parseFloat(computedStyle.paddingLeft) || 0;
        drawerButton.style.setProperty('margin-left', '-' + paddingLeft + 'px', 'important');
        drawerButton.style.setProperty('margin-right', '0.5rem', 'important');
        drawerButton.style.setProperty('flex-shrink', '0', 'important');
        drawerButton.style.setProperty('display', 'flex', 'important');
        drawerButton.style.setProperty('visibility', 'visible', 'important');
        drawerButton.style.setProperty('opacity', '1', 'important');
        drawerButton.style.setProperty('z-index', '201', 'important');
        drawerButton.style.setProperty('align-items', 'center', 'important');
        
        // Ensure header inner uses flex-start
        headerInner.style.setProperty('justify-content', 'flex-start', 'important');
        headerInner.style.setProperty('align-items', 'center', 'important');
        
        // Ensure logo comes after button
        if (logo) {
            logo.style.setProperty('order', '-5', 'important');
            logo.style.setProperty('margin-right', '0.5rem', 'important');
        }
        
        // Ensure title comes last
        if (title) {
            title.style.setProperty('order', '0', 'important');
            title.style.setProperty('flex', '1 1 auto', 'important');
        }
        
        // Ensure header inner uses flex-start
        headerInner.style.setProperty('justify-content', 'flex-start', 'important');
    }
    
    // Run on load and resize
    function init() {
        fixMobileHeaderButton();
        window.addEventListener('resize', fixMobileHeaderButton);
        
        // Also observe header changes
        const header = document.querySelector('.md-header');
        if (header) {
            const observer = new MutationObserver(function() {
                fixMobileHeaderButton();
            });
            observer.observe(header, {
                childList: true,
                subtree: true,
                attributes: true
            });
        }
    }
    
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
