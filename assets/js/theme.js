// ========== THEME JAVASCRIPT ==========

// DOM Ready Function for Theme
document.addEventListener('DOMContentLoaded', function() {
    initTheme();
});

// ========== THEME MANAGEMENT ==========
function initTheme() {
    console.log('Theme initialized');
    
    // Get theme toggle button
    const themeToggle = document.getElementById('themeToggle');
    
    // Initialize theme from localStorage or system preference
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    let currentTheme = savedTheme || (systemPrefersDark ? 'gelap' : 'terang');
    
    // Apply theme
    applyTheme(currentTheme);
    
    // Update toggle button icon
    updateToggleIcon(currentTheme);
    
    // Add click event to toggle button
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
        
        // Add keyboard support
        themeToggle.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                toggleTheme();
            }
        });
    }
    
    // Listen for system theme changes
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    mediaQuery.addEventListener('change', function(e) {
        if (!localStorage.getItem('theme')) {
            const newTheme = e.matches ? 'gelap' : 'terang';
            applyTheme(newTheme);
            updateToggleIcon(newTheme);
        }
    });
    
    // Apply theme function
    function applyTheme(theme) {
        document.documentElement.setAttribute('data-tema', theme);
        localStorage.setItem('theme', theme);
        
        // Dispatch custom event for other components to listen to
        document.dispatchEvent(new CustomEvent('themeChanged', { detail: { theme } }));
        
        // Update meta theme-color for mobile browsers
        updateThemeColor(theme);
    }
    
    // Toggle theme function
    function toggleTheme() {
        const currentTheme = document.documentElement.getAttribute('data-tema');
        const newTheme = currentTheme === 'gelap' ? 'terang' : 'gelap';
        
        applyTheme(newTheme);
        updateToggleIcon(newTheme);
        
        // Add animation class for smooth transition
        document.documentElement.classList.add('theme-transition');
        setTimeout(() => {
            document.documentElement.classList.remove('theme-transition');
        }, 300);
        
        // Show notification
        showThemeNotification(newTheme);
    }
    
    // Update toggle button icon
    function updateToggleIcon(theme) {
        if (!themeToggle) return;
        
        const icon = themeToggle.querySelector('i');
        if (icon) {
            icon.className = theme === 'gelap' ? 'fas fa-sun' : 'fas fa-moon';
        }
        
        // Update aria-label
        themeToggle.setAttribute('aria-label', 
            theme === 'gelap' ? 'Switch to light theme' : 'Switch to dark theme'
        );
    }
    
    // Update theme-color meta tag for mobile browsers
    function updateThemeColor(theme) {
        let metaThemeColor = document.querySelector('meta[name="theme-color"]');
        
        if (!metaThemeColor) {
            metaThemeColor = document.createElement('meta');
            metaThemeColor.name = 'theme-color';
            document.head.appendChild(metaThemeColor);
        }
        
        const colors = {
            terang: '#ffffff',
            gelap: '#111827'
        };
        
        metaThemeColor.content = colors[theme] || colors.terang;
    }
    
    // Show theme change notification
    function showThemeNotification(theme) {
        // Check if UI module is loaded
        if (window.UI && window.UI.showToast) {
            const message = theme === 'gelap' 
                ? 'Mode gelap diaktifkan' 
                : 'Mode terang diaktifkan';
            
            window.UI.showToast(message, 'success', 2000);
        }
    }
    
    // Add CSS for theme transition
    const style = document.createElement('style');
    style.textContent = `
        .theme-transition,
        .theme-transition *,
        .theme-transition *::before,
        .theme-transition *::after {
            transition: background-color 0.3s ease, 
                       border-color 0.3s ease, 
                       color 0.3s ease,
                       fill 0.3s ease,
                       stroke 0.3s ease !important;
        }
        
        .theme-toggle {
            display: flex;
            align-items: center;
            justify-content: center;
            width: 40px;
            height: 40px;
            border: none;
            background: none;
            color: var(--text-secondary);
            border-radius: var(--radius-lg);
            cursor: pointer;
            transition: all var(--transition-fast);
            position: relative;
            overflow: hidden;
        }
        
        .theme-toggle:hover {
            color: var(--text-primary);
            background-color: var(--bg-tertiary);
        }
        
        .theme-toggle i {
            font-size: var(--text-lg);
            transition: transform 0.3s ease;
        }
        
        .theme-toggle:hover i {
            transform: rotate(30deg);
        }
        
        .theme-toggle:focus {
            outline: 2px solid var(--primary-500);
            outline-offset: 2px;
        }
    `;
    document.head.appendChild(style);
    
    // Expose theme functions globally
    window.Theme = {
        getCurrentTheme: () => document.documentElement.getAttribute('data-tema'),
        setTheme: applyTheme,
        toggleTheme,
        initTheme
    };
}

// ========== THEME AWARE COMPONENTS ==========
// This function can be used by other components to react to theme changes
function watchThemeChanges(callback) {
    document.addEventListener('themeChanged', function(e) {
        callback(e.detail.theme);
    });
}

// Example usage:
// watchThemeChanges((theme) => {
//     console.log('Theme changed to:', theme);
//     // Update component based on theme
// });

// ========== ACCESSIBILITY FEATURES ==========
function initAccessibility() {
    // Increase text size for visually impaired users
    const increaseTextBtn = document.createElement('button');
    increaseTextBtn.className = 'accessibility-btn text-size-btn';
    increaseTextBtn.innerHTML = '<i class="fas fa-text-height"></i>';
    increaseTextBtn.setAttribute('aria-label', 'Increase text size');
    increaseTextBtn.title = 'Increase text size';
    
    const decreaseTextBtn = document.createElement('button');
    decreaseTextBtn.className = 'accessibility-btn text-size-btn';
    decreaseTextBtn.innerHTML = '<i class="fas fa-text-width"></i>';
    decreaseTextBtn.setAttribute('aria-label', 'Decrease text size');
    decreaseTextBtn.title = 'Decrease text size';
    
    const resetTextBtn = document.createElement('button');
    resetTextBtn.className = 'accessibility-btn text-size-btn';
    resetTextBtn.innerHTML = '<i class="fas fa-undo-alt"></i>';
    resetTextBtn.setAttribute('aria-label', 'Reset text size');
    resetTextBtn.title = 'Reset text size';
    
    // Create accessibility panel
    const accessibilityPanel = document.createElement('div');
    accessibilityPanel.className = 'accessibility-panel';
    accessibilityPanel.innerHTML = `
        <div class="accessibility-header">
            <h4>Aksesibilitas</h4>
            <button class="accessibility-close"><i class="fas fa-times"></i></button>
        </div>
        <div class="accessibility-options">
            <div class="accessibility-option">
                <label>Ukuran Teks</label>
                <div class="text-size-controls">
                    <button class="btn btn-outline btn-small" id="decreaseText">
                        <i class="fas fa-minus"></i>
                    </button>
                    <span id="textSizeValue">100%</span>
                    <button class="btn btn-outline btn-small" id="increaseText">
                        <i class="fas fa-plus"></i>
                    </button>
                    <button class="btn btn-outline btn-small" id="resetText">
                        Reset
                    </button>
                </div>
            </div>
            <div class="accessibility-option">
                <label>Kontras Tinggi</label>
                <div class="toggle-switch">
                    <input type="checkbox" id="highContrast">
                    <label for="highContrast"></label>
                </div>
            </div>
            <div class="accessibility-option">
                <label>Reduksi Gerakan</label>
                <div class="toggle-switch">
                    <input type="checkbox" id="reduceMotion">
                    <label for="reduceMotion"></label>
                </div>
            </div>
        </div>
    `;
    
    // Add to document
    document.body.appendChild(accessibilityPanel);
    
    // Text size controls
    const textSizeValue = document.getElementById('textSizeValue');
    const increaseText = document.getElementById('increaseText');
    const decreaseText = document.getElementById('decreaseText');
    const resetText = document.getElementById('resetText');
    
    let textSize = localStorage.getItem('textSize') || 100;
    
    function updateTextSize() {
        document.documentElement.style.fontSize = textSize + '%';
        textSizeValue.textContent = textSize + '%';
        localStorage.setItem('textSize', textSize);
    }
    
    increaseText.addEventListener('click', () => {
        if (textSize < 150) {
            textSize += 10;
            updateTextSize();
        }
    });
    
    decreaseText.addEventListener('click', () => {
        if (textSize > 70) {
            textSize -= 10;
            updateTextSize();
        }
    });
    
    resetText.addEventListener('click', () => {
        textSize = 100;
        updateTextSize();
    });
    
    // High contrast
    const highContrast = document.getElementById('highContrast');
    highContrast.checked = localStorage.getItem('highContrast') === 'true';
    
    highContrast.addEventListener('change', function() {
        if (this.checked) {
            document.documentElement.classList.add('high-contrast');
            localStorage.setItem('highContrast', 'true');
        } else {
            document.documentElement.classList.remove('high-contrast');
            localStorage.setItem('highContrast', 'false');
        }
    });
    
    // Reduce motion
    const reduceMotion = document.getElementById('reduceMotion');
    reduceMotion.checked = localStorage.getItem('reduceMotion') === 'true';
    
    reduceMotion.addEventListener('change', function() {
        if (this.checked) {
            document.documentElement.classList.add('reduce-motion');
            localStorage.setItem('reduceMotion', 'true');
        } else {
            document.documentElement.classList.remove('reduce-motion');
            localStorage.setItem('reduceMotion', 'false');
        }
    });
    
    // Apply saved settings
    updateTextSize();
    if (highContrast.checked) {
        document.documentElement.classList.add('high-contrast');
    }
    if (reduceMotion.checked) {
        document.documentElement.classList.add('reduce-motion');
    }
    
    // Toggle accessibility panel
    const accessibilityToggle = document.createElement('button');
    accessibilityToggle.className = 'accessibility-toggle';
    accessibilityToggle.innerHTML = '<i class="fas fa-universal-access"></i>';
    accessibilityToggle.setAttribute('aria-label', 'Open accessibility settings');
    accessibilityToggle.title = 'Accessibility settings';
    
    document.body.appendChild(accessibilityToggle);
    
    const closeBtn = accessibilityPanel.querySelector('.accessibility-close');
    
    accessibilityToggle.addEventListener('click', () => {
        accessibilityPanel.classList.toggle('active');
    });
    
    closeBtn.addEventListener('click', () => {
        accessibilityPanel.classList.remove('active');
    });
    
    // Close panel when clicking outside
    document.addEventListener('click', (e) => {
        if (!accessibilityPanel.contains(e.target) && 
            !accessibilityToggle.contains(e.target)) {
            accessibilityPanel.classList.remove('active');
        }
    });
    
    // Add CSS for accessibility features
    const style = document.createElement('style');
    style.textContent = `
        .accessibility-toggle {
            position: fixed;
            bottom: 20px;
            left: 20px;
            width: 50px;
            height: 50px;
            background-color: var(--primary-600);
            color: white;
            border: none;
            border-radius: 50%;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 20px;
            z-index: 1000;
            box-shadow: var(--shadow-lg);
            transition: all 0.3s ease;
        }
        
        .accessibility-toggle:hover {
            background-color: var(--primary-700);
            transform: scale(1.1);
        }
        
        .accessibility-panel {
            position: fixed;
            bottom: 80px;
            left: 20px;
            width: 300px;
            background-color: var(--bg-card);
            border: 1px solid var(--border-light);
            border-radius: var(--radius-lg);
            box-shadow: var(--shadow-xl);
            padding: var(--space-4);
            z-index: 1000;
            transform: translateY(20px);
            opacity: 0;
            visibility: hidden;
            transition: all 0.3s ease;
        }
        
        .accessibility-panel.active {
            transform: translateY(0);
            opacity: 1;
            visibility: visible;
        }
        
        .accessibility-header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin-bottom: var(--space-4);
        }
        
        .accessibility-header h4 {
            margin: 0;
            font-size: var(--text-lg);
        }
        
        .accessibility-close {
            background: none;
            border: none;
            padding: var(--space-1);
            cursor: pointer;
            color: var(--text-tertiary);
            font-size: var(--text-lg);
        }
        
        .accessibility-close:hover {
            color: var(--text-primary);
        }
        
        .accessibility-options {
            display: flex;
            flex-direction: column;
            gap: var(--space-4);
        }
        
        .accessibility-option {
            display: flex;
            align-items: center;
            justify-content: space-between;
        }
        
        .accessibility-option label {
            font-weight: var(--font-medium);
            color: var(--text-primary);
        }
        
        .text-size-controls {
            display: flex;
            align-items: center;
            gap: var(--space-2);
        }
        
        #textSizeValue {
            min-width: 50px;
            text-align: center;
            font-weight: var(--font-medium);
        }
        
        /* High contrast mode */
        .high-contrast {
            --bg-primary: #000000;
            --bg-secondary: #111111;
            --bg-tertiary: #222222;
            --text-primary: #ffffff;
            --text-secondary: #cccccc;
            --text-tertiary: #999999;
            --border-light: #444444;
            --border-medium: #666666;
            --border-dark: #888888;
        }
        
        /* Reduce motion */
        .reduce-motion *,
        .reduce-motion *::before,
        .reduce-motion *::after {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
            scroll-behavior: auto !important;
        }
        
        @media (max-width: 768px) {
            .accessibility-panel {
                width: calc(100vw - 40px);
                left: 20px;
                right: 20px;
            }
        }
    `;
    document.head.appendChild(style);
}

// ========== PREFERS COLOR SCHEME DETECTION ==========
function getPreferredColorScheme() {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        return 'gelap';
    }
    return 'terang';
}

// ========== THEME SYNCHRONIZATION ==========
// Synchronize theme across tabs
function syncThemeAcrossTabs() {
    // Listen for storage changes (other tabs)
    window.addEventListener('storage', function(e) {
        if (e.key === 'theme') {
            applyTheme(e.newValue);
            updateToggleIcon(e.newValue);
        }
    });
    
    // Listen for our custom themeChanged event
    document.addEventListener('themeChanged', function(e) {
        // Update localStorage to sync with other tabs
        localStorage.setItem('theme', e.detail.theme);
    });
}

// ========== THEME UTILITIES ==========
function getThemeColor(variable) {
    const style = getComputedStyle(document.documentElement);
    return style.getPropertyValue(`--${variable}`).trim();
}

function setThemeColor(variable, value) {
    document.documentElement.style.setProperty(`--${variable}`, value);
}

// ========== INITIALIZE ALL THEME FEATURES ==========
// You can call this function to initialize all theme-related features
function initAllThemeFeatures() {
    initTheme();
    initAccessibility();
    syncThemeAcrossTabs();
}

// ========== EXPORT ==========
// Make functions available globally
window.ThemeManager = {
    initTheme,
    initAccessibility,
    initAllThemeFeatures,
    getPreferredColorScheme,
    getThemeColor,
    setThemeColor,
    watchThemeChanges
};

// Initialize theme on DOM ready
document.addEventListener('DOMContentLoaded', initTheme);

// Optional: Initialize accessibility features
// document.addEventListener('DOMContentLoaded', initAccessibility);