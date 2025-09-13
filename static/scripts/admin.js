// Admin Login JavaScript
document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('adminLoginForm');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const passwordToggle = document.getElementById('passwordToggle');
    const loginBtn = document.querySelector('.login-btn');
    const rememberMe = document.getElementById('rememberMe');

    // Password toggle functionality
    if (passwordToggle) {
        passwordToggle.addEventListener('click', function() {
            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);
            
            const icon = this.querySelector('i');
            icon.classList.toggle('fa-eye');
            icon.classList.toggle('fa-eye-slash');
        });
    }

    // Form input animations
    const formInputs = document.querySelectorAll('.form-input');
    formInputs.forEach(input => {
        // Focus effects
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('focused');
        });

        input.addEventListener('blur', function() {
            if (!this.value) {
                this.parentElement.classList.remove('focused');
            }
        });

        // Real-time validation
        input.addEventListener('input', function() {
            validateField(this);
        });
    });

    // Field validation
    function validateField(field) {
        const value = field.value.trim();
        const fieldType = field.type;
        let isValid = true;
        let errorMessage = '';

        // Remove existing error state
        field.classList.remove('error', 'success');
        removeErrorMessage(field);

        if (field.hasAttribute('required') && !value) {
            isValid = false;
            errorMessage = 'This field is required';
        } else if (fieldType === 'email' && value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                isValid = false;
                errorMessage = 'Please enter a valid email address';
            }
        } else if (fieldType === 'password' && value) {
            if (value.length < 6) {
                isValid = false;
                errorMessage = 'Password must be at least 6 characters';
            }
        }

        if (!isValid) {
            field.classList.add('error');
            showErrorMessage(field, errorMessage);
        } else if (value) {
            field.classList.add('success');
        }

        return isValid;
    }

    // Show error message
    function showErrorMessage(field, message) {
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.innerHTML = `<i class="fas fa-exclamation-circle"></i> ${message}`;
        
        field.parentElement.appendChild(errorDiv);
    }

    // Remove error message
    function removeErrorMessage(field) {
        const existingError = field.parentElement.querySelector('.error-message');
        if (existingError) {
            existingError.remove();
        }
    }

    // Form submission
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // Validate all fields
            const isEmailValid = validateField(emailInput);
            const isPasswordValid = validateField(passwordInput);

            if (!isEmailValid || !isPasswordValid) {
                showNotification('Please fix the errors above', 'error');
                return;
            }

            // Show loading state
            setLoadingState(true);

            // Make real API call
            const email = emailInput.value.trim();
            const password = passwordInput.value.trim();

            fetch('/api/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    email: email,
                    password: password
                })
            })
            .then(response => response.json())
            .then(data => {
                if (data.success) {
                    // Success
                    showNotification('Login successful! Redirecting...', 'success');
                    
                    // Save remember me preference
                    if (rememberMe.checked) {
                        localStorage.setItem('rememberAdmin', 'true');
                        localStorage.setItem('adminEmail', email);
                    } else {
                        localStorage.removeItem('rememberAdmin');
                        localStorage.removeItem('adminEmail');
                    }

                    // Redirect to admin dashboard
                    setTimeout(() => {
                        window.location.href = '/admin-dashboard';
                    }, 1500);
                } else {
                    // Error
                    showNotification(data.message || 'Invalid email or password', 'error');
                    setLoadingState(false);
                }
            })
            .catch(error => {
                console.error('Login error:', error);
                showNotification('Login failed. Please try again.', 'error');
                setLoadingState(false);
            });
        });
    }

    // Set loading state
    function setLoadingState(loading) {
        if (loading) {
            loginBtn.classList.add('loading');
            loginBtn.disabled = true;
            loginForm.style.pointerEvents = 'none';
        } else {
            loginBtn.classList.remove('loading');
            loginBtn.disabled = false;
            loginForm.style.pointerEvents = 'auto';
        }
    }

    // Show notification
    function showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type} fade-in`;
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
                <span>${message}</span>
                <button class="notification-close">&times;</button>
            </div>
        `;

        // Add notification styles if not already added
        if (!document.querySelector('#notification-styles')) {
            const notificationStyle = document.createElement('style');
            notificationStyle.id = 'notification-styles';
            notificationStyle.textContent = `
                .notification {
                    position: fixed;
                    top: 20px;
                    right: 20px;
                    z-index: 10000;
                    max-width: 400px;
                    padding: 16px 20px;
                    border-radius: 12px;
                    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
                    backdrop-filter: blur(10px);
                    transform: translateX(100%);
                    transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1);
                }
                
                .notification.show {
                    transform: translateX(0);
                }
                
                .notification-success {
                    background: rgba(72, 187, 120, 0.9);
                    color: white;
                    border: 1px solid rgba(72, 187, 120, 0.3);
                }
                
                .notification-error {
                    background: rgba(245, 101, 101, 0.9);
                    color: white;
                    border: 1px solid rgba(245, 101, 101, 0.3);
                }
                
                .notification-info {
                    background: rgba(66, 153, 225, 0.9);
                    color: white;
                    border: 1px solid rgba(66, 153, 225, 0.3);
                }
                
                .notification-content {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                }
                
                .notification-close {
                    background: none;
                    border: none;
                    color: inherit;
                    font-size: 1.2rem;
                    cursor: pointer;
                    margin-left: auto;
                    opacity: 0.8;
                    transition: opacity 0.2s ease;
                }
                
                .notification-close:hover {
                    opacity: 1;
                }
            `;
            document.head.appendChild(notificationStyle);
        }

        document.body.appendChild(notification);

        // Show notification
        setTimeout(() => notification.classList.add('show'), 100);

        // Auto remove after 5 seconds
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 400);
        }, 5000);

        // Close button functionality
        notification.querySelector('.notification-close').addEventListener('click', () => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 400);
        });
    }

    // Check for remembered login
    function checkRememberedLogin() {
        const isRemembered = localStorage.getItem('rememberAdmin') === 'true';
        const rememberedEmail = localStorage.getItem('adminEmail');

        if (isRemembered && rememberedEmail) {
            emailInput.value = rememberedEmail;
            rememberMe.checked = true;
            passwordInput.focus();
        } else {
            emailInput.focus();
        }
    }

    // Initialize
    checkRememberedLogin();

    // Add some interactive effects
    const loginWrapper = document.querySelector('.login-form-wrapper');
    if (loginWrapper) {
        // Add entrance animation
        loginWrapper.classList.add('fade-in');

        // Add hover effects to form elements
        const formGroups = document.querySelectorAll('.form-group');
        formGroups.forEach(group => {
            group.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-2px)';
            });

            group.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0)';
            });
        });
    }

    // Keyboard shortcuts
    document.addEventListener('keydown', function(e) {
        // Enter key on form
        if (e.key === 'Enter' && (e.target === emailInput || e.target === passwordInput)) {
            if (e.target === emailInput) {
                passwordInput.focus();
            } else {
                loginForm.dispatchEvent(new Event('submit'));
            }
        }

        // Escape key to clear form
        if (e.key === 'Escape') {
            loginForm.reset();
            formInputs.forEach(input => {
                input.classList.remove('error', 'success');
                removeErrorMessage(input);
            });
        }
    });

    // Add security notice animation
    const securityNotice = document.querySelector('.security-notice');
    if (securityNotice) {
        setInterval(() => {
            securityNotice.style.transform = 'scale(1.05)';
            setTimeout(() => {
                securityNotice.style.transform = 'scale(1)';
            }, 200);
        }, 5000);
    }

    console.log('Admin login system initialized successfully!');
});
