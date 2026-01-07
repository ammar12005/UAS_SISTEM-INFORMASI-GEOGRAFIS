// ============================================
// BERANDA PAGE - ANIMATIONS & INTERACTIONS
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    
    // Smooth Scroll for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Animate Numbers on Scroll
    const animateNumbers = () => {
        const statNumbers = document.querySelectorAll('.stat-number');
        
        statNumbers.forEach(stat => {
            const target = parseInt(stat.textContent.replace(/,/g, ''));
            const duration = 2000; // 2 seconds
            const steps = 60;
            const increment = target / steps;
            let current = 0;
            
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const timer = setInterval(() => {
                            current += increment;
                            if (current >= target) {
                                stat.textContent = target.toLocaleString();
                                clearInterval(timer);
                            } else {
                                stat.textContent = Math.floor(current).toLocaleString();
                            }
                        }, duration / steps);
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.5 });
            
            observer.observe(stat);
        });
    };

    animateNumbers();

    // Simple AOS (Animate On Scroll) Alternative
    const observeElements = () => {
        const elements = document.querySelectorAll('[data-aos]');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const delay = entry.target.dataset.aosDelay || 0;
                    setTimeout(() => {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }, delay);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });

        elements.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'all 0.6s ease';
            observer.observe(el);
        });
    };

    observeElements();

    // Parallax Effect for Hero Section
    const hero = document.getElementById('hero');
    if (hero) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const parallaxSpeed = 0.5;
            hero.style.transform = `translateY(${scrolled * parallaxSpeed}px)`;
        });
    }

    // Hide Scroll Indicator on Scroll
    const scrollIndicator = document.querySelector('.scroll-indicator');
    if (scrollIndicator) {
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 100) {
                scrollIndicator.style.opacity = '0';
            } else {
                scrollIndicator.style.opacity = '0.8';
            }
        });
    }

    // Add Active State to Nav Links
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-links a').forEach(link => {
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        }
    });

    // Stat Cards Hover Effect
    const statCards = document.querySelectorAll('.stat-card');
    statCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(-10px)';
        });
    });

    // Feature Cards Click Animation
    const featureCards = document.querySelectorAll('.feature-card');
    featureCards.forEach(card => {
        card.addEventListener('click', function(e) {
            if (!e.target.classList.contains('feature-link')) {
                const link = this.querySelector('.feature-link');
                if (link) {
                    window.location.href = link.getAttribute('href');
                }
            }
        });
    });

    // Chart Bars Animation
    const chartBars = document.querySelectorAll('.chart-bar');
    const observeCharts = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bar = entry.target;
                const originalHeight = bar.style.height;
                bar.style.height = '0%';
                setTimeout(() => {
                    bar.style.transition = 'height 1s ease';
                    bar.style.height = originalHeight;
                }, 200);
                observeCharts.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });

    chartBars.forEach(bar => {
        observeCharts.observe(bar);
    });

    // Add Loading Animation to Buttons
    const buttons = document.querySelectorAll('.btn-primary, .btn-secondary, .btn-cta-primary, .btn-cta-secondary');
    buttons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            // Skip if it's an anchor link
            if (this.getAttribute('href').startsWith('#')) return;
            
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
        });
    });

    // Add Ripple Effect to Cards
    function createRipple(event) {
        const card = event.currentTarget;
        const ripple = document.createElement('span');
        const diameter = Math.max(card.clientWidth, card.clientHeight);
        const radius = diameter / 2;

        ripple.style.width = ripple.style.height = `${diameter}px`;
        ripple.style.left = `${event.clientX - card.offsetLeft - radius}px`;
        ripple.style.top = `${event.clientY - card.offsetTop - radius}px`;
        ripple.classList.add('ripple');

        const rippleEffect = card.getElementsByClassName('ripple')[0];
        if (rippleEffect) {
            rippleEffect.remove();
        }

        card.appendChild(ripple);
    }

    // Add ripple CSS dynamically
    const style = document.createElement('style');
    style.textContent = `
        .ripple {
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.3);
            transform: scale(0);
            animation: ripple-animation 0.6s ease-out;
            pointer-events: none;
        }
        @keyframes ripple-animation {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);

    statCards.forEach(card => {
        card.style.position = 'relative';
        card.style.overflow = 'hidden';
        card.addEventListener('click', createRipple);
    });

    // Lazy Load Images (if any)
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));

    // Console Welcome Message
    console.log('%c🎉 Selamat Datang di Profil Kecamatan Batang!', 
        'font-size: 20px; color: #667eea; font-weight: bold;');
    console.log('%cData PMR Kabupaten Batang 2023-2024', 
        'font-size: 14px; color: #666;');

    // Performance Monitoring (optional)
    if (window.performance) {
        const loadTime = window.performance.timing.domContentLoadedEventEnd - 
                        window.performance.timing.navigationStart;
        console.log(`⚡ Page loaded in ${loadTime}ms`);
    }
});