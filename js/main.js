// Thailand Travel Guide - Main JavaScript
// Entry point and initialization

/**
 * Check if required functions are available
 * @returns {boolean}
 */
function checkDependencies() {
    const requiredFunctions = [
        'loadData',
        'initScrollReveal',
        'initSmoothScrolling',
        'initMobileMenu',
        'showNotification'
    ];

    const missing = requiredFunctions.filter(fn => typeof window[fn] === 'undefined');

    if (missing.length > 0) {
        console.error('❌ Missing required functions:', missing.join(', '));
        return false;
    }

    return true;
}

/**
 * Initialize all features when DOM is ready
 */
document.addEventListener('DOMContentLoaded', async () => {
    console.log('🇹🇭 Thailand Travel Guide - Initializing...');

    // Check dependencies first
    if (!checkDependencies()) {
        console.error('❌ Failed dependency check. Some scripts may not have loaded.');
        if (typeof showNotification === 'function') {
            showNotification('⚠️ Some features failed to load. Please refresh the page.', 'error');
        }
        return;
    }

    try {
        // Load data first
        await loadData();

        // Initialize common UI features
        if (typeof initScrollReveal === 'function') {
            initScrollReveal();
        }

        if (typeof initSmoothScrolling === 'function') {
            initSmoothScrolling();
        }

        if (typeof initMobileMenu === 'function') {
            initMobileMenu();
        }

        // Initialize page-specific features
        if (typeof initDestinationsPage === 'function') {
            await initDestinationsPage();
        }

        if (typeof initCulturePage === 'function') {
            initCulturePage();
        }

        if (typeof initGuidePage === 'function') {
            initGuidePage();
        }

        console.log('✅ Thailand Travel Guide loaded successfully!');
    } catch (error) {
        console.error('❌ Error initializing application:', error);
        if (typeof showNotification === 'function') {
            showNotification('⚠️ Some features may not work properly. Please refresh the page.', 'error');
        }
    }
});

/**
 * Handle window resize events
 */
let resizeTimeout;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
        console.log('Window resized');
        // Add any resize handlers here
    }, 250);
});

/**
 * Handle page visibility changes
 */
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        console.log('Page hidden');
    } else {
        console.log('Page visible');
    }
});

/**
 * Service Worker registration (for future PWA support)
 */
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Uncomment when service worker is ready
        // navigator.serviceWorker.register('/sw.js')
        //     .then(reg => console.log('Service Worker registered'))
        //     .catch(err => console.log('Service Worker registration failed'));
    });
}

/**
 * Global error handler
 */
window.addEventListener('error', (event) => {
    console.error('Global error:', event.error);
});

/**
 * Global unhandled promise rejection handler
 */
window.addEventListener('unhandledrejection', (event) => {
    console.error('Unhandled promise rejection:', event.reason);
});
