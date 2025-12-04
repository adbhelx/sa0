// Initialize Lucide Icons
document.addEventListener('DOMContentLoaded', () => {
    lucide.createIcons();
    initializeApp();
});

// Global Variables
let currentRoomIndex = 0;
let selectedImage = null;

// Initialize Application
function initializeApp() {
    setupNavbar();
    renderHeroStats();
    renderAboutSection();
    renderServices();
    renderRooms();
    renderGallery();
    renderTestimonials();
    renderNews();
    renderContactInfo();
    renderFooter();
    setupEventListeners();
    setupFormSubmission();
}

// Setup Navbar Scroll Effect
function setupNavbar() {
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled', 'bg-slate-900/95', 'backdrop-blur-md', 'shadow-xl');
        } else {
            navbar.classList.remove('scrolled', 'bg-slate-900/95', 'backdrop-blur-md', 'shadow-xl');
        }
    });
}

// Smooth Scroll Function
function scrollToSection(selector) {
    const element = document.querySelector(selector);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        // Close mobile menu if open
        const mobileMenu = document.getElementById('mobile-menu');
        mobileMenu.classList.add('hidden');
    }
}

// Mobile Menu Toggle
function setupEventListeners() {
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
        const icon = mobileMenuBtn.querySelector('i');
        if (mobileMenu.classList.contains('hidden')) {
            icon.setAttribute('data-lucide', 'menu');
        } else {
            icon.setAttribute('data-lucide', 'x');
        }
        lucide.createIcons();
    });
    
    // Close mobile menu on link click
    document.querySelectorAll('.mobile-nav-link, .nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const href = link.getAttribute('href');
            scrollToSection(href);
        });
    });
}

// Render Hero Stats
function renderHeroStats() {
    const container = document.getElementById('stats-container');
    const iconMap = {
        'building-2': 'building-2',
        'clock': 'clock',
        'home': 'home'
    };
    
    container.innerHTML = hotelStats.map(stat => `
        <div class="group bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8 hover:bg-white/10 hover:border-amber-400/30 transition-all duration-300 hover:scale-105 hover:shadow-2xl">
            <i data-lucide="${iconMap[stat.icon]}" class="w-8 h-8 text-amber-400 mb-4 mx-auto group-hover:scale-110 transition-transform"></i>
            <h3 class="text-4xl font-bold text-white mb-2">${stat.number}</h3>
            <p class="text-gray-300">${stat.label}</p>
        </div>
    `).join('');
    
    lucide.createIcons();
}

// Render About Section
function renderAboutSection() {
    document.getElementById('about-image').src = aboutInfo.image;
    document.getElementById('about-subtitle').textContent = aboutInfo.subtitle;
    document.getElementById('about-description').textContent = aboutInfo.description;
    document.getElementById('about-text').textContent = aboutInfo.text;
    
    const highlightsContainer = document.getElementById('about-highlights');
    highlightsContainer.innerHTML = aboutInfo.highlights.map(highlight => `
        <div class="flex items-start space-x-3 space-x-reverse group">
            <div class="flex-shrink-0 w-6 h-6 rounded-full bg-amber-100 flex items-center justify-center group-hover:bg-amber-400 transition-colors">
                <i data-lucide="check" class="w-4 h-4 text-amber-600 group-hover:text-white"></i>
            </div>
            <span class="text-gray-700 group-hover:text-amber-600 transition-colors">${highlight}</span>
        </div>
    `).join('');
    
    lucide.createIcons();
}

// Render Services
function renderServices() {
    const container = document.getElementById('services-container');
    const iconMap = {
        'utensils-crossed': 'utensils-crossed',
        'shirt': 'shirt',
        'car': 'car',
        'shield': 'shield',
        'wifi': 'wifi',
        'snowflake': 'snowflake',
        'sofa': 'sofa',
        'phone': 'phone'
    };
    
    container.innerHTML = services.map(service => `
        <div class="group relative bg-gradient-to-br from-slate-50 to-white rounded-2xl p-8 border border-slate-200 hover:border-amber-300 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2">
            <div class="absolute inset-0 bg-gradient-to-br from-amber-50/50 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
            
            <div class="relative z-10">
                <div class="w-16 h-16 bg-gradient-to-br from-amber-100 to-amber-200 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg">
                    <i data-lucide="${iconMap[service.icon]}" class="w-8 h-8 text-amber-600"></i>
                </div>
                <h3 class="text-xl font-bold text-slate-900 mb-3 group-hover:text-amber-600 transition-colors">
                    ${service.title}
                </h3>
                <p class="text-gray-600 leading-relaxed">
                    ${service.description}
                </p>
            </div>
        </div>
    `).join('');
    
    lucide.createIcons();
}

// Render Rooms
function renderRooms() {
    updateCurrentRoom();
    renderRoomCards();
}

function updateCurrentRoom() {
    const room = rooms[currentRoomIndex];
    
    document.getElementById('current-room-image').src = room.image;
    document.getElementById('current-room-image').alt = room.title;
    document.getElementById('current-room-subtitle').textContent = room.subtitle;
    document.getElementById('current-room-title').textContent = room.title;
    document.getElementById('current-room-description').textContent = room.description;
    
    const amenitiesContainer = document.getElementById('current-room-amenities');
    amenitiesContainer.innerHTML = room.amenities.map(amenity => `
        <div class="flex items-center space-x-3 space-x-reverse bg-slate-50 rounded-xl p-4 hover:bg-amber-50 hover:border-amber-200 border border-transparent transition-all">
            <div class="w-2 h-2 bg-amber-500 rounded-full"></div>
            <span class="text-slate-700 font-medium">${amenity}</span>
        </div>
    `).join('');
    
    updateRoomPagination();
}

function updateRoomPagination() {
    const paginationContainer = document.getElementById('room-pagination');
    paginationContainer.innerHTML = rooms.map((_, index) => `
        <button 
            onclick="setCurrentRoom(${index})"
            class="pagination-dot transition-all ${
                index === currentRoomIndex
                    ? 'w-12 h-3 bg-amber-500'
                    : 'w-3 h-3 bg-slate-300 hover:bg-slate-400'
            } rounded-full"
        ></button>
    `).join('');
}

function renderRoomCards() {
    const container = document.getElementById('rooms-grid');
    container.innerHTML = rooms.map((room, index) => `
        <div 
            onclick="setCurrentRoom(${index})"
            class="group cursor-pointer rounded-2xl overflow-hidden border-2 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 ${
                index === currentRoomIndex
                    ? 'border-amber-500 shadow-xl'
                    : 'border-transparent hover:border-amber-300'
            }"
        >
            <div class="relative overflow-hidden">
                <img 
                    src="${room.image}" 
                    alt="${room.title}" 
                    class="w-full h-48 object-cover transform group-hover:scale-110 transition-transform duration-500"
                >
                <div class="absolute inset-0 bg-gradient-to-t from-slate-900/70 to-transparent"></div>
                <div class="absolute bottom-4 right-4 left-4">
                    <h4 class="text-white font-bold text-lg mb-1">${room.title}</h4>
                    <p class="text-amber-400 text-sm">${room.subtitle}</p>
                </div>
            </div>
        </div>
    `).join('');
}

function nextRoom() {
    currentRoomIndex = (currentRoomIndex + 1) % rooms.length;
    updateCurrentRoom();
    renderRoomCards();
    lucide.createIcons();
}

function prevRoom() {
    currentRoomIndex = (currentRoomIndex - 1 + rooms.length) % rooms.length;
    updateCurrentRoom();
    renderRoomCards();
    lucide.createIcons();
}

function setCurrentRoom(index) {
    currentRoomIndex = index;
    updateCurrentRoom();
    renderRoomCards();
}

// Render Gallery
function renderGallery() {
    const container = document.getElementById('gallery-container');
    container.innerHTML = gallery.map(item => `
        <div 
            onclick="openLightbox('${item.url}', '${item.title}')"
            class="group relative overflow-hidden rounded-2xl cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
        >
            <div class="aspect-[4/3] overflow-hidden">
                <img 
                    src="${item.url}" 
                    alt="${item.title}" 
                    class="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                >
            </div>
            <div class="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div class="absolute bottom-6 right-6 left-6">
                    <h3 class="text-white font-bold text-lg">${item.title}</h3>
                    <div class="w-12 h-1 bg-amber-500 mt-2 rounded-full"></div>
                </div>
            </div>
        </div>
    `).join('');
}

function openLightbox(url, title) {
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightbox-image');
    const lightboxTitle = document.getElementById('lightbox-title');
    
    lightboxImage.src = url;
    lightboxTitle.textContent = title;
    lightbox.classList.remove('hidden');
    
    // Re-initialize Lucide icons for the X button
    lucide.createIcons();
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    lightbox.classList.add('hidden');
}

// Close lightbox on background click
document.addEventListener('DOMContentLoaded', () => {
    const lightbox = document.getElementById('lightbox');
    lightbox.addEventListener('click', (e) => {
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
});

// Render Testimonials
function renderTestimonials() {
    const container = document.getElementById('testimonials-container');
    container.innerHTML = testimonials.map(testimonial => `
        <div class="group bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-slate-100 hover:border-amber-200 relative overflow-hidden">
            <div class="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-amber-50 to-transparent rounded-full -translate-y-16 translate-x-16 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            
            <div class="relative z-10">
                <div class="w-12 h-12 bg-amber-100 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <i data-lucide="quote" class="w-6 h-6 text-amber-600"></i>
                </div>
                
                <div class="flex items-center space-x-1 space-x-reverse mb-4">
                    ${Array(testimonial.rating).fill('').map(() => `
                        <i data-lucide="star" class="w-5 h-5 fill-amber-400 text-amber-400 star-filled"></i>
                    `).join('')}
                </div>
                
                <p class="text-gray-700 leading-relaxed mb-6">
                    ${testimonial.text}
                </p>
                
                <div class="flex items-center space-x-4 space-x-reverse border-t border-slate-100 pt-6">
                    <img 
                        src="${testimonial.avatar}" 
                        alt="${testimonial.name}" 
                        class="w-14 h-14 rounded-full ring-2 ring-amber-200"
                    >
                    <div>
                        <h4 class="font-bold text-slate-900">${testimonial.name}</h4>
                        <p class="text-sm text-gray-500">${testimonial.role}</p>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
    
    lucide.createIcons();
}

// Render News
function renderNews() {
    const container = document.getElementById('news-container');
    container.innerHTML = news.map(item => `
        <article class="group bg-gradient-to-br from-slate-50 to-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-slate-100 hover:border-amber-200">
            <div class="relative overflow-hidden h-64">
                <img 
                    src="${item.image}" 
                    alt="${item.title}" 
                    class="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                >
                <div class="absolute inset-0 bg-gradient-to-t from-slate-900/70 to-transparent"></div>
                
                <div class="absolute top-4 right-4 bg-white/95 backdrop-blur-sm rounded-xl px-4 py-2 flex items-center space-x-2 space-x-reverse shadow-lg">
                    <i data-lucide="calendar" class="w-4 h-4 text-amber-600"></i>
                    <span class="text-sm font-semibold text-slate-900">${item.date}</span>
                </div>
            </div>
            
            <div class="p-8">
                <h3 class="text-xl font-bold text-slate-900 mb-3 group-hover:text-amber-600 transition-colors leading-tight">
                    ${item.title}
                </h3>
                <p class="text-gray-600 leading-relaxed mb-6">
                    ${item.description}
                </p>
                <button class="text-amber-600 hover:text-amber-700 font-semibold flex items-center space-x-2 space-x-reverse group/btn">
                    <span>اقرأ المزيد</span>
                    <i data-lucide="arrow-left" class="w-4 h-4 group-hover/btn:-translate-x-1 transition-transform"></i>
                </button>
            </div>
        </article>
    `).join('');
    
    lucide.createIcons();
}

// Render Contact Info
function renderContactInfo() {
    document.getElementById('contact-address').textContent = contactInfo.address;
    document.getElementById('contact-phone').textContent = contactInfo.phone;
    document.getElementById('contact-phone').href = `tel:${contactInfo.phone}`;
    document.getElementById('contact-hours').textContent = contactInfo.workingHours;
}

// Render Footer
function renderFooter() {
    document.getElementById('footer-phone').textContent = contactInfo.phone;
    document.getElementById('footer-phone').href = `tel:${contactInfo.phone}`;
    document.getElementById('footer-email').textContent = contactInfo.email;
    document.getElementById('footer-email').href = `mailto:${contactInfo.email}`;
    document.getElementById('footer-address').textContent = contactInfo.address;
    document.getElementById('current-year').textContent = new Date().getFullYear();
    
    lucide.createIcons();
}

// Setup Form Submission
function setupFormSubmission() {
    const form = document.getElementById('contact-form');
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Show toast notification
        showToast();
        
        // Reset form
        form.reset();
    });
}

// Show Toast Notification
function showToast() {
    const toast = document.getElementById('toast');
    toast.classList.remove('hidden');
    
    // Re-initialize Lucide icons
    lucide.createIcons();
    
    // Auto hide after 3 seconds
    setTimeout(() => {
        toast.classList.add('hidden');
    }, 3000);
}

// Keyboard Navigation
document.addEventListener('keydown', (e) => {
    // Arrow keys for room navigation
    if (e.key === 'ArrowRight') {
        prevRoom();
    } else if (e.key === 'ArrowLeft') {
        nextRoom();
    }
});

// Intersection Observer for Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in');
        }
    });
}, observerOptions);

// Observe sections for animation
document.addEventListener('DOMContentLoaded', () => {
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        observer.observe(section);
    });
});

// Lazy Loading Images
document.addEventListener('DOMContentLoaded', () => {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
});

// Performance Optimization: Debounce Scroll Event
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Smooth Reveal on Scroll
window.addEventListener('scroll', debounce(() => {
    const elements = document.querySelectorAll('.animate-on-scroll');
    elements.forEach(el => {
        const rect = el.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
        if (isVisible) {
            el.classList.add('animate-slide-up');
        }
    });
}, 100));

// Prevent Right Click on Images (Optional)
/*
document.addEventListener('contextmenu', (e) => {
    if (e.target.tagName === 'IMG') {
        e.preventDefault();
    }
});
*/

// Loading State
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});

// Error Handling for Images
document.addEventListener('DOMContentLoaded', () => {
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.addEventListener('error', function() {
            this.src = 'https://via.placeholder.com/800x600?text=Image+Not+Available';
        });
    });
});

// Console Welcome Message
console.log('%cفندق برج السفينة السياحي', 'color: #f59e0b; font-size: 24px; font-weight: bold;');
console.log('%cمرحباً بكم في موقعنا! 🏨', 'color: #64748b; font-size: 16px;');
