// Unified drawer management: handle TOC display, expansion, and navigation
(function() {
    'use strict';
    
    const DRAWER_SELECTOR = '.md-drawer';
    const TOC_TOGGLE_ID = '__toc';
    
    /**
     * Hide TOC in drawer to avoid duplicates - more aggressive approach
     */
    function hideTOCInDrawer() {
        const drawer = document.querySelector(DRAWER_SELECTOR);
        if (!drawer) return;
        
        // Hide all TOC elements in drawer - comprehensive selectors
        const tocSelectors = [
            'input#' + TOC_TOGGLE_ID,
            'label[for="' + TOC_TOGGLE_ID + '"]',
            '.md-nav--secondary',
            '.md-nav__list[data-md-component="toc"]',
            '.md-nav__item--active .md-nav--secondary',
            '.md-nav__item--active nav.md-nav--secondary',
            '.md-nav__item--active .md-nav__list[data-md-component="toc"]'
        ];
        
        tocSelectors.forEach(function(selector) {
            const elements = drawer.querySelectorAll(selector);
            elements.forEach(function(element) {
                element.style.setProperty('display', 'none', 'important');
                element.style.setProperty('visibility', 'hidden', 'important');
                element.style.setProperty('opacity', '0', 'important');
                element.style.setProperty('height', '0', 'important');
                element.style.setProperty('max-height', '0', 'important');
                element.style.setProperty('overflow', 'hidden', 'important');
                element.style.setProperty('padding', '0', 'important');
                element.style.setProperty('margin', '0', 'important');
            });
        });
        
        // Also hide TOC items and links
        const tocItems = drawer.querySelectorAll('.md-nav--secondary .md-nav__item, .md-nav--secondary .md-nav__link');
        tocItems.forEach(function(item) {
            item.style.setProperty('display', 'none', 'important');
            item.style.setProperty('visibility', 'hidden', 'important');
            item.style.setProperty('opacity', '0', 'important');
            item.style.setProperty('height', '0', 'important');
        });
    }
    
    /**
     * Remove duplicate nav items - more aggressive approach
     * Strategy: Find all duplicates, keep only one instance (prefer active), remove others completely
     */
    function removeDuplicateNavItems() {
        const drawer = document.querySelector(DRAWER_SELECTOR);
        if (!drawer) return;
        
        const navList = drawer.querySelector('.md-nav--primary .md-nav__list');
        if (!navList) return;
        
        const navItems = Array.from(navList.querySelectorAll('.md-nav__item'));
        if (navItems.length === 0) return;
        
        // Normalize hrefs for comparison
        const normalizeHref = function(href) {
            if (!href) return '';
            return href.replace(/\/$/, '') || '.';
        };
        
        // Track seen items
        const seenItems = new Map();
        const itemsToRemove = [];
        
        navItems.forEach(function(item, index) {
            const link = item.querySelector('.md-nav__link:not([for]):not([href^="#"])');
            if (!link) return;
            
            const text = link.textContent.trim();
            const href = link.getAttribute('href');
            const normalizedHref = normalizeHref(href);
            
            // Skip if no href or is anchor link
            if (!href || href.startsWith('#')) return;
            
            const key = text.toLowerCase() + '|' + normalizedHref.toLowerCase();
            const isActive = item.classList.contains('md-nav__item--active');
            
            if (seenItems.has(key)) {
                // We've seen this before - decide which to keep
                const existing = seenItems.get(key);
                
                // Prefer active item, otherwise keep first occurrence
                if (isActive && !existing.isActive) {
                    // Current is active, remove the existing one
                    itemsToRemove.push(existing.item);
                    seenItems.set(key, { item: item, index: index, isActive: isActive });
                } else {
                    // Keep existing, remove current
                    itemsToRemove.push(item);
                }
            } else {
                // First time seeing this
                seenItems.set(key, { item: item, index: index, isActive: isActive });
            }
        });
        
        // Remove duplicate items (but never remove "Home")
        itemsToRemove.forEach(function(item) {
            const link = item.querySelector('.md-nav__link:not([for])');
            if (link) {
                const text = link.textContent.trim();
                // Never remove "Home"
                if (text === 'Home' || text === '首页') {
                    return;
                }
            }
            
            // Completely remove from DOM
            item.style.setProperty('display', 'none', 'important');
            item.style.setProperty('visibility', 'hidden', 'important');
            item.style.setProperty('height', '0', 'important');
            item.style.setProperty('overflow', 'hidden', 'important');
            item.style.setProperty('padding', '0', 'important');
            item.style.setProperty('margin', '0', 'important');
        });
        
        // Ensure remaining items are visible
        seenItems.forEach(function(data) {
            data.item.style.setProperty('display', 'block', 'important');
            data.item.style.setProperty('visibility', 'visible', 'important');
        });
    }
    
    /**
     * Expand all navigation items in drawer
     */
    function expandAllNavItems() {
        const drawer = document.querySelector(DRAWER_SELECTOR);
        if (!drawer) return;
        
        // Check all toggles to expand
        const navToggles = drawer.querySelectorAll('.md-nav__toggle');
        navToggles.forEach(function(toggle) {
            toggle.checked = true;
        });
        
        // Ensure all nav items are visible
        const navItems = drawer.querySelectorAll('.md-nav__item');
        navItems.forEach(function(item) {
            item.style.setProperty('display', 'block', 'important');
            item.style.setProperty('visibility', 'visible', 'important');
            
            // Make nested nav visible
            const nestedNav = item.querySelector('.md-nav');
            if (nestedNav) {
                nestedNav.style.setProperty('display', 'block', 'important');
                nestedNav.style.setProperty('visibility', 'visible', 'important');
                nestedNav.style.setProperty('opacity', '1', 'important');
            }
        });
    }
    
    /**
     * Main function to initialize drawer
     */
    function initializeDrawer() {
        hideTOCInDrawer(); // Hide TOC to avoid duplicates
        removeDuplicateNavItems();
        expandAllNavItems();
    }
    
    /**
     * Setup drawer observers and event listeners
     */
    function setupDrawerListeners() {
        const drawer = document.querySelector(DRAWER_SELECTOR);
        if (!drawer) return;
        
        // Observer for drawer state changes
        const stateObserver = new MutationObserver(function(mutations) {
            mutations.forEach(function(mutation) {
                if (mutation.type === 'attributes' && mutation.attributeName === 'data-md-state') {
                    if (drawer.getAttribute('data-md-state') === 'open') {
                        // Run immediately and with delays to ensure DOM is ready
                        initializeDrawer();
                        setTimeout(initializeDrawer, 50);
                        setTimeout(initializeDrawer, 200);
                        setTimeout(initializeDrawer, 500);
                    }
                }
            });
        });
        
        stateObserver.observe(drawer, {
            attributes: true,
            attributeFilter: ['data-md-state']
        });
        
        // Observer for child changes
        const childObserver = new MutationObserver(function() {
            if (drawer.getAttribute('data-md-state') === 'open') {
                initializeDrawer();
            }
        });
        
        childObserver.observe(drawer, {
            childList: true,
            subtree: true
        });
        
        // Listen for drawer toggle checkbox
        const drawerToggle = document.querySelector('input[data-md-toggle="drawer"]');
        if (drawerToggle) {
            drawerToggle.addEventListener('change', function() {
                if (this.checked) {
                    setTimeout(initializeDrawer, 50);
                    setTimeout(initializeDrawer, 200);
                    setTimeout(initializeDrawer, 500);
                }
            });
        }
    }
    
    // Initialize on page load
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', function() {
            initializeDrawer();
            setupDrawerListeners();
        });
    } else {
        initializeDrawer();
        setupDrawerListeners();
    }
})();
