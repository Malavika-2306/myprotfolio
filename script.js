/* ==========================================================================
   MALAVIKA M - PORTFOLIO INTERACTIVE JAVASCRIPT
   Vanilla JS implementation for navigation, animations & form validation
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* --------------------------------------------------------------------------
     1. MOBILE NAVIGATION HAMBURGER MENU TOGGLE
     -------------------------------------------------------------------------- */
  const hamburgerBtn = document.getElementById('hamburger-btn');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  const navbar = document.getElementById('navbar');

  if (hamburgerBtn && navMenu) {
    hamburgerBtn.addEventListener('click', () => {
      hamburgerBtn.classList.toggle('active');
      navMenu.classList.toggle('active');
    });

    // Close menu when a navigation link is clicked
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        hamburgerBtn.classList.remove('active');
        navMenu.classList.remove('active');
      });
    });
  }

  /* --------------------------------------------------------------------------
     2. NAVBAR SCROLL EFFECT & ACTIVE LINK HIGHLIGHTING
     -------------------------------------------------------------------------- */
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;

    // Navbar background shade effect
    if (scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Active Section Highlighting
    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 120;
      const sectionId = current.getAttribute('id');
      const navLink = document.querySelector(`.nav-link[href*="${sectionId}"]`);

      if (navLink) {
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
          navLink.classList.add('active');
        } else {
          navLink.classList.remove('active');
        }
      }
    });
  });

  /* --------------------------------------------------------------------------
     3. SKILL PROGRESS BAR INTERSECTION OBSERVER ANIMATION
     -------------------------------------------------------------------------- */
  const skillsSection = document.getElementById('skills');
  const progressFills = document.querySelectorAll('.progress-fill');

  if (skillsSection && progressFills.length > 0) {
    const skillsObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          progressFills.forEach(fill => {
            const targetWidth = fill.getAttribute('data-progress');
            fill.style.width = targetWidth;
          });
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.25 });

    skillsObserver.observe(skillsSection);
  }

  /* --------------------------------------------------------------------------
     4. DIGITAL ID CARD 3D TILT HOVER EFFECT
     -------------------------------------------------------------------------- */
  const cardWrapper = document.querySelector('.hero-card-wrapper');
  const digitalCard = document.getElementById('digital-id-card');

  if (cardWrapper && digitalCard) {
    cardWrapper.addEventListener('mousemove', (e) => {
      const rect = cardWrapper.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -12;
      const rotateY = ((x - centerX) / centerX) * 12;

      digitalCard.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    });

    cardWrapper.addEventListener('mouseleave', () => {
      digitalCard.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    });
  }

  /* --------------------------------------------------------------------------
     5. CONTACT FORM VALIDATION & ANIMATED SUCCESS TOAST
     -------------------------------------------------------------------------- */
  const contactForm = document.getElementById('contact-form');
  const formToast = document.getElementById('form-toast');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      let isValid = true;

      // Inputs
      const nameInput = document.getElementById('name');
      const emailInput = document.getElementById('email');
      const subjectInput = document.getElementById('subject');
      const messageInput = document.getElementById('message');

      // Reset prior error states
      [nameInput, emailInput, subjectInput, messageInput].forEach(input => {
        if (input) {
          input.parentElement.classList.remove('error');
        }
      });

      // Name Validation
      if (!nameInput.value.trim()) {
        showError(nameInput, 'name-error', 'Please enter your full name');
        isValid = false;
      }

      // Email Validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailInput.value.trim()) {
        showError(emailInput, 'email-error', 'Please enter your email address');
        isValid = false;
      } else if (!emailRegex.test(emailInput.value.trim())) {
        showError(emailInput, 'email-error', 'Please enter a valid email address');
        isValid = false;
      }

      // Subject Validation
      if (!subjectInput.value.trim()) {
        showError(subjectInput, 'subject-error', 'Please enter a subject');
        isValid = false;
      }

      // Message Validation
      if (!messageInput.value.trim()) {
        showError(messageInput, 'message-error', 'Please enter your message');
        isValid = false;
      }

      // If valid, simulate submission success
      if (isValid) {
        if (formToast) {
          formToast.classList.add('show');
          contactForm.reset();

          setTimeout(() => {
            formToast.classList.remove('show');
          }, 5000);
        }
      }
    });
  }

  function showError(inputElement, errorId, message) {
    const parent = inputElement.parentElement;
    const errorSpan = document.getElementById(errorId);
    if (parent && errorSpan) {
      parent.classList.add('error');
      errorSpan.textContent = message;
    }
  }

});
