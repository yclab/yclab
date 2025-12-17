// Fix duplicate nav items in drawer menu and hide TOC
(function() {
    'use strict';
    
    function hideTOCInDrawer() {
        const drawer = document.querySelector('.md-drawer');
        if (!drawer) return;
        
        // Hide all secondary nav (TOC) in drawer - multiple selectors to be thorough
        const secondaryNavs = drawer.querySelectorAll('.md-nav--secondary');
        secondaryNavs.forEach(function(nav) {
            nav.style.display = 'none';
            nav.style.visibility = 'hidden';
        });
        
        // Hide any nav items that link to anchors (TOC items)
        const tocLinks = drawer.querySelectorAll('.md-nav__link[href^="#"]');
        tocLinks.forEach(function(link) {
            const item = link.closest('.md-nav__item');
            if (item) {
                item.style.display = 'none';
                item.style.visibility = 'hidden';
            }
            link.style.display = 'none';
            link.style.visibility = 'hidden';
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
                    nav.style.visibility = 'hidden';
                }
            }
            
            // Also check if nav contains TOC items
            const hasTOCLinks = nav.querySelectorAll('.md-nav__link[href^="#"]').length > 0;
            if (hasTOCLinks && nav.classList.contains('md-nav--secondary')) {
                nav.style.display = 'none';
                nav.style.visibility = 'hidden';
            }
        });
        
        // Hide TOC within active nav items
        const activeNavItems = drawer.querySelectorAll('.md-nav__item--active');
        activeNavItems.forEach(function(item) {
            const tocNav = item.querySelector('.md-nav--secondary');
            if (tocNav) {
                tocNav.style.display = 'none';
                tocNav.style.visibility = 'hidden';
                tocNav.style.opacity = '0';
                tocNav.style.height = '0';
                tocNav.style.overflow = 'hidden';
            }
            
            // Also hide TOC list with data-md-component="toc"
            const tocList = item.querySelector('.md-nav__list[data-md-component="toc"]');
            if (tocList) {
                tocList.style.display = 'none';
                tocList.style.visibility = 'hidden';
            }
        });
        
        // Hide all TOC lists with data-md-component="toc" in drawer
        const tocLists = drawer.querySelectorAll('.md-nav__list[data-md-component="toc"]');
        tocLists.forEach(function(list) {
            list.style.display = 'none';
            list.style.visibility = 'hidden';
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
