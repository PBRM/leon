// ===========================
// CUSTOM CURSOR
// ===========================
const cursor = document.querySelector('.cursor-dot');

document.addEventListener('mousemove', (e) => {
    cursor.style.transform = `translate(${e.clientX - 4}px, ${e.clientY - 4}px)`;
});

// Enhance cursor on hover over interactive elements
const interactiveElements = document.querySelectorAll('a, button, .artwork-frame');
interactiveElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursor.style.transform = `translate(${event.clientX - 4}px, ${event.clientY - 4}px) scale(2)`;
        cursor.style.backgroundColor = 'var(--color-charcoal)';
    });
    
    el.addEventListener('mouseleave', () => {
        cursor.style.transform = `translate(${event.clientX - 4}px, ${event.clientY - 4}px) scale(1)`;
        cursor.style.backgroundColor = 'var(--color-stone)';
    });
});

// ===========================
// SMOOTH SCROLLING
// ===========================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            const offsetTop = target.offsetTop;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ===========================
// INTERSECTION OBSERVER - REVEAL ANIMATIONS
// ===========================
const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -100px 0px'
};

const revealOnScroll = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Apply reveal animation to sections
document.addEventListener('DOMContentLoaded', () => {
    const elementsToReveal = document.querySelectorAll('.featured-artwork, .about-content, .contact-container');
    
    elementsToReveal.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(40px)';
        el.style.transition = 'opacity 1s cubic-bezier(0.4, 0, 0.2, 1), transform 1s cubic-bezier(0.4, 0, 0.2, 1)';
        revealOnScroll.observe(el);
    });
});

// ===========================
// PARALLAX EFFECT ON SCROLL
// ===========================
let ticking = false;

function updateParallax() {
    const scrolled = window.pageYOffset;
    const sections = document.querySelectorAll('.hero-section, .featured-section');
    
    sections.forEach(section => {
        const rect = section.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
        
        if (isVisible) {
            const speed = 0.3;
            const yPos = -(rect.top * speed);
            section.style.transform = `translateY(${yPos}px)`;
        }
    });
    
    ticking = false;
}

window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(updateParallax);
        ticking = true;
    }
});

// ===========================
// ACTIVE NAVIGATION STATE
// ===========================
function updateActiveNav() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let currentSection = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (window.pageYOffset >= sectionTop - 200) {
            currentSection = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.style.opacity = '0.6';
        if (link.getAttribute('href') === `#${currentSection}`) {
            link.style.opacity = '1';
        }
    });
}

window.addEventListener('scroll', updateActiveNav);
window.addEventListener('load', updateActiveNav);

// ===========================
// ARTWORK HOVER EFFECT
// ===========================
const artworkFrame = document.querySelector('.artwork-frame');

if (artworkFrame) {
    artworkFrame.addEventListener('mousemove', (e) => {
        const rect = artworkFrame.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 30;
        const rotateY = (centerX - x) / 30;
        
        artworkFrame.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
    });
    
    artworkFrame.addEventListener('mouseleave', () => {
        artworkFrame.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
    });
}

// ===========================
// SCROLL PROGRESS INDICATOR
// ===========================
function updateScrollProgress() {
    const scrollTop = window.pageYOffset;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = (scrollTop / docHeight) * 100;
    
    // You can use this to add a progress bar if desired
    // document.querySelector('.progress-bar').style.width = scrollPercent + '%';
}

window.addEventListener('scroll', updateScrollProgress);

// ===========================
// LAZY LOAD IMAGES
// ===========================
const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            if (img.dataset.src) {
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
            }
            observer.unobserve(img);
        }
    });
});

document.querySelectorAll('img[data-src]').forEach(img => {
    imageObserver.observe(img);
});

// ===========================
// DISABLE CONTEXT MENU ON ARTWORK (OPTIONAL)
// ===========================
document.querySelectorAll('.artwork-image').forEach(img => {
    img.addEventListener('contextmenu', (e) => {
        // Uncomment the line below to prevent right-click on artwork images
        // e.preventDefault();
    });
});

// ===========================
// SMOOTH SCROLL TO TOP
// ===========================
const artistName = document.querySelector('.artist-name');
if (artistName) {
    artistName.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}
