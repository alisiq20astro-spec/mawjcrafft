/* ═══════════════════════════════════════════════════
   MawjCraft ❤️ — Complete Game Script
   Made with Love by علولي
═══════════════════════════════════════════════════ */

// ══════════════════════════════════════════════════
// STATE
// ══════════════════════════════════════════════════
const SAVE_KEY = 'mawjcraft_save';

let state = {
  questsDone:    [],
  rosesCollected: 0,
  collectedRoses: [],
  chestsOpened:  [],
  portalsVisited:[],
  dragonHP:      100,
  heartsSent:    0,
  xp:            0,
  level:         1,
  inventory:     [],
  achievements:  [],
  hiddenRosesFound: [],
  clockH: 12, clockM: 0, clockPeriod: 'AM',
  lang: 'ar',
};

const ACHIEVEMENTS_DEF = [
  { id:'cat',      icon:'🐱', name:'Found The Cat',           desc:'وجدتِ موشي الوردية' },
  { id:'roses',    icon:'🌹', name:'Heart Gardener',          desc:'جمعتِ ١٠ وردات حب' },
  { id:'clock',    icon:'🕐', name:'Memory Keeper',           desc:'وجدتِ لحظة البداية' },
  { id:'chests',   icon:'📦', name:'Chest Explorer',          desc:'فتحتِ كل الصناديق' },
  { id:'prayer',   icon:'🤲', name:'Prayer Completed',        desc:'وقفتِ عند ضريح الدعاء' },
  { id:'portals',  icon:'🌀', name:'World Traveler',          desc:'زرتِ البوابتين المستقبليتين' },
  { id:'birthday', icon:'🎂', name:'Birthday Watcher',        desc:'اكتشفتِ برج العيد' },
  { id:'gallery',  icon:'🖼️', name:'Memory Artist',          desc:'استكشفتِ بيت الذكريات' },
  { id:'dragon',   icon:'🐉', name:'Dragon Slayer ❤️',        desc:'هزمتِ تنين المسافة بالحب' },
  { id:'secret',   icon:'⭐', name:'True Ending Unlocked',   desc:'اكتشفتِ النهاية السرية!' },
];

const QUEST_NAMES = {
  1: 'إيجاد موشي',
  2: 'جمع الورود',
  3: 'ضبط الساعة',
  4: 'فتح الصناديق',
  5: 'الضريح',
  6: 'البوابات المستقبلية',
  7: 'برج العيد',
  8: 'بيت الذكريات',
  9: 'هزيمة التنين',
};

const ROSES = [
  'اهتمامها بي','ضحكتها','صوتها','طريقة كلامها معي',
  'عيونها الجميلة','احترامها','تفهمها',
  'مراعاتها لمشاعري','حبها لي','وجودها في حياتي'
];

const MEMORIES = [
  { title:'إنستغرام 📱', content:'تعرفنا عبر إنستغرام — بداية كل شيء' },
  { title:'أول إيموجي 💌', content:'أرسلت موجة أول إيموجي في ٣ يونيو ٢٠٢٦ الساعة ٣:٣٥ صباحاً' },
  { title:'أول محادثة 💬', content:'أول محادثة طويلة بيننا — ليلة لا تُنسى' },
  { title:'يوم الاعتراف ❤️', content:'٢٠ يونيو ٢٠٢٦ — اعترفنا لبعضنا بالحب' },
  { title:'أول دعاء 🤍', content:'أول مرة دعيتلنة في الصلاة — من القلب' },
];

const FUTURE_GOALS = [
  'نلتقي','نتزوج','نبني بيتنا','نكون عائلة جميلة',
  'ننجب أطفالاً','نسافر معاً','نحقق أحلامنا','نطور أنفسنا'
];

const MOCHI_MSGS = [
  'مياو... علولي يحبج ❤️',
  'مياو... هناك وردة مخفية 🌹',
  'مياو... لا تنسين تفتحين الصندوق التالي 🐱',
  'مياو... هناك مفاجأة بانتظارج ❤️',
  'مياو... أنتِ أجمل شيء في MawjCraft! 🌸',
];

// ══════════════════════════════════════════════════
// SAVE / LOAD
// ══════════════════════════════════════════════════
function saveGame() {
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(state)); } catch(e) {}
}

function loadGame() {
  try {
    const saved = localStorage.getItem(SAVE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      state = { ...state, ...parsed };
    }
  } catch(e) {}
}

// ══════════════════════════════════════════════════
// LOADING SCREEN
// ══════════════════════════════════════════════════
const LOAD_MSGS = ['Generating World...','Loading Chunks...','Preparing Adventure...','Welcome Mawj ❤️'];

function runLoadingScreen() {
  const bar = document.getElementById('loadingBar');
  const msg = document.getElementById('loadingMsg');
  const btn = document.getElementById('enterBtn');
  let progress = 0;
  let msgIdx = 0;

  spawnLoadingHearts();

  const interval = setInterval(() => {
    progress += Math.random() * 8 + 3;
    if (progress > 100) progress = 100;
    bar.style.width = progress + '%';

    const newMsgIdx = Math.min(LOAD_MSGS.length - 1, Math.floor(progress / 25));
    if (newMsgIdx !== msgIdx) {
      msgIdx = newMsgIdx;
      msg.textContent = LOAD_MSGS[msgIdx];
    }

    if (progress >= 100) {
      clearInterval(interval);
      msg.textContent = LOAD_MSGS[3];
      setTimeout(() => { btn.style.display = 'inline-block'; }, 600);
    }
  }, 120);
}

function spawnLoadingHearts() {
  const container = document.getElementById('loadingHearts');
  const symbols = ['❤️','🌹','🌸','💕','✨'];
  for (let i = 0; i < 20; i++) {
    setTimeout(() => {
      const el = document.createElement('span');
      el.style.cssText = `
        position:absolute;
        left:${Math.random()*100}%;
        bottom:-30px;
        font-size:${0.8 + Math.random()*1.2}rem;
        opacity:${0.4 + Math.random()*0.4};
        animation: floatUp ${4+Math.random()*4}s ease-in forwards;
        pointer-events:none;
      `;
      el.textContent = symbols[Math.floor(Math.random()*symbols.length)];
      container.appendChild(el);
      setTimeout(() => el.remove(), 8000);
    }, i * 400);
  }
}

function enterWorld() {
  document.getElementById('loadingScreen').classList.remove('active');
  document.getElementById('gameScreen').classList.add('active');
  initGame();
}

// ══════════════════════════════════════════════════
// GAME INIT
// ══════════════════════════════════════════════════
function initGame() {
  loadGame();
  initWorldCanvas();
  initHeartsCanvas();
  buildRoseGrid();
  buildChestsGrid();
  buildFutureGoals();
  buildGallery();
  buildInventory();
  buildAchievements();
  updateHUD();
  updateAllZoneStatuses();
  startCounters();
  updateBirthdayCountdown();
  spawnHiddenRoses();
  setTimeout(mochiSpeak, 3000);
  setInterval(mochiSpeak, 18000);
  showToast('مرحباً بكِ في MawjCraft يا موجة ❤️');
}

// ══════════════════════════════════════════════════
// WORLD CANVAS (Particles)
// ══════════════════════════════════════════════════
function initWorldCanvas() {
  const canvas = document.getElementById('worldCanvas');
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const particles = [];
  const SYMBOLS = ['❤','🌹','✨','💕','🌸'];

  for (let i = 0; i < 25; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vy: -0.3 - Math.random() * 0.4,
      vx: (Math.random() - 0.5) * 0.3,
      alpha: Math.random() * 0.4 + 0.1,
      size: 10 + Math.random() * 12,
      sym: SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)],
    });
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      p.y += p.vy;
      p.x += p.vx;
      if (p.y < -20) {
        p.y = canvas.height + 10;
        p.x = Math.random() * canvas.width;
      }
      ctx.save();
      ctx.globalAlpha = p.alpha;
      ctx.font = `${p.size}px serif`;
      ctx.fillText(p.sym, p.x, p.y);
      ctx.restore();
    });
    requestAnimationFrame(animate);
  }
  animate();

  window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  });
}

// ══════════════════════════════════════════════════
// HEARTS CANVAS (click hearts)
// ══════════════════════════════════════════════════
function initHeartsCanvas() {
  const canvas = document.getElementById('heartsCanvas');
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  const floaters = [];

  window.addEventListener('click', e => {
    for (let i = 0; i < 3; i++) {
      floaters.push({
        x: e.clientX + (Math.random()-0.5)*30,
        y: e.clientY,
        vy: -2 - Math.random()*2,
        alpha: 1,
        size: 14 + Math.random()*10,
        sym: ['❤','🌹','💕'][Math.floor(Math.random()*3)],
      });
    }
  });

  function drawFloaters() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = floaters.length - 1; i >= 0; i--) {
      const f = floaters[i];
      f.y += f.vy;
      f.alpha -= 0.025;
      if (f.alpha <= 0) { floaters.splice(i, 1); continue; }
      ctx.save();
      ctx.globalAlpha = f.alpha;
      ctx.font = `${f.size}px serif`;
      ctx.fillText(f.sym, f.x, f.y);
      ctx.restore();
    }
    requestAnimationFrame(drawFloaters);
  }
  drawFloaters();

  window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  });
}

// ══════════════════════════════════════════════════
// MODALS
// ══════════════════════════════════════════════════
function openQuest(id) {
  if (id === 'counter') {
    document.getElementById('modalCounter').classList.add('open');
    return;
  }
  document.getElementById('modal' + id).classList.add('open');
  updateQuestTracker('المهمة ' + id + ': ' + (QUEST_NAMES[id] || ''));
}

function closeModal(id) {
  if (id === 'counter') {
    document.getElementById('modalCounter').classList.remove('open');
    return;
  }
  document.getElementById('modal' + id).classList.remove('open');
}

function toggleInventory() {
  const m = document.getElementById('inventoryModal');
  m.classList.toggle('open');
}

function toggleAchievements() {
  buildAchievements();
  const m = document.getElementById('achievementsModal');
  m.classList.toggle('open');
}

// ══════════════════════════════════════════════════
// QUEST COMPLETION
// ══════════════════════════════════════════════════
function completeQuest(id) {
  if (state.questsDone.includes(id)) return;
  state.questsDone.push(id);
  gainXP(50);

  const achMap = { 1:'cat', 2:'roses', 3:'clock', 4:'chests', 5:'prayer', 6:'portals', 7:'birthday', 8:'gallery', 9:'dragon' };
  if (achMap[id]) unlockAchievement(achMap[id]);

  // Add to inventory
  const items = {
    1: { icon:'🐱', label:'Mochi' },
    2: { icon:'💐', label:'Rose Bouquet' },
    3: { icon:'⏰', label:'Memory Clock' },
    4: { icon:'📦', label:'Chest Key' },
    5: { icon:'🤍', label:'Prayer' },
    6: { icon:'🌀', label:'Portal Stone' },
    7: { icon:'🎂', label:'Birthday Cake' },
    8: { icon:'🖼️', label:'Memory Frame' },
    9: { icon:'💎', label:'Dragon Heart' },
  };
  if (items[id]) state.inventory.push(items[id]);

  updateZoneStatus(id, '✅');
  updateProgress();
  closeModal(id);
  saveGame();

  showToast('🏆 مهمة مكتملة: ' + QUEST_NAMES[id] + ' ❤️');
  launchMiniConfetti();

  if (state.questsDone.length === 9 && state.hiddenRosesFound.length >= 5) {
    setTimeout(openSecretEnding, 2000);
  }
}

// ══════════════════════════════════════════════════
// QUEST 2 — ROSE GARDEN
// ══════════════════════════════════════════════════
function buildRoseGrid() {
  const grid = document.getElementById('roseGrid');
  grid.innerHTML = '';
  ROSES.forEach((rose, i) => {
    const card = document.createElement('div');
    card.className = 'rose-card' + (state.collectedRoses.includes(i) ? ' collected' : '');
    card.innerHTML = `<div class="rose-icon">🌹</div><div class="rose-text">${rose}</div>`;
    card.onclick = () => collectRose(i, card);
    grid.appendChild(card);
  });
  updateRoseCounter();
}

function collectRose(i, card) {
  if (state.collectedRoses.includes(i)) return;
  state.collectedRoses.push(i);
  state.rosesCollected++;
  card.classList.add('collected');
  updateRoseCounter();
  gainXP(10);
  saveGame();

  if (state.rosesCollected >= 10) {
    setTimeout(() => completeQuest(2), 600);
  }
}

function updateRoseCounter() {
  const el = document.getElementById('rosesCollected');
  if (el) el.textContent = state.rosesCollected;
}

// ══════════════════════════════════════════════════
// QUEST 3 — MEMORY CLOCK
// ══════════════════════════════════════════════════
function adjustClock(type, delta) {
  if (type === 'hour') {
    state.clockH = ((state.clockH - 1 + delta + 12) % 12) + 1;
  } else {
    state.clockM = (state.clockM + delta + 60) % 60;
  }
  updateClockDisplay();
  checkClock();
}

function togglePeriod() {
  state.clockPeriod = state.clockPeriod === 'AM' ? 'PM' : 'AM';
  updateClockDisplay();
  checkClock();
}

function updateClockDisplay() {
  const h = String(state.clockH).padStart(2,'0');
  const m = String(state.clockM).padStart(2,'0');
  document.getElementById('clockDisplay').textContent = `${h}:${m}`;
  document.getElementById('clockPeriod').textContent = state.clockPeriod;
}

function checkClock() {
  if (state.clockH === 3 && state.clockM === 35 && state.clockPeriod === 'AM') {
    document.getElementById('clockResult').classList.remove('hidden');
    gainXP(20);
    showToast('03:35 AM 🕐 لحظة البداية!');
  } else {
    document.getElementById('clockResult').classList.add('hidden');
  }
}

// ══════════════════════════════════════════════════
// QUEST 4 — MEMORY CHESTS
// ══════════════════════════════════════════════════
function buildChestsGrid() {
  const grid = document.getElementById('chestsGrid');
  grid.innerHTML = '';
  MEMORIES.forEach((mem, i) => {
    const item = document.createElement('div');
    item.className = 'chest-item' + (state.chestsOpened.includes(i) ? ' opened' : '');
    item.innerHTML = `
      <div class="chest-icon">${state.chestsOpened.includes(i) ? '📭' : '📦'}</div>
      <div class="chest-label">${mem.title}</div>
      <div class="chest-content">${mem.content}</div>
    `;
    item.onclick = () => openChest(i, item);
    grid.appendChild(item);
  });
}

function openChest(i, el) {
  if (state.chestsOpened.includes(i)) return;
  state.chestsOpened.push(i);
  el.classList.add('opened');
  el.querySelector('.chest-icon').textContent = '📭';
  gainXP(15);
  saveGame();
  showToast('📦 تم فتح صندوق الذكريات!');

  if (state.chestsOpened.length >= MEMORIES.length) {
    setTimeout(() => completeQuest(4), 800);
  }
}

// ══════════════════════════════════════════════════
// QUEST 6 — FUTURE PORTALS
// ══════════════════════════════════════════════════
function buildFutureGoals() {
  const list = document.getElementById('fgList');
  if (!list) return;
  list.innerHTML = '';
  FUTURE_GOALS.forEach(goal => {
    const tag = document.createElement('div');
    tag.className = 'fg-tag';
    tag.textContent = goal;
    list.appendChild(tag);
  });
}

function enterPortal(name) {
  if (!state.portalsVisited.includes(name)) {
    state.portalsVisited.push(name);
    gainXP(20);
    saveGame();
    showToast('🌀 دخلتِ البوابة: ' + (name === 'mecca' ? 'مكة المكرمة' : 'إيطاليا'));
  }
  if (state.portalsVisited.length >= 2) {
    document.getElementById('q6CompleteBtn').style.display = 'inline-block';
  }
}

// ══════════════════════════════════════════════════
// QUEST 8 — GALLERY
// ══════════════════════════════════════════════════
const PLACEHOLDER_FRAMES = ['🌹','💕','✨','🌸','💌','🎵','🌙','⭐','🕊️','🌺','💫','🏡'];

function buildGallery() {
  const gallery = document.getElementById('mcGallery');
  gallery.innerHTML = '';
  PLACEHOLDER_FRAMES.forEach(sym => {
    const frame = document.createElement('div');
    frame.className = 'mc-painting';
    frame.textContent = sym;
    frame.onclick = () => showToast('🖼️ ذكرى جميلة!');
    gallery.appendChild(frame);
  });
}

function handleGalleryUpload(event) {
  const files = Array.from(event.target.files);
  const gallery = document.getElementById('mcGallery');
  files.forEach(file => {
    const reader = new FileReader();
    reader.onload = e => {
      const frame = document.createElement('div');
      frame.className = 'mc-painting';
      frame.innerHTML = `<img src="${e.target.result}" alt="ذكرى"/>`;
      frame.onclick = () => showToast('📸 صورة ذكرى ❤️');
      gallery.appendChild(frame);
    };
    reader.readAsDataURL(file);
  });
  gainXP(10);
  showToast('📸 تمت إضافة الصور!');
}

// ══════════════════════════════════════════════════
// QUEST 9 — DISTANCE DRAGON
// ══════════════════════════════════════════════════
function attackDragon() {
  if (state.dragonHP <= 0) return;
  const dmg = Math.floor(Math.random() * 8) + 5;
  state.dragonHP = Math.max(0, state.dragonHP - dmg);
  state.heartsSent++;

  document.getElementById('dragonHpNum').textContent = state.dragonHP;
  document.getElementById('dragonHp').style.width = state.dragonHP + '%';
  document.getElementById('heartsSent').textContent = state.heartsSent;

  const sprite = document.getElementById('dragonSprite');
  sprite.classList.remove('hit');
  void sprite.offsetWidth;
  sprite.classList.add('hit');

  gainXP(3);
  saveGame();

  if (state.dragonHP <= 0) {
    document.getElementById('dragonVictory').classList.remove('hidden');
    document.getElementById('dragonHp').style.background = 'var(--mc-green)';
    sprite.textContent = '💀';
    unlockAchievement('dragon');
    showToast('🐉 تم هزيمة التنين! ❤️');
    launchMiniConfetti();
  }
}

// ══════════════════════════════════════════════════
// HIDDEN ROSES
// ══════════════════════════════════════════════════
const HIDDEN_ROSE_MSGS = [
  'وجدتِ وردة سرية! "أنتِ تكمليني يا موجة" ❤️',
  'وردة سرية! "أحبج أكثر مما تعرفين" ❤️',
  'وردة سرية! "لو عاد الزمن لاخترتج ألف مرة" ❤️',
  'وردة سرية! "وجودج نعمة أحمد الله عليها كل يوم" ❤️',
  'وردة سرية! "دعيتلنة في الصلاة" 🤍',
];

function spawnHiddenRoses() {
  const positions = [
    { top:'20%', left:'5%' },
    { top:'60%', left:'8%' },
    { top:'35%', right:'5%' },
    { top:'75%', right:'8%' },
    { top:'50%', left:'48%' },
  ];

  positions.forEach((pos, i) => {
    if (state.hiddenRosesFound.includes(i)) return;
    const el = document.createElement('div');
    el.className = 'hidden-rose';
    el.textContent = '🌹';
    el.style.top  = pos.top  || 'auto';
    el.style.left = pos.left || 'auto';
    if (pos.right) { el.style.left = 'auto'; el.style.right = pos.right; }
    el.style.animationDelay = (i * 0.7) + 's';
    el.id = 'hrose' + i;
    el.onclick = () => findHiddenRose(i, el);
    document.getElementById('gameScreen').appendChild(el);
  });
}

function findHiddenRose(i, el) {
  if (state.hiddenRosesFound.includes(i)) return;
  state.hiddenRosesFound.push(i);
  el.remove();
  gainXP(25);
  saveGame();
  showToast(HIDDEN_ROSE_MSGS[i] || '🌹 وردة سرية!');
  launchMiniConfetti();

  if (state.hiddenRosesFound.length >= 5 && state.questsDone.length >= 9) {
    setTimeout(openSecretEnding, 1500);
  }
}

// ══════════════════════════════════════════════════
// COMPANION
// ══════════════════════════════════════════════════
let mochiIdx = 0;
function mochiSpeak() {
  const bubble = document.getElementById('catBubble');
  bubble.textContent = MOCHI_MSGS[mochiIdx % MOCHI_MSGS.length];
  mochiIdx++;
  bubble.classList.add('show');
  setTimeout(() => bubble.classList.remove('show'), 4000);
}

// ══════════════════════════════════════════════════
// HUD & PROGRESS
// ══════════════════════════════════════════════════
function updateHUD() {
  const pct = Math.min(100, ((state.xp % 100)));
  document.getElementById('xpBar').style.width = pct + '%';
  document.getElementById('playerLevel').textContent = state.level;
  updateProgress();
}

function updateProgress() {
  const done = state.questsDone.length;
  const pct = Math.round((done / 9) * 100);
  document.getElementById('mainProgress').style.width = pct + '%';
  document.getElementById('progressPct').textContent = pct;
}

function updateZoneStatus(id, text) {
  const el = document.getElementById('zs' + id);
  if (el) el.textContent = text;
  const zone = document.getElementById('zone' + id);
  if (zone) zone.classList.add('completed');
}

function updateAllZoneStatuses() {
  state.questsDone.forEach(id => updateZoneStatus(id, '✅'));
  updateProgress();
  buildInventory();
}

function updateQuestTracker(text) {
  document.getElementById('qtText').textContent = text;
}

function gainXP(amount) {
  state.xp += amount;
  if (state.xp >= state.level * 100) {
    state.level++;
    showToast('⭐ مستوى جديد! LV ' + state.level);
  }
  updateHUD();
  saveGame();
}

// ══════════════════════════════════════════════════
// INVENTORY
// ══════════════════════════════════════════════════
function buildInventory() {
  const grid = document.getElementById('inventoryGrid');
  if (!grid) return;
  grid.innerHTML = '';
  const slots = 18;
  for (let i = 0; i < slots; i++) {
    const slot = document.createElement('div');
    const item = state.inventory[i];
    slot.className = 'inv-slot' + (item ? ' filled' : '');
    if (item) {
      slot.innerHTML = `<span>${item.icon}</span><span class="inv-label">${item.label}</span>`;
    }
    grid.appendChild(slot);
  }
}

// ══════════════════════════════════════════════════
// ACHIEVEMENTS
// ══════════════════════════════════════════════════
function unlockAchievement(id) {
  if (state.achievements.includes(id)) return;
  state.achievements.push(id);
  const ach = ACHIEVEMENTS_DEF.find(a => a.id === id);
  if (ach) showToast('🏆 إنجاز جديد: ' + ach.name + '!');
  saveGame();
}

function buildAchievements() {
  const list = document.getElementById('achievementsList');
  if (!list) return;
  list.innerHTML = '';
  ACHIEVEMENTS_DEF.forEach(ach => {
    const unlocked = state.achievements.includes(ach.id);
    const item = document.createElement('div');
    item.className = 'ach-item ' + (unlocked ? 'unlocked' : 'locked');
    item.innerHTML = `
      <div class="ach-icon">${ach.icon}</div>
      <div class="ach-text">
        <div class="ach-name">${ach.name}</div>
        <div class="ach-desc">${ach.desc}</div>
      </div>
      ${unlocked ? '<div class="ach-badge">✅ مكتمل</div>' : '<div class="ach-badge" style="color:#666;border-color:#444">🔒</div>'}
    `;
    list.appendChild(item);
  });
}

// ══════════════════════════════════════════════════
// COUNTERS
// ══════════════════════════════════════════════════
const LOVE_START = new Date('2026-06-20T00:00:00');

function startCounters() {
  updateLoveCounter();
  setInterval(updateLoveCounter, 1000);
}

function updateLoveCounter() {
  const now  = new Date();
  const diff = Math.max(0, now - LOVE_START);
  const totalSec = Math.floor(diff / 1000);
  const days  = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const mins  = Math.floor((totalSec % 3600) / 60);
  const secs  = totalSec % 60;
  const pad   = n => String(n).padStart(2,'0');

  document.getElementById('lcDays').textContent  = days;
  const cDays  = document.getElementById('cDays');
  const cHours = document.getElementById('cHours');
  const cMins  = document.getElementById('cMins');
  const cSecs  = document.getElementById('cSecs');
  if (cDays)  cDays.textContent  = days;
  if (cHours) cHours.textContent = pad(hours);
  if (cMins)  cMins.textContent  = pad(mins);
  if (cSecs)  cSecs.textContent  = pad(secs);
}

function updateBirthdayCountdown() {
  const bday = new Date('2026-08-21T00:00:00');
  function update() {
    const now  = new Date();
    const diff = bday - now;
    if (diff <= 0) {
      document.getElementById('bdDays').textContent  = '🎉';
      document.getElementById('bdHours').textContent = '🎂';
      document.getElementById('bdMins').textContent  = '🎁';
      return;
    }
    const totalSec = Math.floor(diff / 1000);
    document.getElementById('bdDays').textContent  = Math.floor(totalSec / 86400);
    document.getElementById('bdHours').textContent = String(Math.floor((totalSec % 86400) / 3600)).padStart(2,'0');
    document.getElementById('bdMins').textContent  = String(Math.floor((totalSec % 3600) / 60)).padStart(2,'0');
  }
  update();
  setInterval(update, 60000);
}

// ══════════════════════════════════════════════════
// SECRET ENDING
// ══════════════════════════════════════════════════
function openSecretEnding() {
  unlockAchievement('secret');
  const modal = document.getElementById('secretModal');
  modal.classList.add('open');
  initSecretSky();
  launchFireworks();
}

function initSecretSky() {
  const sky = document.getElementById('secretSky');
  sky.innerHTML = '';
  const stars = 60;
  for (let i = 0; i < stars; i++) {
    const star = document.createElement('div');
    star.style.cssText = `
      position:absolute;
      top:${Math.random()*100}%;
      left:${Math.random()*100}%;
      font-size:${0.5 + Math.random()*1}rem;
      opacity:${0.3 + Math.random()*0.5};
      animation:shrinePulse ${1+Math.random()*2}s ease-in-out infinite;
      animation-delay:${Math.random()*2}s;
    `;
    star.textContent = ['⭐','✨','❤','🌹'][Math.floor(Math.random()*4)];
    sky.appendChild(star);
  }
}

// ══════════════════════════════════════════════════
// CONFETTI & FIREWORKS
// ══════════════════════════════════════════════════
function launchMiniConfetti() {
  const canvas = document.getElementById('heartsCanvas');
  const ctx = canvas.getContext('2d');
  const pieces = [];
  const colors = ['#E63946','#FF85A2','#FFD700','#ffffff','#5DAD35'];

  for (let i = 0; i < 40; i++) {
    pieces.push({
      x: Math.random() * canvas.width,
      y: -10,
      vx: (Math.random()-0.5)*4,
      vy: Math.random()*3+2,
      size: Math.random()*8+4,
      color: colors[Math.floor(Math.random()*colors.length)],
      alpha: 1,
    });
  }

  let frame = 0;
  function draw() {
    frame++;
    pieces.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      if (frame > 40) p.alpha -= 0.02;
      if (p.alpha <= 0) return;
      ctx.save();
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.color;
      ctx.fillRect(p.x, p.y, p.size, p.size/2);
      ctx.restore();
    });
    if (frame < 100) requestAnimationFrame(draw);
  }
  draw();
}

function launchFireworks() {
  const symbols = ['❤','🌹','✨','🎆','💕'];
  for (let burst = 0; burst < 5; burst++) {
    setTimeout(() => {
      const canvas = document.getElementById('heartsCanvas');
      const ctx = canvas.getContext('2d');
      const cx = Math.random() * canvas.width;
      const cy = Math.random() * canvas.height * 0.6;
      for (let i = 0; i < 15; i++) {
        const angle = (i / 15) * Math.PI * 2;
        const speed = 2 + Math.random()*3;
        const particle = {
          x: cx, y: cy,
          vx: Math.cos(angle)*speed,
          vy: Math.sin(angle)*speed,
          alpha: 1,
          sym: symbols[Math.floor(Math.random()*symbols.length)],
          size: 16 + Math.random()*8,
        };
        let f = 0;
        function animParticle() {
          f++;
          particle.x += particle.vx;
          particle.y += particle.vy;
          particle.vy += 0.05;
          particle.alpha -= 0.02;
          if (particle.alpha > 0 && f < 80) {
            ctx.save();
            ctx.globalAlpha = particle.alpha;
            ctx.font = particle.size + 'px serif';
            ctx.fillText(particle.sym, particle.x, particle.y);
            ctx.restore();
            requestAnimationFrame(animParticle);
          }
        }
        animParticle();
      }
    }, burst * 600);
  }
}

// ══════════════════════════════════════════════════
// TOAST
// ══════════════════════════════════════════════════
let toastTimeout;
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove('show'), 3500);
}

// ══════════════════════════════════════════════════
// LANGUAGE TOGGLE
// ══════════════════════════════════════════════════
function toggleLang() {
  state.lang = state.lang === 'ar' ? 'en' : 'ar';
  document.documentElement.lang = state.lang;
  document.documentElement.dir  = state.lang === 'ar' ? 'rtl' : 'ltr';
  showToast(state.lang === 'ar' ? '🌐 تم التبديل للعربية' : '🌐 Switched to English');
}

// ══════════════════════════════════════════════════
// KEYBOARD SHORTCUTS
// ══════════════════════════════════════════════════
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal.open').forEach(m => m.classList.remove('open'));
  }
  if (e.key === 'i' || e.key === 'I') toggleInventory();
  if (e.key === 'a' || e.key === 'A') toggleAchievements();
});

// ══════════════════════════════════════════════════
// INJECT KEYFRAMES
// ══════════════════════════════════════════════════
const style = document.createElement('style');
style.textContent = `
@keyframes floatUp {
  from { transform: translateY(0); opacity: 1; }
  to   { transform: translateY(-120px); opacity: 0; }
}
`;
document.head.appendChild(style);

// ══════════════════════════════════════════════════
// BOOT
// ══════════════════════════════════════════════════
window.addEventListener('DOMContentLoaded', () => {
  document.getElementById('loadingScreen').classList.add('active');
  runLoadingScreen();
});
