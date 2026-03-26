// Cursor
const cursor = document.getElementById('cursor');
const dot = document.getElementById('cursorDot');
let mx = 0, my = 0, cx = 0, cy = 0;
document.addEventListener('mousemove', e => {
  mx = e.clientX;
  my = e.clientY;
  dot.style.left = mx + 'px';
  dot.style.top = my + 'px';
});
function animCursor() {
  cx += (mx - cx) * 0.12;
  cy += (my - cy) * 0.12;
  cursor.style.left = cx + 'px';
  cursor.style.top = cy + 'px';
  requestAnimationFrame(animCursor);
}
animCursor();

// Particles
const container = document.getElementById('particles');
for (let i = 0; i < 30; i++) {
  const p = document.createElement('div');
  p.className = 'particle';
  p.style.left = Math.random() * 100 + 'vw';
  p.style.width = p.style.height = (Math.random() * 3 + 1) + 'px';
  p.style.animationDuration = (Math.random() * 15 + 10) + 's';
  p.style.animationDelay = (Math.random() * 10) + 's';
  p.style.opacity = Math.random() * 0.6;
  container.appendChild(p);
}

// Countdown
function updateCountdown() {
  const target = new Date('2026-04-19T09:00:00');
  const now = new Date();
  const diff = target - now;
  if (diff <= 0) {
    document.getElementById('days').textContent = '00';
    document.getElementById('hours').textContent = '00';
    document.getElementById('minutes').textContent = '00';
    document.getElementById('seconds').textContent = '00';
    return;
  }
  const d = Math.floor(diff / 86400000);
  const h = Math.floor((diff % 86400000) / 3600000);
  const m = Math.floor((diff % 3600000) / 60000);
  const s = Math.floor((diff % 60000) / 1000);
  document.getElementById('days').textContent = String(d).padStart(2, '0');
  document.getElementById('hours').textContent = String(h).padStart(2, '0');
  document.getElementById('minutes').textContent = String(m).padStart(2, '0');
  document.getElementById('seconds').textContent = String(s).padStart(2, '0');
}
updateCountdown();
setInterval(updateCountdown, 1000);

// Bureau members
const bureau = [
  { name: 'Dhia Elhack Nsibi',       role: 'Président',                      image: 'Images/Dhia.jpg' },
  { name: 'Khaled Becha',             role: 'Responsable Formation',           image: 'Images/khaled.jpg' },
  { name: 'Faten Landolsi',           role: 'Secrétaire Générale',             image: 'Images/faten.jpg' },
  { name: 'Mohamed Hedi Boussofara',  role: 'Trésorier',                       image: 'Images/Hedi.jpg' },
  { name: 'Mohamed Ali Jaziri',       role: 'Responsable Projet',              image: 'Images/Jaz.jpg' },
  { name: 'Mohamed Slim Issa',        role: 'Responsable Ressources Humaines', image: 'Images/Slayem.jpg' },
  { name: 'Mouadh Chagra',            role: 'Responsable Média',               image:'Images/mouadh.jpg' },
  { name: 'Marwa Khorcheni',          role: 'Responsable Qualité',             image: 'Images/marwa.jpg' },
  { name: 'Ayoub Gaaloul',            role: 'Responsable Qualité',             image: 'Images/gaaloul.jpg' },
];

const committee = [
  { name: 'Mohamed Slim Issa',        role: 'Coordinateur',           image: 'Images/Slim.jpg' },
  { name: 'Issra Mrabet',             role: 'Responsable Média',      image: 'Images/issra.jpg' },
  { name: 'Anis Boubaker',            role: 'Responsable Jour-J',     image: 'Images/Anis.jpg' },
  { name: 'Imen Hammouda',            role: 'Responsable Presse',     image: 'Images/Imen.jpg' },
  { name: 'Mohamed Hedi Boussofara',  role: 'Trésorier',              image: 'Images/Hedi.jpg' },
  { name: 'Zayneb Hcine',             role: 'Responsable Sponsoring', image: 'Images/zayneb.jpg' },
  { name: 'Ahmed Dhia BHM',           role: 'Responsable Logistique', image: 'Images/Bhm.jpg' },
];

// FIX: afficher une vraie <img> si image disponible, sinon l'emoji en fallback
function renderCards(data, containerId) {
  const el = document.getElementById(containerId);
  el.innerHTML = data.map(m => {
    const avatarContent = m.image
      ? `<img src="${m.image}" alt="${m.name}" style="width:100%;height:100%;object-fit:cover;border-radius:50%;">`
      : `<span>${m.emoji || '👤'}</span>`;
    return `
      <div class="member-card">
        <div class="member-avatar">${avatarContent}</div>
        <div class="member-name">${m.name}</div>
        <div class="member-role">${m.role}</div>
      </div>
    `;
  }).join('');
}

renderCards(bureau, 'bureau-cards');
renderCards(committee, 'committee-cards');