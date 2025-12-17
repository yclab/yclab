// Fix duplicate nav items in drawer menu
(function() {
    'use strict';
    
    function removeDuplicateNavItems() {
        const drawer = document.querySelector('.md-drawer');
        if (!drawer) return;
        
        const navList = drawer.querySelector('.md-nav__list');
        if (!navList) return;
        
        const navItems = navList.querySelectorAll('.md-nav__item');
        if (navItems.length === 0) return;
        
        // Get the first nav item
        const firstItem = navItems[0];
        const firstLink = firstItem.querySelector('.md-nav__link');
        
        if (!firstLink) return;
        
        // Check if first item is active (current page)
        if (firstLink.classList.contains('md-nav__link--active')) {
            // Check if this page also appears in the main nav list
            const firstItemText = firstLink.textContent.trim();
            let isDuplicate = false;
            
            // Check other nav items to see if they have the same text
            for (let i = 1; i < navItems.length; i++) {
                const otherLink = navItems[i].querySelector('.md-nav__link');
                if (otherLink && otherLink.textContent.trim() === firstItemText) {
                    isDuplicate = true;
                    break;
                }
            }
            
            // If it's a duplicate, hide the first item
            if (isDuplicate) {
                firstItem.style.display = 'none';
            }
        }
    }
    
    // Run on page load
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', removeDuplicateNavItems);
    } else {
        removeDuplicateNavItems();
    }
    
    // Also run when drawer opens
    const drawer = document.querySelector('.md-drawer');
    if (drawer) {
        const observer = new MutationObserver(function(mutations) {
            mutations.forEach(function(mutation) {
                if (mutation.type === 'attributes' && mutation.attributeName === 'data-md-state') {
                    if (drawer.getAttribute('data-md-state') === 'open') {
                        setTimeout(removeDuplicateNavItems, 100);
                    }
                }
            });
        });
        
        observer.observe(drawer, {
            attributes: true,
            attributeFilter: ['data-md-state']
        });
    }
})();
