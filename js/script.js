document.addEventListener("DOMContentLoaded", function() {
    // Hamburger menu functionality
    const hamburger = document.querySelector(".hamburger");
    const navMenu = document.querySelector(".nav-menu");

    hamburger.addEventListener("click", () => {
        hamburger.classList.toggle("active");
        navMenu.classList.toggle("active");
    });

    // Smooth scrolling for navigation links
    document.querySelectorAll(".nav-link").forEach(link => {
        link.addEventListener("click", function(e) {
            if (this.hash !== "") {
                e.preventDefault();
                const hash = this.hash;
                const target = document.querySelector(hash);
                if (target) {
                    target.scrollIntoView({
                        behavior: "smooth"
                    });
                }
                // Close mobile menu after clicking a link
                if (navMenu.classList.contains("active")) {
                    navMenu.classList.remove("active");
                    hamburger.classList.remove("active");
                }
            }
        });
    });

    // Header scroll effect
    window.addEventListener('scroll', () => {
        const header = document.querySelector('.header');
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Animate numbers on scroll
    const statsSection = document.querySelector(".stats");
    const statNumbers = document.querySelectorAll(".stat-number");
    let animated = false;

    const animateNumbers = () => {
        if (statsSection && !animated) {
            const sectionTop = statsSection.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;

            if (sectionTop < windowHeight * 0.75) {
                statNumbers.forEach(statNumber => {
                    const target = parseInt(statNumber.getAttribute("data-target"));
                    let current = 0;
                    const increment = target / 200; // Adjust for speed

                    const updateCounter = () => {
                        if (current < target) {
                            current += increment;
                            statNumber.textContent = Math.ceil(current);
                            requestAnimationFrame(updateCounter);
                        } else {
                            statNumber.textContent = target;
                        }
                    };
                    updateCounter();
                });
                animated = true;
            }
        }
    };

    window.addEventListener("scroll", animateNumbers);
    animateNumbers(); // Run on load in case section is already in view

    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
            }
        });
    }, observerOptions);

    // Observe elements for animation
    document.querySelectorAll('.service-card').forEach(card => {
        observer.observe(card);
    });
    
    document.querySelectorAll('.feature-card').forEach(card => {
        observer.observe(card);
    });
    
    document.querySelectorAll('.about-card').forEach(card => {
        observer.observe(card);
    });
    
    document.querySelectorAll('.info-card').forEach(card => {
        observer.observe(card);
    });
    
    document.querySelectorAll('.benefit-card').forEach(card => {
        observer.observe(card);
    });

    // Service card hover effects
    document.querySelectorAll('.service-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Back to top button
    const backToTopBtn = document.createElement('button');
    backToTopBtn.className = 'back-to-top';
    backToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    document.body.appendChild(backToTopBtn);

    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    });

    // Form validation and enhancement
    function enhanceForm(formId) {
        const form = document.getElementById(formId);
        if (!form) return;
        
        const inputs = form.querySelectorAll('input, select, textarea');
        
        inputs.forEach(input => {
            // Add floating label effect
            input.addEventListener('focus', () => {
                input.parentElement.classList.add('focused');
            });
            
            input.addEventListener('blur', () => {
                if (!input.value) {
                    input.parentElement.classList.remove('focused');
                }
            });
            
            // Real-time validation
            input.addEventListener('input', () => {
                validateField(input);
            });
        });
    }

    function validateField(field) {
        const value = field.value.trim();
        const type = field.type;
        let isValid = true;
        
        // Remove previous error
        field.classList.remove('error');
        const errorMsg = field.parentElement.querySelector('.error-message');
        if (errorMsg) {
            errorMsg.remove();
        }
        
        // Validation rules
        if (field.required && !value) {
            isValid = false;
            showFieldError(field, 'هذا الحقل مطلوب');
        } else if (type === 'email' && value && !isValidEmail(value)) {
            isValid = false;
            showFieldError(field, 'يرجى إدخال بريد إلكتروني صحيح');
        } else if (type === 'tel' && value && !isValidPhone(value)) {
            isValid = false;
            showFieldError(field, 'يرجى إدخال رقم جوال صحيح');
        }
        
        return isValid;
    }

    function showFieldError(field, message) {
        field.classList.add('error');
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.textContent = message;
        field.parentElement.appendChild(errorDiv);
    }

    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    function isValidPhone(phone) {
        const phoneRegex = /^[\+]?[0-9\s\-\(\)]{10,}$/;
        return phoneRegex.test(phone);
    }

    // Contact form handling
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Validate all fields
            const inputs = this.querySelectorAll('input[required], textarea[required]');
            let isFormValid = true;
            
            inputs.forEach(input => {
                if (!validateField(input)) {
                    isFormValid = false;
                }
            });
            
            if (isFormValid) {
                // Show success message
                showNotification('تم إرسال رسالتك بنجاح! سنتواصل معك قريباً.', 'success');
                this.reset();
            } else {
                showNotification('يرجى تصحيح الأخطاء في النموذج', 'error');
            }
        });
        
        enhanceForm('contactForm');
    }

    // Notification system
    function showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
            <span>${message}</span>
            <button class="close-btn" onclick="this.parentElement.remove()">
                <i class="fas fa-times"></i>
            </button>
        `;
        
        document.body.appendChild(notification);
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            if (notification.parentElement) {
                notification.remove();
            }
        }, 5000);
    }

    // Add fade-in animation to page
    document.body.classList.add('loaded');

    // Dynamic hero background images (already handled in CSS with keyframes)
    // This section is commented out as CSS animation is used for simplicity and performance.
    /*
    const heroBackground = document.querySelector(".hero-background");
    const images = [
        "../images/hero_1.jpg",
        "../images/hero_2.jpg",
        "../images/hero_3.jpg",
        "../images/hero_4.jpeg"
    ];
    let currentImageIndex = 0;

    const changeHeroBackground = () => {
        currentImageIndex = (currentImageIndex + 1) % images.length;
        heroBackground.style.backgroundImage = `url(${images[currentImageIndex]})`;
    };

    setInterval(changeHeroBackground, 5000); // Change image every 5 seconds
    */
});


