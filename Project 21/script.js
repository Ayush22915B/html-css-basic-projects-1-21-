// ============================================================
// 1. CURSOR DOT
// ============================================================
const cursorDot = document.getElementById('cursorDot');

if (window.innerWidth > 1024) {
    document.addEventListener('mousemove', (e) => {
        cursorDot.style.left = e.clientX + 'px';
        cursorDot.style.top = e.clientY + 'px';
    });

    document.addEventListener('mouseenter', () => {
        cursorDot.style.opacity = '1';
    });

    document.addEventListener('mouseleave', () => {
        cursorDot.style.opacity = '0';
    });

    // Hover effect on interactive elements
    document.querySelectorAll('a, button, .photo-card, .feature-card, .price-card').forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursorDot.classList.add('active');
        });
        el.addEventListener('mouseleave', () => {
            cursorDot.classList.remove('active');
        });
    });
}

// ============================================================
// 2. NAVBAR SCROLL EFFECT
// ============================================================
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 80) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ============================================================
// 3. MOBILE HAMBURGER MENU
// ============================================================
const burger = document.getElementById('burger');
const navLinks = document.getElementById('navLinks');

burger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    burger.classList.toggle('active');
});

// Close menu on link click
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        burger.classList.remove('active');
    });
});

// ============================================================
// 4. SMOOTH SCROLL FOR NAV LINKS
// ============================================================
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        if (href === '#') return;
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
            const offset = 80;
            const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
            window.scrollTo({ top, behavior: 'smooth' });
        }
    });
});

// ============================================================
// 5. STATS COUNTER (Intersection Observer)
// ============================================================
const counters = document.querySelectorAll('.stat-number');

const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const target = parseInt(entry.target.dataset.target);
            let count = 0;
            const step = target / 80;
            const timer = setInterval(() => {
                count += step;
                if (count >= target) {
                    entry.target.textContent = target;
                    clearInterval(timer);
                } else {
                    entry.target.textContent = Math.floor(count);
                }
            }, 16);
            counterObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.3 });

counters.forEach(c => counterObserver.observe(c));

// ============================================================
// 6. SCROLL REVEAL
// ============================================================
const reveals = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.15 });

reveals.forEach(el => revealObserver.observe(el));

// ============================================================
// 7. PRICING TOGGLE
// ============================================================
const priceToggle = document.getElementById('priceToggle');
const toggleLabels = document.querySelectorAll('.toggle-label');

priceToggle.addEventListener('change', function() {
    toggleLabels.forEach(label => label.classList.toggle('active'));
    
    document.querySelectorAll('.price-amount').forEach(p => {
        const monthly = p.dataset.monthly;
        const annual = p.dataset.annual;
        p.textContent = this.checked ? annual : monthly;
    });
});

// Set initial active state
document.querySelector('.toggle-label:first-child').classList.add('active');

// ============================================================
// 8. TESTIMONIAL SCROLL (Drag + Click)
// ============================================================
const track = document.getElementById('testimonialTrack');
const prevBtn = document.getElementById('testPrev');
const nextBtn = document.getElementById('testNext');
let currentPosition = 0;
let cardWidth = 340;
let maxPosition = 0;
let isDragging = false;
let startX = 0;
let currentTranslate = 0;
let prevTranslate = 0;

function updateMaxPosition() {
    const totalCards = track.querySelectorAll('.testimonial-card').length;
    const visibleCards = Math.floor(document.querySelector('.testimonial-scroll').offsetWidth / cardWidth);
    maxPosition = Math.max(0, totalCards - visibleCards);
    // Clamp current position
    currentPosition = Math.min(currentPosition, maxPosition);
    updateTrack();
}

function updateTrack() {
    const offset = -currentPosition * (cardWidth + 32);
    track.style.transform = `translateX(${offset}px)`;
}

// Click navigation
prevBtn.addEventListener('click', () => {
    currentPosition = Math.max(0, currentPosition - 1);
    updateTrack();
});

nextBtn.addEventListener('click', () => {
    const totalCards = track.querySelectorAll('.testimonial-card').length;
    const visibleCards = Math.floor(document.querySelector('.testimonial-scroll').offsetWidth / cardWidth);
    maxPosition = Math.max(0, totalCards - visibleCards);
    currentPosition = Math.min(maxPosition, currentPosition + 1);
    updateTrack();
});

// Drag support
const scrollContainer = document.querySelector('.testimonial-scroll');

scrollContainer.addEventListener('mousedown', (e) => {
    isDragging = true;
    startX = e.pageX;
    prevTranslate = currentPosition * (cardWidth + 32);
    scrollContainer.style.cursor = 'grabbing';
});

scrollContainer.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    const currentX = e.pageX;
    const diff = startX - currentX;
    const newTranslate = prevTranslate + diff;
    const newPosition = newTranslate / (cardWidth + 32);
    const totalCards = track.querySelectorAll('.testimonial-card').length;
    const visibleCards = Math.floor(scrollContainer.offsetWidth / cardWidth);
    maxPosition = Math.max(0, totalCards - visibleCards);
    currentPosition = Math.max(0, Math.min(maxPosition, newPosition));
    track.style.transform = `translateX(${-currentPosition * (cardWidth + 32)}px)`;
});

document.addEventListener('mouseup', () => {
    if (isDragging) {
        isDragging = false;
        scrollContainer.style.cursor = 'grab';
    }
});

// Touch support
scrollContainer.addEventListener('touchstart', (e) => {
    isDragging = true;
    startX = e.touches[0].pageX;
    prevTranslate = currentPosition * (cardWidth + 32);
});

scrollContainer.addEventListener('touchmove', (e) => {
    if (!isDragging) return;
    const currentX = e.touches[0].pageX;
    const diff = startX - currentX;
    const newTranslate = prevTranslate + diff;
    const newPosition = newTranslate / (cardWidth + 32);
    const totalCards = track.querySelectorAll('.testimonial-card').length;
    const visibleCards = Math.floor(scrollContainer.offsetWidth / cardWidth);
    maxPosition = Math.max(0, totalCards - visibleCards);
    currentPosition = Math.max(0, Math.min(maxPosition, newPosition));
    track.style.transform = `translateX(${-currentPosition * (cardWidth + 32)}px)`;
});

document.addEventListener('touchend', () => {
    isDragging = false;
});

// Update on resize
window.addEventListener('resize', () => {
    const containerWidth = document.querySelector('.testimonial-scroll').offsetWidth;
    cardWidth = Math.min(340, containerWidth - 40);
    updateMaxPosition();
});

// Initialize
setTimeout(() => {
    const containerWidth = document.querySelector('.testimonial-scroll').offsetWidth;
    cardWidth = Math.min(340, containerWidth - 40);
    updateMaxPosition();
}, 100);

console.log('🚀 FUTURIST LANDING PAGE ACTIVE!');
console.log('  Italian Futurism meets Modern Tech');
console.log('  Features: Stats counter, scroll reveal, testimonial slider');
console.log('  Pricing toggle, sticky navbar, custom cursor');
console.log('  Fully responsive — mobile + tablet + desktop');