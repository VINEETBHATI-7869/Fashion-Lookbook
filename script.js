// Smooth scrolling for navigation links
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

// Navbar scroll effect
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.boxShadow = '0 2px 20px rgba(0,0,0,0.1)';
    } else {
        navbar.style.boxShadow = 'none';
    }
    
    lastScroll = currentScroll;
});

// Newsletter form submission
const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = newsletterForm.querySelector('input[type="email"]').value;
        
        // Simulate form submission
        alert(`Thank you for subscribing with: ${email}\n\nYou'll receive exclusive updates and early access to new collections!`);
        newsletterForm.reset();
    });
}

// Add hover effect to lookbook items
const lookbookItems = document.querySelectorAll('.lookbook-item');
lookbookItems.forEach(item => {
    item.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-5px)';
        this.style.transition = 'all 0.3s ease';
    });
    
    item.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});

// Shop look button interactions
const shopButtons = document.querySelectorAll('.shop-look-btn');
shopButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        e.stopPropagation();
        const lookTitle = button.parentElement.querySelector('h3').textContent;
        alert(`Viewing items for: ${lookTitle}\n\nThis would typically open a product detail page or modal.`);
    });
});

// CTA button interactions
const ctaButtons = document.querySelectorAll('.cta-button');
ctaButtons.forEach(button => {
    button.addEventListener('click', () => {
        alert('Navigating to collection page...\n\nThis would typically redirect to the full collection or product catalog.');
    });
});

// Category card interactions
const categoryCards = document.querySelectorAll('.category-card');
categoryCards.forEach(card => {
    card.addEventListener('click', function() {
        const category = this.querySelector('h3').textContent;
        alert(`Browsing ${category} collection...\n\nThis would typically filter products by category.`);
    });
});

// Add animation on scroll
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
document.querySelectorAll('.category-card, .lookbook-item, .stat-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.6s ease';
    observer.observe(el);
});

// Mobile menu toggle (placeholder for future implementation)
const navBtn = document.querySelector('.nav-btn');
if (navBtn) {
    navBtn.addEventListener('click', () => {
        alert('Shop Now clicked!\n\nThis would typically navigate to the shopping page or open a product catalog.');
    });
}

console.log('Fashion Lookbook loaded successfully! 🎨👗');
