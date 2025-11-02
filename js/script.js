// ==================== PERFORMANCE OPTIMIZATION ====================
// Debounce function for scroll events
const debounce = (func, wait = 10) => {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
};

// Throttle function for better performance
const throttle = (func, limit = 100) => {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
};

// ==================== DOM CONTENT LOADED ====================
document.addEventListener('DOMContentLoaded', function() {
    initFAQ();
    initLanguageSelector();
    initFormValidation();
    initScrollEffects();
    initLazyLoading();
    initAccessibility();
});

// ==================== FAQ ACCORDION FUNCTIONALITY ====================
function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        if (question) {
            question.addEventListener('click', () => toggleFAQ(item, faqItems));
        }
    });
}

function toggleFAQ(currentItem, allItems) {
    const isActive = currentItem.classList.contains('active');
    
    // Close all FAQ items
    allItems.forEach(item => {
        item.classList.remove('active');
        const btn = item.querySelector('.faq-question');
        if (btn) btn.setAttribute('aria-expanded', 'false');
    });
    
    // Open clicked item if it wasn't active
    if (!isActive) {
        currentItem.classList.add('active');
        const btn = currentItem.querySelector('.faq-question');
        if (btn) btn.setAttribute('aria-expanded', 'true');
    }
}

// ==================== LANGUAGE SELECTOR ====================
function initLanguageSelector() {
    const languageSelectors = document.querySelectorAll('.language-selector');
    
    languageSelectors.forEach(selector => {
        const btn = selector.querySelector('.language-btn');
        const dropdown = selector.querySelector('.language-dropdown');
        const options = selector.querySelectorAll('.language-option');
        
        if (!btn || !dropdown) return;
        
        // Toggle dropdown
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const isExpanded = btn.getAttribute('aria-expanded') === 'true';
            
            // Close all other dropdowns
            closeAllDropdowns();
            
            // Toggle current dropdown
            if (!isExpanded) {
                openDropdown(btn, dropdown);
            }
        });
        
        // Handle option selection
        options.forEach(option => {
            option.addEventListener('click', () => {
                selectLanguage(option, options, btn, dropdown);
            });
        });
    });
    
    // Close dropdowns when clicking outside
    document.addEventListener('click', () => {
        closeAllDropdowns();
    });
}

function openDropdown(btn, dropdown) {
    btn.setAttribute('aria-expanded', 'true');
    dropdown.classList.add('show');
    
    // Focus first option for keyboard navigation
    const firstOption = dropdown.querySelector('.language-option');
    if (firstOption) {
        setTimeout(() => firstOption.focus(), 100);
    }
}

function closeDropdown(btn, dropdown) {
    btn.setAttribute('aria-expanded', 'false');
    dropdown.classList.remove('show');
}

function closeAllDropdowns() {
    const allDropdowns = document.querySelectorAll('.language-dropdown');
    const allBtns = document.querySelectorAll('.language-btn');
    
    allDropdowns.forEach((dropdown, index) => {
        dropdown.classList.remove('show');
        if (allBtns[index]) {
            allBtns[index].setAttribute('aria-expanded', 'false');
        }
    });
}

function selectLanguage(selectedOption, allOptions, btn, dropdown) {
    // Update active state
    allOptions.forEach(opt => opt.classList.remove('active'));
    selectedOption.classList.add('active');
    
    // Update button text
    const span = btn.querySelector('span');
    if (span) {
        span.textContent = selectedOption.textContent;
    }
    
    // Close dropdown
    closeDropdown(btn, dropdown);
    
    // Return focus to button
    btn.focus();
    
    // Log language change (you can implement actual language switching here)
    console.log('Language changed to:', selectedOption.dataset.lang);
}

// ==================== FORM VALIDATION ====================
function initFormValidation() {
    const forms = document.querySelectorAll('.hero-form');
    
    forms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            handleFormSubmit(form);
        });
        
        // Real-time validation
        const emailInput = form.querySelector('.email-input');
        if (emailInput) {
            emailInput.addEventListener('blur', () => validateEmail(emailInput));
            emailInput.addEventListener('input', () => {
                if (emailInput.classList.contains('error')) {
                    validateEmail(emailInput);
                }
            });
        }
    });
}

function handleFormSubmit(form) {
    const emailInput = form.querySelector('.email-input');
    
    if (!emailInput) return;
    
    if (validateEmail(emailInput)) {
        showNotification('Thank you! Check your email to get started.', 'success');
        emailInput.value = '';
        emailInput.classList.remove('error');
        emailInput.setAttribute('aria-invalid', 'false');
    }
}

function validateEmail(input) {
    const email = input.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (!email) {
        showNotification('Please enter your email address', 'error');
        input.classList.add('error');
        input.setAttribute('aria-invalid', 'true');
        input.focus();
        return false;
    }
    
    if (!emailRegex.test(email)) {
        showNotification('Please enter a valid email address', 'error');
        input.classList.add('error');
        input.setAttribute('aria-invalid', 'true');
        input.focus();
        return false;
    }
    
    input.classList.remove('error');
    input.setAttribute('aria-invalid', 'false');
    return true;
}

// ==================== NOTIFICATION SYSTEM ====================
function showNotification(message, type = 'success') {
    // Remove existing notifications
    const existing = document.querySelector('.notification');
    if (existing) existing.remove();
    
    // Create notification
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.setAttribute('role', 'alert');
    notification.setAttribute('aria-live', 'polite');
    
    // Add styles
    Object.assign(notification.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        padding: '1rem 2rem',
        borderRadius: '8px',
        backgroundColor: type === 'success' ? '#10b981' : '#ef4444',
        color: 'white',
        fontWeight: '600',
        boxShadow: '0 10px 25px rgba(0,0,0,0.3)',
        zIndex: '10000',
        animation: 'slideInRight 0.3s ease',
        maxWidth: '400px'
    });
    
    document.body.appendChild(notification);
    
    // Auto remove
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add notification animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
    
    .email-input.error {
        border-color: #ef4444 !important;
    }
`;
document.head.appendChild(style);

// ==================== SCROLL EFFECTS ====================
function initScrollEffects() {
    const header = document.querySelector('.header');
    let lastScroll = 0;
    
    const handleScroll = throttle(() => {
        const currentScroll = window.pageYOffset;
        
        if (!header) return;
        
        // Add/remove scrolled class
        if (currentScroll > 0) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        // Hide header on scroll down, show on scroll up
        if (currentScroll > lastScroll && currentScroll > 100) {
            header.style.transform = 'translateY(-100%)';
        } else {
            header.style.transform = 'translateY(0)';
        }
        
        lastScroll = currentScroll;
    }, 100);
    
    window.addEventListener('scroll', handleScroll, { passive: true });
}

// ==================== LAZY LOADING ====================
function initLazyLoading() {
    const images = document.querySelectorAll('img[loading="lazy"]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    // Image will load automatically due to loading="lazy"
                    img.classList.add('loaded');
                    observer.unobserve(img);
                }
            });
        }, {
            rootMargin: '50px'
        });
        
        images.forEach(img => imageObserver.observe(img));
    }
    
    // Animate trending cards on scroll
    initScrollAnimations();
}

// ==================== SCROLL ANIMATIONS ====================
function initScrollAnimations() {
    const animateElements = document.querySelectorAll('.trending-card, .feature-card');
    
    if ('IntersectionObserver' in window) {
        const animationObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
                    animationObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });
        
        animateElements.forEach((el, index) => {
            el.style.opacity = '0';
            el.style.animationDelay = `${index * 0.1}s`;
            animationObserver.observe(el);
        });
    } else {
        // Fallback for older browsers
        animateElements.forEach(el => {
            el.style.opacity = '1';
        });
    }
}

// ==================== ACCESSIBILITY ENHANCEMENTS ====================
function initAccessibility() {
    // Keyboard navigation for FAQ
    const faqQuestions = document.querySelectorAll('.faq-question');
    faqQuestions.forEach(question => {
        question.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                question.click();
            }
        });
    });
    
    // Keyboard navigation for language dropdown
    const languageOptions = document.querySelectorAll('.language-option');
    languageOptions.forEach((option, index, array) => {
        option.addEventListener('keydown', (e) => {
            switch(e.key) {
                case 'ArrowDown':
                    e.preventDefault();
                    const nextOption = array[index + 1];
                    if (nextOption) nextOption.focus();
                    break;
                case 'ArrowUp':
                    e.preventDefault();
                    const prevOption = array[index - 1];
                    if (prevOption) prevOption.focus();
                    break;
                case 'Escape':
                    e.preventDefault();
                    closeAllDropdowns();
                    const btn = option.closest('.language-selector')?.querySelector('.language-btn');
                    if (btn) btn.focus();
                    break;
                case 'Enter':
                case ' ':
                    e.preventDefault();
                    option.click();
                    break;
            }
        });
    });
    
    // Global ESC key handler
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeAllDropdowns();
            
            // Close active FAQ items
            const activeFAQ = document.querySelector('.faq-item.active');
            if (activeFAQ) {
                activeFAQ.classList.remove('active');
                const btn = activeFAQ.querySelector('.faq-question');
                if (btn) {
                    btn.setAttribute('aria-expanded', 'false');
                    btn.focus();
                }
            }
        }
    });
    
    // Announce page changes to screen readers
    announcePageReady();
}

function announcePageReady() {
    const announcement = document.createElement('div');
    announcement.setAttribute('role', 'status');
    announcement.setAttribute('aria-live', 'polite');
    announcement.className = 'visually-hidden';
    announcement.textContent = 'Netflix landing page loaded successfully';
    document.body.appendChild(announcement);
    
    setTimeout(() => announcement.remove(), 1000);
}

// ==================== SMOOTH SCROLL ====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#') return;
        
        e.preventDefault();
        const target = document.querySelector(href);
        
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            
            // Set focus to target for accessibility
            target.setAttribute('tabindex', '-1');
            target.focus();
            target.addEventListener('blur', () => {
                target.removeAttribute('tabindex');
            }, { once: true });
        }
    });
});

// ==================== PERFORMANCE MONITORING ====================
if ('PerformanceObserver' in window) {
    try {
        const perfObserver = new PerformanceObserver((list) => {
            for (const entry of list.getEntries()) {
                if (entry.entryType === 'largest-contentful-paint') {
                    console.log('LCP:', entry.startTime);
                }
            }
        });
        
        perfObserver.observe({ entryTypes: ['largest-contentful-paint'] });
    } catch (e) {
        console.log('Performance monitoring not available');
    }
}

// ==================== CONSOLE EASTER EGG ====================
console.log('%cWelcome to Netflix Clone!', 'color: #0066FF; font-size: 24px; font-weight: bold;');
console.log('%cBuilt with HTML, CSS, and JavaScript', 'color: #8B5CF6; font-size: 14px;');
console.log('%c⚡ Optimized for Performance & Accessibility', 'color: #10b981; font-size: 12px;');