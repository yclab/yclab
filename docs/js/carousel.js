document.addEventListener('DOMContentLoaded', () => {
    console.log('Carousel script: DOMContentLoaded fired.');
    const carousel = document.querySelector('.hero-carousel');
    if (!carousel) {
        console.log('Carousel script: .hero-carousel not found. Exiting.');
        return;
    }

    const slides = document.querySelectorAll('.carousel-slide');
    const prevBtn = document.querySelector('.carousel-control.prev');
    const nextBtn = document.querySelector('.carousel-control.next');
    const dotsContainer = document.querySelector('.carousel-dots');
    
    if (slides.length <= 1) { // If only one or no slides, hide controls and exit
        console.log('Carousel script: Less than 2 slides found. Hiding controls and exiting.');
        if (prevBtn) prevBtn.style.display = 'none';
        if (nextBtn) nextBtn.style.display = 'none';
        if (dotsContainer) dotsContainer.style.display = 'none';
        return;
    }

    let currentIndex = 0;
    let autoSlideInterval;

    // Create dots if they don't exist in HTML
    if (!dotsContainer.hasChildNodes()) {
        console.log('Carousel script: Creating dots dynamically.');
        slides.forEach((_, index) => {
            const dot = document.createElement('span');
            dot.classList.add('dot');
            if (index === 0) dot.classList.add('active');
            dot.addEventListener('click', () => goToSlide(index));
            dotsContainer.appendChild(dot);
        });
    }

    const dots = document.querySelectorAll('.carousel-dots .dot');

    function updateCarousel() {
        console.log(`Carousel script: updateCarousel called. Current index: ${currentIndex}`);
        const slidesContainer = document.querySelector('.carousel-slides');
        if (!slidesContainer) return;
        
        const transformValue = `translateX(${-currentIndex * 100}%)`;
        slidesContainer.style.transform = transformValue;
        console.log(`Carousel script: .carousel-slides transform set to: ${transformValue}`);
        
        // Ensure slides container width is correct
        const slideCount = slides.length;
        if (slideCount > 0) {
            slidesContainer.style.width = `${slideCount * 100}%`;
            console.log(`Carousel script: Set slides container width to ${slideCount * 100}%`);
        }

        // Update active class for slides
        slides.forEach((slide, index) => {
            slide.classList.toggle('active', index === currentIndex);
            if (index === currentIndex) {
                console.log(`Carousel script: Slide ${index} set to active.`);
            }
        });

        // Update active class for dots
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentIndex);
            if (index === currentIndex) {
                console.log(`Carousel script: Dot ${index} set to active.`);
            }
        });
    }

    function goToSlide(index) {
        console.log(`Carousel script: goToSlide called with index: ${index}`);
        currentIndex = index;
        updateCarousel();
        resetAutoSlide();
    }

    function showNextSlide() {
        console.log('Carousel script: showNextSlide called.');
        currentIndex = (currentIndex + 1) % slides.length;
        updateCarousel();
    }

    function showPrevSlide() {
        console.log('Carousel script: showPrevSlide called.');
        currentIndex = (currentIndex - 1 + slides.length) % slides.length;
        updateCarousel();
    }

    function startAutoSlide() {
        console.log('Carousel script: Auto slide started.');
        autoSlideInterval = setInterval(showNextSlide, 5000); // Change slide every 5 seconds
    }

    function resetAutoSlide() {
        console.log('Carousel script: Auto slide reset.');
        clearInterval(autoSlideInterval);
        startAutoSlide();
    }

    prevBtn.addEventListener('click', showPrevSlide);
    nextBtn.addEventListener('click', showNextSlide);

    // Initialize carousel
    console.log('Carousel script: Initializing carousel.');
    startAutoSlide();
    updateCarousel(); // Initial positioning
    console.log('Carousel script: Initialization complete.');
});
