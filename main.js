gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

// ── 1. Hero entrance sequence ──
// All main elements start at opacity:0 in CSS — GSAP reveals them.

gsap.set('#hero-rest', { y: 14 });

const heroTL = gsap.timeline({ delay: 0.05 });

heroTL
    // ① Headline fades + rises in
    .fromTo('#hero-headline',
        { opacity: 0, y: 24, filter: 'blur(3px)' },
        {
            opacity: 1,
            y: 0,
            filter: 'blur(0px)',
            duration: 0.6,
            ease: 'power3.out'
        }
    )
    // ② Everything else simultaneously after headline lands
    .add(() => {
        gsap.to('#hero-rest', {
            opacity: 1,
            y: 0,
            duration: 0.5,
            ease: 'power3.out'
        });
        gsap.fromTo('#site-header',
            { opacity: 0, y: -16 },
            { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' }
        );
        gsap.to('#site-main-content', {
            opacity: 1,
            duration: 0.5,
            ease: 'power2.out'
        });
    }, '-=0.1');


// ── 2. ScrollTrigger reveal animations ──
function revealOnScroll(selector, vars) {
    document.querySelectorAll(selector).forEach((el, i) => {
        gsap.to(el, {
            ...vars,
            opacity: 1,
            scrollTrigger: {
                trigger: el,
                start: 'top 88%',
                toggleActions: 'play none none none'
            },
            delay: i * 0.05
        });
    });
}

revealOnScroll('.reveal-up', {
    y: 0,
    duration: 0.45,
    ease: 'power3.out'
});

revealOnScroll('.reveal-left', {
    x: 0,
    duration: 0.5,
    ease: 'power3.out'
});

revealOnScroll('.reveal-right', {
    x: 0,
    duration: 0.5,
    ease: 'power3.out'
});


// ── 3. Navbar scroll behaviour ──
const header = document.getElementById('site-header');
let lastScrollY = window.scrollY;

window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;

    if (scrollY > 60) {
        header.querySelector('.nav-inner').style.boxShadow = '0 12px 40px rgba(10,25,47,0.14)';
        header.querySelector('.nav-inner').style.background = 'rgba(255,255,255,0.92)';
    } else {
        header.querySelector('.nav-inner').style.boxShadow = '0 8px 32px rgba(10,25,47,0.08), 0 1px 2px rgba(10,25,47,0.04)';
        header.querySelector('.nav-inner').style.background = 'rgba(255,255,255,0.78)';
    }

    lastScrollY = scrollY;
}, { passive: true });




// ── 5. SOLUTIONS v2 animations ──

ScrollTrigger.create({
    trigger: '#sol2-intro',
    start: 'top 82%',
    onEnter: () => {
        gsap.to(['#sol2-h1', '#sol2-h2'], {
            y: 0,
            duration: 0.65,
            ease: 'power4.out',
            stagger: 0.08
        });
        gsap.to('#sol2-sub', {
            opacity: 1,
            y: 0,
            duration: 0.55,
            ease: 'power3.out',
            delay: 0.12
        });
    }
});

document.querySelectorAll('.sol2-row').forEach((row) => {
    const tag  = row.querySelector('.sol2-tag');
    const head = row.querySelector('.sol2-row-h');
    const body = row.querySelector('.sol2-row-body');
    const met  = row.querySelector('.sol2-metric');

    ScrollTrigger.create({
        trigger: row,
        start: 'top 84%',
        onEnter() {
            const tl = gsap.timeline();
            if (tag)  tl.to(tag,  { opacity: 1, x: 0, duration: 0.35, ease: 'power3.out' }, 0);
            if (head) tl.to(head, { y: 0,        duration: 0.5,  ease: 'power4.out' },       0.05);
            if (body) tl.to(body, { opacity: 1, y: 0, duration: 0.4,  ease: 'power3.out' }, 0.12);
            if (met)  tl.to(met,  { opacity: 1, x: 0, duration: 0.4,  ease: 'power3.out' }, 0.07);
        }
    });
});

ScrollTrigger.create({
    trigger: '.sol2-cta-strip',
    start: 'top 88%',
    onEnter() {
        gsap.to(['#sol2-cta-copy', '#sol2-cta-btn'], {
            opacity: 1,
            y: 0,
            duration: 0.45,
            ease: 'power3.out',
            stagger: 0.08
        });
    }
});


// ── 6. Features grid ──
const featGridCards = gsap.utils.toArray('.feat-card-hc');

if (featGridCards.length > 0) {
    gsap.from('.feat-header-ctr', {
        autoAlpha: 0,
        y: 30,
        duration: 0.55,
        ease: 'power3.out',
        scrollTrigger: {
            trigger: '.feat-outer',
            start: 'top 85%',
            toggleActions: 'play none none none'
        }
    });

    gsap.from(featGridCards, {
        autoAlpha: 0,
        y: 40,
        duration: 0.55,
        ease: 'power4.out',
        stagger: 0.08,
        scrollTrigger: {
            trigger: '.feat-grid',
            start: 'top 80%',
            toggleActions: 'play none none none'
        }
    });

    featGridCards.forEach(card => {
        card.addEventListener('mousemove', e => {
            const rect = card.getBoundingClientRect();
            card.style.setProperty('--x', `${e.clientX - rect.left}px`);
            card.style.setProperty('--y', `${e.clientY - rect.top}px`);
        });
        card.addEventListener('mouseenter', () => {
            gsap.to(card, { y: -10, boxShadow: '0 30px 60px -12px rgba(0,0,0,0.6)', duration: 0.4, ease: 'power2.out', overwrite: 'auto' });
        });
        card.addEventListener('mouseleave', () => {
            gsap.to(card, { y: 0, boxShadow: 'none', duration: 0.6, ease: 'power3.out', overwrite: 'auto' });
        });
    });
}


// ── 7. Video play button handler ──
const videoOverlay = document.getElementById('video-overlay');
const demoVideo = document.getElementById('demo-video');
if (videoOverlay && demoVideo) {
    videoOverlay.addEventListener('click', () => {
        demoVideo.play();
        gsap.to(videoOverlay, {
            opacity: 0,
            duration: 0.4,
            ease: 'power2.out',
            onComplete: () => { videoOverlay.style.display = 'none'; }
        });
    });
}

// ── 8. Marquee parallax (solutions band only) ──
gsap.to('.sol2-band-inner', {
    xPercent: -20,
    ease: 'none',
    scrollTrigger: {
        trigger: '.sol2-band',
        start: 'top bottom',
        end: 'bottom top',
        scrub: 2
    }
});


// Smooth scroll function with enhanced animations
function scrollToSection(sectionId) {
    const target = document.getElementById(sectionId);
    if (target) {
        // Add entrance animation to the target section
        gsap.fromTo(target, {
            opacity: 0.5,
            y: 15
        }, {
            opacity: 1,
            y: 0,
            duration: 0.35,
            ease: 'power2.out'
        });
        
        // Smooth scroll to the section
        gsap.to(window, {
            duration: 0.7,
            scrollTo: {
                y: target,
                offsetY: 80
            },
            ease: 'power2.inOut'
        });
    }
}

// Add smooth scroll behavior for all anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        scrollToSection(targetId);
    });
});


// ── 9. Contact form → Google Sheets lead capture ──
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();

        const btn = document.getElementById('submit-btn');
        const originalText = btn.textContent;
        btn.textContent = 'Sending...';
        btn.disabled = true;

        const data = {
            firstName: document.getElementById('firstName').value,
            lastName: document.getElementById('lastName').value,
            email: document.getElementById('email').value,
            message: document.getElementById('message').value
        };

        fetch('https://script.google.com/macros/s/AKfycbxMT52xzcIh8uQ5GXpxkIAGpi7XtAeknXR-us7PVjkXTr65NdLXGl0vPpuM00Pu8tbkRA/exec', {
            method: 'POST',
            body: JSON.stringify(data)
        })
        .then(() => {
            btn.textContent = 'Sent ✓';
            btn.classList.remove('bg-primary');
            btn.style.background = '#16a34a';
            contactForm.reset();
            setTimeout(() => {
                btn.textContent = originalText;
                btn.disabled = false;
                btn.style.background = '';
            }, 3000);
        })
        .catch(() => {
            btn.textContent = 'Error — Try again';
            btn.disabled = false;
            setTimeout(() => { btn.textContent = originalText; }, 3000);
        });
    });
}

// ── 10. Reduce motion accessibility ──
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
if (prefersReducedMotion.matches) {
    gsap.globalTimeline.timeScale(0.5);
}

// ── 11. Mobile menu toggle ──
function toggleMobileMenu() {
    const nav = document.getElementById('mobile-nav');
    const btn = document.getElementById('mobile-menu-btn');
    const icon = btn.querySelector('.material-symbols-outlined');
    if (nav.classList.contains('mobile-nav-open')) {
        closeMobileMenu();
    } else {
        nav.classList.add('mobile-nav-open');
        icon.textContent = 'close';
        icon.setAttribute('data-icon', 'close');
        gsap.fromTo(nav, { opacity: 0, y: -10 }, { opacity: 1, y: 0, duration: 0.3, ease: 'power2.out' });
    }
}

function closeMobileMenu() {
    const nav = document.getElementById('mobile-nav');
    const btn = document.getElementById('mobile-menu-btn');
    const icon = btn.querySelector('.material-symbols-outlined');
    gsap.to(nav, {
        opacity: 0, y: -10, duration: 0.2, ease: 'power2.in',
        onComplete: () => {
            nav.classList.remove('mobile-nav-open');
            icon.textContent = 'menu';
            icon.setAttribute('data-icon', 'menu');
        }
    });
}
