// script.js - Version responsive complète
document.addEventListener('DOMContentLoaded', function() {
    
    // Détection de la taille de l'écran
    let isMobile = window.innerWidth < 768;
    let lastScrollTop = 0;
    let scrollTimer;
    
    // Mise à jour de l'état mobile/desktop
    function updateDeviceState() {
        isMobile = window.innerWidth < 768;
    }
    
    // Navigation scroll effect avec throttling
    const navbar = document.querySelector('.navbar');
    let scrollTimeout;
    
    function handleScroll() {
        if (scrollTimeout) {
            window.cancelAnimationFrame(scrollTimeout);
        }
        
        scrollTimeout = window.requestAnimationFrame(function() {
            const currentScroll = window.pageYOffset || document.documentElement.scrollTop;
            
            // Effet de scroll sur la navbar
            if (currentScroll > 100) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
            
            // Gestion du scroll vers le bas/le haut pour la navbar (mobile uniquement)
            if (isMobile) {
                if (currentScroll > lastScrollTop && currentScroll > 100) {
                    // Scroll vers le bas - cacher la navbar
                    navbar.style.transform = 'translateY(-100%)';
                } else {
                    // Scroll vers le haut - montrer la navbar
                    navbar.style.transform = 'translateY(0)';
                }
                lastScrollTop = currentScroll <= 0 ? 0 : currentScroll;
            } else {
                navbar.style.transform = 'translateY(0)';
            }
            
            // Back to top button
            const backToTopButton = document.querySelector('.back-to-top');
            if (currentScroll > 300) {
                backToTopButton.classList.add('active');
            } else {
                backToTopButton.classList.remove('active');
            }
            
            // Update active navigation
            updateActiveNav();
        });
    }
    
    // Throttle pour les événements de scroll
    function throttle(func, wait) {
        let timeout = null;
        return function() {
            const context = this, args = arguments;
            if (!timeout) {
                timeout = setTimeout(() => {
                    func.apply(context, args);
                    timeout = null;
                }, wait);
            }
        };
    }
    
    // Active navigation link on scroll
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    
    function updateActiveNav() {
        let current = '';
        const scrollPosition = window.pageYOffset;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            const sectionId = section.getAttribute('id');
            
            // Ajustement pour mobile
            const offset = isMobile ? 120 : 100;
            
            if (scrollPosition >= (sectionTop - offset)) {
                current = sectionId;
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            const href = link.getAttribute('href');
            if (href === `#${current}`) {
                link.classList.add('active');
            }
        });
    }
    
    // Back to top button
    const backToTopButton = document.querySelector('.back-to-top');
    
    backToTopButton.addEventListener('click', function(e) {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
        
        // Réinitialiser l'état actif des liens de navigation
        navLinks.forEach(link => {
            link.classList.remove('active');
        });
        document.querySelector('.nav-link[href="#home"]').classList.add('active');
    });
    
    // Animate skill bars when in view
    const skillBars = document.querySelectorAll('.skill-progress');
    let skillsAnimated = false;
    
    function animateSkillBars() {
        if (skillsAnimated) return;
        
        skillBars.forEach(bar => {
            const width = bar.getAttribute('data-width');
            bar.style.width = width + '%';
        });
        
        skillsAnimated = true;
    }
    
    // Intersection Observer pour les barres de compétences avec options responsive
    const skillsSection = document.getElementById('skills');
    
    if (skillsSection) {
        const observerOptions = {
            threshold: isMobile ? 0.1 : 0.3,
            rootMargin: '0px 0px -100px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !skillsAnimated) {
                    animateSkillBars();
                    observer.unobserve(skillsSection);
                }
            });
        }, observerOptions);
        
        observer.observe(skillsSection);
    }
    
    // Smooth scrolling pour les liens de navigation avec offset responsive
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                
                // Calculer l'offset en fonction du device
                const offset = isMobile ? 80 : 100;
                const targetPosition = targetElement.offsetTop - offset;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Fermer le menu mobile s'il est ouvert
                const navbarCollapse = document.querySelector('.navbar-collapse');
                if (navbarCollapse && navbarCollapse.classList.contains('show')) {
                    const navbarToggler = document.querySelector('.navbar-toggler');
                    if (navbarToggler) {
                        navbarToggler.click();
                    }
                }
                
                // Mettre à jour le lien actif
                navLinks.forEach(link => link.classList.remove('active'));
                this.classList.add('active');
            }
        });
    });
    
    // Navbar toggle animation
    const navbarToggler = document.querySelector('.navbar-toggler');
    if (navbarToggler) {
        navbarToggler.addEventListener('click', function() {
            this.classList.toggle('active');
            document.body.classList.toggle('menu-open');
        });
        
        // Fermer le menu en cliquant à l'extérieur
        document.addEventListener('click', function(e) {
            if (!navbarToggler.contains(e.target) && 
                !document.querySelector('.navbar-collapse').contains(e.target)) {
                const navbarCollapse = document.querySelector('.navbar-collapse');
                if (navbarCollapse && navbarCollapse.classList.contains('show')) {
                    navbarToggler.click();
                }
            }
        });
    }
    
    // Project cards hover effect enhancement (desktop seulement)
    const projectCards = document.querySelectorAll('.project-card');
    
    function initProjectCardsHover() {
        if (!isMobile) {
            projectCards.forEach(card => {
                card.addEventListener('mouseenter', function() {
                    this.style.zIndex = '10';
                });
                
                card.addEventListener('mouseleave', function() {
                    this.style.zIndex = '1';
                });
            });
        }
    }
    
    // Parallax effect pour le background hero (desktop seulement)
    const heroSection = document.querySelector('.hero-section');
    let parallaxEnabled = !isMobile;
    
    if (heroSection && parallaxEnabled) {
        window.addEventListener('scroll', function() {
            if (!isMobile) {
                const scrolled = window.pageYOffset;
                const rate = scrolled * -0.5;
                heroSection.style.backgroundPosition = `center ${rate}px`;
            }
        });
    }
    
    // Gestionnaire de redimensionnement
    function handleResize() {
        updateDeviceState();
        
        // Désactiver/activer le parallaxe
        parallaxEnabled = !isMobile;
        
        // Réinitialiser les effets de hover sur les cartes
        initProjectCardsHover();
        
        // Mettre à jour AOS pour mobile
        if (typeof AOS !== 'undefined') {
            AOS.refresh();
        }
        
        // Réinitialiser l'animation des compétences si besoin
        if (!isMobile && !skillsAnimated) {
            const skillsSection = document.getElementById('skills');
            if (skillsSection) {
                const rect = skillsSection.getBoundingClientRect();
                if (rect.top < window.innerHeight && rect.bottom > 0) {
                    animateSkillBars();
                }
            }
        }
    }
    
    // Touch gestures pour mobile
    if ('ontouchstart' in window) {
        let touchStartY = 0;
        let touchEndY = 0;
        
        document.addEventListener('touchstart', function(e) {
            touchStartY = e.changedTouches[0].screenY;
        }, { passive: true });
        
        document.addEventListener('touchend', function(e) {
            touchEndY = e.changedTouches[0].screenY;
            handleTouchGesture();
        }, { passive: true });
        
        function handleTouchGesture() {
            // Simple gestion des gestes tactiles si nécessaire
        }
    }
    
    // Lazy loading pour les images (si ajoutées plus tard)
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    imageObserver.unobserve(img);
                }
            });
        });
        
        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }
    
    // Initialize animations
    setTimeout(function() {
        document.body.classList.add('loaded');
    }, 300);
    
    // Update active nav on load
    updateActiveNav();
    
    // Add current year to copyright
    const yearElement = document.getElementById('current-year');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
    
    // Initialiser les cartes de projet
    initProjectCardsHover();
    
    // Événements
    window.addEventListener('scroll', throttle(handleScroll, 100));
    window.addEventListener('resize', throttle(handleResize, 200));
    window.addEventListener('orientationchange', function() {
        setTimeout(handleResize, 100);
    });
    
    // Initialisation
    updateDeviceState();
    handleResize();
    
    // Prévenir les comportements par défaut pour les liens
    document.querySelectorAll('a[href="#"]').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
        });
    });
    
    // Améliorer l'accessibilité du clavier
    document.addEventListener('keydown', function(e) {
        // Fermer le menu avec Escape
        if (e.key === 'Escape') {
            const navbarCollapse = document.querySelector('.navbar-collapse.show');
            if (navbarCollapse) {
                document.querySelector('.navbar-toggler').click();
            }
        }
        
        // Navigation au clavier dans les projets
        if (e.key === 'Tab' && document.activeElement.classList.contains('project-card')) {
            const projectCards = document.querySelectorAll('.project-card');
            const currentIndex = Array.from(projectCards).indexOf(document.activeElement);
            
            if (currentIndex !== -1) {
                setTimeout(() => {
                    projectCards[currentIndex].scrollIntoView({
                        behavior: 'smooth',
                        block: 'nearest'
                    });
                }, 100);
            }
        }
    });
    
    // Optimiser les performances sur mobile
    if (isMobile) {
        // Réduire les animations sur mobile
        document.querySelectorAll('[data-aos]').forEach(el => {
            el.setAttribute('data-aos', 'fade-up');
        });
        
        // Désactiver certaines animations gourmandes
        const style = document.createElement('style');
        style.textContent = `
            @media (max-width: 767px) {
                .skill-progress {
                    transition-duration: 0.5s !important;
                }
                .project-card:hover {
                    transform: none !important;
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    // Logger pour le débogage (à supprimer en production)
    console.log('Portfolio chargé avec succès - Version responsive');
});