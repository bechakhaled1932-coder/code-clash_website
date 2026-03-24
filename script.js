const cursor = document.getElementById('cursor');
const dot = document.getElementById('cursorDot');
let mx = 0, my = 0, cx = 0, cy = 0;
document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; dot.style.left = mx+'px'; dot.style.top = my+'px'; });
function animCursor() {
  cx += (mx - cx) * 0.12;
  cy += (my - cy) * 0.12;
  cursor.style.left = cx+'px';
  cursor.style.top = cy+'px';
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
  document.getElementById('days').textContent = String(d).padStart(2,'0');
  document.getElementById('hours').textContent = String(h).padStart(2,'0');
  document.getElementById('minutes').textContent = String(m).padStart(2,'0');
  document.getElementById('seconds').textContent = String(s).padStart(2,'0');
}
updateCountdown();
setInterval(updateCountdown, 1000);

// Bureau members — PLACEHOLDER DATA (à remplacer)
const bureau = [
  { name: 'Nom Prénom', role: 'Président(e)', emoji: '👑' },
  { name: 'Nom Prénom', role: 'Vice-Président(e)', emoji: '⚔️' },
  { name: 'Nom Prénom', role: 'Secrétaire Général(e)', emoji: '📜' },
  { name: 'Nom Prénom', role: 'Trésorier(ère)', emoji: '🏺' },
  { name: 'Nom Prénom', role: 'Resp. Technique', emoji: '💻' },
  { name: 'Nom Prénom', role: 'Resp. Communication', emoji: '📣' },
  { name: 'Nom Prénom', role: 'Resp. Formation', emoji: '📚' },
  { name: 'Nom Prénom', role: 'Resp. Relations Ext.', emoji: '🤝' },
];

const committee = [
  { name: 'Nom Prénom', role: 'Chef de Projet', emoji: '🌙' },
  { name: 'Nom Prénom', role: 'Coord. Logistique', emoji: '🗺️' },
  { name: 'Nom Prénom', role: 'Design & Visuel', emoji: '🎨' },
  { name: 'Nom Prénom', role: 'Développeur Web', emoji: '🖥️' },
  { name: 'Nom Prénom', role: 'Relations Sponsors', emoji: '🤝' },
  { name: 'Nom Prénom', role: 'Problèmes & Jury', emoji: '⚖️' },
];

function renderCards(data, containerId) {
  const el = document.getElementById(containerId);
  el.innerHTML = data.map(m => `
    <div class="member-card">
      <div class="member-avatar">${m.emoji}</div>
      <div class="member-name">${m.name}</div>
      <div class="member-role">${m.role}</div>
    </div>
  `).join('');
}

renderCards(bureau, 'bureau-cards');
renderCards(committee, 'committee-cards');