// Data-driven gallery configuration
const portfolioItems = [
    { id: 1, category: 'wedding', type: 'image', src: 'assets/wed1.jpg', title: 'Wedding Story 1' },
    { id: 2, category: 'wedding', type: 'image', src: 'assets/wed2.jpg', title: 'Wedding Story 2' },
    { id: 3, category: 'wedding', type: 'image', src: 'assets/wed3.jpg', title: 'Wedding Story 3' },
    { id: 4, category: 'wedding', type: 'image', src: 'assets/wed4.jpg', title: 'Wedding Story 4' },
    { id: 5, category: 'wedding', type: 'image', src: 'assets/wed5.jpg', title: 'Wedding Story 5' },
    { id: 6, category: 'wedding', type: 'image', src: 'assets/wed6.jpg', title: 'Wedding Story 6' },
    { id: 7, category: 'haladi', type: 'image', src: 'assets/halad1.jpg', title: 'Haladi Moments 1' },
    { id: 8, category: 'haladi', type: 'image', src: 'assets/halad2.jpg', title: 'Haladi Moments 2' },
    { id: 9, category: 'haladi', type: 'image', src: 'assets/halad3.jpg', title: 'Haladi Moments 3' },
    { id: 10, category: 'prewedding', type: 'video', src: 'assets/video1.mp4', poster: 'assets/wed1.jpg', title: 'Pre-Wedding Film 1' },
    { id: 11, category: 'prewedding', type: 'video', src: 'assets/video2.mp4', poster: 'assets/halad1.jpg', title: 'Pre-Wedding Film 2' }
];

// Featured Works carousel data
const featuredWorksData = [
    
    { 
        type: 'video', 
        src: 'assets/video1.mp4', 
        poster: 'assets/wed1.jpg',
        category: 'Pre-Wedding', 
        title: 'Pre-Wedding Film 1', 
        description: 'Capturing the moments before the big day.' 
    },
    { 
        type: 'video', 
        src: 'assets/video2.mp4', 
        poster: 'assets/halad1.jpg',
        category: 'Pre-Wedding', 
        title: 'Pre-Wedding Film 2', 
        description: 'Beautiful pre-wedding celebrations and rituals.' 
    }
];

function displayItems(items) {
    const galleryGrid = document.getElementById('gallery-grid');
    if (!galleryGrid) return;

    let displayMenu = items.map(function (item) {
        
        if (item.type === 'video') {
            return `<div class="gallery-item">
                <video controls preload="metadata" playsinline class="gallery-video" poster="${item.poster}">
                    <source src="${item.src}" type="video/mp4">
                    Your browser does not support video.
                </video>
                <div class="overlay">
                    <h4>${item.title}</h4>
                </div>
            </div>`;
        } else {
            return `<div class="gallery-item">
                <img src="${item.src}" alt="${item.title}" class="photo">
                <div class="overlay">
                    <h4>${item.title}</h4>
                </div>
            </div>`;
        }
    });
    
    displayMenu = displayMenu.join("");
    galleryGrid.innerHTML = displayMenu;
}

// Filter gallery by category
function filterGallery(category) {
    const buttons = document.querySelectorAll('.filter-btn');
    const filteredItems = category === 'all'
        ? portfolioItems
        : portfolioItems.filter(item => item.category === category);
    
    // Update active button
    buttons.forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.filter === category) {
            btn.classList.add('active');
        }
    });
    
    displayItems(filteredItems);
}

// Lightbox functionality
function openLightbox(imageSrc) {
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    
    if (lightbox && lightboxImg) {
        lightboxImg.src = imageSrc;
        lightboxImg.alt = 'Bandhuzz Studio gallery photo';
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    if (lightbox) {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// Close lightbox on outside click
document.addEventListener('click', (e) => {
    const lightbox = document.getElementById('lightbox');
    if (e.target === lightbox) {
        closeLightbox();
    }
});

// Close lightbox on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeLightbox();
    }
});

// Render featured works carousel
function renderFeaturedCarousel() {
    const slidesContainer = document.getElementById('slides');
    const indicatorsContainer = document.querySelector('.slider-indicators');
    const totalSlidesEl = document.getElementById('total-slides');
    
    if (!slidesContainer) return;
    
    // Generate slides HTML
    const slidesHTML = featuredWorksData.map((item, index) => {
        const posterAttr = item.poster ? `poster="${item.poster}"` : '';
        const videoTag = `<video ${posterAttr} autoplay muted loop playsinline preload="metadata" class="featured-video-bg">
            <source src="${item.src}" type="video/mp4">
            Your browser does not support video.
        </video>`;
        
        return `
            <div class="slide">
                ${videoTag}
                <div class="slide-overlay"></div>
                <div class="slide-content">
                    <span class="slide-category">${item.category}</span>
                    <h3 class="slide-title">${item.title}</h3>
                    <p class="slide-description">${item.description}</p>
                    <a href="#gallery" class="btn btn-outline">View Project</a>
                </div>
            </div>
        `;
    }).join('');
    
    slidesContainer.innerHTML = slidesHTML;
    
    // Generate indicators
    if (indicatorsContainer) {
        indicatorsContainer.innerHTML = featuredWorksData.map((_, index) => 
            `<button class="indicator ${index === 0 ? 'active' : ''}" onclick="goToSlide(${index})"></button>`
        ).join('');
    }
    
    // Update total slides counter
    if (totalSlidesEl) {
        totalSlidesEl.textContent = featuredWorksData.length;
    }
}

// Slider functionality
let currentSlide = 0;
let totalSlides = featuredWorksData.length;

function changeSlide(direction) {
    currentSlide += direction;
    
    if (currentSlide < 0) {
        currentSlide = totalSlides - 1;
    } else if (currentSlide >= totalSlides) {
        currentSlide = 0;
    }
    
    updateSlide();
}

function goToSlide(index) {
    currentSlide = index;
    updateSlide();
}

function updateSlide() {
    const slides = document.getElementById('slides');
    const currentSlideEl = document.getElementById('current-slide');
    const indicators = document.querySelectorAll('.indicator');
    
    if (slides) {
        slides.style.transform = `translateX(-${currentSlide * 100}%)`;
    }
    
    if (currentSlideEl) {
        currentSlideEl.textContent = currentSlide + 1;
    }
    
    indicators.forEach((indicator, index) => {
        indicator.classList.toggle('active', index === currentSlide);
    });
}

// Auto-slide functionality
let slideInterval;

function startAutoSlide() {
    slideInterval = setInterval(() => {
        changeSlide(1);
    }, 5000);
}

function stopAutoSlide() {
    if (slideInterval) {
        clearInterval(slideInterval);
    }
}

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (navbar) {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }
});

// Typing animation for hero subtitle
const typingTexts = [
    'Photographer',
    'Video Editor',
    'Visual Storyteller',
    'Creative Director'
];

let currentTextIndex = 0;
let currentCharIndex = 0;
let isDeleting = false;

function typeText() {
    const typingElement = document.getElementById('typing-text');
    if (!typingElement) return;
    
    const currentText = typingTexts[currentTextIndex];
    
    if (isDeleting) {
        typingElement.textContent = currentText.substring(0, currentCharIndex - 1);
        currentCharIndex--;
    } else {
        typingElement.textContent = currentText.substring(0, currentCharIndex + 1);
        currentCharIndex++;
    }
    
    let typeSpeed = isDeleting ? 50 : 100;
    
    if (!isDeleting && currentCharIndex === currentText.length) {
        typeSpeed = 2000;
        isDeleting = true;
    } else if (isDeleting && currentCharIndex === 0) {
        isDeleting = false;
        currentTextIndex = (currentTextIndex + 1) % typingTexts.length;
        typeSpeed = 500;
    }
    
    setTimeout(typeText, typeSpeed);
}

// Contact form submission
document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const submitBtn = contactForm.querySelector('.submit-btn');
            const originalText = submitBtn.textContent;
            
            submitBtn.disabled = true;
            submitBtn.textContent = 'Sending...';
            
            try {
                const formData = new FormData(contactForm);
                const response = await fetch(contactForm.action, {
                    method: 'POST',
                    body: formData
                });
                
                if (response.ok) {
                    showToast('Message sent successfully!', 'success');
                    contactForm.reset();
                } else {
                    showToast('Failed to send message. Please try again.', 'error');
                }
            } catch (error) {
                showToast('An error occurred. Please try again.', 'error');
            } finally {
                submitBtn.disabled = false;
                submitBtn.textContent = originalText;
            }
        });
    }
    
    // Initialize gallery
    displayItems(portfolioItems);
    
    // Initialize featured carousel
    renderFeaturedCarousel();
    totalSlides = featuredWorksData.length;
    
    // Start typing animation
    typeText();
    
    // Start auto-slide
    startAutoSlide();
});

// Toast notification
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    if (!toast) return;
    
    toast.textContent = message;
    toast.className = `toast ${type} show`;
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Smooth scroll for anchor links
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

