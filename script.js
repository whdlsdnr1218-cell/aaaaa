document.addEventListener('DOMContentLoaded', () => {
    // Navbar Scroll Effect
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
            navbar.style.padding = '10px 5%';
        } else {
            navbar.classList.remove('scrolled');
            navbar.style.padding = '20px 5%';
        }
    });

    // Scroll Reveal Animation Set Up
    const reveals = document.querySelectorAll('.reveal');

    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const elementVisible = 100;

        reveals.forEach(reveal => {
            const elementTop = reveal.getBoundingClientRect().top;
            if (elementTop < windowHeight - elementVisible) {
                reveal.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Trigger on load

    // Before-After Slider Logic
    const sliderContainer = document.querySelector('.comparison-container');
    const sliderHandle = document.querySelector('.slider-handle');
    const afterImg = document.querySelector('.comparison-img-after');

    if(sliderContainer && sliderHandle && afterImg) {
        let isSliding = false;

        const slide = (x) => {
            const containerBox = sliderContainer.getBoundingClientRect();
            let position = ((x - containerBox.left) / containerBox.width) * 100;
            position = Math.max(0, Math.min(position, 100)); // clamp between 0-100
            
            sliderHandle.style.left = `${position}%`;
            afterImg.style.width = `${position}%`;
        };

        sliderContainer.addEventListener('mousedown', (e) => { isSliding = true; slide(e.clientX); });
        window.addEventListener('mouseup', () => { isSliding = false; });
        window.addEventListener('mousemove', (e) => {
            if (isSliding) slide(e.clientX);
        });

        // Touch events for mobile
        sliderContainer.addEventListener('touchstart', (e) => { isSliding = true; slide(e.touches[0].clientX); });
        window.addEventListener('touchend', () => { isSliding = false; });
        window.addEventListener('touchmove', (e) => {
            if (isSliding) slide(e.touches[0].clientX);
        });
    }
});
