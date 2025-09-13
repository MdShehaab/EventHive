// Login Page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const passwordToggle = document.getElementById('passwordToggle');
    const loginBtn = document.querySelector('.login-btn');
    const rememberMe = document.getElementById('rememberMe');
    const socialBtns = document.querySelectorAll('.social-btn');

    // Initialize
    setupPasswordToggle();
    setupFormValidation();
    setupFormSubmission();
    setupSocialLogin();
    checkRememberedLogin();

    function setupPasswordToggle() {
        if (passwordToggle) {
            passwordToggle.addEventListener('click', function() {
                const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
                passwordInput.setAttribute('type', type);
                
                const icon = this.querySelector('i');
                icon.classList.toggle('fa-eye');
                icon.classList.toggle('fa-eye-slash');
            });
        }
    }

    function setupFormValidation() {
        const inputs = loginForm.querySelectorAll('input[required]');
        
        inputs.forEach(input => {
            // Real-time validation
            input.addEventListener('blur', function() {
                validateField(this);
            });

            input.addEventListener('input', function() {
                if (this.classList.contains('error')) {
                    validateField(this);
                }
            });
        });
    }

    function validateField(field) {
        const value = field.value.trim();
        const fieldType = field.type;
        let isValid = true;
        let errorMessage = '';

        // Remove existing error state
        field.classList.remove('error', 'success');
        removeErrorMessage(field);

        // Required field validation
        if (field.hasAttribute('required') && !value) {
            isValid = false;
            errorMessage = 'This field is required';
        }
        // Email validation
        else if (fieldType === 'email' && value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                isValid = false;
                errorMessage = 'Please enter a valid email address';
            }
        }
        // Password validation
        else if (fieldType === 'password' && value) {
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

    function showErrorMessage(field, message) {
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.innerHTML = `<i class="fas fa-exclamation-circle"></i> ${message}`;
        
        field.parentElement.appendChild(errorDiv);
    }

    function removeErrorMessage(field) {
        const existingError = field.parentElement.querySelector('.error-message');
        if (existingError) {
            existingError.remove();
        }
    }

    function setupFormSubmission() {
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

            // Simulate API call
            setTimeout(() => {
                const email = emailInput.value.trim();
                const password = passwordInput.value.trim();

                // Demo credentials (in real app, this would be server-side validation)
                if (email === 'student@college.edu' && password === 'password123') {
                    // Success
                    showNotification('Login successful! Redirecting...', 'success');
                    
                    // Save remember me preference
                    if (rememberMe.checked) {
                        localStorage.setItem('rememberUser', 'true');
                        localStorage.setItem('userEmail', email);
                    } else {
                        localStorage.removeItem('rememberUser');
                        localStorage.removeItem('userEmail');
                    }

                    // Redirect to dashboard
                    setTimeout(() => {
                        window.location.href = 'dashboard.html';
                    }, 1500);
                } else {
                    // Error
                    showNotification('Invalid email or password', 'error');
                    setLoadingState(false);
                }
            }, 2000);
        });
    }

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

    function setupSocialLogin() {
        socialBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                const provider = this.classList.contains('google-btn') ? 'Google' : 'Facebook';
                showNotification(`Redirecting to ${provider}...`, 'info');
                
                // In a real app, you would integrate with OAuth providers
                setTimeout(() => {
                    showNotification(`${provider} login would be implemented here`, 'info');
                }, 1000);
            });
        });
    }

    function checkRememberedLogin() {
        const isRemembered = localStorage.getItem('rememberUser') === 'true';
        const rememberedEmail = localStorage.getItem('userEmail');

        if (isRemembered && rememberedEmail) {
            emailInput.value = rememberedEmail;
            rememberMe.checked = true;
            passwordInput.focus();
        } else {
            emailInput.focus();
        }
    }

    // Show notification function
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
            inputs.forEach(input => {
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

    console.log('Login page initialized successfully!');
});
