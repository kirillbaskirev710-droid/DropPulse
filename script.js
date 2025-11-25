// ============================================================================
// DROPPULSE HUB - MAIN APPLICATION
// ============================================================================

const App = {
    // Configuration
    config: {
        headerSelector: '#droppulse-hub',
        menuToggleSelector: '#menu-toggle',
        navMobileSelector: '#nav-mobile',
        themeToggleSelector: '#theme-toggle',
        scrollThreshold: 50,
        storageKey: 'droppulse-theme',
    },

    // State
    state: {
        mobileMenuOpen: false,
        currentTheme: 'light',
        scrolled: false,
    },

    // Initialize the application
    init() {
        this.setupTheme();
        this.setupHeader();
        this.setupMobileMenu();
        this.setupThemeToggle();
        this.setupSmoothScroll();
        this.setupScrollListener();
        this.setupStepAccordions();
        this.setupBenefitCards();
        this.setupToolsSuccessCards();
        this.setupGuidesFilter();
        this.setupGuideCards();
        this.setupPricingCards();
        this.setupNewsletterForm();
    },

    // ========================================================================
    // THEME MANAGEMENT
    // ========================================================================

    setupTheme() {
        // Check for saved theme preference or system preference
        const savedTheme = localStorage.getItem(this.config.storageKey);
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        
        this.state.currentTheme = savedTheme || (prefersDark ? 'dark' : 'light');
        this.applyTheme(this.state.currentTheme);
    },

    applyTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        this.state.currentTheme = theme;
        localStorage.setItem(this.config.storageKey, theme);
        
        // Update theme toggle button state
        const themeToggle = document.querySelector(this.config.themeToggleSelector);
        if (themeToggle) {
            themeToggle.setAttribute('aria-pressed', theme === 'dark');
        }
    },

    setupThemeToggle() {
        const themeToggle = document.querySelector(this.config.themeToggleSelector);
        if (!themeToggle) return;

        themeToggle.addEventListener('click', () => {
            const newTheme = this.state.currentTheme === 'light' ? 'dark' : 'light';
            this.applyTheme(newTheme);
        });
    },

    // ========================================================================
    // HEADER MANAGEMENT
    // ========================================================================

    setupHeader() {
        const header = document.querySelector(this.config.headerSelector);
        if (!header) return;

        // Add scroll listener for header shadow
        window.addEventListener('scroll', () => {
            this.updateHeaderOnScroll(header);
        });
    },

    updateHeaderOnScroll(header) {
        const isScrolled = window.scrollY > this.config.scrollThreshold;
        
        if (isScrolled && !this.state.scrolled) {
            header.classList.add('scrolled');
            this.state.scrolled = true;
        } else if (!isScrolled && this.state.scrolled) {
            header.classList.remove('scrolled');
            this.state.scrolled = false;
        }
    },

    // ========================================================================
    // MOBILE MENU MANAGEMENT
    // ========================================================================

    setupMobileMenu() {
        const menuToggle = document.querySelector(this.config.menuToggleSelector);
        const navMobile = document.querySelector(this.config.navMobileSelector);
        
        if (!menuToggle || !navMobile) return;

        // Toggle menu on button click
        menuToggle.addEventListener('click', () => {
            this.toggleMobileMenu(menuToggle, navMobile);
        });

        // Close menu when clicking on a link
        const navLinks = navMobile.querySelectorAll('.nav-link-mobile');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                this.closeMobileMenu(menuToggle, navMobile);
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!e.target.closest(this.config.headerSelector)) {
                if (this.state.mobileMenuOpen) {
                    this.closeMobileMenu(menuToggle, navMobile);
                }
            }
        });

        // Close menu on escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.state.mobileMenuOpen) {
                this.closeMobileMenu(menuToggle, navMobile);
            }
        });
    },

    toggleMobileMenu(menuToggle, navMobile) {
        if (this.state.mobileMenuOpen) {
            this.closeMobileMenu(menuToggle, navMobile);
        } else {
            this.openMobileMenu(menuToggle, navMobile);
        }
    },

    openMobileMenu(menuToggle, navMobile) {
        this.state.mobileMenuOpen = true;
        menuToggle.setAttribute('aria-expanded', 'true');
        navMobile.removeAttribute('hidden');
        navMobile.classList.add('active');
        document.body.style.overflow = 'hidden';
    },

    closeMobileMenu(menuToggle, navMobile) {
        this.state.mobileMenuOpen = false;
        menuToggle.setAttribute('aria-expanded', 'false');
        navMobile.setAttribute('hidden', '');
        navMobile.classList.remove('active');
        document.body.style.overflow = '';
    },

    // ========================================================================
    // SMOOTH SCROLL
    // ========================================================================

    setupSmoothScroll() {
        document.addEventListener('click', (e) => {
            const link = e.target.closest('a[href^="#"]');
            if (!link) return;

            const href = link.getAttribute('href');
            if (href === '#') return;

            const target = document.querySelector(href);
            if (!target) return;

            e.preventDefault();

            // Close mobile menu if open
            const menuToggle = document.querySelector(this.config.menuToggleSelector);
            const navMobile = document.querySelector(this.config.navMobileSelector);
            if (this.state.mobileMenuOpen && menuToggle && navMobile) {
                this.closeMobileMenu(menuToggle, navMobile);
            }

            // Scroll to target
            const headerHeight = document.querySelector(this.config.headerSelector)?.offsetHeight || 0;
            const targetPosition = target.offsetTop - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth',
            });
        });
    },

    // ========================================================================
    // SCROLL LISTENER
    // ========================================================================

    setupScrollListener() {
        window.addEventListener('scroll', () => {
            this.handleScroll();
        }, { passive: true });
    },

    handleScroll() {
        // This can be extended for additional scroll-based functionality
        // such as lazy loading, animations, etc.
        this.observeElements();
    },

    // ========================================================================
    // INTERSECTION OBSERVER FOR ANIMATIONS
    // ========================================================================

    observeElements() {
        if (!('IntersectionObserver' in window)) return;

        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px',
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        // Observe hero content elements
        const heroContent = document.querySelector('.hero-content');
        if (heroContent) {
            observer.observe(heroContent);
        }

        const heroGraphic = document.querySelector('.hero-graphic');
        if (heroGraphic) {
            observer.observe(heroGraphic);
        }
    },

    // ========================================================================
    // STEP ACCORDION MANAGEMENT
    // ========================================================================

    setupStepAccordions() {
        const stepToggles = document.querySelectorAll('.step-toggle');
        
        stepToggles.forEach(toggle => {
            toggle.addEventListener('click', (e) => {
                e.preventDefault();
                this.toggleStepDetails(toggle);
            });

            // Keyboard support
            toggle.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    this.toggleStepDetails(toggle);
                }
            });
        });
    },

    toggleStepDetails(toggle) {
        const isExpanded = toggle.getAttribute('aria-expanded') === 'true';
        const detailsId = toggle.getAttribute('aria-controls');
        const details = document.getElementById(detailsId);

        if (!details) return;

        if (isExpanded) {
            toggle.setAttribute('aria-expanded', 'false');
            details.setAttribute('hidden', '');
        } else {
            toggle.setAttribute('aria-expanded', 'true');
            details.removeAttribute('hidden');
        }
    },

    // ========================================================================
    // BENEFIT CARDS ANIMATION
    // ========================================================================

    setupBenefitCards() {
        if (!('IntersectionObserver' in window)) return;

        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px',
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    // Stagger animation for each card
                    setTimeout(() => {
                        entry.target.classList.add('animate-in');
                    }, index * 100);
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        // Observe all benefit cards
        const benefitCards = document.querySelectorAll('.benefit-card');
        benefitCards.forEach(card => {
            observer.observe(card);
        });
    },

    // ========================================================================
    // TOOLS & SUCCESS CARDS ANIMATION
    // ========================================================================

    setupToolsSuccessCards() {
        if (!('IntersectionObserver' in window)) return;

        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px',
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    // Stagger animation for each card
                    setTimeout(() => {
                        entry.target.classList.add('animate-in');
                    }, index * 100);
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        // Observe all tool cards
        const toolCards = document.querySelectorAll('.tool-card');
        toolCards.forEach(card => {
            observer.observe(card);
        });

        // Observe all success cards
        const successCards = document.querySelectorAll('.success-card');
        successCards.forEach(card => {
            observer.observe(card);
        });
    },

    // ========================================================================
    // GUIDES FILTER MANAGEMENT
    // ========================================================================

    setupGuidesFilter() {
        const filterPills = document.querySelectorAll('.filter-pill');
        const guideCards = document.querySelectorAll('.guide-card');
        const counterCurrent = document.querySelector('.counter-current');

        filterPills.forEach(pill => {
            pill.addEventListener('click', () => {
                const filter = pill.getAttribute('data-filter');

                // Update active pill
                filterPills.forEach(p => p.classList.remove('active'));
                pill.classList.add('active');

                // Filter cards
                let visibleCount = 0;
                guideCards.forEach(card => {
                    const category = card.getAttribute('data-category');
                    
                    if (filter === 'all' || category === filter) {
                        card.classList.remove('hidden');
                        card.style.display = '';
                        visibleCount++;
                    } else {
                        card.classList.add('hidden');
                        card.style.display = 'none';
                    }
                });

                // Update counter
                if (counterCurrent) {
                    counterCurrent.textContent = visibleCount;
                }

                // Smooth scroll to guides
                const guidesSection = document.querySelector('.guides');
                if (guidesSection) {
                    const headerHeight = document.querySelector('#droppulse-hub')?.offsetHeight || 0;
                    const targetPosition = guidesSection.offsetTop - headerHeight;
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth',
                    });
                }
            });
        });
    },

    // ========================================================================
    // GUIDES CARDS ANIMATION
    // ========================================================================

    setupGuideCards() {
        if (!('IntersectionObserver' in window)) return;

        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px',
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting && !entry.target.classList.contains('hidden')) {
                    // Stagger animation for each card
                    setTimeout(() => {
                        entry.target.classList.add('animate-in');
                    }, index * 100);
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        // Observe all guide cards
        const guideCards = document.querySelectorAll('.guide-card');
        guideCards.forEach(card => {
            observer.observe(card);
        });
    },

    // ========================================================================
    // PRICING CARDS ANIMATION
    // ========================================================================

    setupPricingCards() {
        if (!('IntersectionObserver' in window)) return;

        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px',
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    // Stagger animation for each card
                    setTimeout(() => {
                        entry.target.classList.add('animate-in');
                    }, index * 100);
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        // Observe all pricing cards
        const pricingCards = document.querySelectorAll('.pricing-card');
        pricingCards.forEach(card => {
            observer.observe(card);
        });
    },

    // ========================================================================
    // NEWSLETTER FORM HANDLING
    // ========================================================================

    setupNewsletterForm() {
        const newsletterForm = document.querySelector('.newsletter-form');
        if (!newsletterForm) return;

        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleNewsletterSubmit(newsletterForm);
        });
    },

    handleNewsletterSubmit(form) {
        const emailInput = form.querySelector('.newsletter-input');
        const email = emailInput.value.trim();

        // Basic email validation
        if (!this.isValidEmail(email)) {
            this.showNewsletterMessage(form, 'Please enter a valid email address.', 'error');
            return;
        }

        // Simulate form submission
        const submitBtn = form.querySelector('.newsletter-btn');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Subscribing...';
        submitBtn.disabled = true;

        // Simulate API call
        setTimeout(() => {
            this.showNewsletterMessage(form, 'Thank you for subscribing! Check your email for confirmation.', 'success');
            emailInput.value = '';
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }, 1500);
    },

    isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    },

    showNewsletterMessage(form, message, type) {
        // Remove existing message if present
        const existingMessage = form.querySelector('.newsletter-message');
        if (existingMessage) {
            existingMessage.remove();
        }

        // Create message element
        const messageEl = document.createElement('div');
        messageEl.className = `newsletter-message newsletter-message-${type}`;
        messageEl.textContent = message;
        messageEl.style.cssText = `
            padding: var(--spacing-md);
            border-radius: 6px;
            font-size: var(--font-size-sm);
            font-weight: 600;
            margin-top: var(--spacing-md);
            animation: fadeInUp 0.3s ease-out;
        `;

        if (type === 'success') {
            messageEl.style.backgroundColor = 'rgba(0, 212, 212, 0.1)';
            messageEl.style.color = 'var(--color-accent-turquoise)';
            messageEl.style.borderLeft = '3px solid var(--color-accent-turquoise)';
        } else {
            messageEl.style.backgroundColor = 'rgba(255, 107, 107, 0.1)';
            messageEl.style.color = 'var(--color-accent-coral)';
            messageEl.style.borderLeft = '3px solid var(--color-accent-coral)';
        }

        form.appendChild(messageEl);

        // Auto-remove success message after 5 seconds
        if (type === 'success') {
            setTimeout(() => {
                messageEl.remove();
            }, 5000);
        }
    },
};

// ============================================================================
// INITIALIZATION
// ============================================================================

// Initialize app when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        App.init();
    });
} else {
    App.init();
}
