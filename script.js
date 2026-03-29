// ===== CURSOR =====
const cursor = document.getElementById('cursor');
const dot = document.getElementById('cursorDot');
let mx = 0, my = 0, cx = 0, cy = 0;
document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  dot.style.left = mx + 'px'; dot.style.top = my + 'px';
});
function animCursor() {
  cx += (mx - cx) * 0.12; cy += (my - cy) * 0.12;
  cursor.style.left = cx + 'px'; cursor.style.top = cy + 'px';
  requestAnimationFrame(animCursor);
}
animCursor();

// ===== PARTICLES =====
const particleContainer = document.getElementById('particles');
for (let i = 0; i < 30; i++) {
  const p = document.createElement('div');
  p.className = 'particle';
  p.style.left = Math.random() * 100 + 'vw';
  p.style.width = p.style.height = (Math.random() * 3 + 1) + 'px';
  p.style.animationDuration = (Math.random() * 15 + 10) + 's';
  p.style.animationDelay = (Math.random() * 10) + 's';
  p.style.opacity = Math.random() * 0.6;
  particleContainer.appendChild(p);
}

// ===== COUNTDOWN =====
function updateCountdown() {
  const target = new Date('2026-04-19T09:00:00');
  const diff = target - new Date();
  if (diff <= 0) {
    ['days','hours','minutes','seconds'].forEach(id => document.getElementById(id).textContent = '00');
    return;
  }
  document.getElementById('days').textContent    = String(Math.floor(diff / 86400000)).padStart(2,'0');
  document.getElementById('hours').textContent   = String(Math.floor((diff % 86400000) / 3600000)).padStart(2,'0');
  document.getElementById('minutes').textContent = String(Math.floor((diff % 3600000) / 60000)).padStart(2,'0');
  document.getElementById('seconds').textContent = String(Math.floor((diff % 60000) / 1000)).padStart(2,'0');
}
updateCountdown();
setInterval(updateCountdown, 1000);

// ===== DATA =====
const bureau = [
  { name: 'Dhia Elhack Nsibi',      role: 'Président',                      image: 'Images/Dhia.jpg' },
  { name: 'Khaled Becha',            role: 'Responsable Formation',           image: 'Images/khaled.jpg' },
  { name: 'Faten Landolsi',          role: 'Secrétaire Générale',             image: 'Images/faten.jpg' },
  { name: 'Mohamed Hedi Boussofara', role: 'Trésorier',                       image: 'Images/Hedi.jpg' },
  { name: 'Mohamed Ali Jaziri',      role: 'Responsable Projet',              image: 'Images/Jaz.jpg' },
  { name: 'Mohamed Slim Issa',       role: 'Responsable Ressources Humaines', image: 'Images/Slayem.jpg' },
  { name: 'Mouadh Chagra',           role: 'Responsable Média',               image: 'Images/mouadh.jpg' },
  { name: 'Marwa Khorcheni',         role: 'Responsable Qualité',             image: 'Images/marwa.jpg' },
  { name: 'Ayoub Gaaloul',           role: 'Responsable Qualité',             image: 'Images/gaaloul.jpg' },
];

const committee = [
  { name: 'Mohamed Slim Issa',       role: 'Coordinateur',           image: 'Images/Slim.jpg' },
  { name: 'Issra Mrabet',            role: 'Responsable Média',      image: 'Images/issra.jpg' },
  { name: 'Anis Boubaker',           role: 'Responsable Jour-J',     image: 'Images/Anis.jpg' },
  { name: 'Imen Hammouda',           role: 'Responsable Presse',     image: 'Images/Imen.jpg' },
  { name: 'Mohamed Hedi Boussofara', role: 'Trésorier',              image: 'Images/Hedi.jpg' },
  { name: 'Zayneb Hcine',            role: 'Responsable Sponsoring', image: 'Images/zayneb.jpg' },
  { name: 'Ahmed Dhia BHM',          role: 'Responsable Logistique', image: 'Images/Bhm.jpg' },
];

// ===== INFINITE CAROUSEL =====
// Technique du clone : on duplique les cartes au début et à la fin de la track.
// Quand on atteint un clone, on téléporte silencieusement vers la vraie carte
// équivalente (sans animation), puis on continue normalement.

const VISIBLE = 3; // cartes visibles sur desktop

function getVisible() {
  if (window.innerWidth <= 900)  return 1;
  if (window.innerWidth <= 1100) return 2;
  return VISIBLE;
}

function buildCarousel(data, wrapId) {
  const wrap = document.getElementById(wrapId);
  if (!wrap) return;

  wrap.innerHTML = `
    <div class="carousel">
      <button class="carousel-btn carousel-prev" aria-label="Précédent">&#8249;</button>
      <div class="carousel-track-wrap">
        <div class="carousel-track"></div>
      </div>
      <button class="carousel-btn carousel-next" aria-label="Suivant">&#8250;</button>
    </div>
    <div class="carousel-dots"></div>
  `;

  const track    = wrap.querySelector('.carousel-track');
  const dotsEl   = wrap.querySelector('.carousel-dots');
  const btnPrev  = wrap.querySelector('.carousel-prev');
  const btnNext  = wrap.querySelector('.carousel-next');

  const n = data.length; // nombre réel de cartes

  function makeCard(m) {
    const avatarContent = m.image
      ? `<img src="${m.image}" alt="${m.name}">`
      : `<span>${m.emoji || '👤'}</span>`;
    const card = document.createElement('div');
    card.className = 'carousel-card member-card';
    card.innerHTML = `
      <div class="member-avatar">${avatarContent}</div>
      <div class="member-name">${m.name}</div>
      <div class="member-role">${m.role}</div>
    `;
    return card;
  }

  // Structure : [clone des N dernières] + [vraies cartes] + [clone des N premières]
  // On clone VISIBLE cartes de chaque côté pour couvrir tous les cas
  const clonesBefore = data.slice(-VISIBLE).map(makeCard);
  const realCards    = data.map(makeCard);
  const clonesAfter  = data.slice(0, VISIBLE).map(makeCard);

  clonesBefore.forEach(c => { c.classList.add('clone'); track.appendChild(c); });
  realCards.forEach(c    => track.appendChild(c));
  clonesAfter.forEach(c  => { c.classList.add('clone'); track.appendChild(c); });

  // Dots (basés sur les vraies cartes uniquement)
  const totalPages = Math.ceil(n / getVisible());
  let dots = [];
  for (let i = 0; i < Math.ceil(n / VISIBLE); i++) {
    const d = document.createElement('button');
    d.className = 'carousel-dot' + (i === 0 ? ' active' : '');
    d.setAttribute('aria-label', 'Page ' + (i + 1));
    d.addEventListener('click', () => goTo(i));
    dotsEl.appendChild(d);
    dots.push(d);
  }

  // Index courant dans les vraies cartes (0-based)
  // On démarre à la position des clones du début → index réel 0
  let current = 0; // index de la première carte réelle visible
  let isAnimating = false;

  function cardWidth() {
    // Largeur d'une carte en % de la track-wrap
    return 100 / getVisible();
  }

  function totalCards() {
    return clonesBefore.length + n + clonesAfter.length;
  }

  // Positionner la track sans animation (téléportation)
  function jumpTo(realIndex) {
    const offset = (clonesBefore.length + realIndex) * cardWidth();
    track.style.transition = 'none';
    track.style.transform  = `translateX(-${offset}%)`;
  }

  // Animer vers un index absolu dans la track (clones compris)
  function slideTo(absIndex, onDone) {
    const offset = absIndex * cardWidth();
    track.style.transition = 'transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)';
    track.style.transform  = `translateX(-${offset}%)`;
    track.addEventListener('transitionend', function handler() {
      track.removeEventListener('transitionend', handler);
      if (onDone) onDone();
      isAnimating = false;
    });
  }

  function updateDots() {
    const page = Math.floor(current / VISIBLE);
    dots.forEach((d, i) => d.classList.toggle('active', i === page));
  }

  function goTo(page) {
    // Naviguer vers une page (dot click)
    current = page * VISIBLE;
    jumpTo(current);
    updateDots();
  }

  function next() {
    if (isAnimating) return;
    isAnimating = true;

    const absIndex = clonesBefore.length + current;
    current++;

    slideTo(absIndex + 1, () => {
      if (current >= n) {
        // On est sur un clone de fin → téléporter au début
        current = current % n;
        jumpTo(current);
      }
      updateDots();
    });
  }

  function prev() {
    if (isAnimating) return;
    isAnimating = true;

    const absIndex = clonesBefore.length + current;
    current--;

    slideTo(absIndex - 1, () => {
      if (current < 0) {
        // On est sur un clone de début → téléporter à la fin
        current = n + current;
        jumpTo(current);
      }
      updateDots();
    });
  }

  btnNext.addEventListener('click', next);
  btnPrev.addEventListener('click', prev);

  // Swipe tactile
  let touchStartX = 0;
  track.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend', e => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) diff > 0 ? next() : prev();
  });

  // Recalculer la position au resize
  window.addEventListener('resize', () => jumpTo(current));

  // Init : positionner sur la vraie première carte
  jumpTo(0);
  updateDots();
}

buildCarousel(bureau,    'bureau-cards');
buildCarousel(committee, 'committee-cards');

// ========== DONNÉES DES ÉVÉNEMENTS ==========
const eventsData = [
    {
        title: "Winter Camp",
        date: "22 Octobre 2025",
        description: "Un camp intensif de formation et de partage de connaissances organisé par ACM ENISo.",
        images: [
            "Images/winter/image1.jpg",
            "Images/winter/image2.jpg",
            "Images/winter/image3.jpg",
            "Images/winter/image4.jpg",
            // Ajoutez autant d'images que vous voulez
        ],
        participants: null, // Mettez le nombre si vous l'avez
        type: "Formation"
    }
];

// ========== AFFICHAGE DES ÉVÉNEMENTS ==========
function renderEvents() {
    const grid = document.getElementById('events-grid');
    if (!grid) return;
    
    grid.innerHTML = eventsData.map((event, index) => `
        <div class="event-card">
            <div class="event-image-slider" id="slider-${index}">
                ${event.images.map((img, imgIndex) => `
                    <img src="${img}" alt="${event.title}" 
                         class="event-image ${imgIndex === 0 ? 'active' : ''}" 
                         onerror="this.src='Images/placeholder.jpg'">
                `).join('')}
                ${event.images.length > 1 ? `
                    <div class="slider-nav">
                        <button class="slider-btn prev" onclick="changeSlide(${index}, -1)">❮</button>
                        <button class="slider-btn next" onclick="changeSlide(${index}, 1)">❯</button>
                    </div>
                    <div class="slider-dots">
                        ${event.images.map((_, dotIndex) => `
                            <span class="dot ${dotIndex === 0 ? 'active' : ''}" 
                                  onclick="goToSlide(${index}, ${dotIndex})"></span>
                        `).join('')}
                    </div>
                ` : ''}
            </div>
            <div class="event-content">
                <span class="event-date">${event.date}</span>
                <h3 class="event-title">${event.title}</h3>
                <p class="event-description">${event.description}</p>
                ${event.participants ? `
                <div class="event-stats">
                    <div class="event-stat">
                        <span class="event-stat-icon">👥</span>
                        <span>${event.participants} participants</span>
                    </div>
                    <div class="event-stat">
                        <span class="event-stat-icon">🏆</span>
                        <span>${event.type}</span>
                    </div>
                </div>
                ` : `
                <div class="event-stats">
                    <div class="event-stat">
                        <span class="event-stat-icon">🏆</span>
                        <span>${event.type}</span>
                    </div>
                </div>
                `}
            </div>
        </div>
    `).join('');
}

// Slider pour les images
let currentSlides = {};

function changeSlide(eventIndex, direction) {
    const slider = document.getElementById(`slider-${eventIndex}`);
    const images = slider.querySelectorAll('.event-image');
    const dots = slider.querySelectorAll('.dot');
    
    if (!currentSlides[eventIndex]) currentSlides[eventIndex] = 0;
    
    images[currentSlides[eventIndex]].classList.remove('active');
    dots[currentSlides[eventIndex]].classList.remove('active');
    
    currentSlides[eventIndex] += direction;
    
    if (currentSlides[eventIndex] >= images.length) currentSlides[eventIndex] = 0;
    if (currentSlides[eventIndex] < 0) currentSlides[eventIndex] = images.length - 1;
    
    images[currentSlides[eventIndex]].classList.add('active');
    dots[currentSlides[eventIndex]].classList.add('active');
}

function goToSlide(eventIndex, slideIndex) {
    const slider = document.getElementById(`slider-${eventIndex}`);
    const images = slider.querySelectorAll('.event-image');
    const dots = slider.querySelectorAll('.dot');
    
    if (!currentSlides[eventIndex]) currentSlides[eventIndex] = 0;
    
    images[currentSlides[eventIndex]].classList.remove('active');
    dots[currentSlides[eventIndex]].classList.remove('active');
    
    currentSlides[eventIndex] = slideIndex;
    
    images[currentSlides[eventIndex]].classList.add('active');
    dots[currentSlides[eventIndex]].classList.add('active');
}

// Appelez cette fonction
document.addEventListener('DOMContentLoaded', () => {
    renderEvents();
});