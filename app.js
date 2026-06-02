/* ==========================================================================
   HOSPITAL ERP — GLOBAL APP CONTROLLER  (app.js)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    initLoader();
    initThemeEngine();
    initNavbar();
    initRevealAnimations();
    initTypingHero();
    initROICalculator();
    initAccordionFAQs();
    initTestimonialsCarousel();
    initRangeSliderFill();
});

/* ==========================================================================
   1. PAGE LOADER
   ========================================================================== */
function initLoader() {
    const loader = document.getElementById('page-loader');
    if (!loader) return;

    // Hide loader after assets settle
    window.addEventListener('load', () => {
        setTimeout(() => {
            loader.classList.add('hidden');
        }, 400);
    });

    // Safety fallback — always hide after 2.5 s
    setTimeout(() => {
        loader.classList.add('hidden');
    }, 2500);
}

/* ==========================================================================
   2. THEME ENGINE
   ========================================================================== */
function initThemeEngine() {
    const btn = document.getElementById('theme-toggle');
    if (!btn) return;

    const saved  = localStorage.getItem('hospital-theme');
    const system = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const init   = saved || (system ? 'dark' : 'dark');

    document.documentElement.setAttribute('data-theme', init);
    setThemeIcon(init);

    btn.addEventListener('click', () => {
        const cur  = document.documentElement.getAttribute('data-theme');
        const next = cur === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        localStorage.setItem('hospital-theme', next);
        setThemeIcon(next);
        window.dispatchEvent(new CustomEvent('themeChanged', { detail: next }));
    });
}

function setThemeIcon(theme) {
    const btn = document.getElementById('theme-toggle');
    if (!btn) return;
    btn.innerHTML = theme === 'dark'
        ? `<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2">
               <circle cx="12" cy="12" r="5"/>
               <line x1="12" y1="1" x2="12" y2="3"/>
               <line x1="12" y1="21" x2="12" y2="23"/>
               <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
               <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
               <line x1="1" y1="12" x2="3" y2="12"/>
               <line x1="21" y1="12" x2="23" y2="12"/>
               <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
               <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
           </svg>`
        : `<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2">
               <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
           </svg>`;
}

/* ==========================================================================
   3. NAVBAR — SCROLL + HAMBURGER
   ========================================================================== */
function initNavbar() {
    const navbar    = document.querySelector('.header-nav');
    const hamburger = document.getElementById('hamburger-menu');
    const navLinks  = document.getElementById('nav-links');

    if (navbar) {
        window.addEventListener('scroll', () => {
            navbar.classList.toggle('scrolled', window.scrollY > 50);
        }, { passive: true });
    }

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            const open = navLinks.classList.toggle('active');
            hamburger.classList.toggle('active', open);
            const [s1, s2, s3] = hamburger.querySelectorAll('span');
            if (open) {
                s1.style.transform = 'rotate(45deg) translate(6px, 6px)';
                s2.style.opacity   = '0';
                s3.style.transform = 'rotate(-45deg) translate(5px, -6px)';
            } else {
                s1.style.transform = s3.style.transform = 'none';
                s2.style.opacity   = '1';
            }
        });

        navLinks.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                hamburger.classList.remove('active');
                hamburger.querySelectorAll('span').forEach(s => {
                    s.style.transform = 'none'; s.style.opacity = '1';
                });
            });
        });
    }
}

/* ==========================================================================
   4. SCROLL REVEAL  (IntersectionObserver)
   ========================================================================== */
function initRevealAnimations() {
    const els = document.querySelectorAll('.reveal');
    const io  = new IntersectionObserver((entries, obs) => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                e.target.classList.add('active');
                obs.unobserve(e.target);
            }
        });
    }, { threshold: 0.10 });
    els.forEach(el => io.observe(el));
}

/* ==========================================================================
   5. HERO TYPING ANIMATION
   ========================================================================== */
function initTypingHero() {
    const el = document.getElementById('typing-text');
    if (!el) return;

    const words = [
        'NABH Ready Operations.',
        'Zero Inpatient Paperwork.',
        'Leakage-Free GST Billing.',
        'NHA Certified ABHA APIs.',
        'Modern Hospital Workflows.'
    ];

    let wIdx = 0, cIdx = 0, deleting = false, speed = 90;

    (function type() {
        const word = words[wIdx];
        el.textContent = deleting
            ? word.substring(0, --cIdx)
            : word.substring(0, ++cIdx);

        if (!deleting && cIdx === word.length) { speed = 2000; deleting = true; }
        else if (deleting && cIdx === 0)       { deleting = false; wIdx = (wIdx + 1) % words.length; speed = 500; }
        else                                   { speed = deleting ? 40 : 90; }

        setTimeout(type, speed);
    })();
}

/* ==========================================================================
   6. ROI CALCULATOR
   ========================================================================== */
function initROICalculator() {
    const bedSlider = document.getElementById('roi-beds');
    const opdSlider = document.getElementById('roi-opd');
    if (!bedSlider || !opdSlider) return;

    function update() {
        const beds = +bedSlider.value;
        const opd  = +opdSlider.value;

        document.getElementById('bed-val').textContent = beds;
        document.getElementById('opd-val').textContent = opd;

        const leakage = Math.round(beds * 365 * 620 * 0.40);
        const hours   = Math.round(((beds * 4.5) + (opd * 1.25)) * 30);
        const days    = Math.min(22, 12 + Math.floor(beds / 60));
        const total   = leakage + Math.round(hours * 125 * 12);

        animateNum(document.getElementById('metric-leakage'), leakage, 'currency');
        animateNum(document.getElementById('metric-hours'),   hours,   'number');
        animateNum(document.getElementById('metric-claims'),  days,    'suffix', ' Days');
        animateNum(document.getElementById('metric-total'),   total,   'currency');

        updateSliderFill(bedSlider);
        updateSliderFill(opdSlider);
    }

    bedSlider.addEventListener('input', update);
    opdSlider.addEventListener('input', update);
    update();
}

function animateNum(el, final, fmt = 'number', suffix = '') {
    if (!el) return;
    const start = parseFloat(el.dataset.current || 0);
    el.dataset.current = final;
    const frames = Math.round(500 / (1000 / 60));
    let f = 0;
    const t = setInterval(() => {
        f++;
        const p = f / frames;
        const eased = p * (2 - p);
        const cur = Math.round(start + (final - start) * eased);
        el.textContent = fmt === 'currency' ? '₹' + cur.toLocaleString('en-IN')
                       : fmt === 'suffix'   ? cur + suffix
                       : cur.toLocaleString('en-IN');
        if (f >= frames) {
            clearInterval(t);
            el.textContent = fmt === 'currency' ? '₹' + final.toLocaleString('en-IN')
                           : fmt === 'suffix'   ? final + suffix
                           : final.toLocaleString('en-IN');
        }
    }, 1000 / 60);
}

/* ==========================================================================
   7. RANGE SLIDER FILL (gradient track)
   ========================================================================== */
function initRangeSliderFill() {
    document.querySelectorAll('.roi-range').forEach(updateSliderFill);
}

function updateSliderFill(slider) {
    const pct = ((slider.value - slider.min) / (slider.max - slider.min)) * 100;
    slider.style.background =
        `linear-gradient(to right, var(--teal) ${pct}%, var(--border) ${pct}%)`;
}

/* ==========================================================================
   8. FAQ ACCORDION
   ========================================================================== */
function initAccordionFAQs() {
    document.querySelectorAll('.faq-item').forEach(item => {
        const header  = item.querySelector('.faq-header');
        const content = item.querySelector('.faq-content');
        header.addEventListener('click', () => {
            const isOpen = item.classList.contains('active');
            document.querySelectorAll('.faq-item').forEach(i => {
                i.classList.remove('active');
                i.querySelector('.faq-content').style.maxHeight = '0';
            });
            if (!isOpen) {
                item.classList.add('active');
                content.style.maxHeight = content.scrollHeight + 'px';
            }
        });
    });
}

/* ==========================================================================
   9. TESTIMONIALS CAROUSEL
   ========================================================================== */
function initTestimonialsCarousel() {
    const slides      = document.querySelectorAll('.carousel-slide');
    const dotsWrap    = document.getElementById('carousel-dots');
    if (!slides.length || !dotsWrap) return;

    let active = 0, timer;

    slides.forEach((_, i) => {
        const dot = document.createElement('button');
        dot.className = `carousel-dot${i === 0 ? ' active' : ''}`;
        dot.setAttribute('aria-label', `Slide ${i + 1}`);
        dot.addEventListener('click', () => { goTo(i); restart(); });
        dotsWrap.appendChild(dot);
    });

    const dots = dotsWrap.querySelectorAll('.carousel-dot');

    function goTo(idx) {
        slides[active].classList.remove('active');
        dots[active].classList.remove('active');
        active = idx;
        slides[active].classList.add('active');
        dots[active].classList.add('active');
    }

    function next() { goTo((active + 1) % slides.length); }
    function start() { timer = setInterval(next, 7000); }
    function restart() { clearInterval(timer); start(); }

    start();
}

/* ==========================================================================
   10. MODULE FILTER
   ========================================================================== */
window.filterModules = function(cat, btn) {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    document.querySelectorAll('.module-card').forEach(card => {
        const match = cat === 'all' || card.dataset.category === cat;
        if (match) {
            card.style.display = 'flex';
            requestAnimationFrame(() => { card.style.opacity = '1'; card.style.transform = 'scale(1)'; });
        } else {
            card.style.opacity = '0'; card.style.transform = 'scale(0.94)';
            setTimeout(() => { card.style.display = 'none'; }, 300);
        }
    });
};

/* ==========================================================================
   11. FORM SUBMIT HANDLER
   ========================================================================== */
window.handleFormSubmit = function(e) {
    e.preventDefault();
    const btn = e.target.querySelector('[type=submit]');
    btn.textContent = '⏳ Setting up your trial…';
    btn.disabled = true;
    setTimeout(() => {
        window.location.href = 'dashboard.html';
    }, 1400);
};
