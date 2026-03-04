/* ================================================
   WEDDING WEBSITE — script.js
   Afreen & Baji — June 2026
   
   TABLE OF CONTENTS:
   1. Loading Screen
   2. Navigation (scroll + hamburger)
   3. Hero Background Slideshow
   4. Floating Hearts
   5. Rose Petals
   6. Sparkle Effect
   7. Scroll Animations (Timeline, Family)
   8. Gallery Slideshow
   9. Lightbox
   10. Countdown Timer
   11. Wishes (LocalStorage)
   12. Parallax Effects
   ================================================ */

/* ================================================
   CONFIGURATION — Change dates and names here!
   ================================================ */
const CONFIG = {
  brideName: "Afreen",
  groomName: "Baji",
  
  // Wedding date — JS months are 0-indexed (5 = June)
  weddingDate: new Date(2026, 5, 5, 11, 0, 0),  // June 5, 2026 at 11:00 AM
  
  // Gallery photos (put your photos in a /photos folder)
  photos: [
    { src: "photos/photo1.jpg", caption: "The Beginning of Forever 💍" },
    { src: "photos/photo2.jpg", caption: "Afreen — Radiant & Beautiful 🌸" },
    { src: "photos/photo3.jpg", caption: "Together, Always 🌿" },
    { src: "photos/photo4.jpg", caption: "Afreen — The Beautiful Bride 👰" },
    { src: "photos/photo5.jpg", caption: "Sacred Nikah Ceremony 💍" }
  ]
};

/* ================================================
   1. LOADING SCREEN
   ================================================ */
window.addEventListener('load', function() {
  // Wait 2.5 seconds then hide the loader
  setTimeout(function() {
    const loader = document.getElementById('loader');
    loader.classList.add('hidden');
    
    // After loader hides, start everything
    setTimeout(function() {
      loader.style.display = 'none';
      startHero();
      startPetals();
      startHearts();
    }, 800);
  }, 2000);
});

/* ================================================
   2. NAVIGATION
   ================================================ */
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');

// Add 'scrolled' class when user scrolls down
window.addEventListener('scroll', function() {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// Hamburger toggle for mobile
hamburger.addEventListener('click', function() {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});

// Close mobile menu when a nav link is clicked
document.querySelectorAll('.nav-links a').forEach(function(link) {
  link.addEventListener('click', function() {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

/* ================================================
   3. HERO BACKGROUND SLIDESHOW
   ================================================ */
let heroSlideIndex = 0;
const heroSlides = document.querySelectorAll('.hero-slide');
const indicators = document.querySelectorAll('.indicator');

// Call this to go to a specific slide
function goToSlide(n) {
  heroSlides[heroSlideIndex].classList.remove('active');
  indicators[heroSlideIndex].classList.remove('active');
  
  heroSlideIndex = n;
  
  heroSlides[heroSlideIndex].classList.add('active');
  indicators[heroSlideIndex].classList.add('active');
}

// Auto-advance every 5 seconds
function startHero() {
  setInterval(function() {
    let next = (heroSlideIndex + 1) % heroSlides.length;
    goToSlide(next);
  }, 5000);
}

/* ================================================
   4. FLOATING HEARTS (rises up from bottom)
   ================================================ */
const heartContainer = document.getElementById('hearts-container');
const heartEmojis = ['❤️', '🧡', '💛', '💖', '💗', '💝', '🌹', '✨'];

function createHeart() {
  const heart = document.createElement('div');
  heart.className = 'floating-heart';
  heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
  
  // Random horizontal position
  heart.style.left = Math.random() * 100 + '%';
  
  // Random size
  heart.style.fontSize = (10 + Math.random() * 14) + 'px';
  
  // Random animation speed
  const duration = 6 + Math.random() * 8;
  heart.style.animation = `floatHeart ${duration}s ease forwards`;
  
  heartContainer.appendChild(heart);
  
  // Remove heart from DOM after animation ends
  setTimeout(function() { heart.remove(); }, duration * 1000);
}

function startHearts() {
  // Create a heart every 2 seconds
  setInterval(createHeart, 2000);
  // Create a few immediately
  for (let i = 0; i < 3; i++) {
    setTimeout(createHeart, i * 600);
  }
}

/* ================================================
   5. ROSE PETALS (falls from top)
   ================================================ */
const petalsContainer = document.getElementById('petals-container');
const petalEmojis = ['🌸', '🌺', '🌹', '✿', '❀', '🍀'];

function createPetal() {
  const petal = document.createElement('div');
  petal.className = 'petal';
  petal.textContent = petalEmojis[Math.floor(Math.random() * petalEmojis.length)];
  
  // Random horizontal start position
  petal.style.left = Math.random() * 100 + '%';
  
  // Random size
  petal.style.fontSize = (8 + Math.random() * 12) + 'px';
  
  // Random speed (slower = more romantic)
  const duration = 8 + Math.random() * 10;
  petal.style.animationDuration = duration + 's';
  petal.style.animationDelay = (Math.random() * 3) + 's';
  
  petalsContainer.appendChild(petal);
  
  // Remove after animation ends
  setTimeout(function() { petal.remove(); }, (duration + 3) * 1000);
}

function startPetals() {
  // Create 12 petals immediately
  for (let i = 0; i < 12; i++) {
    setTimeout(createPetal, i * 300);
  }
  // Then keep adding new petals
  setInterval(createPetal, 1500);
}

/* ================================================
   6. SPARKLE EFFECT (around names)
   ================================================ */
const sparklesContainer = document.getElementById('sparkles');

function createSparkle(x, y) {
  const sparkle = document.createElement('div');
  sparkle.className = 'sparkle';
  sparkle.style.left = x + 'px';
  sparkle.style.top = y + 'px';
  sparkle.style.animationDuration = (1 + Math.random()) + 's';
  sparklesContainer.appendChild(sparkle);
  setTimeout(function() { sparkle.remove(); }, 2000);
}

// Create sparkles near the bride/groom names
function spawnNameSparkles() {
  const brideName = document.getElementById('bride-name');
  const groomName = document.getElementById('groom-name');
  
  [brideName, groomName].forEach(function(el) {
    if (!el) return;
    const rect = el.getBoundingClientRect();
    
    for (let i = 0; i < 4; i++) {
      const x = rect.left + Math.random() * rect.width;
      const y = rect.top + Math.random() * rect.height + window.scrollY;
      createSparkle(x, y);
    }
  });
}

// Spawn sparkles every 2.5 seconds
setInterval(spawnNameSparkles, 2500);

// Also spawn on mouse move near the hero section
document.getElementById('hero').addEventListener('mousemove', function(e) {
  if (Math.random() < 0.08) { // 8% chance on each move event (not too many)
    createSparkle(e.pageX + (Math.random() - 0.5) * 40, e.pageY + (Math.random() - 0.5) * 40);
  }
});

/* ================================================
   7. SCROLL ANIMATIONS
   Uses IntersectionObserver to trigger animations
   when elements scroll into view
   ================================================ */
const observer = new IntersectionObserver(function(entries) {
  entries.forEach(function(entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, {
  threshold: 0.15, // trigger when 15% visible
  rootMargin: '0px 0px -50px 0px'
});

// Observe all timeline items
document.querySelectorAll('.timeline-item').forEach(function(item) {
  observer.observe(item);
});

// Observe family cards
document.querySelectorAll('.family-card').forEach(function(card) {
  observer.observe(card);
});

/* ================================================
   8. GALLERY SLIDESHOW
   ================================================ */
let galleryIndex = 0;
const gallerySlides = document.querySelectorAll('.gallery-slide');
const thumbs = document.querySelectorAll('.thumb');

// Update the counter text (e.g. "2 / 3")
function updateGalleryCounter() {
  document.getElementById('current-slide').textContent = galleryIndex + 1;
  document.getElementById('total-slides').textContent = gallerySlides.length;
}

// Go to a specific gallery slide
function goToGallerySlide(n) {
  // Remove active from current
  gallerySlides[galleryIndex].classList.remove('active');
  thumbs[galleryIndex].classList.remove('active');
  
  galleryIndex = n;
  
  // Add active to new
  gallerySlides[galleryIndex].classList.add('active');
  thumbs[galleryIndex].classList.add('active');
  
  updateGalleryCounter();
}

// Go forward or back (-1 or +1)
function changeSlide(direction) {
  let next = (galleryIndex + direction + gallerySlides.length) % gallerySlides.length;
  goToGallerySlide(next);
}

// Auto-advance gallery every 4 seconds
setInterval(function() {
  changeSlide(1);
}, 4000);

// Initialize counter
updateGalleryCounter();

/* ================================================
   9. LIGHTBOX
   ================================================ */
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCaption = document.getElementById('lightbox-caption');
let lightboxIndex = 0;

// Open lightbox at a specific photo index
function openLightbox(index) {
  lightboxIndex = index;
  const slide = gallerySlides[index];
  const img = slide.querySelector('img');
  const caption = slide.querySelector('.gallery-caption');
  
  lightboxImg.src = img.src;
  lightboxCaption.textContent = caption ? caption.textContent : '';
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden'; // prevent background scroll
}

// Close lightbox
function closeLightbox() {
  lightbox.classList.remove('open');
  document.body.style.overflow = ''; // restore scroll
}

// Navigate within lightbox
function lightboxNav(direction) {
  lightboxIndex = (lightboxIndex + direction + gallerySlides.length) % gallerySlides.length;
  openLightbox(lightboxIndex);
}

// Close lightbox with Escape key
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') lightboxNav(-1);
  if (e.key === 'ArrowRight') lightboxNav(1);
});

/* ================================================
   10. COUNTDOWN TIMER
   Updates every second
   ================================================ */
function updateCountdown() {
  const now = new Date();
  const diff = CONFIG.weddingDate - now;
  
  // If wedding has passed, show celebration message
  if (diff <= 0) {
    document.querySelector('.countdown-boxes').innerHTML =
      '<p style="font-family: var(--font-display); font-size: 36px; color: var(--gold)">🎉 Masha Allah! The Nikah has taken place! 🎉</p>';
    return;
  }
  
  // Calculate days, hours, minutes, seconds
  const days    = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours   = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);
  
  // Helper: pad single digits with zero (e.g. 5 → "05")
  const pad = n => String(n).padStart(2, '0');
  
  // Update the DOM elements
  document.getElementById('cd-days').textContent  = pad(days);
  document.getElementById('cd-hours').textContent = pad(hours);
  document.getElementById('cd-mins').textContent  = pad(minutes);
  document.getElementById('cd-secs').textContent  = pad(seconds);
}

// Run immediately and then every second
updateCountdown();
setInterval(updateCountdown, 1000);

/* ================================================
   11. WISHES — Save and Load from LocalStorage
   LocalStorage is browser storage that persists
   even when you close and reopen the browser
   ================================================ */

// Load existing wishes when page loads
loadWishes();

function saveWish() {
  const nameInput = document.getElementById('wish-name');
  const messageInput = document.getElementById('wish-message');
  
  const name = nameInput.value.trim();
  const message = messageInput.value.trim();
  
  // Validation
  if (!name) {
    alert('Please enter your name 😊');
    nameInput.focus();
    return;
  }
  if (!message) {
    alert('Please write your wish 💌');
    messageInput.focus();
    return;
  }
  
  // Get existing wishes from localStorage (or empty array)
  const wishes = JSON.parse(localStorage.getItem('weddingWishes') || '[]');
  
  // Add new wish
  wishes.unshift({ // unshift = add to beginning
    name: name,
    message: message,
    date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
  });
  
  // Save back to localStorage
  localStorage.setItem('weddingWishes', JSON.stringify(wishes));
  
  // Clear form
  nameInput.value = '';
  messageInput.value = '';
  
  // Re-render wishes
  loadWishes();
  
  // Scroll to wishes grid smoothly
  document.getElementById('wishes-grid').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function loadWishes() {
  const wishes = JSON.parse(localStorage.getItem('weddingWishes') || '[]');
  const grid = document.getElementById('wishes-grid');
  const empty = document.getElementById('wishes-empty');
  
  if (wishes.length === 0) {
    grid.innerHTML = '';
    empty.style.display = 'block';
    return;
  }
  
  empty.style.display = 'none';
  
  // Build HTML cards for all wishes
  grid.innerHTML = wishes.map(function(wish) {
    return `
      <div class="wish-card">
        <div class="wish-card-name">${escapeHtml(wish.name)}</div>
        <div class="wish-card-message">"${escapeHtml(wish.message)}"</div>
        <div class="wish-card-heart">💌 ${wish.date}</div>
      </div>
    `;
  }).join('');
}

// Security function: prevent XSS by escaping HTML characters
function escapeHtml(text) {
  const div = document.createElement('div');
  div.appendChild(document.createTextNode(text));
  return div.innerHTML;
}

/* ================================================
   12. MUSIC BUTTON
   (Autoplay is blocked by most browsers, so we
    use the button to play on first click)
   ================================================ */
const musicBtn = document.getElementById('music-btn');
const musicIcon = document.getElementById('music-icon');
const musicLabel = document.getElementById('music-label');

// Create audio element
// NOTE: Put a file called 'music.mp3' in your project folder!
const audio = new Audio('music.mp3');
audio.loop = true;
audio.volume = 0.25; // 25% volume — nice background level

let musicPlaying = false;

musicBtn.addEventListener('click', function() {
  if (musicPlaying) {
    audio.pause();
    musicIcon.className = 'fas fa-music';
    musicLabel.textContent = 'Music';
    musicBtn.style.borderColor = 'rgba(212,165,74,0.4)';
  } else {
    audio.play().catch(function(err) {
      // If browser blocks autoplay, show a friendly message
      console.log('Audio play blocked:', err);
      alert('Please allow audio in your browser to play music 🎵');
    });
    musicIcon.className = 'fas fa-pause';
    musicLabel.textContent = 'Pause';
    musicBtn.style.borderColor = 'var(--gold)';
    musicBtn.style.boxShadow = '0 0 20px rgba(212,165,74,0.4)';
  }
  musicPlaying = !musicPlaying;
});

/* ================================================
   13. PARALLAX SCROLLING
   Creates depth effect when scrolling
   ================================================ */
window.addEventListener('scroll', function() {
  const scrollY = window.scrollY;
  
  // Hero content moves up slightly as you scroll (parallax)
  const heroContent = document.querySelector('.hero-content');
  if (heroContent) {
    heroContent.style.transform = `translateY(${scrollY * 0.3}px)`;
    heroContent.style.opacity = 1 - scrollY * 0.002;
  }
});

/* ================================================
   14. SMOOTH SCROLL for Navigation Links
   (CSS already handles this with scroll-behavior: smooth,
    but this adds extra support for older browsers)
   ================================================ */
document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* ================================================
   15. TOUCH SWIPE SUPPORT for Gallery
   Allows swiping on mobile phones
   ================================================ */
let touchStartX = 0;
let touchEndX = 0;

const galleryEl = document.querySelector('.gallery-main');
if (galleryEl) {
  galleryEl.addEventListener('touchstart', function(e) {
    touchStartX = e.changedTouches[0].screenX;
  });
  
  galleryEl.addEventListener('touchend', function(e) {
    touchEndX = e.changedTouches[0].screenX;
    const diff = touchStartX - touchEndX;
    
    if (diff > 50) changeSlide(1);  // swipe left = next
    if (diff < -50) changeSlide(-1); // swipe right = prev
  });
}

/* ================================================
   CONSOLE MESSAGE (just a fun touch!)
   ================================================ */
console.log('%c💍 Afreen & Baji Wedding Website', 'color: #d4a54a; font-size: 18px; font-family: cursive;');
console.log('%cMay Allah bless this marriage with love and happiness! 🌹', 'color: #c8536a; font-size: 14px;');
function playMusic() {
    var music = document.getElementById("bg-music");
    music.play();
}