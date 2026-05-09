/* Loading Screen */
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  setTimeout(() => {
    loader.style.opacity = '0';
    setTimeout(() => {
      loader.style.display = 'none';
    }, 500);
  }, 1000); // slight delay for effect
});

// Sticky Navbar & Mobile Menu
const header = document.querySelector('.header');
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navMenu.classList.toggle('active');
  
  // Animate hamburger lines
  const bars = hamburger.querySelectorAll('.bar');
  if (hamburger.classList.contains('active')) {
    bars[0].style.transform = 'translateY(8px) rotate(45deg)';
    bars[1].style.opacity = '0';
    bars[2].style.transform = 'translateY(-8px) rotate(-45deg)';
  } else {
    bars[0].style.transform = 'none';
    bars[1].style.opacity = '1';
    bars[2].style.transform = 'none';
  }
});

// Close mobile menu on link click
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
  hamburger.classList.remove('active');
  navMenu.classList.remove('active');
  const bars = hamburger.querySelectorAll('.bar');
  bars[0].style.transform = 'none';
  bars[1].style.opacity = '1';
  bars[2].style.transform = 'none';
}));

// Typing Effect
const typingText = document.querySelector('.typing-text');
const words = ['GAME.', 'PERFORMANCE.', 'BATTLESTATION.', 'SETUP.'];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typeSpeed = 100;

function type() {
  const currentWord = words[wordIndex];
  
  if (isDeleting) {
    typingText.textContent = currentWord.substring(0, charIndex - 1);
    charIndex--;
    typeSpeed = 50;
  } else {
    typingText.textContent = currentWord.substring(0, charIndex + 1);
    charIndex++;
    typeSpeed = 150;
  }

  if (!isDeleting && charIndex === currentWord.length) {
    typeSpeed = 2000; // Pause at end of word
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    wordIndex = (wordIndex + 1) % words.length;
    typeSpeed = 500; // Pause before new word
  }

  setTimeout(type, typeSpeed);
}

document.addEventListener('DOMContentLoaded', () => {
  setTimeout(type, 1500);
});

// Scroll Reveal Animation
const revealElements = document.querySelectorAll('.reveal');

function reveal() {
  const windowHeight = window.innerHeight;
  const elementVisible = 150;

  revealElements.forEach(element => {
    const elementTop = element.getBoundingClientRect().top;
    if (elementTop < windowHeight - elementVisible) {
      element.classList.add('active');
    }
  });
}

window.addEventListener('scroll', reveal);
reveal(); // Trigger on load

// Product Filtering
const filterBtns = document.querySelectorAll('.filter-btn');
const productCards = document.querySelectorAll('.product-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    // Remove active class
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;

    productCards.forEach(card => {
      if (filter === 'all' || card.dataset.category === filter) {
        card.style.display = 'block';
        setTimeout(() => {
          card.style.opacity = '1';
          card.style.transform = 'scale(1)';
        }, 50);
      } else {
        card.style.opacity = '0';
        card.style.transform = 'scale(0.8)';
        setTimeout(() => {
          card.style.display = 'none';
        }, 300);
      }
    });
  });
});

// Number Counter Animation
const stats = document.querySelectorAll('.stat-number');
let hasCounted = false;

function counterAnimation() {
  const windowHeight = window.innerHeight;
  const statsSection = document.querySelector('.stats-section');
  
  if(!statsSection) return;
  
  const sectionTop = statsSection.getBoundingClientRect().top;

  if (sectionTop < windowHeight - 100 && !hasCounted) {
    hasCounted = true;
    stats.forEach(stat => {
      const target = +stat.dataset.target;
      const duration = 2000;
      const increment = target / (duration / 16); // 60fps
      
      let current = 0;
      
      const updateCount = () => {
        current += increment;
        if (current < target) {
          stat.innerText = Math.ceil(current).toLocaleString() + '+';
          requestAnimationFrame(updateCount);
        } else {
          stat.innerText = target.toLocaleString() + '+';
        }
      };
      updateCount();
    });
  }
}

window.addEventListener('scroll', counterAnimation);

// Cart UI Logic
const cartBtn = document.querySelector('.cart-btn');
const cartSidebar = document.getElementById('cart-sidebar');
const closeCart = document.querySelector('.close-cart');
const cartOverlay = document.querySelector('.cart-overlay');
const addToCartBtns = document.querySelectorAll('.btn-add-cart');
const cartCount = document.querySelector('.cart-count');
const cartItemsContainer = document.querySelector('.cart-items');
const totalPriceEl = document.querySelector('.total-price');

let cart = [];

function openCart() {
  cartSidebar.classList.add('active');
  cartOverlay.classList.add('active');
}

function closeCartFunc() {
  cartSidebar.classList.remove('active');
  cartOverlay.classList.remove('active');
}

cartBtn.addEventListener('click', openCart);
closeCart.addEventListener('click', closeCartFunc);
cartOverlay.addEventListener('click', closeCartFunc);

addToCartBtns.forEach(btn => {
  btn.addEventListener('click', (e) => {
    const card = e.target.closest('.product-card');
    const title = card.querySelector('.product-title').innerText;
    const priceStr = card.querySelector('.price').innerText.replace('$', '').replace(',', '');
    const price = parseFloat(priceStr);
    const imgSrc = card.querySelector('img').src;

    // Add to cart array
    cart.push({ title, price, imgSrc });
    
    // Update UI
    updateCartUI();
    
    // Animate button
    const originalText = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-check"></i> Added';
    btn.style.background = 'var(--secondary-color)';
    btn.style.color = 'white';
    
    setTimeout(() => {
      btn.innerHTML = originalText;
      btn.style.background = '';
      btn.style.color = '';
    }, 2000);
  });
});

function updateCartUI() {
  // Update count
  cartCount.innerText = cart.length;
  
  // Render items
  if (cart.length === 0) {
    cartItemsContainer.innerHTML = '<p class="empty-cart-msg">Your cart is empty.</p>';
    totalPriceEl.innerText = '$0.00';
    return;
  }

  let html = '';
  let total = 0;

  cart.forEach((item, index) => {
    total += item.price;
    html += `
      <div class="cart-item">
        <img src="${item.imgSrc}" alt="${item.title}">
        <div class="cart-item-info">
          <h4>${item.title}</h4>
          <div class="cart-item-price">$${item.price.toLocaleString()}</div>
          <button class="remove-item" onclick="removeFromCart(${index})">Remove</button>
        </div>
      </div>
    `;
  });

  cartItemsContainer.innerHTML = html;
  totalPriceEl.innerText = '$' + total.toLocaleString();
}

window.removeFromCart = function(index) {
  cart.splice(index, 1);
  updateCartUI();
}

// Simple Particle Background (Vanilla JS Canvas)
const createParticles = () => {
  const container = document.getElementById('particles-js');
  if(!container) return;
  
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  container.appendChild(canvas);
  
  let particlesArray = [];
  
  class Particle {
    constructor() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 2;
      this.speedX = Math.random() * 1 - 0.5;
      this.speedY = Math.random() * 1 - 0.5;
      this.color = Math.random() > 0.5 ? '#00f2ff' : '#7000ff';
    }
    
    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      
      if(this.x > canvas.width) this.x = 0;
      if(this.x < 0) this.x = canvas.width;
      if(this.y > canvas.height) this.y = 0;
      if(this.y < 0) this.y = canvas.height;
    }
    
    draw() {
      ctx.fillStyle = this.color;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  
  const init = () => {
    particlesArray = [];
    const numberOfParticles = (canvas.width * canvas.height) / 10000;
    for(let i = 0; i < numberOfParticles; i++) {
      particlesArray.push(new Particle());
    }
  };
  
  const animate = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for(let i = 0; i < particlesArray.length; i++) {
      particlesArray[i].update();
      particlesArray[i].draw();
    }
    requestAnimationFrame(animate);
  };
  
  init();
  animate();
  
  window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    init();
  });
};

document.addEventListener('DOMContentLoaded', createParticles);
