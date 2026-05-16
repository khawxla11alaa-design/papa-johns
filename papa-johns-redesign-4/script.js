// Papa Johns Bahrain - Main Script

// --- Lightbox gallery ---
const galleryImages = document.querySelectorAll('.gallery-img');
const lightboxOverlay = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCaption = document.getElementById('lightbox-caption');
const lightboxClose = document.getElementById('lightbox-close');
const lightboxPrev = document.getElementById('lightbox-prev');
const lightboxNext = document.getElementById('lightbox-next');

let currentIndex = 0;
let galleryArray = [];

function initGallery() {
  galleryArray = Array.from(galleryImages);

  galleryArray.forEach(function(img, index) {
    img.addEventListener('click', function() {
      currentIndex = index;
      openLightbox();
    });
  });

  if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
  }

  if (lightboxOverlay) {
    lightboxOverlay.addEventListener('click', function(e) {
      if (e.target === lightboxOverlay) {
        closeLightbox();
      }
    });
  }

  if (lightboxPrev) {
    lightboxPrev.addEventListener('click', function(e) {
      e.stopPropagation();
      currentIndex = (currentIndex - 1 + galleryArray.length) % galleryArray.length;
      updateLightbox();
    });
  }

  if (lightboxNext) {
    lightboxNext.addEventListener('click', function(e) {
      e.stopPropagation();
      currentIndex = (currentIndex + 1) % galleryArray.length;
      updateLightbox();
    });
  }

  // Keyboard navigation
  document.addEventListener('keydown', function(e) {
    if (!lightboxOverlay || !lightboxOverlay.classList.contains('active')) return;

    if (e.key === 'Escape') closeLightbox();

    if (e.key === 'ArrowLeft') {
      currentIndex = (currentIndex - 1 + galleryArray.length) % galleryArray.length;
      updateLightbox();
    }

    if (e.key === 'ArrowRight') {
      currentIndex = (currentIndex + 1) % galleryArray.length;
      updateLightbox();
    }
  });
}

function openLightbox() {
  if (!lightboxOverlay) return;

  updateLightbox();
  lightboxOverlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  if (!lightboxOverlay) return;

  lightboxOverlay.classList.remove('active');
  document.body.style.overflow = '';
}

function updateLightbox() {
  if (!lightboxImg || !galleryArray[currentIndex]) return;

  var imgSrc = galleryArray[currentIndex].getAttribute('src');
  var imgAlt = galleryArray[currentIndex].getAttribute('alt') || '';

  lightboxImg.setAttribute('src', imgSrc);
  lightboxImg.setAttribute('alt', imgAlt);

  if (lightboxCaption) {
    lightboxCaption.textContent = imgAlt;
  }
}

// --- Hamburger menu ---
const hamburger = document.getElementById('hamburger');
const mainNav = document.getElementById('main-nav');

if (hamburger && mainNav) {
  hamburger.addEventListener('click', function() {
    hamburger.classList.toggle('open');
    mainNav.classList.toggle('open');
  });

  // Close menu when a link is clicked
  var navLinks = mainNav.querySelectorAll('a');

  navLinks.forEach(function(link) {
    link.addEventListener('click', function() {
      hamburger.classList.remove('open');
      mainNav.classList.remove('open');
    });
  });
}

// --- Scroll to top ---
const scrollTopBtn = document.getElementById('scroll-top');

window.addEventListener('scroll', function() {
  if (!scrollTopBtn) return;

  if (window.scrollY > 400) {
    scrollTopBtn.classList.add('show');
  } else {
    scrollTopBtn.classList.remove('show');
  }
});

if (scrollTopBtn) {
  scrollTopBtn.addEventListener('click', function() {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

// --- Promo banner ---
const promoBanner = document.getElementById('promo-banner');
const closePromo = document.getElementById('close-promo');

if (closePromo && promoBanner) {
  closePromo.addEventListener('click', function() {
    promoBanner.classList.add('hidden');
  });
}

// --- Contact form ---
const contactForm = document.getElementById('contact-form');

if (contactForm) {
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();

    var name = document.getElementById('form-name');
    var email = document.getElementById('form-email');
    var phone = document.getElementById('form-phone');
    var message = document.getElementById('form-message');

    var isValid = true;

    // Clear previous errors
    clearErrors();

    // --- Name validation ---
    if (!name || name.value.trim() === '') {

      showError(name, 'Please enter your name.');
      isValid = false;

    } else if (!/^[A-Za-z\u0600-\u06FF\s]+$/.test(name.value.trim())) {

      showError(name, 'Name must contain letters only.');
      isValid = false;
    }

    // --- Email validation ---
    if (!email || email.value.trim() === '') {

      showError(email, 'Please enter your email.');
      isValid = false;

    } else if (!isValidEmail(email.value.trim())) {

      showError(email, 'Please enter a valid email address.');
      isValid = false;
    }

    // --- Phone validation ---
    if (!phone || phone.value.trim() === '') {

      showError(phone, 'Please enter your phone number.');
      isValid = false;

    } else if (!/^\d{8}$/.test(phone.value.trim())) {

      showError(phone, 'Phone number must be exactly 8 digits.');
      isValid = false;
    }

    // --- Message validation ---
    if (!message || message.value.trim() === '') {

      showError(message, 'Please enter a message.');
      isValid = false;
    }

    // --- Success ---
    if (isValid) {
      showSuccess();
      contactForm.reset();
    }
  });
}

function isValidEmail(email) {
  var pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return pattern.test(email);
}

function showError(input, msg) {
  if (!input) return;

  var group = input.closest('.form-group');
  if (!group) return;

  var errorEl = document.createElement('span');

  errorEl.className = 'form-error';
  errorEl.style.color = '#c8102e';
  errorEl.style.fontSize = '0.85rem';
  errorEl.style.marginTop = '4px';
  errorEl.style.display = 'block';
  errorEl.textContent = msg;

  group.appendChild(errorEl);

  input.style.borderColor = '#c8102e';
}

function clearErrors() {
  var errors = document.querySelectorAll('.form-error');

  errors.forEach(function(el) {
    el.remove();
  });

  var inputs = document.querySelectorAll('.form-group input, .form-group textarea');

  inputs.forEach(function(input) {
    input.style.borderColor = '#ddd';
  });
}

function showSuccess() {
  var successMsg = document.getElementById('form-success');

  if (successMsg) {
    successMsg.style.display = 'block';
    successMsg.textContent = 'Thank you! Your message has been sent successfully.';

    setTimeout(function() {
      successMsg.style.display = 'none';
    }, 4000);
  }
}

// --- Active nav ---
function setActiveNav() {
  var currentPage = window.location.pathname.split('/').pop() || 'index.html';

  var navLinks = document.querySelectorAll('.main-nav a');

  navLinks.forEach(function(link) {
    var href = link.getAttribute('href');

    if (href === currentPage) {
      link.classList.add('active');
    }
  });
}

// --- Init ---
document.addEventListener('DOMContentLoaded', function() {
  initGallery();
  setActiveNav();
});
