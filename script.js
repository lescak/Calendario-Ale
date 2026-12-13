// Orden, tamaños, colores y tipos exactos según tu diseño (25 días)
const regalos = [
  // Bloque 1
  { day: 13,  size: 'size-2x2', type: 'gift',   color: 'bg-gold', url: 'dias/dia-13.html' },
  { day: 8,  size: 'size-2x1', type: 'letter',   color: '', url: 'dias/dia-8.html', password: 'inefable' },
  { day: 1, size: 'size-1x1', type: 'gift',   color: 'bg-green-bright',     url: 'dias/dia-1.html' },
  { day: 5,  size: 'size-1x1', type: 'gift',   color: 'bg-red-bright',   url: 'dias/dia-5.html', password: 'libertad' },

  // Bloque 2
  { day: 23,  size: 'size-2x1', type: 'gift',   color: 'bg-green-deep',   url: 'dias/dia-23.html' },
  { day: 4, size: 'size-1x1', type: 'letter',   color: '',   url: 'dias/dia-4.html', password: 'sin fin' },
  { day: 16,  size: 'size-1x1', type: 'gift',   color: 'bg-green-bright',     url: 'dias/dia-16.html' },
  { day: 2, size: 'size-1x1', type: 'gift',   color: 'bg-red-bright', url: 'dias/dia-2.html' },
  { day: 11,  size: 'size-1x2', type: 'gift',   color: 'bg-red-wine',   url: 'dias/dia-11.html' },
  { day: 24, size: 'size-2x2', type: 'gift', color: 'bg-gold',                url: 'dias/dia-24.html' },
  { day: 7, size: 'size-1x1', type: 'gift',   color: 'bg-green-deep',     url: 'dias/dia-7.html' },

  // Bloque 3
  { day: 25,  size: 'size-2x2', type: 'gift', color: 'bg-gold',                url: 'dias/dia-25.html' },
  { day: 9, size: 'size-1x1', type: 'gift',   color: 'bg-green-bright',   url: 'dias/dia-9.html' },
  { day: 21, size: 'size-1x1', type: 'gift', color: 'bg-red-wine',                url: 'dias/dia-21.html' },
  { day: 15, size: 'size-1x1', type: 'gift',   color: 'bg-red-bright', url: 'dias/dia-15.html' },
  { day: 3, size: 'size-1x2', type: 'gift',   color: 'bg-green-deep',         url: 'dias/dia-3.html' },
  { day: 12, size: 'size-1x1', type: 'gift',   color: 'bg-red-bright',     url: 'dias/dia-12.html' },
  { day: 19, size: 'size-1x1', type: 'gift',   color: 'bg-red-wine',   url: 'dias/dia-19.html' },
  { day: 17,  size: 'size-1x1', type: 'letter',   color: '',   url: 'dias/dia-17.html' },

  // Bloque 4
  { day: 20, size: 'size-2x2', type: 'gift',   color: 'bg-red-wine',     url: 'dias/dia-20.html' },
  { day: 18, size: 'size-2x1', type: 'letter', color: '',                url: 'dias/dia-18.html' },
  { day: 10, size: 'size-1x1', type: 'gift',   color: 'bg-red-bright',   url: 'dias/dia-10.html' },
  { day: 14, size: 'size-1x2', type: 'gift',   color: 'bg-green-bright', url: 'dias/dia-14.html' },
  { day: 6,  size: 'size-2x1', type: 'gift',   color: 'bg-green-deep',   url: 'dias/dia-6.html', password: 'un minuto' },
  { day: 22, size: 'size-1x1', type: 'gift',   color: 'bg-red-wine',     url: 'dias/dia-22.html' }
];

// Cambia MODO_PRUEBA a true si quieres probar abrir todos los días antes de tiempo
const MODO_PRUEBA = false;

const hoy = new Date();
const esDiciembre = hoy.getMonth() === 11;
const diaActual = esDiciembre ? hoy.getDate() : 0;

const passwordModal = document.getElementById('password-modal');
const modalTitle = document.getElementById('modal-title');
const passwordInput = document.getElementById('password-input');
const modalCancel = document.getElementById('modal-cancel');
const modalSubmit = document.getElementById('modal-submit');
let regaloSeleccionado = null;

const grid = document.getElementById('grid');
const toast = document.getElementById('toast');
let toastTimeout;

function mostrarAviso(mensaje) {
  toast.textContent = mensaje;
  toast.classList.add('show');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove('show'), 3000);
}

function abrirModalPassword(item) {
  regaloSeleccionado = item;
  modalTitle.textContent = `Regalo del día ${item.day}`;
  passwordInput.value = '';
  passwordModal.classList.add('show');
  setTimeout(() => passwordInput.focus(), 100);
}

function cerrarModalPassword() {
  passwordModal.classList.remove('show');
  regaloSeleccionado = null;
}

function verificarPassword() {
  if (!regaloSeleccionado) return;
  
  // Compara ignorando espacios extra al inicio o final
  if (passwordInput.value.trim() === regaloSeleccionado.password) {
    sessionStorage.setItem(`desbloqueado_dia_${regaloSeleccionado.day}`, 'true');
    window.location.href = regaloSeleccionado.url;
  } else {
    mostrarAviso('Contraseña incorrecta, intenta de nuevo');
    passwordInput.value = '';
    passwordInput.focus();
  }
}

modalCancel.addEventListener('click', cerrarModalPassword);
modalSubmit.addEventListener('click', verificarPassword);
passwordInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') verificarPassword();
  if (e.key === 'Escape') cerrarModalPassword();
});
passwordModal.addEventListener('click', (e) => {
  if (e.target === passwordModal) cerrarModalPassword();
});

// Renderizar las tarjetas en el orden exacto
regalos.forEach(item => {
  const estaDesbloqueado = MODO_PRUEBA || (esDiciembre && item.day <= diaActual);
  const esHoy = esDiciembre && item.day === diaActual;
  const tienePassword = Boolean(item.password && item.password.trim() !== '');
  const yaAdivinoPassword = sessionStorage.getItem(`desbloqueado_dia_${item.day}`) === 'true';

  const card = document.createElement('a');
  card.className = [
    'gift-card',
    item.size,
    item.type === 'letter' ? 'is-letter' : item.color,
    estaDesbloqueado ? 'unlocked' : 'locked',
    esHoy ? 'today' : ''
  ].filter(Boolean).join(' ');

  if (estaDesbloqueado) {
    if (tienePassword && !yaAdivinoPassword) {
      card.href = '#';
      card.addEventListener('click', (e) => {
        e.preventDefault();
        abrirModalPassword(item);
      });
    } else {
      card.href = item.url;
    }
  } else {
    card.href = '#';
    card.addEventListener('click', (e) => {
      e.preventDefault();
      mostrarAviso(`Este regalo se abre el ${item.day} de diciembre`);
    });
  }

  // ... (mantén exactamente igual tu código de innerHTML para letter y gift)
  if (item.type === 'letter') {
    card.innerHTML = `
      <svg class="letter-svg" viewBox="0 0 200 120" preserveAspectRatio="none">
        <polyline points="8,8 100,66 192,8" fill="none" stroke="#B91C1C" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
      <svg class="letter-svg" viewBox="0 0 200 120" preserveAspectRatio="xMidYMid meet">
        <path d="M100 88 C100 88 76 70 76 55 C76 46 83 40 91 40 C96 40 99 43 100 46 C101 43 104 40 109 40 C117 40 124 46 124 55 C124 70 100 88 100 88 Z" fill="#B91C1C" />
      </svg>
      ${!estaDesbloqueado ? '<span class="lock-dot"></span>' : ''}
      <span class="day-number">${item.day}</span>
    `;
  } else {
    card.innerHTML = `
      <span class="ribbon-v"></span>
      <span class="ribbon-h"></span>
      ${!estaDesbloqueado ? '<span class="lock-dot"></span>' : ''}
      <span class="day-number">${item.day}</span>
    `;
  }

  grid.appendChild(card);
});
// Lluvia sutil de corazones cayendo
const canvas = document.getElementById('hearts-canvas');
const ctx = canvas.getContext('2d');
let width = canvas.width = window.innerWidth;
let height = canvas.height = window.innerHeight;

window.addEventListener('resize', () => {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
});

const coloresCorazon = [
  'rgba(255, 248, 240, 0.22)',
  'rgba(185, 28, 28, 0.28)',
  'rgba(212, 175, 55, 0.24)'
];

const corazones = Array.from({ length: 30 }, () => ({
  x: Math.random() * width,
  y: Math.random() * height,
  size: Math.random() * 6 + 5,
  speedY: Math.random() * 0.7 + 0.35,
  swayOffset: Math.random() * Math.PI * 2,
  color: coloresCorazon[Math.floor(Math.random() * coloresCorazon.length)]
}));

function dibujarCorazon(x, y, size, color) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = color;
  ctx.beginPath();
  const top = size * 0.3;
  ctx.moveTo(0, top);
  ctx.bezierCurveTo(0, 0, -size / 2, 0, -size / 2, top);
  ctx.bezierCurveTo(-size / 2, (size + top) / 2, 0, (size + top) / 1.3, 0, size);
  ctx.bezierCurveTo(0, (size + top) / 1.3, size / 2, (size + top) / 2, size / 2, top);
  ctx.bezierCurveTo(size / 2, 0, 0, 0, 0, top);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function animarCorazones() {
  ctx.clearRect(0, 0, width, height);
  for (const c of corazones) {
    dibujarCorazon(c.x, c.y, c.size, c.color);
    c.y += c.speedY;
    c.x += Math.sin(c.y * 0.015 + c.swayOffset) * 0.4;
    if (c.y > height + 15) {
      c.y = -15;
      c.x = Math.random() * width;
    }
  }
  requestAnimationFrame(animarCorazones);
}

animarCorazones();
