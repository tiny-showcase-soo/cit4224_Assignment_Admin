
// Check if Lenis is available
if (typeof Lenis === 'undefined') {
    console.error('Lenis is not loaded! Make sure the CDN script is included.');
} else {
    console.log('Lenis loaded successfully');
}

// Initialize Lenis smooth scroll using CDN
const lenis = new Lenis({
    duration: 2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    direction: 'vertical',
    gestureDirection: 'vertical',
    smooth: true,
    mouseMultiplier: 1,
    smoothTouch: false,
    touchMultiplier: 2,
    infinite: false,
})

// Log when Lenis is initialized
console.log('Lenis initialized:', lenis);

function raf(time) {
    lenis.raf(time)
    requestAnimationFrame(raf)
}

requestAnimationFrame(raf)

// Additional functionality
document.addEventListener('DOMContentLoaded', function() {
    console.log('Index page loaded with Lenis smooth scroll');
    
    // Test smooth scroll functionality
    setTimeout(() => {
        console.log('Lenis instance:', lenis);
        console.log('Page can scroll:', document.body.scrollHeight > window.innerHeight);
    }, 1000);
    
    // Optional: Add scroll-to-top functionality
    window.scrollToTop = function() {
        lenis.scrollTo(0);
    }
});
