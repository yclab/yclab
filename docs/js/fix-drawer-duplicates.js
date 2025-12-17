// Fix duplicate nav items in drawer menu and hide TOC
(function() {
    'use strict';
    
    function hideTOCInDrawer() {
        const drawer = document.querySelector('.md-drawer');
        if (!drawer) return;
        
        // Hide secondary nav (TOC) in drawer
        const secondaryNav = drawer.querySelector('.md-nav--secondary');
        if (secondaryNav) {
            secondaryNav.style.display = 'none';
        }
        
        // Hide any nav items that link to anchors (TOC items)
        const tocLinks = drawer.querySelectorAll('.md-nav__link[href^="#"]');
        tocLinks.forEach(function(link) {
            const item = link.closest('.md-nav__item');
            if (item) {
                item.style.display = 'none';
            }
        });
        
        // Hide nav sections that contain TOC (check for "Table of contents" title)
        const navSections = drawer.querySelectorAll('.md-nav');
        navSections.forEach(function(nav) {
            const title = nav.querySelector('.md-nav__title');
            if (title) {
                const titleText = title.textContent.trim().toLowerCase();
                if (titleText.includes('table of contents') || 
                    titleText.includes('contents') ||
                    titleText.includes('toc')) {
                    nav.style.display = 'none';
                }
            }
        });
    }
    
    function removeDuplicateNavItems() {
        const drawer = document.querySelector('.md-drawer');
        if (!drawer) return;
        
        // Hide TOC first
        hideTOCInDrawer();
        
        const navList = drawer.querySelector('.md-nav--primary .md-nav__list');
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
        document.addEventListener('DOMContentLoaded', function() {
            removeDuplicateNavItems();
            hideTOCInDrawer();
        });
    } else {
        removeDuplicateNavItems();
        hideTOCInDrawer();
    }
    
    // Also run when drawer opens
    const drawer = document.querySelector('.md-drawer');
    if (drawer) {
        const observer = new MutationObserver(function(mutations) {
            mutations.forEach(function(mutation) {
                if (mutation.type === 'attributes' && mutation.attributeName === 'data-md-state') {
                    if (drawer.getAttribute('data-md-state') === 'open') {
                        setTimeout(function() {
                            removeDuplicateNavItems();
                            hideTOCInDrawer();
                        }, 100);
                    }
                }
            });
        });
        
        observer.observe(drawer, {
            attributes: true,
            attributeFilter: ['data-md-state']
        });
        
        // Also observe for child changes (when nav items are added)
        observer.observe(drawer, {
            childList: true,
            subtree: true
        });
    }
})();
