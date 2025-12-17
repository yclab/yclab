// Expand all navigation items in drawer to show subdirectories
(function() {
    'use strict';
    
    function expandDrawerNav() {
        const drawer = document.querySelector('.md-drawer');
        if (!drawer) return;
        
        // Find all nav toggles in drawer and check them to expand
        const navToggles = drawer.querySelectorAll('.md-nav__toggle');
        navToggles.forEach(function(toggle) {
            // Skip TOC toggle
            if (toggle.id === '__toc' || toggle.getAttribute('for') === '__toc') {
                return;
            }
            
            // Check the toggle to expand the nav item
            toggle.checked = true;
        });
        
        // Also ensure nested nav items are visible
        const nestedNavs = drawer.querySelectorAll('.md-nav__item .md-nav');
        nestedNavs.forEach(function(nav) {
            // Skip TOC nav
            if (nav.classList.contains('md-nav--secondary')) {
                return;
            }
            
            // Make sure nested nav is visible
            nav.style.display = 'block';
            nav.style.visibility = 'visible';
        });
    }
    
    function initDrawerExpansion() {
        const drawer = document.querySelector('.md-drawer');
        if (!drawer) return;
        
        // Run when drawer opens
        const observer = new MutationObserver(function(mutations) {
            mutations.forEach(function(mutation) {
                if (mutation.type === 'attributes' && mutation.attributeName === 'data-md-state') {
                    if (drawer.getAttribute('data-md-state') === 'open') {
                        setTimeout(expandDrawerNav, 100);
                        setTimeout(expandDrawerNav, 300);
                    }
                }
            });
        });
        
        observer.observe(drawer, {
            attributes: true,
            attributeFilter: ['data-md-state']
        });
        
        // Also listen for drawer toggle checkbox
        const drawerToggle = document.querySelector('input[data-md-toggle="drawer"]');
        if (drawerToggle) {
            drawerToggle.addEventListener('change', function() {
                if (this.checked) {
                    setTimeout(expandDrawerNav, 100);
                    setTimeout(expandDrawerNav, 300);
                }
            });
        }
        
        // Also observe for child changes
        const childObserver = new MutationObserver(function() {
            if (drawer.getAttribute('data-md-state') === 'open') {
                expandDrawerNav();
            }
        });
        
        childObserver.observe(drawer, {
            childList: true,
            subtree: true
        });
    }
    
    // Run on page load
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initDrawerExpansion);
    } else {
        initDrawerExpansion();
    }
})();
