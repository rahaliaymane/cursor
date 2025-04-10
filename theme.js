// Theme toggle functionality
function initializeTheme() {
    // Get theme toggle elements
    const themeToggle = document.querySelector('.theme-toggle');
    const icon = themeToggle?.querySelector('i');
    
    if (!themeToggle || !icon) {
        console.error('Theme toggle elements not found');
        return;
    }

    // Function to update the icon
    function updateIcon(theme) {
        // Remove animation class if it exists
        icon.classList.remove('animate');
        
        // Force a reflow to ensure the animation can be triggered again
        void icon.offsetWidth;
        
        // Update icon class
        icon.classList.remove('fa-moon', 'fa-sun');
        icon.classList.add(theme === 'dark' ? 'fa-sun' : 'fa-moon');
        
        // Add animation class
        icon.classList.add('animate');
    }

    // Function to set theme
    function setTheme(theme) {
        // Add transition class to body
        document.body.classList.add('theme-transition');
        
        // Update theme
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
        
        // Update icon with animation
        updateIcon(theme);
        
        // Remove transition class after animation completes
        setTimeout(() => {
            document.body.classList.remove('theme-transition');
        }, 500);
    }

    // Initialize theme from localStorage or default to light
    const savedTheme = localStorage.getItem('theme') || 'light';
    setTheme(savedTheme);

    // Add click event listener
    themeToggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        
        // Update theme with animation
        setTheme(newTheme);
    });
}

// Initialize theme when DOM is loaded
document.addEventListener('DOMContentLoaded', initializeTheme); 