/* ==========================================================================
   SCROLL REVEAL & HERO TYPING SIMULATION ARCHITECTURE
   ========================================================================== */

   document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================
    // 1. TYPING ANIMATION ENGINE
    // ==========================================
    const typingTarget = document.getElementById('typing-target');
    
    // Array containing titles to cycle through dynamically
    const words = ["Software Engineer", "Full Stack Developer", "Open Source Contributor"];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    /**
     * Loops text content characters inside a controlled typewriter tick timeline
     */
    function typeEffect() {
        const currentWord = words[wordIndex];
        
        if (isDeleting) {
            // Remove character smoothly
            typingTarget.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50; // Deletes text slightly faster than it types
        } else {
            // Add next character
            typingTarget.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 100;
        }

        // Sentence parsing check logic conditions
        if (!isDeleting && charIndex === currentWord.length) {
            // Pause briefly at the complete word boundary
            typingSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            // Shift forward to evaluation index sequence mapping
            wordIndex = (wordIndex + 1) % words.length;
            typingSpeed = 500; // Small delay buffer before starting new words
        }

        setTimeout(typeEffect, typingSpeed);
    }

    // Trigger typing cycle routine execution loop if container element is ready
    if (typingTarget) {
        typeEffect();
    }

    // ==========================================
    // 2. SCROLL REVEAL INTERSECTION OBSERVER
    // ==========================================
    const revealElements = document.querySelectorAll('.reveal');

    const revealOptions = {
        root: null,          // Standard viewport checking context
        threshold: 0.15,     // 15% visibility triggers component transition
        rootMargin: "0px 0px -40px 0px" // Bottom safety margin to prevent clipping animations
    };

    /**
     * Toggles layout visibility utility classes based on client position markers
     */
    const revealCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Remove observation process track after successful run sequence
                observer.unobserve(entry.target);
            }
        });
    };

    const scrollObserver = new IntersectionObserver(revealCallback, revealOptions);

    revealElements.forEach(element => {
        scrollObserver.observe(element);
    });
});