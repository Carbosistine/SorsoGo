// script.js
document.addEventListener("DOMContentLoaded", () => {
    // Select all elements to be animated via scroll
    const revealElements = document.querySelectorAll(".reveal-up");

    // Configure Intersection Observer
    const observerOptions = {
        root: null, // Viewport
        rootMargin: "-50px 0px -50px 0px", // Trigger slightly inside the viewport to avoid spamming
        threshold: 0.15 // Trigger when 15% visible
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add active class to trigger animation when visible
                entry.target.classList.add("active");
            } else {
                // Remove active class to reset animation when scrolled out of view
                entry.target.classList.remove("active");
            }
        });
    }, observerOptions);

    // Start observing elements
    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    // Close dropdowns on scroll
    window.addEventListener("scroll", () => {
        const dropdowns = document.querySelectorAll('.dropdown-menu');
        if (window.scrollY > 50) { // Only force close if actually scrolling down
            dropdowns.forEach(menu => {
                // We add a utility class to forcefully hide it, bypassing the transition delay
                menu.style.display = 'none';
                
                // Reset the display property after a short moment so hover works again if they scroll back up
                setTimeout(() => {
                    menu.style.display = '';
                }, 500);
            });
        }
    });
});
