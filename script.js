// ============================================
// CONTACT FORM WITH WEB3FORMS (No Backend Needed)
// ============================================

document.getElementById('contact-form').addEventListener('submit', async function(e) {
  e.preventDefault();
  
  const form = e.target;
  const button = form.querySelector('button[type="submit"]');
  const successMessage = document.getElementById('success-message');
  const errorMessage = document.getElementById('error-message');
  
  // Get form values
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const subject = document.getElementById('subject').value.trim();
  const message = document.getElementById('message').value.trim();
  
  // Validation
  if (!name || !email || !message) {
    showError('Please fill in all required fields');
    return;
  }
  
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    showError('Please enter a valid email address');
    return;
  }
  
  // Show loading state
  const originalText = button.textContent;
  button.textContent = '✉️ Sending...';
  button.disabled = true;
  
  // Hide previous messages
  successMessage.classList.add('hidden');
  if (errorMessage) errorMessage.classList.add('hidden');
  
  // Prepare form data
  const formData = new FormData();
  formData.append('access_key', '4ca7b696-e61b-4b34-ae98-55a65d40c0e1'); // ← Paste your key here
  formData.append('name', name);
  formData.append('email', email);
  formData.append('subject', subject);
  formData.append('message', message);
  
  // Optional: Send to specific email
  formData.append('from_name', 'Portfolio Contact Form');
  formData.append('replyto', email);
  
  try {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      body: formData
    });
    
    const data = await response.json();
    
    if (data.success) {
      // Success
      form.reset();
      successMessage.classList.remove('hidden');
      successMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      
      setTimeout(() => {
        successMessage.classList.add('hidden');
      }, 7000);
      
      console.log('✅ Message sent successfully');
    } else {
      throw new Error('Submission failed');
    }
  } catch (error) {
    console.error('❌ Error:', error);
    showError('Failed to send message. Please email directly at neelgholkar07@gmail.com');
  } finally {
    button.textContent = originalText;
    button.disabled = false;
  }
});

// Helper function to show errors
function showError(message) {
  const errorMessage = document.getElementById('error-message');
  const successMessage = document.getElementById('success-message');
  
  if (errorMessage) {
    errorMessage.textContent = '❌ ' + message;
    errorMessage.classList.remove('hidden');
    successMessage.classList.add('hidden');
    
    setTimeout(() => {
      errorMessage.classList.add('hidden');
    }, 7000);
  } else {
    alert(message);
  }
}

// ============================================
// SMOOTH SCROLL FOR NAVIGATION
// ============================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    if (href === '#') return;
    
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      history.pushState(null, null, href);
    }
  });
});

// ============================================
// UPDATE NAVIGATION NAME FROM HERO
// ============================================

function updateNavName() {
  const heroName = document.getElementById('hero-name');
  const navName = document.getElementById('nav-name');
  
  if (heroName && navName) {
    const fullName = heroName.textContent.trim();
    const initials = fullName
      .split(' ')
      .filter(word => word.length > 0)
      .map(word => word[0].toUpperCase())
      .join('');
    navName.textContent = initials || 'NG';
  }
}

// ============================================
// NAVBAR SCROLL EFFECT
// ============================================

function handleNavbarScroll() {
  const navbar = document.querySelector('nav');
  const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
  
  if (scrollTop > 50) {
    navbar.style.background = 'rgba(15, 15, 26, 0.95)';
    navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.3)';
  } else {
    navbar.style.background = 'rgba(15, 15, 26, 0.7)';
    navbar.style.boxShadow = 'none';
  }
}

let scrollTimeout;
window.addEventListener('scroll', function() {
  if (scrollTimeout) window.cancelAnimationFrame(scrollTimeout);
  scrollTimeout = window.requestAnimationFrame(handleNavbarScroll);
});

// ============================================
// ANIMATE SKILL BARS ON SCROLL
// ============================================

function animateSkillBars() {
  const skillBars = document.querySelectorAll('.skill-bar');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        const targetWidth = bar.style.width;
        bar.style.width = '0';
        
        setTimeout(() => {
          bar.style.width = targetWidth;
        }, 100);
        
        observer.unobserve(bar);
      }
    });
  }, { threshold: 0.5 });
  
  skillBars.forEach(bar => observer.observe(bar));
}

// ============================================
// FADE-IN SECTIONS ON SCROLL
// ============================================

function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
  
  document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
  });
}

// ============================================
// INITIALIZE ON PAGE LOAD
// ============================================

document.addEventListener('DOMContentLoaded', function() {
  console.log('🚀 Portfolio initialized');
  updateNavName();
  initScrollAnimations();
  animateSkillBars();
  handleNavbarScroll();
});

console.log('✅ script.js loaded successfully');