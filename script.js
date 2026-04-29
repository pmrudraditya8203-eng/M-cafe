/* =============================================
   MAISON CAFÉ — script.js
   ============================================= */

/* =============================================
   NAVBAR — scroll effect
   ============================================= */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
}, { passive: true });

/* =============================================
   HAMBURGER MENU
   ============================================= */
const hamburger   = document.getElementById('hamburger');
const sideMenu    = document.getElementById('sideMenu');
const menuOverlay = document.getElementById('menuOverlay');
const menuClose   = document.getElementById('menuClose');
const menuLinks   = document.querySelectorAll('.menu-link');

function openMenu() {
  sideMenu.classList.add('active');
  menuOverlay.classList.add('active');
  hamburger.setAttribute('aria-expanded', 'true');
  document.body.style.overflow = 'hidden';
}

function closeMenu() {
  sideMenu.classList.remove('active');
  menuOverlay.classList.remove('active');
  hamburger.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}

hamburger.addEventListener('click', openMenu);
menuClose.addEventListener('click', closeMenu);
menuOverlay.addEventListener('click', closeMenu);

menuLinks.forEach(link => {
  link.addEventListener('click', () => {
    if (!link.id === 'openFullMenu') closeMenu();
    else closeMenu();
  });
});

// Close on resize if desktop width
window.addEventListener('resize', () => {
  if (window.innerWidth > 900) closeMenu();
});

/* =============================================
   HERO SLIDER
   ============================================= */
const slides     = document.querySelectorAll('.slide');
const dotsWrap   = document.getElementById('sliderDots');
const prevBtn    = document.getElementById('prevBtn');
const nextBtn    = document.getElementById('nextBtn');
let current      = 0;
let autoSlide;

// Build dots
slides.forEach((_, i) => {
  const dot = document.createElement('button');
  dot.className = 'dot' + (i === 0 ? ' active' : '');
  dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
  dot.addEventListener('click', () => goTo(i));
  dotsWrap.appendChild(dot);
});
const dots = dotsWrap.querySelectorAll('.dot');

function goTo(n) {
  slides[current].classList.remove('active');
  dots[current].classList.remove('active');
  current = (n + slides.length) % slides.length;
  slides[current].classList.add('active');
  dots[current].classList.add('active');
}

function startAuto() {
  autoSlide = setInterval(() => goTo(current + 1), 3000);
}
function stopAuto() { clearInterval(autoSlide); }

prevBtn.addEventListener('click', () => { stopAuto(); goTo(current - 1); startAuto(); });
nextBtn.addEventListener('click', () => { stopAuto(); goTo(current + 1); startAuto(); });

startAuto();

// Pause on hover
const hero = document.querySelector('.hero');
hero.addEventListener('mouseenter', stopAuto);
hero.addEventListener('mouseleave', startAuto);

/* =============================================
   FULL MENU MODAL
   ============================================= */
const fullMenuOverlay  = document.getElementById('fullMenuOverlay');
const fullMenuClose    = document.getElementById('fullMenuClose');
const openFullMenuBtn  = document.getElementById('openFullMenuBtn');
const openFullMenuLink = document.getElementById('openFullMenu');

function openFullMenu(e) {
  if (e) e.preventDefault();
  fullMenuOverlay.classList.add('active');
  document.body.style.overflow = 'hidden';
  closeMenu();
}
function closeFullMenu() {
  fullMenuOverlay.classList.remove('active');
  document.body.style.overflow = '';
}

openFullMenuBtn.addEventListener('click', openFullMenu);
openFullMenuLink.addEventListener('click', openFullMenu);
fullMenuClose.addEventListener('click', closeFullMenu);
fullMenuOverlay.addEventListener('click', (e) => {
  if (e.target === fullMenuOverlay) closeFullMenu();
});

/* =============================================
   FAQ ACCORDION
   ============================================= */
document.querySelectorAll('.accordion-trigger').forEach(trigger => {
  trigger.addEventListener('click', () => {
    const isOpen = trigger.getAttribute('aria-expanded') === 'true';

    // Close all
    document.querySelectorAll('.accordion-trigger').forEach(t => {
      t.setAttribute('aria-expanded', 'false');
      const body = t.nextElementSibling;
      body.style.maxHeight = '0';
    });

    // Open clicked if it was closed
    if (!isOpen) {
      trigger.setAttribute('aria-expanded', 'true');
      const body = trigger.nextElementSibling;
      body.style.maxHeight = body.scrollHeight + 'px';
    }
  });
});

/* =============================================
   CHATBOT
   ============================================= */
const chatToggle   = document.getElementById('chatToggle');
const chatWindow   = document.getElementById('chatWindow');
const chatClose    = document.getElementById('chatClose');
const chatInput    = document.getElementById('chatInput');
const chatSend     = document.getElementById('chatSend');
const chatMessages = document.getElementById('chatMessages');
const chatIcon     = chatToggle.querySelector('.chat-icon');
const chatCloseIcon = chatToggle.querySelector('.chat-close-icon');

let chatOpen = false;

function toggleChat() {
  chatOpen = !chatOpen;
  chatWindow.classList.toggle('open', chatOpen);
  chatWindow.setAttribute('aria-hidden', !chatOpen);
  chatIcon.style.display    = chatOpen ? 'none' : 'inline';
  chatCloseIcon.style.display = chatOpen ? 'inline' : 'none';
  if (chatOpen) chatInput.focus();
}

chatToggle.addEventListener('click', toggleChat);
chatClose.addEventListener('click', () => { chatOpen = true; toggleChat(); });

function appendMsg(text, type) {
  const msg = document.createElement('div');
  msg.className = `chat-msg chat-msg--${type}`;
  msg.innerHTML = `<span>${text}</span>`;
  chatMessages.appendChild(msg);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Keyword-based bot responses
const responses = [
  { keys: ['coffee', 'cappuccino', 'latte', 'espresso'],
    reply: '☕ Our coffees start at ₹80. A Cappuccino is ₹120, Latte is ₹130, and Cold Brew is ₹150.' },
  { keys: ['cold brew'],
    reply: '🧊 Cold Brew is ₹150 — smooth, rich, and served over ice.' },
  { keys: ['matcha'],
    reply: '🍵 Matcha Latte is ₹160 — creamy, earthy, and beautifully made.' },
  { keys: ['burger'],
    reply: '🍔 The Classic Burger is ₹180 — served with fries and house slaw.' },
  { keys: ['avocado', 'toast'],
    reply: '🥑 Avocado Toast is ₹200 — on sourdough with feta and chilli flakes.' },
  { keys: ['tiramisu'],
    reply: '☕🍰 Our Tiramisu is ₹190 — handmade, creamy, and worth every rupee.' },
  { keys: ['lava', 'cake', 'dessert', 'sweet'],
    reply: '🍫 Chocolate Lava Cake is ₹210 — warm, gooey, and served with vanilla ice cream.' },
  { keys: ['cheesecake'],
    reply: '🍰 New York Cheesecake is ₹180 — dense, creamy, with a buttery biscuit base.' },
  { keys: ['hours', 'open', 'time', 'timing'],
    reply: '⏰ We\'re open Mon–Fri 8 AM – 10 PM, and Sat–Sun 9 AM – 11 PM.' },
  { keys: ['location', 'address', 'where'],
    reply: '📍 We\'re at 123 Heritage Lane, Colaba, Mumbai — near Regal Circle.' },
  { keys: ['reservation', 'book', 'table'],
    reply: '📞 Call or WhatsApp us at +91 98765 43210 at least 2 hours before. Groups of 4+ are welcome!' },
  { keys: ['delivery', 'order', 'online'],
    reply: '🛵 We deliver via Swiggy & Zomato. You can also WhatsApp us for custom or bulk orders.' },
  { keys: ['vegan', 'gluten', 'allergy'],
    reply: '🌿 Yes, we have vegan and gluten-free options! Please let our staff know about any allergies.' },
  { keys: ['wifi', 'wi-fi', 'internet'],
    reply: '📶 Yes! Free high-speed WiFi is available. Ask our staff for the password.' },
  { keys: ['price', 'cost', 'menu', 'how much'],
    reply: '💰 Check our full menu for all prices — tap "View Full Menu" above. Or ask me about a specific item!' },
  { keys: ['hello', 'hi', 'hey', 'namaste'],
    reply: '👋 Hello! Welcome to Maison Café. How can I help you today?' },
  { keys: ['thank', 'thanks', 'bye', 'goodbye'],
    reply: '😊 You\'re most welcome! Visit us soon — a great cup is waiting for you.' },
];

function getBotReply(input) {
  const lower = input.toLowerCase();
  for (const r of responses) {
    if (r.keys.some(k => lower.includes(k))) return r.reply;
  }
  return "Hmm, I'm not sure about that! 😊 Try asking about our menu items, hours, location, or reservations.";
}

function sendMessage() {
  const text = chatInput.value.trim();
  if (!text) return;
  appendMsg(text, 'user');
  chatInput.value = '';
  setTimeout(() => appendMsg(getBotReply(text), 'bot'), 600);
}

chatSend.addEventListener('click', sendMessage);
chatInput.addEventListener('keydown', e => { if (e.key === 'Enter') sendMessage(); });

/* =============================================
   SCROLL ANIMATIONS — Intersection Observer
   ============================================= */
const faders = document.querySelectorAll('.fade-in');
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, idx) => {
      if (entry.isIntersecting) {
        // Stagger cards in grids
        const delay = entry.target.closest('.products-grid, .gallery-grid, .reviews-grid')
          ? [...entry.target.parentElement.children].indexOf(entry.target) * 60
          : 0;
        setTimeout(() => entry.target.classList.add('visible'), delay);
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
);
faders.forEach(el => observer.observe(el));

/* =============================================
   ACTIVE NAV HIGHLIGHT
   ============================================= */
const sections = document.querySelectorAll('section[id]');
const navObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        menuLinks.forEach(link => {
          link.style.color = '';
          if (link.getAttribute('href') === '#' + entry.target.id) {
            link.style.color = 'var(--gold)';
          }
        });
      }
    });
  },
  { threshold: 0.45 }
);
sections.forEach(s => navObserver.observe(s));
