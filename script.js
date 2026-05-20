/* ══════════════════════════════════════════
   VELORA BISTRO — JavaScript
   ══════════════════════════════════════════ */

// ── LOADER ──
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('gone');
    document.body.style.overflow = 'auto';
    initReveal();
  }, 2000);
});
document.body.style.overflow = 'hidden';

// ── CUSTOM CURSOR ──
const cursor = document.getElementById('cursor');
const follower = document.getElementById('cursorFollower');
let fx = 0, fy = 0, cx = 0, cy = 0;

document.addEventListener('mousemove', e => {
  cx = e.clientX; cy = e.clientY;
  cursor.style.left = cx + 'px';
  cursor.style.top = cy + 'px';
});

function animateFollower() {
  fx += (cx - fx) * 0.12;
  fy += (cy - fy) * 0.12;
  follower.style.left = fx + 'px';
  follower.style.top = fy + 'px';
  requestAnimationFrame(animateFollower);
}
animateFollower();

document.querySelectorAll('a, button, .menu-card, .g-item, .tab').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.classList.add('hover');
    follower.classList.add('hover');
  });
  el.addEventListener('mouseleave', () => {
    cursor.classList.remove('hover');
    follower.classList.remove('hover');
  });
});

// ── NAVBAR ──
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

// ── MOBILE NAV ──
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  const spans = navToggle.querySelectorAll('span');
  const isOpen = navLinks.classList.contains('open');
  spans[0].style.transform = isOpen ? 'rotate(45deg) translate(4px, 4px)' : '';
  spans[1].style.opacity = isOpen ? '0' : '1';
  spans[2].style.transform = isOpen ? 'rotate(-45deg) translate(4px, -4px)' : '';
});
navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    navLinks.classList.remove('open');
    const spans = navToggle.querySelectorAll('span');
    spans[0].style.transform = '';
    spans[1].style.opacity = '1';
    spans[2].style.transform = '';
  });
});

// ── MENU TABS ──
document.querySelectorAll('.tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.menu-panel').forEach(p => p.classList.remove('active'));
    tab.classList.add('active');
    const panel = document.getElementById('tab-' + tab.dataset.tab);
    panel.classList.add('active');
    // stagger animate cards
    panel.querySelectorAll('.menu-card').forEach((card, i) => {
      card.style.opacity = '0';
      card.style.transform = 'translateY(20px)';
      setTimeout(() => {
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
      }, i * 80);
    });
  });
});

// ── SCROLL REVEAL ──
function initReveal() {
  const revealEls = document.querySelectorAll(
    '.section-header, .menu-card, .about-visual, .about-content, ' +
    '.g-item, .testi-card, .contact-item, .res-content, .res-form-wrap, ' +
    '.pillar, .chef-card, .rh-item'
  );

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        entry.target.style.transitionDelay = (entry.target.dataset.delay || 0) + 'ms';
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealEls.forEach((el, i) => {
    if (!el.classList.contains('reveal')) {
      el.classList.add('reveal');
    }
    el.dataset.delay = (i % 4) * 100;
    observer.observe(el);
  });

  // also do hero reveals
  document.querySelectorAll('.hero-content .reveal').forEach(el => {
    el.classList.add('visible');
  });
}

// ── RESERVATION FORM ──
const resForm = document.getElementById('resForm');
const formSuccess = document.getElementById('formSuccess');

if (resForm) {
  resForm.addEventListener('submit', e => {
    e.preventDefault();
    resForm.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
    resForm.style.opacity = '0';
    resForm.style.transform = 'translateY(-20px)';
    setTimeout(() => {
      resForm.style.display = 'none';
      formSuccess.classList.add('show');
      formSuccess.style.opacity = '0';
      formSuccess.style.transition = 'opacity 0.5s ease';
      setTimeout(() => { formSuccess.style.opacity = '1'; }, 50);
    }, 400);
  });
}

// ── PARALLAX HERO ──
window.addEventListener('scroll', () => {
  const heroImg = document.querySelector('.hero-img');
  if (heroImg) {
    const scrolled = window.scrollY;
    heroImg.style.transform = `scale(1) translateY(${scrolled * 0.3}px)`;
  }
});

// ── GALLERY LIGHTBOX ──
const galleryItems = document.querySelectorAll('.g-item');

// Create lightbox
const lightbox = document.createElement('div');
lightbox.innerHTML = `
  <div id="lightbox" style="
    display:none; position:fixed; inset:0; z-index:5000;
    background:rgba(10,8,6,0.97); align-items:center; justify-content:center;
    cursor:pointer;
  ">
    <button id="lbClose" style="
      position:absolute; top:2rem; right:2rem;
      color:#c9a84c; font-size:2rem; background:none; border:none;
      font-family:'Jost',sans-serif; cursor:pointer; line-height:1;
    ">✕</button>
    <img id="lbImg" src="" alt="" style="
      max-width:90vw; max-height:85vh; object-fit:contain;
      border:1px solid rgba(201,168,76,0.2);
      box-shadow: 0 40px 100px rgba(0,0,0,0.8);
    "/>
    <p id="lbCaption" style="
      position:absolute; bottom:2rem; left:50%; transform:translateX(-50%);
      font-size:0.7rem; letter-spacing:0.3em; text-transform:uppercase;
      color:#c9a84c;
    "></p>
  </div>
`;
document.body.appendChild(lightbox);

const lb = document.getElementById('lightbox');
const lbImg = document.getElementById('lbImg');
const lbCaption = document.getElementById('lbCaption');
const lbClose = document.getElementById('lbClose');

galleryItems.forEach(item => {
  item.style.cursor = 'pointer';
  item.addEventListener('click', () => {
    const img = item.querySelector('img');
    const caption = item.querySelector('.g-overlay span');
    lbImg.src = img.src;
    lbCaption.textContent = caption ? caption.textContent : '';
    lb.style.display = 'flex';
    document.body.style.overflow = 'hidden';
    setTimeout(() => { lb.style.opacity = '1'; }, 10);
  });
});

lb.style.transition = 'opacity 0.3s ease';
lb.style.opacity = '0';
lb.addEventListener('click', closeLightbox);
lbClose.addEventListener('click', closeLightbox);
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });

function closeLightbox() {
  lb.style.opacity = '0';
  setTimeout(() => {
    lb.style.display = 'none';
    document.body.style.overflow = 'auto';
  }, 300);
}

// ── SMOOTH ANCHOR SCROLL ──
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ── ACTIVE NAV HIGHLIGHT ──
const sections = document.querySelectorAll('section[id]');
const navLinkEls = document.querySelectorAll('.nav-link');

const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinkEls.forEach(link => {
        link.classList.toggle(
          'active-link',
          link.getAttribute('href') === '#' + entry.target.id
        );
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => sectionObserver.observe(s));

// Add active-link style
const style = document.createElement('style');
style.textContent = `.nav-link.active-link { color: var(--gold-pale) !important; }
.nav-link.active-link::after { width: 100% !important; }`;
document.head.appendChild(style);
