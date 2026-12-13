document.addEventListener('DOMContentLoaded', () => {
    const slides = document.querySelectorAll('.slide');
    const prevBtn = document.querySelector('.prev');
    const nextBtn = document.querySelector('.next');
    let currentIndex = 0;
    const intervalTime = 5000;
    let slideInterval;

    const showSlide = (index) => {
        slides.forEach((slide) => slide.classList.remove('active'));
        if (index >= slides.length) currentIndex = 0;
        if (index < 0) currentIndex = slides.length - 1;
        slides[currentIndex].classList.add('active');
    };

    const nextSlide = () => {
        currentIndex++;
        showSlide(currentIndex);
    };

    const prevSlide = () => {
        currentIndex--;
        showSlide(currentIndex);
    };

    nextBtn.addEventListener('click', () => {
        nextSlide();
        resetInterval();
    });

    prevBtn.addEventListener('click', () => {
        prevSlide();
        resetInterval();
    });

    const resetInterval = () => {
        clearInterval(slideInterval);
        slideInterval = setInterval(nextSlide, intervalTime);
    };

    slideInterval = setInterval(nextSlide, intervalTime);
});
