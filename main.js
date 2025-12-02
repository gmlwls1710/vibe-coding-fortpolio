// DOM Elements
const readMoreBtn = document.getElementById('readMoreBtn');

// Read More Button Click Handler
readMoreBtn.addEventListener('click', function() {
    // Add click animation
    this.style.transform = 'scale(0.95)';
    
    setTimeout(() => {
        this.style.transform = 'scale(1)';
        
        // You can add navigation or modal opening logic here
        alert('더 많은 정보를 보려면 포트폴리오 페이지로 이동합니다!');
    }, 150);
});

// Smooth scroll reveal animation on page load
document.addEventListener('DOMContentLoaded', function() {
    // Add loaded class for any additional animations
    document.body.classList.add('loaded');
    
    // Optional: Lazy load the profile image
    const profileImage = document.querySelector('.profile-image');
    if (profileImage) {
        profileImage.addEventListener('load', function() {
            this.style.opacity = '1';
        });
    }
});

// Optional: Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
        }
    });
}, observerOptions);

// Observe sections for scroll animations
document.querySelectorAll('section').forEach(section => {
    observer.observe(section);
});
