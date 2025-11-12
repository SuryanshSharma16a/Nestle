document.addEventListener('DOMContentLoaded', () => {
    const heroSlidesData = [
        { 
            headline: "AskNestlé", 
            subheadline: "Answer All Queries Releated to Child Nutrition", 
            link: '#', 
            imageUrl: 'image/1.jpg.webp' 
        },
        { 
            headline: "Gerber", 
            subheadline: "Anything for little ones", 
            link: '#', 
            imageUrl: 'image/2.png.webp' 
        },
        { 
            headline: "Milo", 
            subheadline: "Share the Goodness of Milo", 
            link: '#', 
            imageUrl: 'image/3.jpg.webp' 
        },
        { 
            headline: "Nestlé Nangrow", 
            subheadline: "All nutitious drink for growing children", 
            link: '#', 
            imageUrl: 'image/4.jpg.webp' 
        },
        { 
            headline: "Maggi", 
            subheadline: "Delicious, Simple & Nutritionally Balanced Recipes", 
            link: '#', 
            imageUrl: 'image/5.jpg.webp' 
        },
        { 
            headline: "É by Nescafé", 
            subheadline: "Supporting the farmers and families behind our ingredients.", 
            link: '#', 
            imageUrl: 'image/6.jpg.webp' 
        },
    ];

    const header = document.querySelector('.main-header');
    const body = document.body;
    const themeToggle = document.getElementById('theme-toggle');
    const heroCarousel = document.getElementById('hero-carousel');

    // hero logic
    let currentHeroIndex = 0;
    let heroAutoPlayInterval;
    const heroAutoPlayDelay = 8000;
    let heroCanNavigate = true;
    const heroNavDelay = 800;

    function buildHeroCarousel() {
        if (!heroCarousel) return;
        const heroSlidesContainer = heroCarousel.querySelector('.hero-slides-container');
        const heroDotsContainer = heroCarousel.querySelector('.hero-dots');

        heroSlidesData.forEach((slideData, index) => {
            const slide = document.createElement('div');
            slide.className = 'hero-slide';
            slide.style.backgroundImage = `url(${slideData.imageUrl})`;
            heroSlidesContainer.appendChild(slide);

            const dot = document.createElement('div');
            dot.className = 'hero-dot';
            dot.addEventListener('click', () => {
                goToHeroSlide(index);
                resetHeroAutoPlay();
            });
            heroDotsContainer.appendChild(dot);
        });
    }

    function goToHeroSlide(index) {
        if (!heroCarousel) return;
        currentHeroIndex = index;

        const heroHeadline = document.getElementById('hero-headline');
        const heroSubheadline = document.getElementById('hero-subheadline');

        heroHeadline.style.opacity = 0;
        heroHeadline.style.transform = 'translateY(10px)';
        heroSubheadline.style.opacity = 0;
        heroSubheadline.style.transform = 'translateY(10px)';

        heroCarousel.querySelectorAll('.hero-slide').forEach((slide, i) => slide.classList.toggle('active', i === index));
        heroCarousel.querySelectorAll('.hero-dot').forEach((dot, i) => dot.classList.toggle('active', i === index));

        setTimeout(() => {
            heroHeadline.textContent = heroSlidesData[index].headline;
            heroSubheadline.textContent = heroSlidesData[index].subheadline;
            heroHeadline.style.opacity = 1;
            heroHeadline.style.transform = 'translateY(0)';
            heroSubheadline.style.opacity = 1;
            heroSubheadline.style.transform = 'translateY(0)';
        }, 600);
    }

    function nextHeroSlide() { 
        goToHeroSlide((currentHeroIndex + 1) % heroSlidesData.length); 
    }
    function prevHeroSlide() { 
        goToHeroSlide((currentHeroIndex - 1 + heroSlidesData.length) % heroSlidesData.length); 
    }
    function startHeroAutoPlay() { 
        stopHeroAutoPlay(); heroAutoPlayInterval = setInterval(nextHeroSlide, heroAutoPlayDelay); 
    }
    function stopHeroAutoPlay() { 
        clearInterval(heroAutoPlayInterval); 
    }
    function resetHeroAutoPlay() { 
        stopHeroAutoPlay(); startHeroAutoPlay(); 
    }

    // acroll ani
    function setupOneTimeAnimationObserver() {
        const elementsToAnimate = document.querySelectorAll('.anim-on-scroll');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                entry.target.classList.toggle('is-visible', entry.isIntersecting);
            });
        }, { threshold: 0.1 });
        elementsToAnimate.forEach(el => observer.observe(el));
    }

    function setupEnterExitObserver() {
        const sections = document.querySelectorAll('.scroll-fade-section');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                entry.target.classList.toggle('is-visible', entry.isIntersecting);
            });
        }, { rootMargin: '0px 0px -10% 0px', threshold: 0.1 });
        sections.forEach(section => observer.observe(section));
    }

    // interactive carousel
    function setupInteractiveCarousel() {
        const container = document.querySelector('.flat-carousel-container');
        if (!container) return;

        const track = container.querySelector('.carousel-track');
        const brandImages = [
            'image/Nescafe.webp', 'image/kitkat.jpg', 'image/kitty.jpeg', 'image/Häagen-Dazs.jpeg', 'image/perrier.jpg',
            'image/DiGiorno.jpeg', 'image/1.jpg.webp', 'image/2.png.webp', 'image/3.jpg.webp', 'image/4.jpg.webp',
            'image/5.jpg.webp', 'image/6.jpg.webp', 'image/logo1.png', 'image/logo2.png', 'image/milo-logo.png'
        ];

        brandImages.forEach(src => {
            const item = document.createElement('div');
            item.className = 'carousel-item';
            const img = document.createElement('img');
            img.src = src;
            item.appendChild(img);
            track.appendChild(item);
        });

        const items = Array.from(track.children);
        if (items.length === 0) return;

        const itemWidth = items[0].offsetWidth + 40;
        const trackWidth = itemWidth * items.length;
        let currentX = 0, targetX = 0;
        const dampFactor = 0.09;

        function updateCarousel() {
            currentX += (targetX - currentX) * dampFactor;
            track.style.transform = `translateX(${-trackWidth / 2 + currentX}px)`;
            const centerX = window.innerWidth / 2;

            items.forEach(item => {
                const itemRect = item.getBoundingClientRect();
                const itemCenter = itemRect.left + itemRect.width / 2;
                const distance = Math.abs(centerX - itemCenter);
                const scale = Math.max(1 - (distance / centerX) * 0.7, 0.4);
                const opacity = Math.max(1 - (distance / centerX) * 1.5, 0.3);
                item.style.transform = `scale(${scale})`;
                item.style.opacity = opacity;
                if (distance < item.offsetWidth / 2) item.classList.add('is-active');
                else item.classList.remove('is-active');
            });

            requestAnimationFrame(updateCarousel);
        }

        container.addEventListener('mousemove', (e) => {
            const containerRect = container.getBoundingClientRect();
            const mouseX = (e.clientX - containerRect.left) / containerRect.width - 0.5;
            targetX = mouseX * -1500;
        });

        updateCarousel();
    }

    // event listener
    function setupEventListeners() {
        window.addEventListener('scroll', () => {
            header.classList.toggle('scrolled', window.scrollY > 50);
        });

        if (themeToggle) {
            themeToggle.addEventListener('click', () => {
                body.classList.toggle('light-mode');
                localStorage.setItem('theme', body.classList.contains('light-mode') ? 'light' : 'dark');
            });
        }

        if (heroCarousel) {
            heroCarousel.addEventListener('mouseenter', stopHeroAutoPlay);
            heroCarousel.addEventListener('mouseleave', startHeroAutoPlay);
            heroCarousel.addEventListener('mousemove', (event) => {
                if (!heroCanNavigate) return;
                const rect = heroCarousel.getBoundingClientRect();
                const mouseX = event.clientX - rect.left;

                if (mouseX < rect.width * 0.2) {
                    prevHeroSlide();
                    heroCanNavigate = false;
                    setTimeout(() => { heroCanNavigate = true; }, heroNavDelay);
                } else if (mouseX > rect.width * 0.8) {
                    nextHeroSlide();
                    heroCanNavigate = false;
                    setTimeout(() => { heroCanNavigate = true; }, heroNavDelay);
                }
            });
        }
    }

    function init() {
        buildHeroCarousel();
        if (heroCarousel) {
            goToHeroSlide(0);
            startHeroAutoPlay();
        }
        setupEventListeners();
        setupOneTimeAnimationObserver();
        setupEnterExitObserver();
        setupInteractiveCarousel();
    }

    init();
});
