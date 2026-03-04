// Fonctionnalités JavaScript améliorées pour le responsive
        
        // Back to top button
        const backToTop = document.getElementById('backToTop');
        
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 300) {
                backToTop.classList.add('visible');
            } else {
                backToTop.classList.remove('visible');
            }
        });
        
        backToTop.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
        
        // Animation on scroll avec Intersection Observer (plus performant)
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, observerOptions);
        
        // Observer les éléments avec animation
        document.querySelectorAll('.fade-in').forEach(element => {
            element.style.opacity = '0';
            element.style.transform = 'translateY(30px)';
            element.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
            observer.observe(element);
        });
        
        // Smooth scrolling pour tous les liens d'ancrage
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                
                const targetId = this.getAttribute('href');
                if(targetId === '#') return;
                
                const targetElement = document.querySelector(targetId);
                if(targetElement) {
                    // Fermer le menu mobile si ouvert
                    const navbarCollapse = document.getElementById('navbarNav');
                    if(navbarCollapse.classList.contains('show')) {
                        navbarCollapse.classList.remove('show');
                    }
                    
                    window.scrollTo({
                        top: targetElement.offsetTop - 70,
                        behavior: 'smooth'
                    });
                }
            });
        });
        
        // Gestion des images lazy loading
        document.addEventListener('DOMContentLoaded', function() {
            const images = document.querySelectorAll('img');
            
            const imageObserver = new IntersectionObserver(function(entries) {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.src = img.dataset.src;
                        img.classList.add('loaded');
                        imageObserver.unobserve(img);
                    }
                });
            });
            
            images.forEach(img => {
                if(img.dataset.src) {
                    imageObserver.observe(img);
                }
            });
        });
        
        // Amélioration tactile pour mobile
        if ('ontouchstart' in window) {
            document.documentElement.classList.add('touch-device');
            
            // Améliorer les interactions tactiles
            document.querySelectorAll('.skill-card, .medal-card, .value-card').forEach(card => {
                card.addEventListener('touchstart', function() {
                    this.style.transform = 'scale(0.98)';
                });
                
                card.addEventListener('touchend', function() {
                    this.style.transform = '';
                });
            });
        }
        
        // Gestion du redimensionnement
        let resizeTimer;
        window.addEventListener('resize', function() {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(function() {
                // Réinitialiser certaines animations si nécessaire
                document.querySelectorAll('.timeline-item').forEach(item => {
                    if (window.innerWidth < 992) {
                        item.style.left = '0';
                    }
                });
            }, 250);
        });
        
        // Initialisation
        document.addEventListener('DOMContentLoaded', function() {
            // Détection de la taille d'écran pour ajustements
            if (window.innerWidth < 768) {
                document.body.classList.add('mobile-view');
            }
            
            // Initialiser le thème si sauvegardé
            const savedTheme = localStorage.getItem('theme');
            if (savedTheme) {
                document.documentElement.setAttribute('data-bs-theme', savedTheme);
            }
        });


    // Ajouter après votre script existant
document.addEventListener('DOMContentLoaded', function() {
    const sportCarousel = document.getElementById('sportCarousel');
    if (sportCarousel) {
        const carousel = new bootstrap.Carousel(sportCarousel, {
            interval: 5000, // Change toutes les 5 secondes
            wrap: true,
            touch: true
        });
        
        // Gestion des miniatures
        const thumbnails = document.querySelectorAll('.thumbnail-img');
        thumbnails.forEach((thumb, index) => {
            thumb.addEventListener('click', function() {
                carousel.to(index);
                // Mettre à jour l'état actif
                thumbnails.forEach(t => t.classList.remove('active'));
                this.classList.add('active');
            });
        });
        
        // Mettre à jour les miniatures quand le carousel change
        sportCarousel.addEventListener('slid.bs.carousel', function(event) {
            const activeIndex = event.to;
            thumbnails.forEach((thumb, index) => {
                thumb.classList.toggle('active', index === activeIndex);
            });
        });
        
        // Auto-play controls
        let autoPlay = true;
        const autoPlayBtn = document.createElement('button');
        autoPlayBtn.className = 'auto-play-btn';
        autoPlayBtn.innerHTML = '<i class="bi bi-pause-fill me-1"></i>Pause';
        
        autoPlayBtn.addEventListener('click', function() {
            autoPlay = !autoPlay;
            if (autoPlay) {
                carousel.cycle();
                this.innerHTML = '<i class="bi bi-pause-fill me-1"></i>Pause';
            } else {
                carousel.pause();
                this.innerHTML = '<i class="bi bi-play-fill me-1"></i>Play';
            }
        });
        
        // Ajouter le bouton de contrôle
        const carouselContainer = document.querySelector('.sport-carousel-container');
        if (carouselContainer) {
            const controlsDiv = document.createElement('div');
            controlsDiv.className = 'carousel-auto-controls';
            controlsDiv.appendChild(autoPlayBtn);
            carouselContainer.appendChild(controlsDiv);
        }
        
        // Compteur de slides
        const slideCount = document.querySelectorAll('.carousel-item').length;
        const counterDiv = document.createElement('div');
        counterDiv.className = 'carousel-counter';
        counterDiv.innerHTML = `1/${slideCount}`;
        
        sportCarousel.addEventListener('slid.bs.carousel', function(event) {
            counterDiv.innerHTML = `${event.to + 1}/${slideCount}`;
        });
        
        // Ajouter le compteur
        const firstSlide = document.querySelector('.carousel-inner');
        if (firstSlide) {
            firstSlide.parentNode.insertBefore(counterDiv, firstSlide);
        }
    }
});