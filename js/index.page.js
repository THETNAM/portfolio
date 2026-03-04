 const btnGitHub = document.getElementById('btnGitHub');
        btnGitHub.addEventListener('click', function() {
            alert('Ce depot est privé, vous ne pouvez pas accéder au code source pour le moment. Contactez-moi pour plus d\'informations.');
        });
 
 // Set current year in footer
        document.getElementById('currentYear').textContent = new Date().getFullYear();
        
        // Theme toggle functionality
        const themeToggle = document.getElementById('themeToggle');
        const themeIcon = document.getElementById('themeIcon');
        const htmlElement = document.documentElement;
        
        themeToggle.addEventListener('click', () => {
            if (htmlElement.getAttribute('data-bs-theme') === 'dark') {
                htmlElement.setAttribute('data-bs-theme', 'light');
                themeIcon.className = 'bi bi-sun-fill';
            } else {
                htmlElement.setAttribute('data-bs-theme', 'dark');
                themeIcon.className = 'bi bi-moon-fill';
            }
        });
        
        // Download CV button functionality
        document.getElementById('downloadCV').addEventListener('click', function(e) {
            e.preventDefault();
            alert('Téléchargement du CV simulé. En production, ce bouton téléchargerait votre CV PDF.');
        });
        
        // Navbar scroll effect
        window.addEventListener('scroll', function() {
            const navbar = document.querySelector('.navbar');
            if (window.scrollY > 100) {
                navbar.style.backgroundColor = 'rgba(15, 23, 42, 0.98)';
                navbar.style.padding = '0.5rem 0';
            } else {
                navbar.style.backgroundColor = 'rgba(15, 23, 42, 0.95)';
                navbar.style.padding = '0.75rem 0';
            }
            
            // Back to top button visibility
            const backToTop = document.getElementById('backToTop');
            if (window.scrollY > 300) {
                backToTop.classList.add('visible');
            } else {
                backToTop.classList.remove('visible');
            }
        });
        
        // Back to top functionality
        document.getElementById('backToTop').addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
        
        // Smooth scrolling for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                
                const targetId = this.getAttribute('href');
                if(targetId === '#') return;
                
                const targetElement = document.querySelector(targetId);
                if(targetElement) {
                    // Close mobile menu if open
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
        
        // Animation on scroll with Intersection Observer (better performance)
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
        
        // Observe elements with animation
        document.querySelectorAll('.fade-in-up').forEach(element => {
            element.style.opacity = '0';
            element.style.transform = 'translateY(30px)';
            element.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
            observer.observe(element);
        });
        
        // Mobile optimizations
        if ('ontouchstart' in window) {
            // Add touch feedback for cards
            document.querySelectorAll('.pillar-card, .project-card, .skill-card').forEach(card => {
                card.addEventListener('touchstart', function() {
                    this.style.transform = 'scale(0.98)';
                });
                
                card.addEventListener('touchend', function() {
                    this.style.transform = '';
                });
            });
        }
        
        // Handle window resize
        let resizeTimer;
        window.addEventListener('resize', function() {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(function() {
                // Adjustments for mobile/desktop
                if (window.innerWidth < 768) {
                    document.body.classList.add('mobile-view');
                } else {
                    document.body.classList.remove('mobile-view');
                }
            }, 250);
        });
        
        // Initialize
        document.addEventListener('DOMContentLoaded', function() {
            // Set initial view class
            if (window.innerWidth < 768) {
                document.body.classList.add('mobile-view');
            }
        });