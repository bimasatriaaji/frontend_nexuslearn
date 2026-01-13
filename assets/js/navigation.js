// ========== NAVIGATION JAVASCRIPT ==========

// DOM Ready Function for Navigation
document.addEventListener('DOMContentLoaded', function() {
    initNavigation();
    initMobileMenu();
    initDropdowns();
    initScrollEffects();
});

// ========== NAVIGATION FUNCTIONS ==========
function initNavigation() {
    console.log('Navigation initialized');
    
    // Set active navigation link based on current page
    setActiveNavLink();
    
    // Initialize scroll effects
    initScrollEffects();
    
    // Initialize dropdowns
    initDropdowns();
    
    // Initialize mobile menu
    initMobileMenu();
    
    // Initialize smooth scroll for anchor links
    initSmoothScroll();
}

// ========== ACTIVE NAV LINK ==========
function setActiveNavLink() {
    const currentPage = window.location.pathname;
    const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
    
    navLinks.forEach(link => {
        const linkPath = link.getAttribute('href');
        
        // Remove active class from all links
        link.classList.remove('aktif');
        
        // Check if this link matches current page
        if (currentPage.endsWith(linkPath) || 
            (currentPage === '/' && linkPath === 'index.html') ||
            (currentPage.includes(linkPath) && linkPath !== '#')) {
            link.classList.add('aktif');
        }
        
        // Special handling for index.html
        if (currentPage.endsWith('/') || currentPage.endsWith('/index.html')) {
            const homeLinks = document.querySelectorAll('[href="index.html"], [href="./index.html"], [href="/"]');
            homeLinks.forEach(homeLink => {
                homeLink.classList.add('aktif');
            });
        }
    });
}

// ========== SCROLL EFFECTS ==========
function initScrollEffects() {
    const navbar = document.querySelector('.navbar');
    const backToTop = document.createElement('button');
    
    // Create back to top button
    backToTop.innerHTML = '<i class="fas fa-chevron-up"></i>';
    backToTop.className = 'back-to-top';
    backToTop.setAttribute('aria-label', 'Kembali ke atas');
    document.body.appendChild(backToTop);
    
    // Navbar scroll effect
    let lastScrollTop = 0;
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        // Navbar background on scroll
        if (scrollTop > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // Hide/show navbar on scroll
        if (scrollTop > lastScrollTop && scrollTop > 100) {
            // Scrolling down
            navbar.style.transform = 'translateY(-100%)';
        } else {
            // Scrolling up
            navbar.style.transform = 'translateY(0)';
        }
        
        lastScrollTop = scrollTop;
        
        // Back to top button
        if (scrollTop > 300) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });
    
    // Back to top functionality
    backToTop.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // Add CSS for back to top button
    const style = document.createElement('style');
    style.textContent = `
        .back-to-top {
            position: fixed;
            bottom: 30px;
            right: 30px;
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
            opacity: 0;
            visibility: hidden;
            transform: translateY(20px);
            transition: all 0.3s ease;
            z-index: 1000;
            box-shadow: var(--shadow-lg);
        }
        
        .back-to-top.visible {
            opacity: 1;
            visibility: visible;
            transform: translateY(0);
        }
        
        .back-to-top:hover {
            background-color: var(--primary-700);
            transform: translateY(-3px);
            box-shadow: var(--shadow-xl);
        }
        
        @media (max-width: 768px) {
            .back-to-top {
                bottom: 20px;
                right: 20px;
                width: 45px;
                height: 45px;
                font-size: 18px;
            }
        }
    `;
    document.head.appendChild(style);
}

// ========== MOBILE MENU ==========
function initMobileMenu() {
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navbar = document.querySelector('.navbar');
    
    if (!mobileMenuBtn) return;
    
    // Create mobile menu elements
    const mobileMenu = document.createElement('div');
    mobileMenu.className = 'mobile-menu';
    
    const mobileMenuBackdrop = document.createElement('div');
    mobileMenuBackdrop.className = 'mobile-menu-backdrop';
    
    // Clone navigation menu for mobile
    const navMenu = document.querySelector('.nav-menu');
    const navActions = document.querySelector('.nav-actions');
    
    if (navMenu) {
        const mobileNav = document.createElement('div');
        mobileNav.className = 'mobile-nav';
        
        // Clone nav links
        const navLinks = navMenu.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            const mobileLink = link.cloneNode(true);
            mobileLink.classList.remove('nav-link');
            mobileLink.classList.add('mobile-nav-link');
            mobileNav.appendChild(mobileLink);
        });
        
        mobileMenu.appendChild(mobileNav);
    }
    
    // Clone nav actions for mobile
    if (navActions) {
        const mobileActions = document.createElement('div');
        mobileActions.className = 'mobile-actions';
        
        // Clone action buttons
        const actionButtons = navActions.querySelectorAll('.btn');
        actionButtons.forEach(button => {
            const mobileButton = button.cloneNode(true);
            mobileActions.appendChild(mobileButton);
        });
        
        // Clone theme toggle if exists
        const themeToggle = navActions.querySelector('.theme-toggle');
        if (themeToggle) {
            const mobileThemeToggle = themeToggle.cloneNode(true);
            mobileActions.appendChild(mobileThemeToggle);
        }
        
        mobileMenu.appendChild(mobileActions);
    }
    
    // Create mobile menu header
    const mobileMenuHeader = document.createElement('div');
    mobileMenuHeader.className = 'mobile-menu-header';
    
    const mobileMenuLogo = document.createElement('a');
    mobileMenuLogo.href = 'index.html';
    mobileMenuLogo.className = 'mobile-menu-logo';
    mobileMenuLogo.innerHTML = `
        <div class="logo-icon">NL</div>
        <span class="logo-text">Nexus<span class="logo-highlight">Learn</span></span>
    `;
    
    const mobileMenuClose = document.createElement('button');
    mobileMenuClose.className = 'mobile-menu-close';
    mobileMenuClose.innerHTML = '<i class="fas fa-times"></i>';
    mobileMenuClose.setAttribute('aria-label', 'Tutup menu');
    
    mobileMenuHeader.appendChild(mobileMenuLogo);
    mobileMenuHeader.appendChild(mobileMenuClose);
    mobileMenu.prepend(mobileMenuHeader);
    
    // Add elements to DOM
    document.body.appendChild(mobileMenu);
    document.body.appendChild(mobileMenuBackdrop);
    
    // Mobile menu toggle functionality
    mobileMenuBtn.addEventListener('click', function() {
        mobileMenu.classList.add('active');
        mobileMenuBackdrop.classList.add('active');
        document.body.style.overflow = 'hidden';
        mobileMenuBtn.setAttribute('aria-expanded', 'true');
    });
    
    mobileMenuClose.addEventListener('click', function() {
        closeMobileMenu();
    });
    
    mobileMenuBackdrop.addEventListener('click', function() {
        closeMobileMenu();
    });
    
    // Close mobile menu when clicking on a link
    mobileMenu.addEventListener('click', function(e) {
        if (e.target.closest('.mobile-nav-link')) {
            closeMobileMenu();
        }
    });
    
    // Close on escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && mobileMenu.classList.contains('active')) {
            closeMobileMenu();
        }
    });
    
    function closeMobileMenu() {
        mobileMenu.classList.remove('active');
        mobileMenuBackdrop.classList.remove('active');
        document.body.style.overflow = '';
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
    }
    
    // Add CSS for mobile menu
    const style = document.createElement('style');
    style.textContent = `
        .mobile-menu {
            position: fixed;
            top: 0;
            right: -100%;
            width: 100%;
            max-width: 320px;
            height: 100vh;
            background-color: var(--bg-card);
            z-index: var(--z-modal);
            padding: var(--space-8) var(--space-6);
            box-shadow: var(--shadow-xl);
            transition: right 0.3s ease;
            overflow-y: auto;
        }
        
        .mobile-menu.active {
            right: 0;
        }
        
        .mobile-menu-header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin-bottom: var(--space-8);
        }
        
        .mobile-menu-logo {
            display: flex;
            align-items: center;
            gap: var(--space-2);
            text-decoration: none;
            font-family: var(--font-display);
            font-weight: var(--font-bold);
            font-size: var(--text-xl);
            color: var(--text-primary);
        }
        
        .mobile-menu-close {
            display: flex;
            align-items: center;
            justify-content: center;
            width: 40px;
            height: 40px;
            border: none;
            background: none;
            color: var(--text-secondary);
            border-radius: var(--radius);
            cursor: pointer;
            transition: all var(--transition-fast);
        }
        
        .mobile-menu-close:hover {
            color: var(--text-primary);
            background-color: var(--bg-tertiary);
        }
        
        .mobile-nav {
            display: flex;
            flex-direction: column;
            gap: var(--space-2);
            margin-bottom: var(--space-8);
        }
        
        .mobile-nav-link {
            display: flex;
            align-items: center;
            gap: var(--space-3);
            padding: var(--space-3) var(--space-4);
            font-size: var(--text-base);
            font-weight: var(--font-medium);
            color: var(--text-secondary);
            text-decoration: none;
            border-radius: var(--radius-lg);
            transition: all var(--transition-fast);
        }
        
        .mobile-nav-link:hover {
            color: var(--text-primary);
            background-color: var(--bg-tertiary);
        }
        
        .mobile-nav-link.aktif {
            color: var(--primary-600);
            background-color: var(--primary-50);
        }
        
        .mobile-actions {
            display: flex;
            flex-direction: column;
            gap: var(--space-3);
            padding-top: var(--space-6);
            border-top: 1px solid var(--border-light);
        }
        
        .mobile-menu-backdrop {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background-color: rgba(0, 0, 0, 0.5);
            z-index: calc(var(--z-modal) - 1);
            opacity: 0;
            visibility: hidden;
            transition: all 0.3s ease;
        }
        
        .mobile-menu-backdrop.active {
            opacity: 1;
            visibility: visible;
        }
        
        @media (min-width: 769px) {
            .mobile-menu,
            .mobile-menu-backdrop {
                display: none;
            }
        }
    `;
    document.head.appendChild(style);
}

// ========== DROPDOWNS ==========
function initDropdowns() {
    const dropdowns = document.querySelectorAll('.dropdown');
    
    dropdowns.forEach(dropdown => {
        const toggle = dropdown.querySelector('.dropdown-toggle');
        const menu = dropdown.querySelector('.dropdown-menu');
        
        if (!toggle || !menu) return;
        
        // Toggle dropdown
        toggle.addEventListener('click', function(e) {
            e.stopPropagation();
            closeAllDropdownsExcept(dropdown);
            dropdown.classList.toggle('active');
        });
        
        // Close dropdown when clicking outside
        document.addEventListener('click', function(e) {
            if (!dropdown.contains(e.target)) {
                dropdown.classList.remove('active');
            }
        });
        
        // Close dropdown when pressing escape
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && dropdown.classList.contains('active')) {
                dropdown.classList.remove('active');
            }
        });
        
        // Close dropdown when clicking on an item
        menu.addEventListener('click', function(e) {
            if (e.target.closest('.dropdown-item')) {
                dropdown.classList.remove('active');
            }
        });
    });
    
    function closeAllDropdownsExcept(exceptDropdown) {
        dropdowns.forEach(dropdown => {
            if (dropdown !== exceptDropdown) {
                dropdown.classList.remove('active');
            }
        });
    }
}

// ========== SMOOTH SCROLL ==========
function initSmoothScroll() {
    // Select all links with hashes
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Skip if it's just "#" or external link
            if (href === '#' || href === '#!' || href.startsWith('http')) return;
            
            e.preventDefault();
            
            const target = document.querySelector(href);
            if (target) {
                // Calculate position
                const navbar = document.querySelector('.navbar');
                const navbarHeight = navbar ? navbar.offsetHeight : 0;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset;
                const offsetPosition = targetPosition - navbarHeight - 20;
                
                // Smooth scroll
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
                
                // Update URL without scrolling
                history.pushState(null, null, href);
                
                // Close mobile menu if open
                const mobileMenu = document.querySelector('.mobile-menu');
                if (mobileMenu && mobileMenu.classList.contains('active')) {
                    mobileMenu.classList.remove('active');
                    document.querySelector('.mobile-menu-backdrop').classList.remove('active');
                    document.body.style.overflow = '';
                }
            }
        });
    });
}

// ========== STICKY NAVIGATION ==========
function initStickyNav() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;
    
    const stickyClass = 'sticky';
    const offset = 50;
    
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > offset) {
            navbar.classList.add(stickyClass);
        } else {
            navbar.classList.remove(stickyClass);
        }
    });
}

// ========== BREADCRUMB ==========
function initBreadcrumb() {
    const breadcrumb = document.querySelector('.breadcrumb');
    if (!breadcrumb) return;
    
    const currentPage = window.location.pathname.split('/').pop();
    const pageTitle = document.title.split('|')[0].trim();
    
    // You can customize breadcrumb based on current page
    // This is a basic implementation
}

// ========== PAGINATION ==========
function initPagination() {
    const paginationItems = document.querySelectorAll('.pagination-item');
    
    paginationItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all items
            paginationItems.forEach(i => i.classList.remove('active'));
            
            // Add active class to clicked item
            this.classList.add('active');
            
            // You would typically load new content here
            console.log('Navigating to page:', this.textContent);
        });
    });
}

// ========== EXPORT ==========
// Make functions available globally
window.Navigation = {
    initNavigation,
    initMobileMenu,
    initDropdowns,
    initScrollEffects,
    initStickyNav,
    initBreadcrumb,
    initPagination,
    setActiveNavLink
};

// Initialize navigation on DOM ready
document.addEventListener('DOMContentLoaded', initNavigation);

// Update smooth scroll untuk feature tabs
const featureTabs = document.querySelectorAll('.feature-tab[href^="#"]');
featureTabs.forEach(tab => {
    tab.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href').replace('#', '');
        const targetElement = document.getElementById(targetId);
        
        if (targetElement) {
            e.preventDefault();
            
            // Update active tab
            featureTabs.forEach(t => t.classList.remove('aktif'));
            this.classList.add('aktif');
            
            // Smooth scroll ke target
            const navbar = document.querySelector('.navbar');
            const navbarHeight = navbar ? navbar.offsetHeight : 0;
            const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset;
            const offsetPosition = targetPosition - navbarHeight - 20;
            
            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
            
            // Update URL hash
            history.pushState(null, null, `#${targetId}`);
        }
    });
});

// Update active tab berdasarkan scroll position
window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPos = window.pageYOffset + 100;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
            const correspondingTab = document.querySelector(`.feature-tab[href="#${sectionId}"]`);
            if (correspondingTab) {
                featureTabs.forEach(tab => tab.classList.remove('aktif'));
                correspondingTab.classList.add('aktif');
            }
        }
    });
});
