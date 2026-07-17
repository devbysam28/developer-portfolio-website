/* ==========================================================================
   GLOBAL APP ORCHESTRATION & MOBILE NAVIGATION DRAWER CONTROLLER
   ========================================================================== */

   document.addEventListener('DOMContentLoaded', () => {
    // UI Selector Cache Elements
    const hamburgerBtn = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');
    const contactForm = document.querySelector('.contact-form');

    // ==========================================
    // 1. MOBILE DRAWER NAVIGATION INTERACTIVITY
    // ==========================================
    
    /**
     * Toggles visibility state trackers on responsive navigational layout frames
     */
    const toggleMobileMenu = () => {
        hamburgerBtn.classList.toggle('active');
        navMenu.classList.toggle('active');
        
        // Handle background body locking during active mobile overlay states
        const isExpanded = navMenu.classList.contains('active');
        document.body.style.overflow = isExpanded ? 'hidden' : '';
        hamburgerBtn.setAttribute('aria-expanded', isExpanded ? 'true' : 'false');
    };

    /**
     * Enforces closing configuration parameters onto navigation tracking states
     */
    const closeMobileMenu = () => {
        hamburgerBtn.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.style.overflow = '';
        hamburgerBtn.setAttribute('aria-expanded', 'false');
    };

    // Responsive interaction binding triggers
    if (hamburgerBtn && navMenu) {
        hamburgerBtn.addEventListener('click', toggleMobileMenu);
    }

    // Close menu automatically when clicking inside link paths on mobile viewports
    navLinks.forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });

    // Reset layout flow patterns if viewport expands past breakpoint dimensions unexpectedly
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768 && navMenu.classList.contains('active')) {
            closeMobileMenu();
        }
    });

    // ==========================================
    // 2. SCROLL MONITORING & ACTIVE LINK SYNC
    // ==========================================

    /**
     * Updates header styling highlights based on user context markers
     */
    const updateActiveScrollState = () => {
        const scrollPosition = window.scrollY + 100; // Offset window height tracking metrics for consistency

        sections.forEach(currentSection => {
            const sectionHeight = currentSection.offsetHeight;
            const sectionTop = currentSection.offsetTop;
            const sectionId = currentSection.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}` || (sectionId === 'home' && link.getAttribute('href') === '#')) {
                        link.classList.add('active');
                    }
                });
            }
        });
    };

    window.addEventListener('scroll', updateActiveScrollState);

    // ==========================================
    // 3. SECURE SUBMISSION SUBMIT FILTERING
    // ==========================================
    if (contactForm) {
        contactForm.removeAttribute('onsubmit'); // Strip index inline placeholder handler behavior safely
        
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Extract text metrics from elements safely
            const nameInput = document.getElementById('name').value.trim();
            const emailInput = document.getElementById('email').value.trim();
            const messageInput = document.getElementById('message').value.trim();

            if (!nameInput || !emailInput || !messageInput) {
                alert("Please complete all necessary fields prior to submitting.");
                return;
            }

            // Production processing hooks go here (e.g., using Formspree, Web3Forms, or internal endpoints)
            console.log("Contact submission logs:", { nameInput, emailInput, messageInput });
            
            alert(`Thank you, ${nameInput}! Your message was processed successfully.`);
            contactForm.reset();
        });
    }
});