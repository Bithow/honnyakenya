// Initialize AOS (Scroll Animations)
AOS.init({
  duration: 800,
  once: true,
  offset: 100,
  easing: 'ease-out-quad'
});

// ========== TYPING EFFECT FOR HERO MISSION ==========
const missionText = "Still serving the people. Building the next generation of leaders.";
let i = 0;
const heroMission = document.getElementById('heroMission');

if (heroMission) {
  heroMission.innerHTML = '';
  function typeEffect() {
    if (i < missionText.length) {
      heroMission.innerHTML += missionText.charAt(i);
      i++;
      setTimeout(typeEffect, 50);
    }
  }
  window.addEventListener('load', () => { typeEffect(); });
}

// ========== SCROLL PROGRESS BAR ==========
window.addEventListener('scroll', () => {
  const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
  const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  const scrolled = (winScroll / height) * 100;
  const progressBar = document.getElementById('progressBar');
  if (progressBar) {
    progressBar.style.width = scrolled + '%';
  }
});

// ========== STICKY NAVBAR WITH GLASSMORPHISM ==========
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (navbar) {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }
});

// ========== MOBILE NAVIGATION ==========
const menuBtn = document.getElementById('mobileMenuBtn');
const navLinksDiv = document.getElementById('navLinks');

if (menuBtn && navLinksDiv) {
  menuBtn.addEventListener('click', () => {
    navLinksDiv.classList.toggle('mobile-open');
  });
  
  // Close mobile menu when clicking a link
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      navLinksDiv.classList.remove('mobile-open');
    });
  });
}

// ========== SMOOTH SCROLL WITH OFFSET (for sticky navbar) ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;
    
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      e.preventDefault();
      const offsetTop = targetElement.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  });
});

// ========== ANIMATED COUNTERS WITH INTERSECTION OBSERVER ==========
const counters = document.querySelectorAll('.counter');
let countersStarted = false;
const impactSection = document.getElementById('impact');

function startCounters() {
  counters.forEach(counter => {
    const target = parseInt(counter.getAttribute('data-target'));
    let current = 0;
    const increment = target / 50;
    
    const updateCounter = () => {
      current += increment;
      if (current < target) {
        counter.innerText = Math.ceil(current);
        setTimeout(updateCounter, 20);
      } else {
        counter.innerText = target;
      }
    };
    
    updateCounter();
  });
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !countersStarted) {
      countersStarted = true;
      startCounters();
    }
  });
}, { threshold: 0.3 });

if (impactSection) {
  counterObserver.observe(impactSection);
}

// ========== LIGHTBOX GALLERY ==========
const galleryImages = document.querySelectorAll('.gallery-item img');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const closeLightbox = document.querySelector('.close-lightbox');

function openLightbox(imageSrc) {
  if (lightbox && lightboxImg) {
    lightboxImg.src = imageSrc;
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

function closeLightboxModal() {
  if (lightbox) {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  }
}

if (galleryImages.length > 0) {
  galleryImages.forEach(img => {
    img.addEventListener('click', () => {
      openLightbox(img.src);
    });
  });
}

if (closeLightbox) {
  closeLightbox.addEventListener('click', closeLightboxModal);
}

if (lightbox) {
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      closeLightboxModal();
    }
  });
}

// Close lightbox with Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && lightbox && lightbox.classList.contains('active')) {
    closeLightboxModal();
  }
});

// ========== PETITION SIGNATURE FUNCTIONALITY ==========
let signatureCount = 12847;

window.signPetition = function() {
  signatureCount++;
  const signatureElement = document.getElementById('signatureCount');
  const petitionElement = document.getElementById('petitionCount');
  if (signatureElement) signatureElement.innerText = signatureCount.toLocaleString();
  if (petitionElement) petitionElement.innerText = signatureCount.toLocaleString();
  alert(`Thank you for signing! Your voice joins ${signatureCount.toLocaleString()} supporters demanding youth representation.`);
};

window.emailSignup = function() {
  const emailInput = document.getElementById('emailSignup');
  if (emailInput && emailInput.value) {
    alert(`Thank you for subscribing! You will receive movement updates at ${emailInput.value}`);
    emailInput.value = '';
  } else {
    alert('Please enter your email address to subscribe.');
  }
};

// ========== CONTACT FORM HANDLER ==========
const contactForm = document.getElementById('contactForm');

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Thank you for reaching out! Our team will respond within 48 hours.');
    contactForm.reset();
  });
}

// ========== STAGGERED FADE-IN FOR CARDS ==========
const fadeElements = document.querySelectorAll('.card, .timeline-item, .gallery-item, .campaigns-grid > div, .news-grid > div, .testimonials-grid > div');

const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, index) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, index * 50);
      fadeObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

fadeElements.forEach(el => {
  el.classList.add('fade-up');
  fadeObserver.observe(el);
});

// ========== ADD ACTIVE CLASS TO NAV LINKS ON SCROLL ==========
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  const scrollPosition = window.scrollY + 100;
  
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;
    if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
      current = section.getAttribute('id');
    }
  });
  
  navItems.forEach(item => {
    item.classList.remove('active');
    const href = item.getAttribute('href').substring(1);
    if (href === current) {
      item.classList.add('active');
      item.style.color = 'var(--blue-primary)';
    } else {
      item.style.color = '';
    }
  });
});

// ========== PRELOADER REMOVAL (optional, ensures smooth display) ==========
window.addEventListener('load', () => {
  document.body.style.opacity = '1';
});