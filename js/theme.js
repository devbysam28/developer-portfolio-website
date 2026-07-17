/* ==========================================================================
   THEME MANAGER (DARK / LIGHT MODE CONSTRUCTS)
   ========================================================================== */

   document.addEventListener('DOMContentLoaded', () => {
    const themeToggleBtn = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;

    /**
     * Retrieves the saved theme state or defaults to system configuration preferences
     * @returns {string} 'dark' | 'light'
     */
    const getPreferredTheme = () => {
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme) {
            return savedTheme;
        }
        
        // Fallback to checking OS dark mode settings query
        const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        return systemPrefersDark ? 'dark' : 'light';
    };

    /**
     * Sets the active theme attribute on the HTML document structure
     * @param {string} theme - 'dark' | 'light'
     */
    const setTheme = (theme) => {
        htmlElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
        
        // Update accessibility tags for screen readers
        const isDark = theme === 'dark';
        themeToggleBtn.setAttribute('aria-label', isDark ? 'Switch to light layout theme' : 'Switch to dark layout theme');
    };

    // Initialize layout theme status on runtime load execution
    const activeTheme = getPreferredTheme();
    setTheme(activeTheme);

    // Click trigger interaction parsing routine
    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
        setTheme(nextTheme);
    });

    // Listen for shifts inside system settings preferences natively
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
        if (!localStorage.getItem('theme')) {
            setTheme(e.matches ? 'dark' : 'light');
        }
    });
});