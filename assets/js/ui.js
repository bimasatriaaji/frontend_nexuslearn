// ========== UI COMPONENTS JAVASCRIPT ==========

// DOM Ready Function for UI Components
document.addEventListener('DOMContentLoaded', function() {
    initTabs();
    initAccordions();
    initModals();
    initTooltips();
    initToasts();
    initProgressBars();
    initCounters();
    initCarousels();
    initCopyButtons();
});

// ========== TABS ==========
function initTabs() {
    const tabContainers = document.querySelectorAll('.tabs, .solution-tabs, .feature-tabs');
    
    tabContainers.forEach(container => {
        const tabButtons = container.querySelectorAll('.tab-btn, .feature-tab');
        const tabContents = container.querySelectorAll('.tab-content');
        
        // Function to switch tab
        function switchTab(tabId) {
            // Hide all tab contents
            tabContents.forEach(content => {
                content.classList.remove('active');
                content.style.display = 'none';
            });
            
            // Remove active class from all tab buttons
            tabButtons.forEach(button => {
                button.classList.remove('active', 'aktif');
            });
            
            // Show selected tab content
            const selectedContent = document.getElementById(tabId);
            if (selectedContent) {
                selectedContent.classList.add('active');
                selectedContent.style.display = 'block';
            }
            
            // Activate corresponding tab button
            const selectedButton = container.querySelector(`[data-tab="${tabId}"]`);
            if (selectedButton) {
                selectedButton.classList.add('active', 'aktif');
            }
            
            // Also check for href-based tabs
            const hrefButton = container.querySelector(`[href="#${tabId}"]`);
            if (hrefButton) {
                hrefButton.classList.add('active', 'aktif');
            }
        }
        
        // Add click event to tab buttons
        tabButtons.forEach(button => {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                
                const tabId = this.getAttribute('data-tab') || 
                              this.getAttribute('href')?.replace('#', '');
                
                if (tabId) {
                    switchTab(tabId);
                    
                    // Update URL hash
                    history.pushState(null, null, `#${tabId}`);
                }
            });
        });
        
        // Check for hash in URL on page load
        const hash = window.location.hash.replace('#', '');
        if (hash) {
            const tabExists = container.querySelector(`[data-tab="${hash}"], [href="#${hash}"]`);
            if (tabExists) {
                setTimeout(() => switchTab(hash), 100);
                return;
            }
        }
        
        // Activate first tab by default
        if (tabButtons.length > 0) {
            const firstTabId = tabButtons[0].getAttribute('data-tab') || 
                              tabButtons[0].getAttribute('href')?.replace('#', '');
            if (firstTabId) {
                switchTab(firstTabId);
            }
        }
    });
    
    // Special handling for feature tabs with hash links
    const featureTabs = document.querySelectorAll('.feature-tab[href^="#"]');
    featureTabs.forEach(tab => {
        tab.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href').replace('#', '');
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                e.preventDefault();
                
                // Scroll to target
                const navbar = document.querySelector('.navbar');
                const navbarHeight = navbar ? navbar.offsetHeight : 0;
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset;
                const offsetPosition = targetPosition - navbarHeight - 20;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
                
                // Update active tab
                featureTabs.forEach(t => t.classList.remove('aktif'));
                this.classList.add('aktif');
            }
        });
    });
}

// ========== ACCORDIONS (FAQ) ==========
function initAccordions() {
    const accordionItems = document.querySelectorAll('.faq-item, .accordion-item');
    
    accordionItems.forEach(item => {
        const question = item.querySelector('.faq-question, .accordion-question');
        const answer = item.querySelector('.faq-answer, .accordion-answer');
        const toggle = item.querySelector('.faq-toggle, .accordion-toggle');
        
        if (!question || !answer) return;
        
        // Initialize
        answer.style.maxHeight = '0';
        answer.style.overflow = 'hidden';
        answer.style.transition = 'max-height 0.3s ease';
        
        // Toggle functionality
        function toggleAccordion() {
            const isOpen = item.classList.contains('active');
            
            // Close all other accordions (optional)
            // accordionItems.forEach(otherItem => {
            //     if (otherItem !== item) {
            //         otherItem.classList.remove('active');
            //         otherItem.querySelector('.faq-answer, .accordion-answer').style.maxHeight = '0';
            //     }
            // });
            
            // Toggle current accordion
            if (isOpen) {
                item.classList.remove('active');
                answer.style.maxHeight = '0';
            } else {
                item.classList.add('active');
                answer.style.maxHeight = answer.scrollHeight + 'px';
            }
        }
        
        // Add click event to question and toggle button
        question.addEventListener('click', toggleAccordion);
        if (toggle) {
            toggle.addEventListener('click', toggleAccordion);
        }
    });
}

// ========== MODALS ==========
function initModals() {
    const modalTriggers = document.querySelectorAll('[data-modal]');
    const modals = document.querySelectorAll('.modal');
    
    // Open modal function
    function openModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
            
            // Focus trap
            modal.setAttribute('aria-hidden', 'false');
            
            // Focus first focusable element
            const focusable = modal.querySelector('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
            if (focusable) focusable.focus();
        }
    }
    
    // Close modal function
    function closeModal(modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
        modal.setAttribute('aria-hidden', 'true');
    }
    
    // Add click events to modal triggers
    modalTriggers.forEach(trigger => {
        trigger.addEventListener('click', function(e) {
            e.preventDefault();
            const modalId = this.getAttribute('data-modal');
            openModal(modalId);
        });
    });
    
    // Add click events to modals
    modals.forEach(modal => {
        const closeBtn = modal.querySelector('.modal-close');
        const backdrop = modal.querySelector('.modal-backdrop');
        
        // Close button
        if (closeBtn) {
            closeBtn.addEventListener('click', () => closeModal(modal));
        }
        
        // Backdrop click
        if (backdrop) {
            backdrop.addEventListener('click', () => closeModal(modal));
        }
        
        // Close on escape key
        modal.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') {
                closeModal(modal);
            }
            
            // Trap focus within modal
            if (e.key === 'Tab') {
                const focusable = modal.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
                const first = focusable[0];
                const last = focusable[focusable.length - 1];
                
                if (e.shiftKey) {
                    if (document.activeElement === first) {
                        last.focus();
                        e.preventDefault();
                    }
                } else {
                    if (document.activeElement === last) {
                        first.focus();
                        e.preventDefault();
                    }
                }
            }
        });
    });
    
    // Create modal HTML structure if needed
    function createModal(id, title, content, size = '') {
        const modalHTML = `
            <div class="modal ${size}" id="${id}">
                <div class="modal-backdrop"></div>
                <div class="modal-content">
                    <div class="modal-header">
                        <h3 class="modal-title">${title}</h3>
                        <button class="modal-close" aria-label="Tutup modal">
                            <i class="fas fa-times"></i>
                        </button>
                    </div>
                    <div class="modal-body">
                        ${content}
                    </div>
                </div>
            </div>
        `;
        
        document.body.insertAdjacentHTML('beforeend', modalHTML);
        initModals(); // Re-initialize to include new modal
    }
    
    // Expose modal functions globally
    window.UI = window.UI || {};
    window.UI.openModal = openModal;
    window.UI.closeModal = closeModal;
    window.UI.createModal = createModal;
}

// ========== TOOLTIPS ==========
function initTooltips() {
    const tooltipElements = document.querySelectorAll('[data-tooltip]');
    
    tooltipElements.forEach(element => {
        const tooltipText = element.getAttribute('data-tooltip');
        const position = element.getAttribute('data-tooltip-position') || 'top';
        
        // Create tooltip element
        const tooltip = document.createElement('div');
        tooltip.className = `tooltip tooltip-${position}`;
        tooltip.textContent = tooltipText;
        tooltip.setAttribute('role', 'tooltip');
        
        // Create tooltip text element
        const tooltipTextElement = document.createElement('span');
        tooltipTextElement.className = 'tooltip-text';
        tooltipTextElement.textContent = tooltipText;
        
        element.appendChild(tooltipTextElement);
        element.classList.add('has-tooltip');
        
        // Show/hide tooltip
        element.addEventListener('mouseenter', function() {
            tooltipTextElement.style.opacity = '1';
            tooltipTextElement.style.visibility = 'visible';
        });
        
        element.addEventListener('mouseleave', function() {
            tooltipTextElement.style.opacity = '0';
            tooltipTextElement.style.visibility = 'hidden';
        });
        
        // Also show on focus for accessibility
        element.addEventListener('focus', function() {
            tooltipTextElement.style.opacity = '1';
            tooltipTextElement.style.visibility = 'visible';
        });
        
        element.addEventListener('blur', function() {
            tooltipTextElement.style.opacity = '0';
            tooltipTextElement.style.visibility = 'hidden';
        });
    });
    
    // Add CSS for tooltips
    const style = document.createElement('style');
    style.textContent = `
        .has-tooltip {
            position: relative;
        }
        
        .tooltip-text {
            position: absolute;
            z-index: var(--z-tooltip);
            padding: var(--space-2) var(--space-3);
            background-color: var(--gray-800);
            color: var(--white);
            font-size: var(--text-xs);
            border-radius: var(--radius);
            white-space: nowrap;
            opacity: 0;
            visibility: hidden;
            transition: opacity 0.2s ease;
            pointer-events: none;
        }
        
        .tooltip-top .tooltip-text {
            bottom: 100%;
            left: 50%;
            transform: translateX(-50%);
            margin-bottom: 8px;
        }
        
        .tooltip-bottom .tooltip-text {
            top: 100%;
            left: 50%;
            transform: translateX(-50%);
            margin-top: 8px;
        }
        
        .tooltip-left .tooltip-text {
            right: 100%;
            top: 50%;
            transform: translateY(-50%);
            margin-right: 8px;
        }
        
        .tooltip-right .tooltip-text {
            left: 100%;
            top: 50%;
            transform: translateY(-50%);
            margin-left: 8px;
        }
    `;
    document.head.appendChild(style);
}

// ========== TOASTS ==========
function initToasts() {
    // Toast container
    let toastContainer = document.querySelector('.toast-container');
    
    if (!toastContainer) {
        toastContainer = document.createElement('div');
        toastContainer.className = 'toast-container';
        document.body.appendChild(toastContainer);
    }
    
    // Show toast function
    function showToast(message, type = 'info', duration = 5000) {
        const toastId = 'toast-' + Date.now();
        const icon = getToastIcon(type);
        
        const toastHTML = `
            <div class="toast toast-${type}" id="${toastId}">
                <div class="toast-icon">${icon}</div>
                <div class="toast-content">
                    <div class="toast-message">${message}</div>
                </div>
                <button class="toast-close" aria-label="Tutup notifikasi">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        `;
        
        toastContainer.insertAdjacentHTML('beforeend', toastHTML);
        
        const toast = document.getElementById(toastId);
        
        // Animate in
        setTimeout(() => {
            toast.classList.add('show');
        }, 10);
        
        // Auto remove
        const autoRemove = setTimeout(() => {
            removeToast(toastId);
        }, duration);
        
        // Close button
        const closeBtn = toast.querySelector('.toast-close');
        closeBtn.addEventListener('click', () => {
            clearTimeout(autoRemove);
            removeToast(toastId);
        });
        
        // Click to dismiss
        toast.addEventListener('click', (e) => {
            if (e.target === toast || e.target.closest('.toast-content')) {
                clearTimeout(autoRemove);
                removeToast(toastId);
            }
        });
    }
    
    function getToastIcon(type) {
        const icons = {
            success: '<i class="fas fa-check-circle"></i>',
            error: '<i class="fas fa-exclamation-circle"></i>',
            warning: '<i class="fas fa-exclamation-triangle"></i>',
            info: '<i class="fas fa-info-circle"></i>'
        };
        return icons[type] || icons.info;
    }
    
    function removeToast(toastId) {
        const toast = document.getElementById(toastId);
        if (toast) {
            toast.classList.remove('show');
            setTimeout(() => {
                if (toast.parentNode) {
                    toast.parentNode.removeChild(toast);
                }
            }, 300);
        }
    }
    
    // Add CSS for toasts
    const style = document.createElement('style');
    style.textContent = `
        .toast-container {
            position: fixed;
            top: 20px;
            right: 20px;
            z-index: var(--z-tooltip);
            display: flex;
            flex-direction: column;
            gap: 10px;
            max-width: 400px;
        }
        
        .toast {
            display: flex;
            align-items: flex-start;
            gap: var(--space-3);
            padding: var(--space-4);
            background-color: var(--bg-card);
            border: 1px solid var(--border-light);
            border-radius: var(--radius-lg);
            box-shadow: var(--shadow-lg);
            transform: translateX(100%);
            opacity: 0;
            transition: transform 0.3s ease, opacity 0.3s ease;
            cursor: pointer;
        }
        
        .toast.show {
            transform: translateX(0);
            opacity: 1;
        }
        
        .toast-icon {
            font-size: var(--text-lg);
            margin-top: 2px;
            flex-shrink: 0;
        }
        
        .toast-success .toast-icon {
            color: var(--success-500);
        }
        
        .toast-error .toast-icon {
            color: var(--error-500);
        }
        
        .toast-warning .toast-icon {
            color: var(--warning-500);
        }
        
        .toast-info .toast-icon {
            color: var(--info-500);
        }
        
        .toast-content {
            flex: 1;
        }
        
        .toast-message {
            font-size: var(--text-sm);
            color: var(--text-primary);
        }
        
        .toast-close {
            background: none;
            border: none;
            padding: var(--space-1);
            cursor: pointer;
            color: var(--text-tertiary);
            font-size: var(--text-lg);
            line-height: 1;
            border-radius: var(--radius);
            flex-shrink: 0;
            margin-top: 2px;
        }
        
        .toast-close:hover {
            color: var(--text-primary);
            background-color: var(--bg-tertiary);
        }
    `;
    document.head.appendChild(style);
    
    // Expose toast function globally
    window.UI = window.UI || {};
    window.UI.showToast = showToast;
}

// ========== PROGRESS BARS ==========
function initProgressBars() {
    const progressBars = document.querySelectorAll('.progress-bar');
    
    progressBars.forEach(bar => {
        const value = bar.getAttribute('data-value') || 
                     bar.style.width || 
                     bar.parentElement.getAttribute('data-value');
        
        if (value) {
            // Animate progress bar
            setTimeout(() => {
                bar.style.width = value;
            }, 300);
        }
    });
    
    // Animate progress bars when they come into view
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bar = entry.target.querySelector('.progress-bar');
                if (bar) {
                    const value = bar.getAttribute('data-value');
                    if (value) {
                        bar.style.width = value;
                    }
                }
            }
        });
    }, { threshold: 0.5 });
    
    document.querySelectorAll('.progress').forEach(progress => {
        observer.observe(progress);
    });
}

// ========== COUNTERS ==========
function initCounters() {
    const counters = document.querySelectorAll('.counter');
    
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target') || counter.textContent);
        const duration = parseInt(counter.getAttribute('data-duration') || 2000);
        const increment = target / (duration / 16); // 60fps
        
        let current = 0;
        
        const updateCounter = () => {
            current += increment;
            
            if (current < target) {
                counter.textContent = Math.ceil(current).toLocaleString();
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target.toLocaleString();
            }
        };
        
        // Start counter when in viewport
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    updateCounter();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        observer.observe(counter);
    });
}

// ========== CAROUSELS ==========
function initCarousels() {
    const carousels = document.querySelectorAll('.carousel');
    
    carousels.forEach(carousel => {
        const track = carousel.querySelector('.carousel-track');
        const slides = carousel.querySelectorAll('.carousel-slide');
        const prevBtn = carousel.querySelector('.carousel-prev');
        const nextBtn = carousel.querySelector('.carousel-next');
        const dots = carousel.querySelectorAll('.carousel-dot');
        
        if (!track || slides.length === 0) return;
        
        let currentIndex = 0;
        const slideWidth = slides[0].offsetWidth;
        
        // Update carousel position
        function updateCarousel() {
            track.style.transform = `translateX(-${currentIndex * slideWidth}px)`;
            
            // Update dots
            if (dots) {
                dots.forEach((dot, index) => {
                    dot.classList.toggle('active', index === currentIndex);
                });
            }
            
            // Update button states
            if (prevBtn) {
                prevBtn.disabled = currentIndex === 0;
            }
            if (nextBtn) {
                nextBtn.disabled = currentIndex === slides.length - 1;
            }
        }
        
        // Next slide
        function nextSlide() {
            if (currentIndex < slides.length - 1) {
                currentIndex++;
                updateCarousel();
            }
        }
        
        // Previous slide
        function prevSlide() {
            if (currentIndex > 0) {
                currentIndex--;
                updateCarousel();
            }
        }
        
        // Go to specific slide
        function goToSlide(index) {
            currentIndex = index;
            updateCarousel();
        }
        
        // Event listeners
        if (nextBtn) {
            nextBtn.addEventListener('click', nextSlide);
        }
        
        if (prevBtn) {
            prevBtn.addEventListener('click', prevSlide);
        }
        
        if (dots) {
            dots.forEach((dot, index) => {
                dot.addEventListener('click', () => goToSlide(index));
            });
        }
        
        // Keyboard navigation
        carousel.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') prevSlide();
            if (e.key === 'ArrowRight') nextSlide();
        });
        
        // Auto-play (optional)
        const autoplay = carousel.getAttribute('data-autoplay');
        if (autoplay) {
            setInterval(nextSlide, parseInt(autoplay));
        }
        
        // Initialize
        updateCarousel();
    });
}

// ========== COPY BUTTONS ==========
function initCopyButtons() {
    const copyButtons = document.querySelectorAll('[data-copy]');
    
    copyButtons.forEach(button => {
        button.addEventListener('click', function() {
            const textToCopy = this.getAttribute('data-copy') || 
                              this.previousElementSibling?.textContent;
            
            if (textToCopy) {
                navigator.clipboard.writeText(textToCopy).then(() => {
                    // Show success feedback
                    const originalText = this.innerHTML;
                    this.innerHTML = '<i class="fas fa-check"></i> Disalin!';
                    this.classList.add('success');
                    
                    setTimeout(() => {
                        this.innerHTML = originalText;
                        this.classList.remove('success');
                    }, 2000);
                    
                    // Show toast notification
                    if (window.UI && window.UI.showToast) {
                        window.UI.showToast('Teks berhasil disalin ke clipboard', 'success');
                    }
                }).catch(err => {
                    console.error('Gagal menyalin teks: ', err);
                    
                    if (window.UI && window.UI.showToast) {
                        window.UI.showToast('Gagal menyalin teks', 'error');
                    }
                });
            }
        });
    });
}

// ========== PRICING TOGGLE ==========
function initPricingToggle() {
    const toggle = document.getElementById('billingToggle');
    const monthlyPrices = document.querySelectorAll('[data-monthly]');
    const annualPrices = document.querySelectorAll('[data-annually]');
    
    if (!toggle) return;
    
    toggle.addEventListener('change', function() {
        const isAnnual = this.checked;
        
        monthlyPrices.forEach(element => {
            const monthly = element.getAttribute('data-monthly');
            const annual = element.getAttribute('data-annually');
            
            if (isAnnual && annual) {
                element.textContent = formatPrice(annual);
            } else if (monthly) {
                element.textContent = formatPrice(monthly);
            }
        });
        
        annualPrices.forEach(element => {
            const monthly = element.getAttribute('data-monthly');
            const annual = element.getAttribute('data-annually');
            
            if (!isAnnual && monthly) {
                element.textContent = formatPrice(monthly);
            } else if (annual) {
                element.textContent = formatPrice(annual);
            }
        });
    });
    
    function formatPrice(price) {
        const num = parseInt(price);
        if (isNaN(num)) return price;
        
        if (num >= 1000000) {
            return (num / 1000000).toFixed(num % 1000000 === 0 ? 0 : 1) + 'jt';
        } else if (num >= 1000) {
            return (num / 1000).toFixed(num % 1000 === 0 ? 0 : 1) + 'rb';
        }
        
        return num.toLocaleString('id-ID');
    }
}

// ========== EXPORT ==========
// Make functions available globally
window.UI = window.UI || {};
Object.assign(window.UI, {
    initTabs,
    initAccordions,
    initModals,
    initTooltips,
    initToasts,
    initProgressBars,
    initCounters,
    initCarousels,
    initCopyButtons,
    initPricingToggle
});

// Initialize UI components on DOM ready
document.addEventListener('DOMContentLoaded', function() {
    // Check which components exist on page and initialize them
    if (document.querySelector('.tabs, .solution-tabs')) initTabs();
    if (document.querySelector('.faq-item, .accordion-item')) initAccordions();
    if (document.querySelector('[data-modal]')) initModals();
    if (document.querySelector('[data-tooltip]')) initTooltips();
    if (document.querySelector('.progress-bar')) initProgressBars();
    if (document.querySelector('.counter')) initCounters();
    if (document.querySelector('.carousel')) initCarousels();
    if (document.querySelector('[data-copy]')) initCopyButtons();
    if (document.getElementById('billingToggle')) initPricingToggle();
    
    // Always initialize toasts (they might be triggered dynamically)
    initToasts();
});

// ========== ANIMATED COUNTERS ==========
function initAnimatedCounters() {
    const counters = document.querySelectorAll('.stat-number:not(.no-animate)');
    
    counters.forEach(counter => {
        const target = parseInt(counter.textContent.replace(/[^0-9]/g, ''));
        const suffix = counter.textContent.replace(/[0-9]/g, '').trim();
        const duration = 2000; // 2 seconds
        const increment = target / (duration / 16); // 60fps
        
        let current = 0;
        
        // Observer untuk memulai animasi ketika elemen terlihat
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const updateCounter = () => {
                        current += increment;
                        
                        if (current < target) {
                            counter.textContent = Math.ceil(current).toLocaleString('id-ID') + suffix;
                            requestAnimationFrame(updateCounter);
                        } else {
                            counter.textContent = target.toLocaleString('id-ID') + suffix;
                        }
                    };
                    
                    updateCounter();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        observer.observe(counter);
    });
}

// Panggil di DOMContentLoaded
document.addEventListener('DOMContentLoaded', function() {
    // ... kode lain ...
    initAnimatedCounters();
});

// Tambahkan ke window.UI
window.UI = window.UI || {};
window.UI.initAnimatedCounters = initAnimatedCounters;

// ========== ANIMATE DASHBOARD CHART ==========
function initDashboardAnimation() {
    const chartBars = document.querySelectorAll('.chart-bar');
    
    chartBars.forEach((bar, index) => {
        // Set custom property for animation
        bar.style.setProperty('--bar-index', index + 1);
        
        // Get height from inline style
        const height = bar.style.height;
        if (height) {
            bar.style.setProperty('--bar-height', height);
        }
    });
}

// Panggil saat DOM siap
document.addEventListener('DOMContentLoaded', function() {
    initDashboardAnimation();
});

// ========== ANIMATED STATS COUNTER ==========
function initAnimatedStats() {
    const stats = document.querySelectorAll('.stat-number');
    
    stats.forEach(stat => {
        const originalText = stat.textContent;
        const isNumber = originalText.match(/\d+/);
        
        if (isNumber) {
            const target = parseInt(originalText.replace(/[^0-9]/g, ''));
            const suffix = originalText.replace(/[0-9]/g, '').trim();
            
            // Reset for animation
            stat.textContent = '0' + suffix;
            
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        animateCounter(stat, target, suffix);
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.5 });
            
            observer.observe(stat);
        }
    });
}

function animateCounter(element, target, suffix) {
    const duration = 2000; // 2 seconds
    const increment = target / (duration / 16); // 60fps
    let current = 0;
    
    const updateCounter = () => {
        current += increment;
        
        if (current < target) {
            element.textContent = Math.ceil(current).toLocaleString('id-ID') + suffix;
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target.toLocaleString('id-ID') + suffix;
        }
    };
    
    updateCounter();
}

// Panggil di DOMContentLoaded
document.addEventListener('DOMContentLoaded', function() {
    // ... kode lain ...
    initAnimatedStats();
});

// Tambahkan ke window.UI
window.UI = window.UI || {};
window.UI.initAnimatedStats = initAnimatedStats;

// ========== TABS FUNCTIONALITY ==========
function initTabs() {
    const tabContainers = document.querySelectorAll('.solutions-tabs, .tab-container');
    
    tabContainers.forEach(container => {
        const tabButtons = container.querySelectorAll('.tab-btn');
        const tabContents = container.querySelectorAll('.tab-content');
        
        // Function to switch tab
        function switchTab(tabId) {
            // Hide all tab contents
            tabContents.forEach(content => {
                content.classList.remove('active');
            });
            
            // Remove active class from all tab buttons
            tabButtons.forEach(button => {
                button.classList.remove('active');
            });
            
            // Show selected tab content
            const selectedContent = container.querySelector(`#${tabId}`);
            if (selectedContent) {
                selectedContent.classList.add('active');
            }
            
            // Activate corresponding tab button
            const selectedButton = container.querySelector(`[data-tab="${tabId}"]`);
            if (selectedButton) {
                selectedButton.classList.add('active');
            }
        }
        
        // Add click event to tab buttons
        tabButtons.forEach(button => {
            button.addEventListener('click', function() {
                const tabId = this.getAttribute('data-tab');
                if (tabId) {
                    switchTab(tabId);
                }
            });
        });
        
        // Activate first tab by default
        if (tabButtons.length > 0) {
            const firstTabId = tabButtons[0].getAttribute('data-tab');
            if (firstTabId) {
                switchTab(firstTabId);
            }
        }
    });
}

// Panggil di DOMContentLoaded
document.addEventListener('DOMContentLoaded', function() {
    initTabs();
});

// Tambahkan di assets/js/ui.js atau buat file baru
document.addEventListener('DOMContentLoaded', function() {
    // Set data-value attribute untuk chart bars
    const chartBars = document.querySelectorAll('.chart-bar');
    chartBars.forEach(bar => {
        const height = bar.style.height;
        const value = height.replace('%', '');
        bar.setAttribute('data-value', `${value}%`);
    });
});

function initResponsiveTables() {
    const tables = document.querySelectorAll('.feature-table');
    
    tables.forEach(table => {
        // Ambil header untuk data-label
        const headers = table.querySelectorAll('.table-row.header .table-cell');
        const rows = table.querySelectorAll('.table-row:not(.header)');
        
        // Tambahkan data-label untuk mobile
        rows.forEach(row => {
            const cells = row.querySelectorAll('.table-cell');
            cells.forEach((cell, index) => {
                if (headers[index]) {
                    cell.setAttribute('data-label', headers[index].textContent);
                }
            });
        });
    });
}

// ========== PRICING TOGGLE ==========
function initPricingToggle() {
    const toggle = document.getElementById('billingToggle');
    const monthlyPrices = document.querySelectorAll('[data-bulanan]');
    
    if (!toggle) return;
    
    // Function to format price
    function formatPrice(amount) {
        const num = parseInt(amount);
        if (isNaN(num)) return amount;
        
        if (num >= 1000000) {
            const juta = num / 1000000;
            return juta % 1 === 0 ? juta.toString() : juta.toFixed(1);
        } else if (num >= 1000) {
            const ribu = num / 1000;
            return ribu % 1 === 0 ? ribu.toString() : ribu.toFixed(1);
        }
        
        return num.toString();
    }
    
    // Function to update prices
    function updatePrices() {
        const isAnnual = toggle.checked;
        
        monthlyPrices.forEach(element => {
            const monthly = element.getAttribute('data-bulanan');
            const annual = element.getAttribute('data-tahunan');
            
            if (isAnnual && annual) {
                element.textContent = formatPrice(annual);
            } else if (monthly) {
                element.textContent = formatPrice(monthly);
            }
        });
        
        // Update period text
        const periodElements = document.querySelectorAll('.period');
        periodElements.forEach(el => {
            el.textContent = isAnnual ? '/tahun' : '/bulan';
        });
        
        // Update note
        const notes = document.querySelectorAll('.price-note');
        if (isAnnual) {
            notes.forEach(note => {
                note.innerHTML = note.textContent + ' <span style="color: var(--success-500); font-weight: bold;">(Hemat 20%)</span>';
            });
        } else {
            notes.forEach(note => {
                note.textContent = note.textContent.replace(/ \(Hemat 20%\)$/, '');
            });
        }
    }
    
    // Initialize
    updatePrices();
    
    // Add change event
    toggle.addEventListener('change', updatePrices);
}

// Panggil di DOMContentLoaded
document.addEventListener('DOMContentLoaded', function() {
    // ... kode lain ...
    initPricingToggle();
});

// Tambahkan ke window.UI
window.UI = window.UI || {};
window.UI.initPricingToggle = initPricingToggle;

// Di assets/js/ui.js tambahkan fungsi ini:
function initStatsAnimation() {
    const statNumbers = document.querySelectorAll('.stat-box .stat-number');
    
    statNumbers.forEach(statNumber => {
        const originalText = statNumber.textContent;
        const value = parseInt(originalText.replace(/[^0-9]/g, ''));
        const suffix = originalText.replace(/[0-9]/g, '').trim();
        
        // Reset to 0 for animation
        statNumber.textContent = '0' + suffix;
        
        // Animate when in viewport
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounter(statNumber, value, suffix);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        observer.observe(statNumber);
    });
    
    function animateCounter(element, target, suffix) {
        let current = 0;
        const increment = target / 50; // 2 seconds at 25fps
        
        const timer = setInterval(() => {
            current += increment;
            
            if (current >= target) {
                element.textContent = target.toLocaleString('id-ID') + suffix;
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(current).toLocaleString('id-ID') + suffix;
            }
        }, 40);
    }
}

// Panggil di DOMContentLoaded
document.addEventListener('DOMContentLoaded', function() {
    if (document.querySelector('.stats-section')) {
        initStatsAnimation();
    }
});