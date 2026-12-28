/* 1. Snowfall Canvas Animation */
const canvas = document.getElementById('snow-canvas');
const ctx = canvas.getContext('2d');
let snowflakes = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

function createSnowflakes() {
  const count = Math.min(120, Math.floor(window.innerWidth / 12));
  snowflakes = [];
  for (let i = 0; i < count; i++) {
    snowflakes.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 3.2 + 1,
      speedY: Math.random() * 1.1 + 0.4,
      speedX: Math.random() * 0.6 - 0.3,
      opacity: Math.random() * 0.65 + 0.25
    });
  }
}
createSnowflakes();

function drawSnow() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (const flake of snowflakes) {
    ctx.beginPath();
    ctx.arc(flake.x, flake.y, flake.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, 250, 240, ${flake.opacity})`;
    ctx.fill();

    flake.y += flake.speedY;
    flake.x += flake.speedX;

    if (flake.y > canvas.height) {
      flake.y = -5;
      flake.x = Math.random() * canvas.width;
    }
    if (flake.x > canvas.width) flake.x = 0;
    if (flake.x < 0) flake.x = canvas.width;
  }
  requestAnimationFrame(drawSnow);
}
drawSnow();

/* 2. Countdown to Christmas */
function updateCountdown() {
  const now = new Date();
  let year = now.getFullYear();
  let xmas = new Date(year, 11, 25, 0, 0, 0);

  if (now.getMonth() === 11 && now.getDate() > 25) {
    xmas = new Date(year + 1, 11, 25, 0, 0, 0);
  }

  const diff = xmas - now;
  if (diff <= 0) {
    document.getElementById('days').textContent = '00';
    document.getElementById('hours').textContent = '00';
    document.getElementById('minutes').textContent = '00';
    document.getElementById('seconds').textContent = '00';
    return;
  }

  const d = Math.floor(diff / (1000 * 60 * 60 * 24));
  const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const m = Math.floor((diff / 1000 / 60) % 60);
  const s = Math.floor((diff / 1000) % 60);

  document.getElementById('days').textContent = String(d).padStart(2, '0');
  document.getElementById('hours').textContent = String(h).padStart(2, '0');
  document.getElementById('minutes').textContent = String(m).padStart(2, '0');
  document.getElementById('seconds').textContent = String(s).padStart(2, '0');
}
setInterval(updateCountdown, 1000);
updateCountdown();

/* 3. Interactive Christmas Tree */
const wishes = [
  { title: '🌟 พรข้อที่ 1: ความสุขที่เรียบง่าย', text: 'ขอให้ทุกวันของคุณเต็มไปด้วยเรื่องราวดีๆ รอยยิ้มที่สดใส และความสบายใจในทุกสิ่งที่ทำ' },
  { title: '❤️ พรข้อที่ 2: ความรักและความอบอุ่น', text: 'ขอให้รายล้อมไปด้วยผู้คนที่รักและหวังดี มีอ้อมกอดที่อบอุ่นในทุกฤดูหนาว' },
  { title: '✨ พรข้อที่ 3: ความสำเร็จและแรงบันดาลใจ', text: 'ขอให้เป้าหมายที่ตั้งใจไว้สำเร็จอย่างราบรื่น และพบเจอโอกาสใหม่ๆ ที่น่าตื่นเต้นเสมอ' },
  { title: '🍀 พรข้อที่ 4: สุขภาพกายและใจที่แข็งแรง', text: 'ขอให้มีพลังกายที่สดชื่น พลังใจที่เข้มแข็ง พร้อมรับความสุขในทุกเช้าวันใหม่' },
  { title: '🎁 พรข้อที่ 5: ของขวัญแห่งความโชคดี', text: 'ขอให้มีเรื่องราวดีๆ เข้ามาเซอร์ไพรส์อย่างไม่คาดคิดตลอดเทศกาลนี้และตลอดไป' },
  { title: '🕊️ พรข้อที่ 6: ความสงบสุขในหัวใจ', text: 'ขอให้ปีใหม่ที่กำลังจะมาถึงเป็นปีที่อ่อนโยนกับคุณ เต็มไปด้วยความสงบและความสมหวัง' }
];

function revealWish(index) {
  const box = document.getElementById('wish-box');
  box.innerHTML = `<h4>${wishes[index].title}</h4><p>${wishes[index].text}</p>`;
}

function setLights(on) {
  const stage = document.getElementById('tree-stage');
  const btnOn = document.getElementById('btn-lights-on');
  const btnOff = document.getElementById('btn-lights-off');
  if (on) {
    stage.classList.remove('lights-off');
    btnOn.classList.add('active');
    btnOff.classList.remove('active');
  } else {
    stage.classList.add('lights-off');
    btnOff.classList.add('active');
    btnOn.classList.remove('active');
  }
}

const palettes = [
  ['#ffe7a3', '#ff6b6b', '#4ecdc4'],
  ['#ffd700', '#fff3a1', '#ffb703'],
  ['#ff4d6d', '#c77dff', '#4cc9f0']
];
let paletteIndex = 0;

function cycleLightColors() {
  setLights(true);
  paletteIndex = (paletteIndex + 1) % palettes.length;
  const colors = palettes[paletteIndex];
  const lights = document.querySelectorAll('.fairy-light');
  lights.forEach((light, idx) => {
    light.setAttribute('fill', colors[idx % colors.length]);
  });
}

/* 4. Greeting Card Studio */
const sampleQuotes = [
  'ขอให้คริสต์มาสนี้เต็มไปด้วยรอยยิ้ม เสียงหัวเราะ และความอบอุ่นในหัวใจ ขอให้ทุกความฝันของคุณเป็นจริงในปีใหม่ที่กำลังจะมาถึง',
  'ขอให้ความมหัศจรรย์แห่งวันคริสต์มาสนำพาความสุข ความสงบ และความโชคดีมาสู่คุณและครอบครัวตลอดทั้งปี',
  'ในค่ำคืนที่แสนพิเศษนี้ ขอให้แสงดาวนำทางคุณไปพบแต่สิ่งดีๆ มีความสุขมากๆ ในวันคริสต์มาสนะ!',
  'Merry Christmas! ขอบคุณที่เป็นเรื่องราวดีๆ ในปีนี้ ขอให้ปีหน้าเป็นปีที่ยอดเยี่ยมยิ่งกว่าเดิมสำหรับคุณ'
];

function updateCard() {
  const to = document.getElementById('recipient').value.trim();
  const from = document.getElementById('sender').value.trim();
  const msg = document.getElementById('wish-text').value.trim();

  document.getElementById('preview-to').textContent = to ? `ถึง ${to}` : 'ถึง คนพิเศษ';
  document.getElementById('preview-from').textContent = from ? `จาก ${from}` : 'ด้วยรักและปรารถนาดี';
  document.getElementById('preview-message').textContent = msg ? `"${msg}"` : '"Merry Christmas & Happy New Year!"';
}

function updateCardTheme() {
  const theme = document.getElementById('card-theme').value;
  const preview = document.getElementById('card-preview');
  preview.className = `card-preview ${theme}`;
}

function randomQuote() {
  const textarea = document.getElementById('wish-text');
  const current = textarea.value;
  let next = sampleQuotes[Math.floor(Math.random() * sampleQuotes.length)];
  while (next === current && sampleQuotes.length > 1) {
    next = sampleQuotes[Math.floor(Math.random() * sampleQuotes.length)];
  }
  textarea.value = next;
  updateCard();
}

function copyGreeting() {
  const to = document.getElementById('preview-to').textContent;
  const msg = document.getElementById('preview-message').textContent;
  const from = document.getElementById('preview-from').textContent;
  const fullText = `🎄 Merry Christmas! ✨\n${to}\n${msg}\n${from}`;

  navigator.clipboard.writeText(fullText).then(() => {
    const toast = document.getElementById('toast');
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2600);
  });
}

/* 5. Synthesized Music Box (Web Audio API) */
let audioCtx = null;
let isPlaying = false;
let noteTimer = null;
let noteIndex = 0;

// Jingle Bells + We Wish You a Merry Christmas melody
const melody = [
  [329.63, 1], [329.63, 1], [329.63, 2],
  [329.63, 1], [329.63, 1], [329.63, 2],
  [329.63, 1], [392.00, 1], [261.63, 1.5], [293.66, 0.5], [329.63, 4],
  [349.23, 1], [349.23, 1], [349.23, 1.5], [349.23, 0.5],
  [349.23, 1], [329.63, 1], [329.63, 1], [329.63, 0.5], [329.63, 0.5],
  [329.63, 1], [293.66, 1], [293.66, 1], [329.63, 1], [293.66, 2], [392.00, 2]
];

function playBellNote(freq, durationSec) {
  if (!audioCtx) return;
  const now = audioCtx.currentTime;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(0.14, now + 0.03);
  gain.gain.exponentialRampToValueAtTime(0.0008, now + durationSec * 1.4);

  osc.connect(gain);
  gain.connect(audioCtx.destination);

  osc.start(now);
  osc.stop(now + durationSec * 1.45);
}

function stepMelody() {
  if (!isPlaying) return;
  const [freq, beats] = melody[noteIndex];
  const tempo = 0.34;
  const duration = beats * tempo;

  playBellNote(freq, duration);
  noteIndex = (noteIndex + 1) % melody.length;

  noteTimer = setTimeout(stepMelody, duration * 1000);
}

function toggleMusic() {
  const btn = document.getElementById('music-toggle');
  const label = document.getElementById('music-label');
  const icon = document.getElementById('music-icon');

  if (!isPlaying) {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    isPlaying = true;
    btn.classList.add('playing');
    icon.textContent = '🎶';
    label.textContent = 'ปิดเพลงคริสต์มาส';
    stepMelody();
  } else {
    isPlaying = false;
    clearTimeout(noteTimer);
    btn.classList.remove('playing');
    icon.textContent = '🎵';
    label.textContent = 'เปิดเพลงคริสต์มาส';
  }
}
