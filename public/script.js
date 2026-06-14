// ==================== DOM Elements ====================
const nav = document.getElementById('nav');
const box = document.getElementById('box');
const contactForm = document.getElementById('contactForm');
const newsletterForm = document.getElementById('newsletterForm');
const cropsContainer = document.getElementById('cropsContainer');
const successMessage = document.getElementById('successMessage');
const newsletterMessage = document.getElementById('newsletterMessage');

// Toast notification system
function showToast(message, type = 'info') {
  const toast = document.createElement('div');
  toast.textContent = message;
  toast.style.cssText = `
    position: fixed;
    bottom: 20px;
    right: 20px;
    background: ${type === 'success' ? '#86efac' : type === 'error' ? '#ff6b6b' : '#86efac'};
    color: ${type === 'success' ? '#19381c' : '#fff'};
    padding: 16px 24px;
    border-radius: 6px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.2);
    z-index: 10000;
    animation: slideUp 0.3s ease;
    font-weight: 600;
  `;
  
  document.body.appendChild(toast);
  
  setTimeout(() => {
    toast.style.animation = 'slideDown 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

// ==================== Navbar Functionality ====================
// Smoothly transition navbar background style on scroll
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 50);
});

// Toggle responsive mobile overlay menu
document.getElementById('bar').addEventListener('click', () => {
  box.classList.toggle('open');
});

// Auto close menu when clicking navigation items
document.querySelectorAll('.item').forEach(el => {
  el.addEventListener('click', () => box.classList.remove('open'));
});

// ==================== Load Crops Data ====================
async function loadCrops() {
  try {
    const response = await fetch('/api/crops');
    const crops = await response.json();
    
    cropsContainer.innerHTML = crops.map(crop => `
      <div class="card">
        <h3>${crop.emoji} ${crop.name}</h3>
        <p>${crop.description}</p>
      </div>
    `).join('');
  } catch (error) {
    console.error('Error loading crops:', error);
    cropsContainer.innerHTML = '<p>Error loading crops. Please refresh the page.</p>';
  }
}

// Load crops on page load
document.addEventListener('DOMContentLoaded', loadCrops);

// ==================== Contact Form Handling ====================
contactForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  
  // Clear previous errors
  document.querySelectorAll('.error').forEach(el => el.textContent = '');
  successMessage.textContent = '';
  
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();
  
  let isValid = true;
  
  // Validation
  if (name.length < 2) {
    document.getElementById('nameError').textContent = 'Name must be at least 2 characters';
    isValid = false;
  }
  
  if (!validateEmail(email)) {
    document.getElementById('emailError').textContent = 'Please enter a valid email';
    isValid = false;
  }
  
  if (message.length < 10) {
    document.getElementById('messageError').textContent = 'Message must be at least 10 characters';
    isValid = false;
  }
  
  if (!isValid) return;
  
  // Show loading state
  const submitBtn = contactForm.querySelector('button[type="submit"]');
  const originalText = submitBtn.textContent;
  submitBtn.textContent = 'Sending...';
  submitBtn.disabled = true;
  
  try {
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ name, email, message })
    });
    
    const data = await response.json();
    
    if (response.ok && data.success) {
      successMessage.textContent = '✅ ' + data.message;
      successMessage.style.color = '#86efac';
      contactForm.reset();
      
      // Hide success message after 5 seconds
      setTimeout(() => {
        successMessage.textContent = '';
      }, 5000);
    } else {
      successMessage.textContent = '❌ ' + (data.message || 'Error sending message');
      successMessage.style.color = '#ff6b6b';
    }
  } catch (error) {
    console.error('Error:', error);
    successMessage.textContent = '❌ Network error. Please try again.';
    successMessage.style.color = '#ff6b6b';
  } finally {
    submitBtn.textContent = originalText;
    submitBtn.disabled = false;
  }
});

// Email validation helper
function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

// ==================== Smooth Scrolling ====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href !== '#') {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  });
});

// ==================== Intersection Observer for animations ====================
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('fade-in');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

document.querySelectorAll('.card, .stat-card, .feature-card, .testimonial-card').forEach(el => {
  el.classList.add('fade-out');
  observer.observe(el);
});

// ==================== Newsletter Subscription ====================
newsletterForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  
  const email = newsletterForm.querySelector('input[type="email"]').value.trim();
  newsletterMessage.textContent = '';
  
  if (!validateEmail(email)) {
    showToast('Please enter a valid email address', 'error');
    return;
  }
  
  const submitBtn = newsletterForm.querySelector('button');
  const originalText = submitBtn.textContent;
  submitBtn.textContent = 'Subscribing...';
  submitBtn.disabled = true;
  
  try {
    const response = await fetch('/api/newsletter', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ email })
    });
    
    const data = await response.json();
    
    if (response.ok && data.success) {
      newsletterMessage.textContent = '✅ ' + data.message;
      newsletterMessage.style.color = '#86efac';
      newsletterForm.reset();
      showToast('Successfully subscribed!', 'success');
    } else {
      newsletterMessage.textContent = '❌ ' + (data.message || 'Error subscribing');
      newsletterMessage.style.color = '#ff6b6b';
    }
  } catch (error) {
    console.error('Error:', error);
    newsletterMessage.textContent = '❌ Network error. Please try again.';
    newsletterMessage.style.color = '#ff6b6b';
  } finally {
    submitBtn.textContent = originalText;
    submitBtn.disabled = false;
  }
});
