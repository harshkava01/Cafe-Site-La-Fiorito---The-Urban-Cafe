// Mobile Menu Toggle
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const mobileNav = document.querySelector('.mobile-nav');
    const hamburgers = document.querySelectorAll('.hamburger');

    mobileMenuBtn.addEventListener('click', function() {
        mobileNav.classList.toggle('active');
        
        // Animate hamburger menu
        hamburgers.forEach((hamburger, index) => {
            if (mobileNav.classList.contains('active')) {
                if (index === 0) {
                    hamburger.style.transform = 'rotate(45deg) translate(5px, 5px)';
                } else if (index === 1) {
                    hamburger.style.opacity = '0';
                } else if (index === 2) {
                    hamburger.style.transform = 'rotate(-45deg) translate(7px, -6px)';
                }
            } else {
                hamburger.style.transform = 'none';
                hamburger.style.opacity = '1';
            }
        });
    });

    // Close mobile menu when clicking on links
    const mobileNavLinks = document.querySelectorAll('.mobile-nav a');
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', function() {
            mobileNav.classList.remove('active');
            hamburgers.forEach(hamburger => {
                hamburger.style.transform = 'none';
                hamburger.style.opacity = '1';
            });
        });
    });
});

// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 70; // Account for fixed navbar
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Reservation Modal Functions
function showReservationForm() {
    const modal = document.getElementById('reservationModal');
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function hideReservationForm() {
    const modal = document.getElementById('reservationModal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Close modal when clicking outside of it
window.addEventListener('click', function(event) {
    const modal = document.getElementById('reservationModal');
    if (event.target === modal) {
        hideReservationForm();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        hideReservationForm();
    }
});

// Reserve Table Button Handlers
document.querySelectorAll('.reserve-btn').forEach(button => {
    button.addEventListener('click', showReservationForm);
});

// Toast Notification Functions
function showToast(title, message) {
    const toast = document.getElementById('toast');
    const toastTitle = toast.querySelector('.toast-text h4');
    const toastMessage = document.getElementById('toastMessage');
    
    toastTitle.textContent = title;
    toastMessage.textContent = message;
    
    toast.classList.add('show');
    
    // Auto-hide after 5 seconds
    setTimeout(function() {
        hideToast();
    }, 5000);
}

function hideToast() {
    const toast = document.getElementById('toast');
    toast.classList.remove('show');
}

// Form Submission Handlers
document.getElementById('reservationForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = new FormData(this);
    const name = formData.get('name');
    const date = formData.get('date');
    const time = formData.get('time');
    const guests = formData.get('guests');
    
    // Simple form validation
    if (!name || !date || !time || !guests) {
        showToast('Error', 'Please fill in all required fields.');
        return;
    }
    
    // Simulate form submission
    setTimeout(function() {
        showToast(
            'Reservation Confirmed!', 
            `Your table for ${guests} on ${new Date(date).toLocaleDateString()} at ${time} has been reserved. We'll send a confirmation email shortly.`
        );
        
        // Reset form and close modal
        document.getElementById('reservationForm').reset();
        hideReservationForm();
    }, 1000);
});

document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = new FormData(this);
    const firstName = formData.get('firstName');
    const email = formData.get('email');
    const subject = formData.get('subject');
    const message = formData.get('message');
    
    // Simple form validation
    if (!firstName || !email || !subject || !message) {
        showToast('Error', 'Please fill in all required fields.');
        return;
    }
    
    // Simulate form submission
    setTimeout(function() {
        showToast(
            'Message Sent!', 
            'Thank you for your message. We\'ll get back to you within 24 hours.'
        );
        
        // Reset form
        document.getElementById('contactForm').reset();
    }, 1000);
});

// Set minimum date for reservation to today
document.addEventListener('DOMContentLoaded', function() {
    const dateInput = document.getElementById('resDate');
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.min = today;
    }
});

// Navbar Background on Scroll
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(26, 26, 26, 0.98)';
    } else {
        navbar.style.background = 'rgba(26, 26, 26, 0.95)';
    }
});

// Animate elements on scroll (simple version)
function isElementInViewport(el) {
    const rect = el.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

function animateOnScroll() {
    const elements = document.querySelectorAll('.feature-card, .staff-card, .review-card, .menu-item');
    
    elements.forEach(function(element) {
        if (isElementInViewport(element) && !element.classList.contains('animated')) {
            element.style.opacity = '0';
            element.style.transform = 'translateY(20px)';
            element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            
            setTimeout(function() {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
                element.classList.add('animated');
            }, 100);
        }
    });
}

// Run animation check on scroll and load
window.addEventListener('scroll', animateOnScroll);
window.addEventListener('load', animateOnScroll);

// Initialize animations on page load
document.addEventListener('DOMContentLoaded', function() {
    // Set initial state for animated elements
    const elements = document.querySelectorAll('.feature-card, .staff-card, .review-card, .menu-item');
    elements.forEach(function(element) {
        element.style.opacity = '1';
        element.style.transform = 'translateY(0)';
    });
});

// Simple loading animation for buttons
function addLoadingState(button, originalText, loadingText = 'Loading...') {
    button.disabled = true;
    button.textContent = loadingText;
    
    return function removeLoadingState() {
        button.disabled = false;
        button.innerHTML = originalText;
    };
}

// Add loading states to form submissions
document.querySelectorAll('form').forEach(form => {
    form.addEventListener('submit', function(e) {
        const submitButton = this.querySelector('button[type="submit"]');
        if (submitButton) {
            const originalHTML = submitButton.innerHTML;
            const removeLoading = addLoadingState(submitButton, originalHTML, 'Sending...');
            
            // Remove loading state after simulated delay
            setTimeout(removeLoading, 1000);
        }
    });
});

// Smooth reveal for hero section
document.addEventListener('DOMContentLoaded', function() {
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        heroContent.style.opacity = '0';
        heroContent.style.transform = 'translateY(30px)';
        heroContent.style.transition = 'opacity 1s ease, transform 1s ease';
        
        setTimeout(function() {
            heroContent.style.opacity = '1';
            heroContent.style.transform = 'translateY(0)';
        }, 300);
    }
});