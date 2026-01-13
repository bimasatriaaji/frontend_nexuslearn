// ========== CORE JAVASCRIPT ==========

// DOM Ready Function
document.addEventListener('DOMContentLoaded', function() {
    console.log('NexusLearn Platform Loaded');
    
    // Initialize all modules
    initCore();
    initNavigation();
    initTheme();
    initUI();
    initForms();
    
    // Set current year in footer
    setCurrentYear();
    
    // Initialize smooth scroll
    initSmoothScroll();
    
    // Initialize animations
    initAnimations();
});

// ========== CORE FUNCTIONS ==========
function initCore() {
    // Set current year in footer
    function setCurrentYear() {
        const currentYear = new Date().getFullYear();
        const yearElements = document.querySelectorAll('#tahunSekarang, .current-year');
        yearElements.forEach(el => {
            if (el) el.textContent = currentYear;
        });
    }
    
    // Debounce function for performance
    function debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }
    
    // Throttle function for performance
    function throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }
    
    // Detect mobile device
    function isMobile() {
        return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    }
    
    // Detect touch device
    function isTouchDevice() {
        return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    }
    
    // Add loading class to body
    function showLoading() {
        document.body.classList.add('loading');
    }
    
    function hideLoading() {
        document.body.classList.remove('loading');
    }
    
    // Show toast notification
    function showToast(message, type = 'info', duration = 5000) {
        const toast = document.createElement('div');
        toast.className = `toast toast-${type} toast-top-right`;
        toast.innerHTML = `
            <div class="toast-content">
                <div class="toast-title">${type.charAt(0).toUpperCase() + type.slice(1)}</div>
                <div class="toast-description">${message}</div>
            </div>
            <button class="toast-close"><i class="fas fa-times"></i></button>
        `;
        
        document.body.appendChild(toast);
        
        // Auto remove after duration
        setTimeout(() => {
            toast.remove();
        }, duration);
        
        // Close button
        toast.querySelector('.toast-close').addEventListener('click', () => {
            toast.remove();
        });
    }
    
    // Copy to clipboard
    function copyToClipboard(text) {
        navigator.clipboard.writeText(text).then(() => {
            showToast('Berhasil disalin ke clipboard!', 'success');
        }).catch(err => {
            console.error('Gagal menyalin: ', err);
            showToast('Gagal menyalin ke clipboard', 'error');
        });
    }
    
    // Format number with commas
    function formatNumber(num) {
        return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    }
    
    // Format currency
    function formatCurrency(amount, currency = 'IDR') {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: currency,
            minimumFractionDigits: 0
        }).format(amount);
    }
    
    // Format date
    function formatDate(date, format = 'id-ID') {
        return new Intl.DateTimeFormat(format, {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        }).format(new Date(date));
    }
    
    // Scroll to element
    function scrollToElement(elementId, offset = 80) {
        const element = document.getElementById(elementId);
        if (element) {
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - offset;
            
            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    }
    
    // Check if element is in viewport
    function isInViewport(element) {
        const rect = element.getBoundingClientRect();
        return (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
    }
    
    // Lazy load images
    function lazyLoadImages() {
        const images = document.querySelectorAll('img[data-src]');
        
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    observer.unobserve(img);
                }
            });
        });
        
        images.forEach(img => imageObserver.observe(img));
    }
    
    // Initialize tooltips
    function initTooltips() {
        const tooltips = document.querySelectorAll('[data-tooltip]');
        
        tooltips.forEach(tooltip => {
            const text = tooltip.getAttribute('data-tooltip');
            const position = tooltip.getAttribute('data-position') || 'top';
            
            const tooltipElement = document.createElement('div');
            tooltipElement.className = `tooltip-text tooltip-${position}`;
            tooltipElement.textContent = text;
            
            tooltip.appendChild(tooltipElement);
            
            // Position tooltip
            tooltip.addEventListener('mouseenter', () => {
                tooltipElement.style.opacity = '1';
                tooltipElement.style.visibility = 'visible';
            });
            
            tooltip.addEventListener('mouseleave', () => {
                tooltipElement.style.opacity = '0';
                tooltipElement.style.visibility = 'hidden';
            });
        });
    }
    
    // Expose functions to global scope
    window.Core = {
        setCurrentYear,
        debounce,
        throttle,
        isMobile,
        isTouchDevice,
        showLoading,
        hideLoading,
        showToast,
        copyToClipboard,
        formatNumber,
        formatCurrency,
        formatDate,
        scrollToElement,
        isInViewport,
        lazyLoadImages,
        initTooltips
    };
    
    // Initialize
    setCurrentYear();
    lazyLoadImages();
    initTooltips();
}

// ========== SMOOTH SCROLL ==========
function initSmoothScroll() {
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Skip if it's just "#"
            if (href === '#') return;
            
            e.preventDefault();
            
            const target = document.querySelector(href);
            if (target) {
                const headerHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset;
                const offsetPosition = targetPosition - headerHeight - 20;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
                
                // Update URL hash without scrolling
                history.pushState(null, null, href);
            }
        });
    });
}

// ========== ANIMATIONS ==========
function initAnimations() {
    // Add animation class when element comes into view
    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animated');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });
        
        animatedElements.forEach(element => {
            observer.observe(element);
        });
    } else {
        // Fallback for browsers without IntersectionObserver
        animatedElements.forEach(element => {
            element.classList.add('animated');
        });
    }
    
    // Parallax effect
    function initParallax() {
        const parallaxElements = document.querySelectorAll('.parallax');
        
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            
            parallaxElements.forEach(element => {
                const rate = element.dataset.rate || 0.5;
                const offset = scrolled * rate;
                element.style.transform = `translate3d(0, ${offset}px, 0)`;
            });
        });
    }
    
    // Initialize if parallax elements exist
    if (document.querySelector('.parallax')) {
        initParallax();
    }
}

// ========== PERFORMANCE OPTIMIZATIONS ==========
// Lazy load non-critical resources
function lazyLoadResources() {
    // Lazy load fonts if needed
    if ('fonts' in document) {
        document.fonts.ready.then(() => {
            document.body.classList.add('fonts-loaded');
        });
    }
    
    // Defer loading of non-critical CSS
    const stylesheets = document.querySelectorAll('link[rel="stylesheet"][data-defer]');
    stylesheets.forEach(link => {
        link.rel = 'stylesheet';
    });
}

// ========== ERROR HANDLING ==========
window.addEventListener('error', function(e) {
    console.error('Error occurred:', e.error);
    // You could send this to an error tracking service
});

window.addEventListener('unhandledrejection', function(e) {
    console.error('Unhandled promise rejection:', e.reason);
});

// ========== EXPORT ==========
// Make functions available globally
window.initCore = initCore;
window.initSmoothScroll = initSmoothScroll;
window.initAnimations = initAnimations;
window.lazyLoadResources = lazyLoadResources;

// Initialize core functions
document.addEventListener('DOMContentLoaded', initCore);