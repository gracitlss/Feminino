// ========================================
// Swiper.js Initialization
// ========================================
document.addEventListener('DOMContentLoaded', function() {
    
    // Initialize Swiper
    const swiper = new Swiper('.horizontal-swiper', {
        direction: 'horizontal',
        loop: false,
        speed: 800,
        mousewheel: {
            sensitivity: 1,
            releaseOnEdges: true,
        },
        scrollbar: {
            el: '.swiper-scrollbar',
            draggable: true,
            dragSize: '100px',
        },
        keyboard: {
            enabled: true,
            onlyInViewport: true,
        },
        grabCursor: true,
        effect: 'slide',
        on: {
            slideChange: function() {
                updateActiveNav(this.activeIndex);
            }
        }
    });

    // ========================================
    // Navigation Active State
    // ========================================
    function updateActiveNav(index) {
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach((link, i) => {
            link.classList.remove('active');
            if (i === index) {
                link.classList.add('active');
            }
        });
    }

    // Nav link click handlers
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach((link, index) => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            swiper.slideTo(index);
        });
    });

    // ========================================
    // Sidebar Toggle
    // ========================================
    const menuToggle = document.getElementById('menuToggle');
    const sidebar = document.getElementById('sidebar');
    const sidebarClose = document.getElementById('sidebarClose');

    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        sidebar.classList.toggle('active');
    });

    sidebarClose.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        sidebar.classList.remove('active');
    });

    // Sidebar link handlers
    const sidebarLinks = document.querySelectorAll('.sidebar__list a');
    sidebarLinks.forEach((link, index) => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            swiper.slideTo(index);
            menuToggle.classList.remove('active');
            sidebar.classList.remove('active');
        });
    });

    // ========================================
    // Form Handling
    // ========================================
    const form = document.querySelector('.form');
    
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get form values
            const formData = new FormData(form);
            const name = form.querySelector('input[type="text"]').value;
            const email = form.querySelector('input[type="email"]').value;
            const message = form.querySelector('textarea').value;
            
            // Simple validation
            if (name && email && message) {
                // Show success message
                const submitBtn = form.querySelector('.form__submit');
                const originalText = submitBtn.textContent;
                submitBtn.textContent = 'Message Sent!';
                submitBtn.style.backgroundColor = '#FFFFFF';
                submitBtn.style.color = '#DE000D';
                
                // Reset form
                form.reset();
                
                // Restore button after 3 seconds
                setTimeout(() => {
                    submitBtn.textContent = originalText;
                    submitBtn.style.backgroundColor = '';
                }, 3000);
            }
        });
    }

    // ========================================
    // Keyboard Navigation
    // ========================================
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
            swiper.slideNext();
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
            swiper.slidePrev();
        } else if (e.key === 'Escape') {
            // Close sidebar on Escape
            menuToggle.classList.remove('active');
            sidebar.classList.remove('active');
        }
    });

    // ========================================
    // Touch/Swipe Support
    // ========================================
    let touchStartX = 0;
    let touchEndX = 0;

    document.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, false);

    document.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, false);

    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;
        
        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                swiper.slideNext();
            } else {
                swiper.slidePrev();
            }
        }
    }

    // ========================================
    // Scroll Indicator Animation
    // ========================================
    const scrollIndicator = document.querySelector('.hero__scroll-indicator');
    
    if (scrollIndicator) {
        setInterval(() => {
            scrollIndicator.style.opacity = '0.5';
            setTimeout(() => {
                scrollIndicator.style.opacity = '1';
            }, 500);
        }, 2000);
    }

    // ========================================
    // Work Cards Hover Effect
    // ========================================
    const workCards = document.querySelectorAll('.work-card');
    
    workCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            workCards.forEach(c => {
                if (c !== card) {
                    c.style.opacity = '0.5';
                }
            });
        });
        
        card.addEventListener('mouseleave', () => {
            workCards.forEach(c => {
                c.style.opacity = '1';
            });
        });
    });

    // ========================================
    // Gallery Pagination
    // ========================================
    const paginationBtns = document.querySelectorAll('.pagination__btn');
    const worksGrid = document.getElementById('worksGrid');
    
    function showPage(page) {
        // Hide all cards
        workCards.forEach(card => {
            card.classList.add('hidden');
        });
        
        // Show cards for selected page
        workCards.forEach(card => {
            if (card.dataset.page === page.toString()) {
                card.classList.remove('hidden');
            }
        });
        
        // Update active button
        paginationBtns.forEach(btn => {
            btn.classList.remove('pagination__btn--active');
            if (btn.dataset.page === page.toString()) {
                btn.classList.add('pagination__btn--active');
            }
        });
    }
    
    // Add click handlers to pagination buttons
    paginationBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            showPage(btn.dataset.page);
        });
    });
    
    // Initialize - show page 1
    showPage(1);

    // ========================================
    // Parallax Effect on Images
    // ========================================
    const imagePlaceholders = document.querySelectorAll('.image-placeholder');
    
    swiper.on('slideChange', function() {
        imagePlaceholders.forEach((img, index) => {
            const offset = (this.activeIndex - index) * 50;
            img.style.transform = `translateX(${offset}px)`;
        });
    });

    // ========================================
    // Smooth Scroll to Section
    // ========================================
    function scrollToSection(sectionId) {
        const sectionIndex = {
            'home': 0,
            'works': 1,
            'about': 2,
            'contact': 3
        };
        
        if (sectionIndex[sectionId] !== undefined) {
            swiper.slideTo(sectionIndex[sectionId]);
        }
    }

    // ========================================
    // Progress Bar (optional)
    // ========================================
    function updateProgressBar() {
        const progressBar = document.querySelector('.swiper-scrollbar');
        if (progressBar) {
            const progress = (swiper.activeIndex / (swiper.slides.length - 1)) * 100;
            progressBar.style.setProperty('--progress', `${progress}%`);
        }
    }

    swiper.on('slideChange', updateProgressBar);

    // ========================================
    // Initialize
    // ========================================
    console.log('Horizontal Scroll App initialized');
    console.log('Use arrow keys, mouse wheel, or swipe to navigate');
});
