// ==========================================================
// BYTE AUDIOWORKS — script.js
// ==========================================================

// NAV: transparent → solid on scroll
const nav = document.getElementById('site-nav');

function updateNav() {
    nav.classList.toggle('is-scrolled', window.scrollY > 40);
}

window.addEventListener('scroll', updateNav, { passive: true });
updateNav();


// MOBILE NAV toggle
const navToggle = document.querySelector('.nav-toggle');
const navLinks  = document.querySelector('.nav-links');

if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
        const isOpen = navLinks.classList.toggle('is-open');
        navToggle.classList.toggle('is-open', isOpen);
        navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    // Close on any link click
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('is-open');
            navToggle.classList.remove('is-open');
            navToggle.setAttribute('aria-expanded', 'false');
        });
    });
}


// SCROLL REVEAL via IntersectionObserver
const revealEls = document.querySelectorAll('.reveal, .fade-in');

if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    revealEls.forEach(el => observer.observe(el));
} else {
    revealEls.forEach(el => el.classList.add('is-visible'));
}


// CONTACT FORM — async submit
const contactForm = document.getElementById('contact-form');
const formSuccess = document.getElementById('form-success');
const formError   = document.getElementById('form-error');

if (contactForm && formSuccess && formError) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const submitBtn  = contactForm.querySelector('[type="submit"]');
        const origLabel  = submitBtn.textContent;

        submitBtn.textContent = 'Sending…';
        submitBtn.disabled    = true;
        formSuccess.hidden    = true;
        formError.hidden      = true;

        try {
            const res = await fetch(contactForm.action, {
                method:  'POST',
                body:    JSON.stringify(Object.fromEntries(new FormData(contactForm))),
                headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
            });

            if (res.ok) {
                contactForm.reset();
                formSuccess.hidden = false;
            } else {
                formError.hidden = false;
            }
        } catch {
            formError.hidden = false;
        } finally {
            submitBtn.textContent = origLabel;
            submitBtn.disabled    = false;
        }
    });
}


// SMOOTH SCROLL — uses scroll-margin-top set in CSS per section
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
        const id = anchor.getAttribute('href').slice(1);
        if (!id) return;
        const target = document.getElementById(id);
        if (!target) return;
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
});


// CLIENT TICKER (mobile) — the fixed ticker is only shown at the very top of the
// page. As soon as the user scrolls it fades out (before Services content can
// slide under it); scrolling back to the top fades it in again. The .is-hidden
// class is only styled at ≤768px, so desktop keeps its always-visible ticker.
const tickerEl = document.querySelector('.page-home .clients-strip');

if (tickerEl) {
    const TOP_TOLERANCE = 4; // px — ignores iOS rubber-band bounce at the top
    let ticking = false;
    const updateTicker = () => {
        tickerEl.classList.toggle('is-hidden', window.scrollY > TOP_TOLERANCE);
        ticking = false;
    };
    window.addEventListener('scroll', () => {
        if (!ticking) { ticking = true; requestAnimationFrame(updateTicker); }
    }, { passive: true });
    updateTicker();
}


// REFERENCES "show more" (mobile) — reveals the remaining reference cards.
// The button and the collapsed state are only styled at ≤768px.
const refsGrid = document.getElementById('references-grid');
const refsMore = document.querySelector('.references-more');

if (refsGrid && refsMore) {
    refsMore.addEventListener('click', () => {
        const expanded = refsGrid.classList.toggle('is-expanded');
        refsMore.setAttribute('aria-expanded', String(expanded));
        refsMore.textContent = expanded ? 'Show fewer references' : 'Show more references';
        if (!expanded) refsMore.scrollIntoView({ block: 'nearest' });
    });
}
