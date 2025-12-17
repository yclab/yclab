// Fix duplicate nav items in drawer menu and hide TOC
(function() {
    'use strict';
    
    function hideTOCInDrawer() {
        const drawer = document.querySelector('.md-drawer');
        if (!drawer) return;
        
        // Hide all secondary nav (TOC) in drawer - multiple selectors to be thorough
        const secondaryNavs = drawer.querySelectorAll('.md-nav--secondary');
        secondaryNavs.forEach(function(nav) {
            nav.style.setProperty('display', 'none', 'important');
            nav.style.setProperty('visibility', 'hidden', 'important');
            nav.style.setProperty('opacity', '0', 'important');
            nav.style.setProperty('height', '0', 'important');
            nav.style.setProperty('max-height', '0', 'important');
            nav.style.setProperty('overflow', 'hidden', 'important');
            nav.style.setProperty('position', 'absolute', 'important');
            nav.style.setProperty('left', '-9999px', 'important');
        });
        
        // Hide any nav items that link to anchors (TOC items)
        const tocLinks = drawer.querySelectorAll('.md-nav__link[href^="#"]');
        tocLinks.forEach(function(link) {
            const item = link.closest('.md-nav__item');
            if (item) {
                item.style.setProperty('display', 'none', 'important');
                item.style.setProperty('visibility', 'hidden', 'important');
            }
            link.style.setProperty('display', 'none', 'important');
            link.style.setProperty('visibility', 'hidden', 'important');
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
                    nav.style.setProperty('display', 'none', 'important');
                    nav.style.setProperty('visibility', 'hidden', 'important');
                }
            }
            
            // Also check if nav contains TOC items
            const hasTOCLinks = nav.querySelectorAll('.md-nav__link[href^="#"]').length > 0;
            if (hasTOCLinks && nav.classList.contains('md-nav--secondary')) {
                nav.style.setProperty('display', 'none', 'important');
                nav.style.setProperty('visibility', 'hidden', 'important');
            }
        });
        
        // Hide TOC within active nav items - CRITICAL
        const activeNavItems = drawer.querySelectorAll('.md-nav__item--active');
        activeNavItems.forEach(function(item) {
            const tocNav = item.querySelector('.md-nav--secondary');
            if (tocNav) {
                tocNav.style.setProperty('display', 'none', 'important');
                tocNav.style.setProperty('visibility', 'hidden', 'important');
                tocNav.style.setProperty('opacity', '0', 'important');
                tocNav.style.setProperty('height', '0', 'important');
                tocNav.style.setProperty('max-height', '0', 'important');
                tocNav.style.setProperty('overflow', 'hidden', 'important');
                tocNav.style.setProperty('position', 'absolute', 'important');
                tocNav.style.setProperty('left', '-9999px', 'important');
            }
            
            // Also hide TOC list with data-md-component="toc"
            const tocList = item.querySelector('.md-nav__list[data-md-component="toc"]');
            if (tocList) {
                tocList.style.setProperty('display', 'none', 'important');
                tocList.style.setProperty('visibility', 'hidden', 'important');
            }
        });
        
        // Hide all TOC lists with data-md-component="toc" in drawer
        const tocLists = drawer.querySelectorAll('.md-nav__list[data-md-component="toc"]');
        tocLists.forEach(function(list) {
            list.style.setProperty('display', 'none', 'important');
            list.style.setProperty('visibility', 'hidden', 'important');
            list.style.setProperty('opacity', '0', 'important');
            list.style.setProperty('height', '0', 'important');
            list.style.setProperty('max-height', '0', 'important');
            list.style.setProperty('overflow', 'hidden', 'important');
        });
        
        // Hide TOC toggle checkbox and label
        const tocToggle = drawer.querySelector('input#__toc');
        if (tocToggle) {
            tocToggle.style.setProperty('display', 'none', 'important');
        }
        const tocLabel = drawer.querySelector('label[for="__toc"]');
        if (tocLabel) {
            tocLabel.style.setProperty('display', 'none', 'important');
        }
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
                        hideTOCInDrawer();
                        setTimeout(function() {
                            removeDuplicateNavItems();
                            hideTOCInDrawer();
                        }, 50);
                        setTimeout(function() {
                            removeDuplicateNavItems();
                            hideTOCInDrawer();
                        }, 200);
                        setTimeout(function() {
                            removeDuplicateNavItems();
                            hideTOCInDrawer();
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
                hideTOCInDrawer();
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
                        hideTOCInDrawer();
                    }, 50);
                    setTimeout(function() {
                        removeDuplicateNavItems();
                        hideTOCInDrawer();
                    }, 200);
                    setTimeout(function() {
                        removeDuplicateNavItems();
                        hideTOCInDrawer();
                    }, 500);
                }
            });
        }
    }
})();
