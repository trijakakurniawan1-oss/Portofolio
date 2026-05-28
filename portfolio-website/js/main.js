// ==========================================
// MODERN PREMIUM PORTFOLIO - JAVASCRIPT
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initMobileMenu();
  initCursorGlow();
  initSmoothScroll();
  initScrollReveal();
  initTypingEffect();
  initActiveNavHighlight();
  initProjectFilter();
  init3DTilt();
  initMagneticButtons();
  initContactForm();
  initScrollToTop();
});

// ==========================================
// 1. THEME TOGGLE (Dark / Light Mode)
// ==========================================
function initThemeToggle() {
  const themeToggle = document.getElementById('themeToggle');
  const themeIcon = document.getElementById('themeIcon');
  const html = document.documentElement;

  // Load saved theme, default to dark
  const currentTheme = localStorage.getItem('theme') || 'dark';
  html.setAttribute('data-theme', currentTheme);
  updateThemeIcon(currentTheme);

  themeToggle.addEventListener('click', () => {
    const activeTheme = html.getAttribute('data-theme');
    const newTheme = activeTheme === 'dark' ? 'light' : 'dark';
    
    html.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
  });

  function updateThemeIcon(theme) {
    if (themeIcon) {
      themeIcon.textContent = theme === 'dark' ? '🌙' : '☀️';
    }
  }
}

// ==========================================
// 2. MOBILE MENU TOGGLE
// ==========================================
function initMobileMenu() {
  const mobileToggle = document.getElementById('mobileToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (!mobileToggle || !navMenu) return;

  mobileToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    navMenu.classList.toggle('active');
    
    // Toggle hamburger icon animation
    const icon = mobileToggle.querySelector('i');
    if (navMenu.classList.contains('active')) {
      icon.classList.replace('fa-bars', 'fa-times');
      mobileToggle.style.transform = 'rotate(90deg)';
    } else {
      icon.classList.replace('fa-times', 'fa-bars');
      mobileToggle.style.transform = 'rotate(0)';
    }
  });

  // Close menu on nav link click
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('active');
      const icon = mobileToggle.querySelector('i');
      if(icon) icon.classList.replace('fa-times', 'fa-bars');
      mobileToggle.style.transform = 'rotate(0)';
    });
  });

  // Close menu when clicking outside
  document.addEventListener('click', (e) => {
    if (navMenu.classList.contains('active') && !navMenu.contains(e.target) && !mobileToggle.contains(e.target)) {
      navMenu.classList.remove('active');
      const icon = mobileToggle.querySelector('i');
      if(icon) icon.classList.replace('fa-times', 'fa-bars');
      mobileToggle.style.transform = 'rotate(0)';
    }
  });
}

// ==========================================
// 3. CURSOR GLOW EFFECT (High Performance)
// ==========================================
function initCursorGlow() {
  const cursorGlow = document.getElementById('cursorGlow');
  if (!cursorGlow) return;

  let mouseX = 0;
  let mouseY = 0;
  let cursorX = 0;
  let cursorY = 0;

  // Track mouse coordinates
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  // Interpolation / Lag effect for smooth trailing (LERP)
  function animateCursor() {
    const dx = mouseX - cursorX;
    const dy = mouseY - cursorY;
    
    // LERP factor (0.1 means 10% movement per frame)
    cursorX += dx * 0.08;
    cursorY += dy * 0.08;

    cursorGlow.style.left = `${cursorX}px`;
    cursorGlow.style.top = `${cursorY}px`;

    requestAnimationFrame(animateCursor);
  }

  // Start smooth trailing loop
  requestAnimationFrame(animateCursor);
}

// ==========================================
// 4. SMOOTH SCROLLING WITH OFFSET
// ==========================================
function initSmoothScroll() {
  const navLinks = document.querySelectorAll('.nav-link, .btn[href^="#"]');

  navLinks.forEach(link => {
    link.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const targetSection = document.querySelector(targetId);
      if (targetSection) {
        e.preventDefault();
        const navbar = document.getElementById('navbar');
        const offset = navbar ? navbar.offsetHeight : 80;
        const targetPos = targetSection.offsetTop - offset;

        window.scrollTo({
          top: targetPos,
          behavior: 'smooth'
        });
      }
    });
  });
}

// ==========================================
// 5. SCROLL REVEAL ANIMATION (Observer)
// ==========================================
function initScrollReveal() {
  const elements = document.querySelectorAll('.fade-in, .timeline-item, .skill-card, .project-card');

  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        // Add dynamic stagger delay for grids
        if (entry.target.classList.contains('skill-card') || entry.target.classList.contains('project-card')) {
          entry.target.style.transitionDelay = `${(index % 4) * 0.08}s`;
        }
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  elements.forEach(el => {
    revealObserver.observe(el);
  });
}

// ==========================================
// 6. MULTI-ROLE TYPING EFFECT
// ==========================================
function initTypingEffect() {
  const typingText = document.getElementById('typingText');
  if (!typingText) return;

  const roles = [
    'Database & SQL Architecture',
    'Figma UI/UX Design & Prototyping',
    'Public Speaking & IT Training',
    'Sport Leadership & Team Discipline'
  ];

  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 100;

  function type() {
    const currentRole = roles[roleIndex];

    if (isDeleting) {
      typingText.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 40;
    } else {
      typingText.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 100;
    }

    // Checking bounds
    if (!isDeleting && charIndex === currentRole.length) {
      typingSpeed = 2200; // Pause at full word
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      typingSpeed = 400; // Small pause before next word
    }

    setTimeout(type, typingSpeed);
  }

  setTimeout(type, 800);
}

// ==========================================
// 7. ACTIVE NAVIGATION ON SCROLL
// ==========================================
function initActiveNavHighlight() {
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-link');
  const navbar = document.getElementById('navbar');

  window.addEventListener('scroll', () => {
    let currentSection = '';
    const scrollPos = window.scrollY + 150;

    // Sticky Navbar glass styling
    if (navbar) {
      if (window.scrollY > 40) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;

      if (scrollPos >= top && scrollPos < top + height) {
        currentSection = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSection}`) {
        link.classList.add('active');
      }
    });
  });
}

// ==========================================
// 8. DYNAMIC PROJECT CATEGORY FILTER (Smooth)
// ==========================================
function initProjectFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  if (filterBtns.length === 0 || projectCards.length === 0) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', function() {
      // Toggle active button
      filterBtns.forEach(b => b.classList.remove('active'));
      this.classList.add('active');

      const filterVal = this.getAttribute('data-filter');

      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');

        // Apply smooth scale-fade transition
        card.style.transition = 'opacity 0.3s ease, transform 0.3s ease';

        if (filterVal === 'all' || category === filterVal) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'scale(1)';
          }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.9)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 300);
        }
      });
    });
  });
}

// ==========================================
// 9. 3D PERSPECTIVE TILT EFFECT ON CARDS
// ==========================================
function init3DTilt() {
  const cards = document.querySelectorAll('.skill-card, .project-card, .about-card, .timeline-content');
  
  // Disable 3D on mobile device to avoid layout jiggling
  if (window.innerWidth < 768) return;

  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left; // Mouse relative X inside card
      const y = e.clientY - rect.top;  // Mouse relative Y inside card

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      // Degree of rotation (higher number = more tilt)
      const maxTilt = 8;
      const rotateX = ((centerY - y) / centerY) * maxTilt;
      const rotateY = ((x - centerX) / centerX) * maxTilt;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
      card.style.boxShadow = `0 15px 30px rgba(0, 0, 0, 0.3)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
      card.style.boxShadow = '';
    });
  });
}

// ==========================================
// 10. MAGNETIC BUTTON EFFECT
// ==========================================
function initMagneticButtons() {
  const btns = document.querySelectorAll('.btn, .social-link, .theme-toggle');

  if (window.innerWidth < 768) return;

  btns.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;

      // Magnetic intensity (0.2 means button will travel 20% of cursor offset)
      btn.style.transform = `translate(${x * 0.25}px, ${y * 0.25}px)`;
      if (btn.classList.contains('social-link') || btn.classList.contains('theme-toggle')) {
        btn.style.transform = `translate(${x * 0.35}px, ${y * 0.35}px) scale(1.05)`;
      }
    });

    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });
}

// ==========================================
// 11. FORM SUBMISSION VALIDATION & ANIMATION
// ==========================================
function initContactForm() {
  const form = document.getElementById('contactForm');
  const sendBtn = document.getElementById('btnKirimPesan');

  if (!form || !sendBtn) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Check validity
    if (form.checkValidity()) {
      // Visual feedback
      const originalText = sendBtn.innerHTML;
      sendBtn.disabled = true;
      sendBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Mengirim...';

      // Mock async submission (e.g. SMTP / Formspree / EmailJS)
      setTimeout(() => {
        sendBtn.innerHTML = '<i class="fas fa-check"></i> Pesan Terkirim!';
        sendBtn.style.background = 'var(--gradient-accent)';
        
        // Custom interactive alert dialog
        alert('Terima kasih! Pesan Anda berhasil dikirim secara simulasi. Saya akan segera menghubungi Anda kembali.');

        // Reset
        form.reset();
        
        setTimeout(() => {
          sendBtn.disabled = false;
          sendBtn.innerHTML = originalText;
          sendBtn.style.background = '';
        }, 3000);
      }, 1500);
    }
  });
}

// ==========================================
// 12. SCROLL TO TOP FUNCTIONALITY
// ==========================================
function initScrollToTop() {
  const scrollTopBtn = document.getElementById('scrollTopBtn');
  if (!scrollTopBtn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      scrollTopBtn.style.display = 'flex';
      setTimeout(() => {
        scrollTopBtn.style.opacity = '1';
        scrollTopBtn.style.transform = 'translateY(0)';
      }, 20);
    } else {
      scrollTopBtn.style.opacity = '0';
      scrollTopBtn.style.transform = 'translateY(15px)';
      setTimeout(() => {
        if(window.scrollY <= 400) scrollTopBtn.style.display = 'none';
      }, 200);
    }
  });

  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

// Custom Dev Console Message
console.log('%c🚀 Portofolio Tri Jaka Kurniawan Diinisialisasi!', 'color: #8b5cf6; font-size: 16px; font-weight: bold;');
console.log('%cDirancang untuk performa visual premium & kesiapan lamaran kerja.', 'color: #06b6d4; font-size: 12px;');
