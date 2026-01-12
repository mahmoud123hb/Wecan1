// WeCan Platform JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Initialize accessibility features
    initAccessibility();

    // Initialize smooth scrolling
    initSmoothScrolling();

    // Initialize form validation
    initFormValidation();

    // Initialize notifications (placeholder for future AI chatbot)
    initNotifications();

    // Initialize animated counters
    initCounters();

    // Initialize community features
    initCommunity();
});

// Accessibility Features
function initAccessibility() {
    const fontSizeToggle = document.getElementById('font-size-toggle');
    const contrastToggle = document.getElementById('contrast-toggle');

    // Font size toggle
    fontSizeToggle.addEventListener('click', function() {
        document.body.classList.toggle('large-font');
        const isLarge = document.body.classList.contains('large-font');
        localStorage.setItem('largeFont', isLarge);
        fontSizeToggle.setAttribute('aria-pressed', isLarge);
        fontSizeToggle.textContent = isLarge ? 'حجم خط عادي' : 'حجم الخط';
    });

    // High contrast toggle
    contrastToggle.addEventListener('click', function() {
        document.body.classList.toggle('high-contrast');
        const isHighContrast = document.body.classList.contains('high-contrast');
        localStorage.setItem('highContrast', isHighContrast);
        contrastToggle.setAttribute('aria-pressed', isHighContrast);
        contrastToggle.textContent = isHighContrast ? 'تباين عادي' : 'تباين عالي';
    });

    // Load saved accessibility preferences
    loadAccessibilityPreferences();

    // Keyboard navigation enhancement
    initKeyboardNavigation();
}

function loadAccessibilityPreferences() {
    const largeFont = localStorage.getItem('largeFont') === 'true';
    const highContrast = localStorage.getItem('highContrast') === 'true';

    if (largeFont) {
        document.body.classList.add('large-font');
        document.getElementById('font-size-toggle').setAttribute('aria-pressed', true);
        document.getElementById('font-size-toggle').textContent = 'حجم خط عادي';
    }

    if (highContrast) {
        document.body.classList.add('high-contrast');
        document.getElementById('contrast-toggle').setAttribute('aria-pressed', true);
        document.getElementById('contrast-toggle').textContent = 'تباين عادي';
    }
}

function initKeyboardNavigation() {
    // Enhanced keyboard navigation for better accessibility
    document.addEventListener('keydown', function(e) {
        // Skip to main content with Ctrl + Home
        if (e.ctrlKey && e.key === 'Home') {
            e.preventDefault();
            document.getElementById('main-content').focus();
        }

        // Skip to navigation with Ctrl + End
        if (e.ctrlKey && e.key === 'End') {
            e.preventDefault();
            document.getElementById('navigation').focus();
        }
    });
}

// Smooth Scrolling for Navigation
function initSmoothScrolling() {
    const navLinks = document.querySelectorAll('nav a[href^="#"]');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();

            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);

            if (targetElement) {
                const headerOffset = 80; // Account for fixed header
                const elementPosition = targetElement.offsetTop;
                const offsetPosition = elementPosition - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });

                // Update URL without triggering scroll
                history.pushState(null, null, `#${targetId}`);
            }
        });
    });
}

// Form Validation
function initFormValidation() {
    const contactForm = document.querySelector('.contact-form');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            if (validateForm(this)) {
                // Simulate form submission
                showNotification('تم إرسال رسالتك بنجاح! سنتواصل معك قريباً.', 'success');
                this.reset();
            }
        });

        // Real-time validation
        const inputs = contactForm.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            input.addEventListener('blur', function() {
                validateField(this);
            });
        });
    }
}

function validateForm(form) {
    let isValid = true;
    const inputs = form.querySelectorAll('input, textarea');

    inputs.forEach(input => {
        if (!validateField(input)) {
            isValid = false;
        }
    });

    return isValid;
}

function validateField(field) {
    const value = field.value.trim();
    let isValid = true;
    let errorMessage = '';

    // Remove existing error message
    removeErrorMessage(field);

    switch (field.name) {
        case 'name':
            if (value.length < 2) {
                isValid = false;
                errorMessage = 'الاسم يجب أن يكون على الأقل حرفين';
            }
            break;
        case 'email':
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                isValid = false;
                errorMessage = 'يرجى إدخال بريد إلكتروني صحيح';
            }
            break;
        case 'message':
            if (value.length < 10) {
                isValid = false;
                errorMessage = 'الرسالة يجب أن تكون على الأقل 10 أحرف';
            }
            break;
    }

    if (!isValid) {
        showErrorMessage(field, errorMessage);
        field.setAttribute('aria-invalid', 'true');
    } else {
        field.setAttribute('aria-invalid', 'false');
    }

    return isValid;
}

function showErrorMessage(field, message) {
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.textContent = message;
    errorDiv.setAttribute('role', 'alert');
    errorDiv.style.color = '#e74c3c';
    errorDiv.style.fontSize = '0.9rem';
    errorDiv.style.marginTop = '0.5rem';

    field.parentNode.insertBefore(errorDiv, field.nextSibling);
}

function removeErrorMessage(field) {
    const errorMessage = field.parentNode.querySelector('.error-message');
    if (errorMessage) {
        errorMessage.remove();
    }
}

// Notification System
function initNotifications() {
    // Placeholder for future AI chatbot integration
    // This could be expanded to show personalized content recommendations
    // or notifications for new programs/opportunities
}

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.setAttribute('role', 'alert');
    notification.setAttribute('aria-live', 'assertive');

    notification.innerHTML = `
        <span class="notification-message">${message}</span>
        <button class="notification-close" aria-label="إغلاق الإشعار">&times;</button>
    `;

    // Add notification styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#27ae60' : '#3498db'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 5px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        z-index: 1000;
        max-width: 400px;
        font-weight: 500;
        animation: slideIn 0.3s ease-out;
    `;

    // Add close button functionality
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        notification.remove();
    });

    // Auto-remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'slideOut 0.3s ease-in';
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);

    // Add to page
    document.body.appendChild(notification);
}

// Smart Content Filtering (Placeholder)
function initSmartFiltering() {
    // This would be expanded to filter content based on disability type
    // For now, it's a placeholder for future implementation
    const disabilityTypes = ['physical', 'visual', 'hearing', 'cognitive'];

    // Could be used to show/hide relevant content based on user preferences
}

// Lazy Loading for Images (Performance Optimization)
function initLazyLoading() {
    const images = document.querySelectorAll('img[loading="lazy"]');

    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src || img.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });

        images.forEach(img => imageObserver.observe(img));
    }
}

// Initialize lazy loading
initLazyLoading();

// Add CSS animations for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(style);

// Mobile Menu (for future enhancement)
function initMobileMenu() {
    // Placeholder for mobile menu implementation
    // Could be added if navigation becomes too crowded on mobile
}

// Animated Counters
function initCounters() {
    const counters = document.querySelectorAll('.counter-number');
    const duration = 2000; // Animation duration in milliseconds

    const animateCounter = (counter, start, end, duration) => {
        const startTime = performance.now();
        const updateCounter = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const currentValue = Math.floor(start + (end - start) * progress);
            counter.innerText = currentValue;

            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            } else {
                counter.innerText = end;
            }
        };
        requestAnimationFrame(updateCounter);
    };

    // Trigger animation when section comes into view
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                counters.forEach(counter => {
                    const target = +counter.getAttribute('data-target');
                    animateCounter(counter, 0, target, duration);
                });
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    const statisticsSection = document.getElementById('statistics');
    if (statisticsSection) {
        observer.observe(statisticsSection);
    }
}

// Community Features
function initCommunity() {
    const communityForm = document.getElementById('community-form');
    const postsList = document.getElementById('posts-list');

    if (communityForm) {
        communityForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const author = this.author.value.trim();
            const content = this.content.value.trim();

            if (author && content) {
                addPost(author, content);
                showNotification('تم نشر منشورك بنجاح!', 'success');
                this.reset();
            } else {
                showNotification('يرجى ملء جميع الحقول', 'error');
            }
        });
    }

    // Add post to the list
    function addPost(author, content) {
        const postItem = document.createElement('div');
        postItem.className = 'post-item';

        const now = new Date();
        const dateString = now.toLocaleDateString('ar-SA', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });

        postItem.innerHTML = `
            <div class="post-header">
                <strong>${author}</strong>
                <span class="post-date">منذ لحظات</span>
            </div>
            <p class="post-content">${content}</p>
            <div class="post-actions">
                <button class="like-button" aria-label="إعجاب">إعجاب (0)</button>
                <button class="reply-button" aria-label="رد">رد</button>
            </div>
        `;

        // Add like functionality
        const likeButton = postItem.querySelector('.like-button');
        let likeCount = 0;
        likeButton.addEventListener('click', function() {
            likeCount++;
            this.textContent = `إعجاب (${likeCount})`;
            this.classList.add('liked');
        });

        // Insert new post at the top
        postsList.insertBefore(postItem, postsList.firstChild);
    }

    // Initialize existing like buttons
    document.querySelectorAll('.like-button').forEach(button => {
        let likeCount = parseInt(button.textContent.match(/\d+/)[0]);
        button.addEventListener('click', function() {
            likeCount++;
            this.textContent = `إعجاب (${likeCount})`;
            this.classList.add('liked');
        });
    });
}

// Export functions for potential future use
window.WeCan = {
    showNotification,
    validateForm,
    initAccessibility,
    initCounters,
    initCommunity
};
