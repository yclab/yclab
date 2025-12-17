// Unified drawer management: handle TOC display, expansion, and navigation
(function() {
    'use strict';
    
    const DRAWER_SELECTOR = '.md-drawer';
    const TOC_TOGGLE_ID = '__toc';
    
    /**
     * Ensure TOC is visible and expanded for active nav items
     */
    function ensureTOCVisible() {
        const drawer = document.querySelector(DRAWER_SELECTOR);
        if (!drawer) return;
        
        const activeItems = drawer.querySelectorAll('.md-nav__item--active');
        activeItems.forEach(function(item) {
            // TOC toggle checkbox
            const tocToggle = item.querySelector('input#' + TOC_TOGGLE_ID);
            if (tocToggle) {
                tocToggle.style.setProperty('display', 'block', 'important');
                tocToggle.style.setProperty('visibility', 'visible', 'important');
                tocToggle.style.setProperty('opacity', '1', 'important');
                tocToggle.checked = true; // Auto-expand TOC
            }
            
            // TOC toggle label
            const tocLabel = item.querySelector('label[for="' + TOC_TOGGLE_ID + '"]');
            if (tocLabel) {
                tocLabel.style.setProperty('display', 'block', 'important');
                tocLabel.style.setProperty('visibility', 'visible', 'important');
                tocLabel.style.setProperty('opacity', '1', 'important');
            }
            
            // TOC navigation container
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
            
            // TOC title
            const tocTitle = item.querySelector('.md-nav--secondary .md-nav__title');
            if (tocTitle) {
                tocTitle.style.setProperty('display', 'block', 'important');
                tocTitle.style.setProperty('visibility', 'visible', 'important');
                tocTitle.style.setProperty('opacity', '1', 'important');
            }
            
            // TOC list
            const tocList = item.querySelector('.md-nav__list[data-md-component="toc"]');
            if (tocList) {
                tocList.style.setProperty('display', 'block', 'important');
                tocList.style.setProperty('visibility', 'visible', 'important');
                tocList.style.setProperty('opacity', '1', 'important');
                tocList.style.setProperty('height', 'auto', 'important');
                tocList.style.setProperty('max-height', 'none', 'important');
                tocList.style.setProperty('overflow', 'visible', 'important');
            }
            
            // TOC items and links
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
    }
    
    /**
     * Remove duplicate nav items (when navigation.tabs.integrate creates duplicates)
     * Strategy: Find all duplicates, keep the last one (usually the active/current page), hide others
     */
    function removeDuplicateNavItems() {
        const drawer = document.querySelector(DRAWER_SELECTOR);
        if (!drawer) return;
        
        const navList = drawer.querySelector('.md-nav--primary .md-nav__list');
        if (!navList) return;
        
        const navItems = Array.from(navList.querySelectorAll('.md-nav__item'));
        if (navItems.length === 0) return;
        
        // Ensure all nav items are visible first
        navItems.forEach(function(item) {
            item.style.setProperty('display', 'block', 'important');
            item.style.setProperty('visibility', 'visible', 'important');
        });
        
        // Normalize hrefs for comparison
        const normalizeHref = function(href) {
            if (!href) return '';
            // Remove trailing slash and normalize
            return href.replace(/\/$/, '') || '.';
        };
        
        // Build a map of items by their normalized href and text
        const itemMap = new Map();
        
        navItems.forEach(function(item, index) {
            const link = item.querySelector('.md-nav__link:not([for])');
            if (!link) return;
            
            const text = link.textContent.trim();
            const href = link.getAttribute('href');
            const normalizedHref = normalizeHref(href);
            const key = text + '|' + normalizedHref;
            
            // Skip TOC toggle labels and other non-navigation links
            if (!href || href.startsWith('#')) return;
            
            if (!itemMap.has(key)) {
                itemMap.set(key, []);
            }
            itemMap.get(key).push({
                item: item,
                index: index,
                text: text,
                href: normalizedHref,
                isActive: item.classList.contains('md-nav__item--active')
            });
        });
        
        // For each group of duplicates, keep the last one (or active one), hide others
        itemMap.forEach(function(group) {
            if (group.length <= 1) return; // No duplicates
            
            // Sort: active items first, then by index (last = higher priority)
            group.sort(function(a, b) {
                if (a.isActive && !b.isActive) return -1;
                if (!a.isActive && b.isActive) return 1;
                return b.index - a.index; // Keep the last one
            });
            
            // Keep the first item in sorted array (highest priority)
            const keepItem = group[0].item;
            const keepText = group[0].text;
            
            // Hide all others, but never hide "Home"
            for (let i = 1; i < group.length; i++) {
                const hideItem = group[i].item;
                const hideText = group[i].text;
                
                // Never hide "Home" page
                if (hideText === 'Home' || hideText === '首页') {
                    continue;
                }
                
                hideItem.style.setProperty('display', 'none', 'important');
                hideItem.style.setProperty('visibility', 'hidden', 'important');
            }
            
            // Ensure the kept item is visible
            keepItem.style.setProperty('display', 'block', 'important');
            keepItem.style.setProperty('visibility', 'visible', 'important');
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
        removeDuplicateNavItems();
        ensureTOCVisible();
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
