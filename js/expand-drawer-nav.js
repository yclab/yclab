// Expand all navigation items in drawer to show tabs and sections
(function() {
    'use strict';
    
    function expandDrawerNav() {
        const drawer = document.querySelector('.md-drawer');
        if (!drawer) return;
        
        // Find all nav toggles in drawer and check them to expand
        const navToggles = drawer.querySelectorAll('.md-nav__toggle');
        navToggles.forEach(function(toggle) {
            // Check ALL toggles including TOC toggle to expand sections
            toggle.checked = true;
        });
        
        // Ensure all primary nav items (tabs) are visible
        const primaryNavItems = drawer.querySelectorAll('.md-nav--primary .md-nav__item');
        primaryNavItems.forEach(function(item) {
            item.style.display = 'block';
            item.style.visibility = 'visible';
            
            // Find nested nav within this item and expand it
            const nestedNav = item.querySelector('.md-nav:not(.md-nav--secondary)');
            if (nestedNav) {
                nestedNav.style.display = 'block';
                nestedNav.style.visibility = 'visible';
                nestedNav.style.opacity = '1';
                
                // Also check the toggle if it exists
                const toggle = item.querySelector('.md-nav__toggle');
                if (toggle && toggle.id !== '__toc') {
                    toggle.checked = true;
                }
            }
        });
        
        // Ensure all nested nav items (sections) are visible, including TOC
        const nestedNavs = drawer.querySelectorAll('.md-nav__item .md-nav');
        nestedNavs.forEach(function(nav) {
            nav.style.display = 'block';
            nav.style.visibility = 'visible';
            nav.style.opacity = '1';
            nav.style.height = 'auto';
            nav.style.maxHeight = 'none';
            nav.style.overflow = 'visible';
        });
        
        // Ensure TOC (sections) are visible for active items and force expansion
        const activeItems = drawer.querySelectorAll('.md-nav__item--active');
        activeItems.forEach(function(item) {
            // Ensure TOC toggle checkbox is visible and checked
            const tocToggle = item.querySelector('input#__toc');
            if (tocToggle) {
                tocToggle.style.setProperty('display', 'block', 'important');
                tocToggle.style.setProperty('visibility', 'visible', 'important');
                tocToggle.style.setProperty('opacity', '1', 'important');
                tocToggle.checked = true;
            }
            
            // Ensure TOC toggle label is visible
            const tocLabel = item.querySelector('label[for="__toc"]');
            if (tocLabel) {
                tocLabel.style.setProperty('display', 'block', 'important');
                tocLabel.style.setProperty('visibility', 'visible', 'important');
                tocLabel.style.setProperty('opacity', '1', 'important');
            }
            
            // Ensure TOC nav is visible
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
            
            // Ensure TOC title is visible
            const tocTitle = item.querySelector('.md-nav--secondary .md-nav__title');
            if (tocTitle) {
                tocTitle.style.setProperty('display', 'block', 'important');
                tocTitle.style.setProperty('visibility', 'visible', 'important');
                tocTitle.style.setProperty('opacity', '1', 'important');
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
            
            // Ensure all TOC items and links are visible
            const tocItems = item.querySelectorAll('.md-nav--secondary .md-nav__item');
            tocItems.forEach(function(tocItem) {
                tocItem.style.setProperty('display', 'block', 'important');
                tocItem.style.setProperty('visibility', 'visible', 'important');
                tocItem.style.setProperty('opacity', '1', 'important');
            });
            
            const tocLinks = item.querySelectorAll('.md-nav--secondary .md-nav__link');
            tocLinks.forEach(function(tocLink) {
                tocLink.style.setProperty('display', 'block', 'important');
                tocLink.style.setProperty('visibility', 'visible', 'important');
                tocLink.style.setProperty('opacity', '1', 'important');
            });
        });
        
        // Expand all nested nav items recursively
        const allNavItems = drawer.querySelectorAll('.md-nav__item');
        allNavItems.forEach(function(item) {
            // Find toggle and check it (including TOC toggle)
            const toggle = item.querySelector('.md-nav__toggle');
            if (toggle) {
                toggle.checked = true;
            }
            
            // Make nested nav visible (including TOC)
            const nestedNav = item.querySelector('.md-nav');
            if (nestedNav) {
                nestedNav.style.display = 'block';
                nestedNav.style.visibility = 'visible';
            }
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
