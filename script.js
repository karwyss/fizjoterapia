document.addEventListener('DOMContentLoaded', function() {
    
    /* ========================================
       Header - Sticky & Mobile Menu
       ======================================== */
    const header = document.getElementById('header');
    const mobileToggle = document.getElementById('mobile-toggle');
    const nav = document.getElementById('nav');
    const navLinks = document.querySelectorAll('.nav-link');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
    
    mobileToggle.addEventListener('click', function() {
        this.classList.toggle('active');
        nav.classList.toggle('active');
    });
    
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            mobileToggle.classList.remove('active');
            nav.classList.remove('active');
        });
    });
    
    
    /* ========================================
       Hero Stats Animation
       ======================================== */
    const trustNumbers = document.querySelectorAll('.trust-number');
    let statsAnimated = false;
    
    function animateStats() {
        if (statsAnimated) return;
        
        trustNumbers.forEach(stat => {
            const text = stat.textContent;
            const hasPlus = text.includes('+');
            const hasPercent = text.includes('%');
            let target = parseInt(text.replace(/[^0-9]/g, ''));
            
            const duration = 2000;
            const increment = target / (duration / 16);
            let current = 0;
            
            const updateCount = () => {
                current += increment;
                if (current < target) {
                    let result = Math.floor(current);
                    if (hasPlus) result += '+';
                    if (hasPercent) result += '%';
                    stat.textContent = result;
                    requestAnimationFrame(updateCount);
                } else {
                    stat.textContent = text;
                }
            };
            
            updateCount();
        });
        
        statsAnimated = true;
    }
    
    const heroSection = document.querySelector('.hero');
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateStats();
            }
        });
    }, { threshold: 0.3 });
    
    if (heroSection) {
        statsObserver.observe(heroSection);
    }
    
    
    /* ========================================
       FAQ Accordion
       ======================================== */
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', function() {
            const isActive = item.classList.contains('active');
            
            faqItems.forEach(i => i.classList.remove('active'));
            
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });
    
    
    /* ========================================
       Contact Form Validation
       ======================================== */
    const contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const parentName = document.getElementById('parentName');
            const email = document.getElementById('email');
            const phone = document.getElementById('phone');
            
            let isValid = true;
            let firstError = null;
            
            if (!parentName.value.trim()) {
                parentName.style.borderColor = '#ef4444';
                isValid = false;
                if (!firstError) firstError = parentName;
            } else {
                parentName.style.borderColor = 'transparent';
            }
            
            if (!email.value.trim() || !isValidEmail(email.value)) {
                email.style.borderColor = '#ef4444';
                isValid = false;
                if (!firstError) firstError = email;
            } else {
                email.style.borderColor = 'transparent';
            }
            
            if (!phone.value.trim()) {
                phone.style.borderColor = '#ef4444';
                isValid = false;
                if (!firstError) firstError = phone;
            } else {
                phone.style.borderColor = 'transparent';
            }
            
            if (isValid) {
                alert('Dziękujemy za wiadomość! Skontaktujemy się z Tobą wkrótce, aby ustalić termin wizyty.');
                contactForm.reset();
            } else {
                firstError.focus();
            }
        });
        
        contactForm.querySelectorAll('input, textarea').forEach(input => {
            input.addEventListener('input', function() {
                this.style.borderColor = 'transparent';
            });
        });
    }
    
    function isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }
    
    
    /* ========================================
       Scroll Animations
       ======================================== */
    const animateOnScroll = document.querySelectorAll('.method-card, .problem-card, .pricing-card, .step');
    
    const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 80);
                scrollObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    
    animateOnScroll.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.5s ease';
        scrollObserver.observe(el);
    });
    
    
    /* ========================================
       Smooth Scroll
       ======================================== */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href !== '#header') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    const headerHeight = header ? header.offsetHeight : 80;
                    const targetPosition = target.offsetTop - headerHeight;
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
});
