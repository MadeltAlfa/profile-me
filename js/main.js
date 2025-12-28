/**
 * Portfolio Main JavaScript
 * Handles scroll animations, navigation, and interactive elements
 */

// DOM Elements
const scrollBtn = document.getElementById('scrollToTopBtn');
const navbar = document.getElementById('mainNavbar');
const menuItems = document.querySelectorAll('.menu-item a');
const menuItemLis = document.querySelectorAll('.menu-item');
let lastScrollY = window.scrollY;

/**
 * Scroll Event Handler
 * Manages scroll-to-top button visibility and navbar animations
 */
window.addEventListener('scroll', function () {
    const currentScrollY = window.scrollY;

    // Scroll to top button visibility
    if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
        scrollBtn.classList.remove('translate-y-20', 'opacity-0');
    } else {
        scrollBtn.classList.add('translate-y-20', 'opacity-0');
    }

    // Navbar animation on scroll
    if (currentScrollY > 50 && !navbar.classList.contains('scrolled')) {
        navbar.classList.add('scrolled');

        // Trigger animation untuk menu items (anchor)
        if (menuItems.length) {
            menuItems.forEach((item, index) => {
                item.style.animation = 'none';
                void item.offsetWidth; // force reflow
                item.style.animation = `scaleIn 0.4s ease forwards ${index * 0.05}s`;
            });
        }

        // Fallback: animate the li.menu-item if anchors don't show
        if (menuItemLis.length) {
            menuItemLis.forEach((li, index) => {
                li.style.animation = 'none';
                void li.offsetWidth;
                li.style.animation = `slideInFromTop 0.45s ease forwards ${index * 0.05}s`;
            });
        }
    } else if (currentScrollY <= 50 && navbar.classList.contains('scrolled')) {
        navbar.classList.remove('scrolled');
        // Reset inline animation ketika navbar kembali ke posisi atas
        menuItems.forEach((item) => {
            item.style.animation = '';
        });
        menuItemLis.forEach((li) => {
            li.style.animation = '';
        });
    }

    lastScrollY = currentScrollY;
}, { passive: true });

/**
 * Scroll to Top Function
 */
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

/**
 * Intersection Observer for Scroll Animations
 * Adds 'show' class when elements become visible
 */
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        }
    });
}, observerOptions);

// Observe all elements with animate-on-scroll class
document.querySelectorAll('.animate-on-scroll').forEach((el) => {
    observer.observe(el);
});

/**
 * Smooth Scroll for Navigation Links
 */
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

// Make scrollToTop globally accessible
window.scrollToTop = scrollToTop;
