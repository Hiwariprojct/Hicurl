/* --- Tailwind Configuration --- */
tailwind.config = {
    theme: {
        extend: {
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                serif: ['Playfair Display', 'serif'],
            },
            animation: {
                'spin-slow': 'spin 12s linear infinite',
                'float': 'float 6s ease-in-out infinite',
                'float-delayed': 'float 6s ease-in-out 3s infinite',
                'fade-in-up': 'fadeInUp 0.8s ease-out forwards',
            },
            keyframes: {
                float: {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-20px)' },
                },
                fadeInUp: {
                    '0%': { opacity: '0', transform: 'translateY(20px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                }
            }
        }
    }
}

/* --- Website Interaction Logic --- */

// Initialize Icons
lucide.createIcons();

// DOM Elements
const navbar = document.getElementById('navbar');
const navContainer = document.getElementById('nav-container');
const menuBtn = document.getElementById('menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const problemCards = document.querySelectorAll('.problem-card');

// Scroll Effect for Navbar (Floating Glass Pill)
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navContainer.classList.add('glass', 'shadow-md', 'py-3');
        navContainer.classList.remove('py-4');
    } else {
        navContainer.classList.remove('glass', 'shadow-md', 'py-3');
        navContainer.classList.add('py-4');
    }
});

// Scroll Reveal Animation Observer
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
});

revealElements.forEach(el => revealObserver.observe(el));

// Mobile Menu Toggle
function toggleMenu() {
    mobileMenu.classList.toggle('hidden');
    mobileMenu.classList.toggle('flex');
    
    if (!mobileMenu.classList.contains('hidden')) {
        // Simple entry animation
        mobileMenu.style.opacity = '0';
        mobileMenu.style.transform = 'translateY(-10px)';
        setTimeout(() => {
            mobileMenu.style.opacity = '1';
            mobileMenu.style.transform = 'translateY(0)';
        }, 10);
    }
}

menuBtn.addEventListener('click', toggleMenu);

// Problem Cards Interactive Logic
problemCards.forEach(card => {
    card.addEventListener('click', function() {
        const isAlreadyActive = this.classList.contains('active-card');
        
        // Reset all cards first
        problemCards.forEach(c => {
            // Remove active state
            c.classList.remove('active-card', 'border-orange-500', 'bg-white/80', 'ring-1', 'ring-orange-300');
            // Reset icon color
            const iconContainer = c.querySelector('.icon-container');
            iconContainer.classList.remove('bg-orange-500', 'text-white', 'rotate-12');
            iconContainer.classList.add('bg-white', 'text-stone-800');
            
            // Close accordion
            const content = c.querySelector('.accordion-content');
            content.classList.remove('active');

            // Show text
            const viewText = c.querySelector('.view-solution-text');
            viewText.style.display = 'flex';
            viewText.style.opacity = '1';
        });

        // If it wasn't active before, activate it now
        if (!isAlreadyActive) {
            this.classList.add('active-card', 'border-orange-500', 'bg-white/90', 'ring-1', 'ring-orange-300');
            
            // Animate Icon
            const iconContainer = this.querySelector('.icon-container');
            iconContainer.classList.remove('bg-white', 'text-stone-800');
            iconContainer.classList.add('bg-orange-500', 'text-white', 'rotate-12');

            // Open Content
            const content = this.querySelector('.accordion-content');
            content.classList.add('active');

            // Hide text smoothly
            const viewText = this.querySelector('.view-solution-text');
            viewText.style.opacity = '0';
            setTimeout(() => viewText.style.display = 'none', 300);
        }
    });
});