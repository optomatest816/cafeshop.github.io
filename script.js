document.addEventListener('DOMContentLoaded', () => {
    // Header element reference
    const header = document.getElementById('header');
    const headerHeight = 80; // Assuming header height is 80px

    // Mobile menu element references
    const mobileMenu = document.getElementById('mobile-menu');
    const menuToggle = document.querySelector('.mobile-menu-toggle');
    const navLinks = document.querySelectorAll('.desktop-nav a, .mobile-menu a');
    
    // --- Mobile Menu Functions ---
    window.closeMobileMenu = function() {
        mobileMenu.classList.remove('active');
        menuToggle.classList.remove('active');
        document.body.classList.remove('menu-open'); // Disable background scroll
    }

    window.toggleMobileMenu = function() {
        mobileMenu.classList.toggle('active');
        menuToggle.classList.toggle('active');
        document.body.classList.toggle('menu-open'); // Toggle background scroll lock
    }

    // --- Smooth Scroll Function ---
    window.scrollToSection = function(sectionId) {
        const element = document.getElementById(sectionId);
        if (element) {
            // Calculate the target position: element's top offset - header height
            const targetPosition = element.offsetTop - headerHeight;

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
        
        // Close mobile menu if open
        closeMobileMenu();
    }

    // --- Active Section Indicator ---
    function updateActiveSection() {
        const sections = ['home', 'about', 'menu', 'features', 'contact'];
        let currentSectionId = '';
        
        // Use a small offset for accurate detection right after the header
        const scrollOffset = window.pageYOffset + headerHeight + 5; 

        for (const sectionId of sections) {
            const element = document.getElementById(sectionId);
            if (element) {
                // Check if the current scroll position is within the section bounds
                if (scrollOffset >= element.offsetTop && scrollOffset < element.offsetTop + element.offsetHeight) {
                    currentSectionId = sectionId;
                    break;
                }
            }
        }
        
        // Update the 'active' class on all links
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    }

    // --- Scroll Event Handler ---
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        // Header scroll effect (add/remove 'scrolled' class)
        if (currentScroll > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        // Update active section in navigation
        updateActiveSection();
    });

    // --- Intersection Observer for Animations ---
    const observerOptions = {
        threshold: 0.2,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Optional: Stop observing after first appearance
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const elementsToObserve = [
        ...document.querySelectorAll('.about-image, .about-content, .contact-form-wrapper'),
        ...document.querySelectorAll('.section-header'),
        ...document.querySelectorAll('.menu-card'),
        ...document.querySelectorAll('.feature-box'),
        ...document.querySelectorAll('.info-item')
    ];

    elementsToObserve.forEach((element, index) => {
        // Set transition delay for staggered animation only for relevant elements
        if (element.classList.contains('menu-card')) {
             element.style.transitionDelay = `${index % 3 * 0.15}s`; // Stagger menu cards
        } else if (element.classList.contains('feature-box') || element.classList.contains('info-item')) {
            element.style.transitionDelay = `${index % 4 * 0.1}s`; // Stagger boxes/items
        }
        
        observer.observe(element);
    });

    // --- Contact Form Handler ---
    window.handleSubmit = function(event) {
        event.preventDefault();
        alert('感謝您的訊息！我們會盡快回覆您。');
        event.target.reset(); 
        return false;
    }

    // --- Close mobile menu when clicking outside ---
    document.addEventListener('click', (e) => {
        if (mobileMenu.classList.contains('active') && 
            !mobileMenu.contains(e.target) && 
            !menuToggle.contains(e.target) &&
            e.target !== menuToggle.querySelector('.menu-icon') &&
            e.target !== menuToggle.querySelector('.close-icon')) {
            closeMobileMenu();
        }
    });

    // Initialize on page load
    updateActiveSection();
});