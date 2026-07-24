document.addEventListener('DOMContentLoaded', () => {
    const carouselInner = document.getElementById('carousel-inner');
    const dots = document.querySelectorAll('.carousel-dot');

    let currentIndex = 0;
    const totalSlides = 3;
    let autoSlideInterval;

    function goToSlide(index) {
        currentIndex = index;
        carouselInner.style.transform = `translateX(-${currentIndex * 100}%)`;

        dots.forEach((dot, i) => {
            if (i === currentIndex) {
                dot.classList.remove('bg-white/40');
                dot.classList.add('bg-orange-400');
            } else {
                dot.classList.add('bg-white/40');
                dot.classList.remove('bg-orange-400');
            }
        });
    }

    function nextSlide() {
        goToSlide((currentIndex + 1) % totalSlides);
    }

    function startAutoSlide() {
        autoSlideInterval = setInterval(nextSlide, 4000);
    }

    function resetAutoSlide() {
        clearInterval(autoSlideInterval);
        startAutoSlide();
    }

    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            goToSlide(index);
            resetAutoSlide();
        });
    });

    startAutoSlide();
});