// Fix header attribute to ensure Material theme can find it
(function() {
    'use strict';
    
    function ensureHeaderAttribute() {
        const header = document.querySelector('.md-header');
        if (header && !header.hasAttribute('data-md-component')) {
            header.setAttribute('data-md-component', 'header');
        }
    }
    
    // Run immediately if DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', ensureHeaderAttribute);
    } else {
        ensureHeaderAttribute();
    }
    
    // Also run after a short delay to catch late-rendered headers
    setTimeout(ensureHeaderAttribute, 100);
    setTimeout(ensureHeaderAttribute, 500);
})();
