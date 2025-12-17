// Fix duplicate nav items in drawer menu and ensure TOC (sections) are visible
(function() {
    'use strict';
    
    function ensureTOCVisible() {
        const drawer = document.querySelector('.md-drawer');
        if (!drawer) return;
        
        // Ensure TOC is visible for active nav items (to show page sections as subdirectories)
        const activeNavItems = drawer.querySelectorAll('.md-nav__item--active');
        activeNavItems.forEach(function(item) {
            const tocNav = item.querySelector('.md-nav--secondary');
            if (tocNav) {
                tocNav.style.setProperty('display', 'block', 'important');
                tocNav.style.setProperty('visibility', 'visible', 'important');
                tocNav.style.setProperty('opacity', '1', 'important');
                tocNav.style.setProperty('height', 'auto', 'important');
                tocNav.style.setProperty('max-height', 'none', 'important');
                tocNav.style.setProperty('overflow', 'visible', 'important');
                tocNav.style.setProperty('position', 'relative', 'important');
                tocNav.style.setProperty('left', 'auto', 'important');
            }
            
            // Ensure TOC list is visible
            const tocList = item.querySelector('.md-nav__list[data-md-component="toc"]');
            if (tocList) {
                tocList.style.setProperty('display', 'block', 'important');
                tocList.style.setProperty('visibility', 'visible', 'important');
                tocList.style.setProperty('opacity', '1', 'important');
                tocList.style.setProperty('height', 'auto', 'important');
                tocList.style.setProperty('max-height', 'none', 'important');
                tocList.style.setProperty('overflow', 'visible', 'important');
            }
            
            // Ensure TOC toggle is checked to expand sections
            const tocToggle = item.querySelector('input#__toc');
            if (tocToggle) {
                tocToggle.checked = true;
            }
        });
        
        // Ensure TOC links (sections) are visible
        const tocLinks = drawer.querySelectorAll('.md-nav__item--active .md-nav--secondary .md-nav__link[href^="#"]');
        tocLinks.forEach(function(link) {
            link.style.setProperty('display', 'block', 'important');
            link.style.setProperty('visibility', 'visible', 'important');
            link.style.setProperty('opacity', '1', 'important');
            link.style.setProperty('height', 'auto', 'important');
            link.style.setProperty('overflow', 'visible', 'important');
        });
    }
    
    function removeDuplicateNavItems() {
        const drawer = document.querySelector('.md-drawer');
        if (!drawer) return;
        
        // Ensure TOC is visible for sections
        ensureTOCVisible();
        
        const navList = drawer.querySelector('.md-nav--primary .md-nav__list');
        if (!navList) return;
        
        const navItems = navList.querySelectorAll('.md-nav__item');
        if (navItems.length === 0) return;
        
        // Get the first nav item
        const firstItem = navItems[0];
        const firstLink = firstItem.querySelector('.md-nav__link:not([for])');
        
        if (!firstLink) return;
        
        // Get the text and href of first item
        const firstItemText = firstLink.textContent.trim();
        const firstItemHref = firstLink.getAttribute('href');
        
        // Check if this page also appears later in the nav list (duplicate)
        let isDuplicate = false;
        for (let i = 1; i < navItems.length; i++) {
            const otherItem = navItems[i];
            const otherLink = otherItem.querySelector('.md-nav__link:not([for])');
            if (otherLink) {
                const otherText = otherLink.textContent.trim();
                const otherHref = otherLink.getAttribute('href');
                
                // If same text or same href, it's a duplicate
                if (otherText === firstItemText || otherHref === firstItemHref) {
                    isDuplicate = true;
                    break;
                }
            }
        }
        
        // If it's a duplicate, hide the first item
        if (isDuplicate) {
            firstItem.style.setProperty('display', 'none', 'important');
            firstItem.style.setProperty('visibility', 'hidden', 'important');
        }
    }
    
    // Run on page load
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', function() {
            removeDuplicateNavItems();
            ensureTOCVisible();
        });
    } else {
        removeDuplicateNavItems();
        ensureTOCVisible();
    }
    
    // Also run when drawer opens and continuously monitor
    const drawer = document.querySelector('.md-drawer');
    if (drawer) {
        // Run immediately when drawer state changes
        const observer = new MutationObserver(function(mutations) {
            mutations.forEach(function(mutation) {
                if (mutation.type === 'attributes' && mutation.attributeName === 'data-md-state') {
                    if (drawer.getAttribute('data-md-state') === 'open') {
                        // Run immediately and then again after delays
                        removeDuplicateNavItems();
                        ensureTOCVisible();
                        setTimeout(function() {
                            removeDuplicateNavItems();
                            ensureTOCVisible();
                        }, 50);
                        setTimeout(function() {
                            removeDuplicateNavItems();
                            ensureTOCVisible();
                        }, 200);
                        setTimeout(function() {
                            removeDuplicateNavItems();
                            ensureTOCVisible();
                        }, 500);
                    }
                }
            });
        });
        
        observer.observe(drawer, {
            attributes: true,
            attributeFilter: ['data-md-state']
        });
        
        // Also observe for child changes (when nav items are added)
        const childObserver = new MutationObserver(function(mutations) {
            if (drawer.getAttribute('data-md-state') === 'open') {
                removeDuplicateNavItems();
                ensureTOCVisible();
            }
        });
        
        childObserver.observe(drawer, {
            childList: true,
            subtree: true
        });
        
        // Also listen for drawer toggle events
        const drawerToggle = document.querySelector('input[data-md-toggle="drawer"]');
        if (drawerToggle) {
            drawerToggle.addEventListener('change', function() {
                if (this.checked) {
                    setTimeout(function() {
                        removeDuplicateNavItems();
                        ensureTOCVisible();
                    }, 50);
                    setTimeout(function() {
                        removeDuplicateNavItems();
                        ensureTOCVisible();
                    }, 200);
                    setTimeout(function() {
                        removeDuplicateNavItems();
                        ensureTOCVisible();
                    }, 500);
                }
            });
        }
    }
})();
