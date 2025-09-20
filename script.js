// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));

// Search functionality
const searchInput = document.getElementById('searchInput');
const searchButton = document.querySelector('.search-bar button');

function performSearch() {
    const searchTerm = searchInput.value.trim();
    if (searchTerm) {
        // Redirect to products page with search parameter
        window.location.href = `products.html?search=${encodeURIComponent(searchTerm)}`;
    }
}

if (searchButton) {
    searchButton.addEventListener('click', performSearch);
}

if (searchInput) {
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            performSearch();
        }
    });
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add scroll effect to header
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(255, 255, 255, 0.95)';
        header.style.backdropFilter = 'blur(10px)';
    } else {
        header.style.background = '#fff';
        header.style.backdropFilter = 'none';
    }
});

// Animate elements on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll('.product-card, .feature, .testimonial');
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Form validation for contact forms
function validateForm(form) {
    const inputs = form.querySelectorAll('input[required], textarea[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            input.style.borderColor = '#ef4444';
            isValid = false;
        } else {
            input.style.borderColor = '#d1d5db';
        }
    });
    
    return isValid;
}

// WhatsApp integration
function sendWhatsAppMessage(message = '') {
    const phoneNumber = '919581100993';
    const defaultMessage = message || 'Hello! I am interested in your power tools. Please provide more information.';
    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(defaultMessage)}`;
    window.open(whatsappURL, '_blank');
}

// Power Tools Section Functions
function showPowerTools() {
    document.querySelector('.product-categories').style.display = 'none';
    document.querySelector('.featured-products-page').style.display = 'none';
    document.querySelector('.brands-section').style.display = 'none';
    document.querySelector('#power-tools').style.display = 'block';
    
    // Scroll to power tools section
    document.querySelector('#power-tools').scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
}

function hidePowerTools() {
    document.querySelector('.product-categories').style.display = 'block';
    document.querySelector('.featured-products-page').style.display = 'block';
    document.querySelector('.brands-section').style.display = 'block';
    document.querySelector('#power-tools').style.display = 'none';
    
    // Scroll back to categories
    document.querySelector('.product-categories').scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
}

// Order Tool via WhatsApp
function orderTool(toolName, salePrice, originalPrice) {
    const phoneNumber = '919581100993';
    const discount = Math.round(((parseFloat(originalPrice.replace('₹', '').replace(',', '')) - parseFloat(salePrice.replace('₹', '').replace(',', ''))) / parseFloat(originalPrice.replace('₹', '').replace(',', ''))) * 100);
    
    const message = `🛠️ *ORDER INQUIRY*\n\n` +
                   `Product: ${toolName}\n` +
                   `Sale Price: ${salePrice}\n` +
                   `Original Price: ${originalPrice}\n` +
                   `Discount: ${discount}% OFF\n\n` +
                   `I would like to order this tool. Please confirm availability and provide delivery details.\n\n` +
                   `Thank you!`;
    
    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappURL, '_blank');
}

// Slideshow functionality
let slideIndex = 1;
let slideInterval;

// Auto-start slideshow when page loads
document.addEventListener('DOMContentLoaded', () => {
    showSlide(slideIndex);
    startAutoSlide();
});

function changeSlide(n) {
    clearInterval(slideInterval);
    showSlide(slideIndex += n);
    startAutoSlide();
}

function currentSlide(n) {
    clearInterval(slideInterval);
    showSlide(slideIndex = n);
    startAutoSlide();
}

function showSlide(n) {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    
    if (n > slides.length) { slideIndex = 1; }
    if (n < 1) { slideIndex = slides.length; }
    
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    if (slides[slideIndex - 1]) {
        slides[slideIndex - 1].classList.add('active');
    }
    if (dots[slideIndex - 1]) {
        dots[slideIndex - 1].classList.add('active');
    }
}

function startAutoSlide() {
    slideInterval = setInterval(() => {
        slideIndex++;
        showSlide(slideIndex);
    }, 4000); // Change slide every 4 seconds
}