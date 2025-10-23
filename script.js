document.addEventListener('DOMContentLoaded', () => {

    // === 1. PARALLAX HERO EFFECT ===
    // Applies a subtle vertical shift to the hero background on scroll
    const hero = document.querySelector('.hero-section');
    window.addEventListener('scroll', () => {
        const scrollOffset = window.pageYOffset;
        // The 0.4 factor slows down the background scroll, creating the parallax effect
        hero.style.backgroundPositionY = scrollOffset * 0.4 + 'px';
    });

    // === 2. FADE-IN ON SCROLL (Intersection Observer) ===
    // More performant than onscroll event listeners
    const fadeElements = document.querySelectorAll('.fade-in');
    
    const observerOptions = {
        root: null, // observes intersections relative to the viewport
        threshold: 0.1, // triggers when 10% of the element is visible
        rootMargin: "0px 0px -50px 0px" // triggers a little before it's fully in view
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // === 3. STATISTIC COUNTERS (Triggered by Observer) ===
                // Check if the intersecting element is a stat card and has a counter
                const counter = entry.target.querySelector('.counter');
                if (counter && !counter.dataset.counted) {
                    animateCounter(counter);
                    counter.dataset.counted = 'true'; // Ensure it only counts once
                }
            }
        });
    }, observerOptions);

    // Observe all elements with the .fade-in class
    fadeElements.forEach(el => {
        observer.observe(el);
    });

    // Counter animation function
    function animateCounter(counter) {
        const target = +counter.dataset.target; // Get target number from data-target
        const duration = 2000; // Animation duration in ms
        const stepTime = 20; // Time per step
        const steps = duration / stepTime;
        const increment = target / steps;
        let current = 0;

        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                clearInterval(timer);
                counter.textContent = Math.floor(target); // Ensure it ends on the exact target
            } else {
                counter.textContent = Math.floor(current);
            }
        }, stepTime);
    }

    // === 4. ESTATE GALLERY SLIDER ===
    const slidesContainer = document.querySelector('.slides-container');
    const slides = document.querySelectorAll('.slide');
    const nextBtn = document.querySelector('.slide-nav.next');
    const prevBtn = document.querySelector('.slide-nav.prev');
    let currentSlide = 0;
    const totalSlides = slides.length;

    function showSlide(index) {
        // Remove 'active' from all slides
        slides.forEach(slide => slide.classList.remove('active'));
        
        // Add 'active' to the target slide
        slides[index].classList.add('active');
        
        // This simple slider doesn't move the container, just fades slides.
        // For a sliding effect, you would use:
        // slidesContainer.style.transform = `translateX(-${index * 100}%)`;
    }

    nextBtn.addEventListener('click', () => {
        currentSlide = (currentSlide + 1) % totalSlides;
        showSlide(currentSlide);
    });

    prevBtn.addEventListener('click', () => {
        currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
        showSlide(currentSlide);
    });

    // === 5. BACK TO TOP BUTTON VISIBILITY ===
    const backToTopBtn = document.querySelector('.back-to-top');
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) { // Show after scrolling 300px
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });

    // === 6. SMOOTH SCROLLING FOR ALL ANCHOR LINKS ===
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault(); // Prevent default jump
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

});


