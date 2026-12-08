/**
 * Samukelo Nkosi — Interactive Portfolio Functionality
 * Author: Samukelo Nkosi
 */

document.addEventListener('DOMContentLoaded', () => {
  const themeToggle = document.getElementById('theme-toggle');
  const themeRoot = document.documentElement;

  const updateThemeToggle = () => {
    if (!themeToggle) return;
    const isLight = themeRoot.dataset.theme === 'light';
    const label = isLight ? 'Switch to dark theme' : 'Switch to light contrast theme';
    themeToggle.setAttribute('aria-label', label);
    themeToggle.setAttribute('title', label);
    themeToggle.setAttribute('aria-pressed', String(isLight));
  };

  updateThemeToggle();
  themeToggle?.addEventListener('click', () => {
    const nextTheme = themeRoot.dataset.theme === 'light' ? 'dark' : 'light';
    if (nextTheme === 'light') {
      themeRoot.dataset.theme = 'light';
    } else {
      delete themeRoot.dataset.theme;
    }

    try {
      localStorage.setItem('portfolio-theme', nextTheme);
    } catch {}
    updateThemeToggle();
  });

  // 1. Dynamic Footer Year
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 2. Mobile Navigation Toggle
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mainNav = document.getElementById('main-nav');
  const navLinks = document.querySelectorAll('.nav-link');

  if (mobileMenuBtn && mainNav) {
    mobileMenuBtn.addEventListener('click', () => {
      const isExpanded = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
      mobileMenuBtn.setAttribute('aria-expanded', String(!isExpanded));
      mainNav.classList.toggle('open');
    });

    // Close mobile menu when a link is clicked
    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
        mainNav.classList.remove('open');
      });
    });
  }

  // 3. Active Navigation Highlight on Scroll
  const sections = document.querySelectorAll('section[id]');

  const updateActiveNav = () => {
    const scrollY = window.scrollY + 140;

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');

      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        const sectionLink = [...navLinks].find((link) => link.getAttribute('href') === `#${sectionId}`);
        if (!sectionLink) return;

        navLinks.forEach((link) => {
          link.classList.remove('active');
        });
        sectionLink.classList.add('active');
      }
    });
  };

  window.addEventListener('scroll', updateActiveNav, { passive: true });

  // 4. Portfolio Status Filtering (Completed / Ongoing / Concept)
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filterValue = btn.getAttribute('data-filter');

      // Update button active & ARIA states
      filterButtons.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      // Filter project cards
      projectCards.forEach((card) => {
        const cardStatus = card.getAttribute('data-status');
        if (filterValue === 'all' || cardStatus === filterValue) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  // 5. Subtle Scroll-Reveal Animations via IntersectionObserver
  const revealElements = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add('visible'));
  }

  // 6. Contact Form Validation & Feedback
  const contactForm = document.getElementById('contact-form');
  const formFeedback = document.getElementById('form-feedback');

  if (contactForm && formFeedback) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const subject = document.getElementById('subject').value.trim();
      const message = document.getElementById('message').value.trim();

      if (!name || !email || !subject || !message) {
        formFeedback.style.color = '#f87171';
        formFeedback.textContent = '// Error: Please complete all required fields.';
        return;
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(email)) {
        formFeedback.style.color = '#f87171';
        formFeedback.textContent = '// Error: Please enter a valid email address.';
        return;
      }

      // Construct mailto fallback or integrate Formspree/Cloudflare Worker endpoint
      formFeedback.style.color = '#34d399';
      formFeedback.textContent = `// Success: Thank you, ${name}. Opening your mail client to send to Samukelo...`;

      const mailtoLink = `mailto:knkosi812@gmail.com?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(`From: ${name} (${email})\n\n${message}`)}`;

      setTimeout(() => {
        window.location.href = mailtoLink;
        contactForm.reset();
      }, 600);
    });
  }
});