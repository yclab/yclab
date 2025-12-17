// Fix TOC anchor link scrolling to account for sticky header
(function() {
    'use strict';
    
    function handleAnchorClick(e) {
        const link = e.target.closest('a[href^="#"]');
        if (!link) return;
        
        const href = link.getAttribute('href');
        if (!href || href === '#') return;
        
        const targetId = href.substring(1);
        const targetElement = document.getElementById(targetId);
        
        if (targetElement) {
            e.preventDefault();
            
            // Calculate offset: header height + tabs height (if visible) + padding
            // Ensure section title appears right below header/tabs
            const header = document.querySelector('.md-header');
            const tabs = document.querySelector('.md-tabs');
            const headerHeight = header ? header.offsetHeight : 72; // 4.5rem = 72px
            const isDesktop = window.innerWidth >= 1219; // Material theme breakpoint
            const tabsHeight = tabs && isDesktop ? tabs.offsetHeight : 0; // tabs visible on desktop (~56px)
            const extraPadding = isDesktop ? 8 : 16; // Padding to ensure title is visible
            
            const offset = headerHeight + tabsHeight + extraPadding;
            const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - offset;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
            
            // Update URL without triggering scroll
            if (history.pushState) {
                history.pushState(null, null, href);
            }
        }
    }
    
    // Listen for clicks on TOC links
    document.addEventListener('click', function(e) {
        // Check if click is on a TOC link (in drawer or sidebar)
        const tocLink = e.target.closest('.md-nav--secondary a[href^="#"], .md-nav__link[href^="#"]');
        if (tocLink) {
            handleAnchorClick(e);
        }
    }, true);
    
    // Also handle hash changes on page load
    function handleHashScroll() {
        if (window.location.hash) {
            const targetId = window.location.hash.substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                setTimeout(function() {
                    const header = document.querySelector('.md-header');
                    const tabs = document.querySelector('.md-tabs');
                    const headerHeight = header ? header.offsetHeight : 72;
                    const isDesktop = window.innerWidth >= 1219;
                    const tabsHeight = tabs && isDesktop ? tabs.offsetHeight : 0;
                    const extraPadding = isDesktop ? 8 : 16;
                    
                    const offset = headerHeight + tabsHeight + extraPadding;
                    const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - offset;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }, 100);
            }
        }
    }
    
    // Run on page load
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', handleHashScroll);
    } else {
        handleHashScroll();
    }
    
    // Also handle hash changes
    window.addEventListener('hashchange', handleHashScroll);
})();
