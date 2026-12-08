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


// CLIENT TICKER (mobile) — fade the fixed ticker out once the hero is mostly
// out of view, and back in when scrolling up into it. The .is-hidden class is
// only styled at ≤768px, so desktop keeps its always-visible ticker.
const heroEl   = document.getElementById('hero');
const tickerEl = document.querySelector('.page-home .clients-strip');

if (heroEl && tickerEl && 'IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
        tickerEl.classList.toggle('is-hidden', entry.intersectionRatio < 0.5);
    }, { threshold: [0, 0.25, 0.5, 0.75, 1] }).observe(heroEl);
}
