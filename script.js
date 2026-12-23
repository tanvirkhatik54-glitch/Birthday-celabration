/* ───
   Project: Secret Birthday Gift
   Author: @saklin_01
─── */

/* ─── INTRO SCREEN: PASTEL CLOUDS & FLOATING ROSE PETALS ─── */
let isIntroRevealed = false;
let introAutoTimer = null;
let introCountdownInterval = null;

(function initIntroScreen() {
  const petalsLayer = document.getElementById('intro-petals-layer');
  if (petalsLayer) {
    const petalColors = ['#ff9ebb', '#ffb3c6', '#ffd6e0', '#f47998', '#ffc2d1'];
    const isMobile = window.innerWidth <= 768;
    const count = isMobile ? 16 : 24;
    for (let i = 0; i < count; i++) {
      const p = document.createElement('div');
      p.className = 'intro-petal';
      const w = Math.random() * 11 + 10;
      const h = Math.random() * 12 + 12;
      const sway = (Math.random() * 44 - 22).toFixed(1) + 'px';
      p.style.cssText = `left:${Math.random() * 102}%;width:${w}px;height:${h}px;background:${petalColors[Math.floor(Math.random() * petalColors.length)]};--pd:${(Math.random() * 3.5 + 4.5).toFixed(2)}s;--pdelay:-${(Math.random() * 6).toFixed(2)}s;--sway:${sway};`;
      petalsLayer.appendChild(p);
    }
  }

  let secLeft = 4;
  const timerTextEl = document.getElementById('intro-timer-text');
  introCountdownInterval = setInterval(() => {
    secLeft--;
    if (secLeft > 0) {
      if (timerTextEl) timerTextEl.textContent = `Opening in ${secLeft}s ✨`;
    } else {
      clearInterval(introCountdownInterval);
      introCountdownInterval = null;
      if (timerTextEl) timerTextEl.textContent = "Parting the clouds… 🌸";
    }
  }, 1000);

  introAutoTimer = setTimeout(revealFromClouds, 4000);
})();

function revealFromClouds() {
  if (isIntroRevealed) return;
  isIntroRevealed = true;

  if (introAutoTimer) {
    clearTimeout(introAutoTimer);
    introAutoTimer = null;
  }
  if (introCountdownInterval) {
    clearInterval(introCountdownInterval);
    introCountdownInterval = null;
  }

  const introScreen = document.getElementById('intro-screen');
  const quizScreen = document.getElementById('quiz-screen');
  if (introScreen) introScreen.classList.add('open');

  // Reveal the Passcode screen smoothly as the clouds drift apart
  setTimeout(() => {
    if (quizScreen) quizScreen.classList.add('show');
  }, 320);

  // Preload dynamic GIFs quietly once intro parts so swaps feel instant
  [PLEADING_GIF_URL, EXCITED_GIF_URL, GIFT_CAMEO_GIF_URL].forEach(src => {
    const img = new Image();
    img.src = src;
  });

  // Unload intro overlay once cloud transition finishes
  setTimeout(() => {
    if (introScreen) introScreen.style.display = 'none';
  }, 1650);
}

/* ─── MASCOT PASSCODE VERIFICATION (4 DIGITS) ─── */
const TARGET_PASSCODE = "2005"; // 4-digit passcode

let enteredDigits = "";
let autoSubmitTimer = null;
let isPasscodeLocked = false;

function updateDateBoxes() {
  const mascotSvg = document.getElementById('mascot-svg');
  if (mascotSvg) {
    mascotSvg.classList.toggle('is-typing', enteredDigits.length > 0 && !isPasscodeLocked);
  }

  for (let i = 0; i < 4; i++) {
    const box = document.getElementById(`b${i}`);
    if (!box) continue;
    const charEl = box.querySelector('.slot-char');
    const val = enteredDigits[i] || "";
    if (charEl) {
      charEl.textContent = val;
    } else {
      box.textContent = val;
    }
    box.classList.toggle('filled', Boolean(val));
    if (i === enteredDigits.length && enteredDigits.length < 4) {
      box.classList.add('active');
    } else {
      box.classList.remove('active');
    }
  }
}
updateDateBoxes();

function pressKey(num) {
  if (isPasscodeLocked) return;
  if (enteredDigits.length < 4) {
    enteredDigits += num;
    updateDateBoxes();
    if (enteredDigits.length === 4) {
      if (autoSubmitTimer) clearTimeout(autoSubmitTimer);
      autoSubmitTimer = setTimeout(() => {
        autoSubmitTimer = null;
        submitBirthdayDate();
      }, 220);
    }
  }
}

function deleteDigit() {
  if (isPasscodeLocked) return;
  if (autoSubmitTimer) {
    clearTimeout(autoSubmitTimer);
    autoSubmitTimer = null;
  }
  if (enteredDigits.length > 0) {
    enteredDigits = enteredDigits.slice(0, -1);
    updateDateBoxes();
  }
}

function submitBirthdayDate() {
  if (isPasscodeLocked) return;
  if (autoSubmitTimer) {
    clearTimeout(autoSubmitTimer);
    autoSubmitTimer = null;
  }

  const mascotSvg = document.getElementById('mascot-svg');
  const captionEl = document.getElementById('cameo-caption');
  const lockIcon = document.getElementById('lock-icon');
  const txt = document.getElementById('quiz-text');
  const card = document.getElementById('quiz-card');
  const keypad = document.getElementById('keypad');
  const retryBtn = document.getElementById('retry-btn');

  if (enteredDigits.length < 4) {
    txt.textContent = "Please enter all 4 digits! ✨";
    card.classList.remove('shake');
    void card.offsetWidth;
    card.classList.add('shake');
    return;
  }

  if (enteredDigits === TARGET_PASSCODE) {
    // Correct Passcode (2005) - Directly transition to the Surprise Question Screen
    if (lockIcon) lockIcon.textContent = "🔓";
    if (captionEl) captionEl.textContent = "🎉 Yay! Secret unlocked! 🎉";
    const danceGif = document.getElementById('dance-gif');
    if (danceGif) {
      danceGif.src = DANCE_GIF_URL;
    }
    const surpriseStage = document.querySelector('#surprise-screen .os-pastel-stage');
    if (surpriseStage) {
      surpriseStage.classList.remove('state-pleading', 'state-excited');
    }
    const statusChip = document.querySelector('#surprise-screen .window-status-chip');
    if (statusChip) {
      statusChip.textContent = "♥ 100%";
      statusChip.style.background = "#f04b7c";
    }
    const inputSide = document.querySelector('.quiz-input-side');
    if (inputSide) inputSide.classList.remove('is-wrong-flash');
    const windowTitle = document.getElementById('window-title-pill');
    if (windowTitle) {
      windowTitle.textContent = "💌 special_delivery.exe";
    }
    const mediaFilename = document.getElementById('media-filename');
    if (mediaFilename) {
      mediaFilename.textContent = "shinchan_dance.gif";
    }
    const headlineEl = document.getElementById('surprise-headline');
    if (headlineEl) {
      headlineEl.textContent = "I made a little surprise for you";
      headlineEl.classList.remove('excited-mode');
    }
    const topTag = document.getElementById('surprise-top-tag');
    if (topTag) {
      topTag.textContent = "✨ SPECIAL DELIVERY ✨";
    }
    triggerTitleAnim('anim-wave-drop');

    const promptEl = document.getElementById('surprise-prompt');
    if (promptEl) {
      promptEl.style.display = 'inline-block';
      promptEl.innerHTML = "Wanna take a peek? 👀";
      triggerElementAnim(promptEl, 'prompt-entrance-pop');
    }
    const danceWrap = document.querySelector('.dance-gif-wrap');
    if (danceWrap) {
      triggerElementAnim(danceWrap, 'gif-entrance-pop');
    }
    const btnGroup = document.querySelector('.surprise-btn-group');
    if (btnGroup) {
      btnGroup.innerHTML = `
        <button type="button" id="btn-yes" class="sticker-btn btn-primary-pink" onclick="handleChoice('yes')">
          <span class="sticker-btn-icon">💖</span>
          <span class="sticker-btn-text">YES, SHOW ME!</span>
        </button>
        <button type="button" id="btn-no" class="sticker-btn btn-secondary-cream" onclick="handleChoice('no')">
          <span class="sticker-btn-icon">🙈</span>
          <span class="sticker-btn-text">NOPE</span>
        </button>
      `;
      triggerElementAnim(btnGroup, 'btn-entrance-bounce');
    }
    document.getElementById('quiz-screen').classList.remove('show');
    document.getElementById('quiz-screen').classList.add('hidden');
    const surpriseEl = document.getElementById('surprise-screen');
    if (surpriseEl) {
      surpriseEl.classList.remove('hidden-screen');
      surpriseEl.classList.add('show-screen');
    }
    launchConfetti();
  } else {
    // Wrong Passcode
    isPasscodeLocked = true;
    if (mascotSvg) {
      mascotSvg.classList.remove('is-typing');
      mascotSvg.classList.add('is-wrong');
    }
    if (lockIcon) lockIcon.textContent = "🥺";
    if (captionEl) captionEl.textContent = "🥺 Oopsie! Wrong code...";
    const inputSide = document.querySelector('.quiz-input-side');
    if (inputSide) inputSide.classList.add('is-wrong-flash');
    txt.textContent = "Oops! Wrong Passcode! Try again, cutie! 🥺";
    card.classList.remove('shake');
    void card.offsetWidth;
    card.classList.add('shake');
    keypad.classList.add('hidden-btn');
    retryBtn.classList.remove('hidden-btn');
  }
}

function resetQuiz() {
  isPasscodeLocked = false;
  if (autoSubmitTimer) {
    clearTimeout(autoSubmitTimer);
    autoSubmitTimer = null;
  }
  enteredDigits = "";
  updateDateBoxes();
  const mascotSvg = document.getElementById('mascot-svg');
  const captionEl = document.getElementById('cameo-caption');
  const lockIcon = document.getElementById('lock-icon');
  const txt = document.getElementById('quiz-text');
  const keypad = document.getElementById('keypad');
  const retryBtn = document.getElementById('retry-btn');

  if (mascotSvg) mascotSvg.classList.remove('is-wrong', 'is-typing');
  const inputSide = document.querySelector('.quiz-input-side');
  if (inputSide) inputSide.classList.remove('is-wrong-flash');
  if (lockIcon) lockIcon.textContent = "🔒";
  if (captionEl) captionEl.textContent = "✨ Mochi guards your gift ✨";
  txt.textContent = "Enter the 4-digit secret code 💖";
  keypad.classList.remove('hidden-btn');
  retryBtn.classList.add('hidden-btn');
}

function triggerTitleAnim(animClass) {
  const headline = document.getElementById('surprise-headline');
  if (!headline) return;
  headline.classList.remove('anim-wave-drop', 'anim-excited-bounce');
  headline.style.animation = 'none';
  void headline.offsetWidth;
  headline.style.animation = '';
  headline.classList.add(animClass);
}

function triggerElementAnim(el, animClass) {
  if (!el) return;
  el.classList.remove(animClass);
  el.style.animation = 'none';
  void el.offsetWidth;
  el.style.animation = '';
  el.classList.add(animClass);
}

function triggerStageWave(layerId, waveClass) {
  const layer = document.getElementById(layerId);
  if (!layer) return;
  const pulse = document.createElement('div');
  pulse.className = `stage-wave-pulse ${waveClass}`;
  layer.appendChild(pulse);
  setTimeout(() => pulse.remove(), 800);
}

function spawnStageParticles(layerId, emojis, mode = 'rise', count = 12) {
  const layer = document.getElementById(layerId);
  if (!layer) return;
  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.className = `stage-fx-particle${mode === 'fall' ? ' fx-fall' : ''}`;
    p.textContent = emojis[i % emojis.length];
    const leftPct = 6 + Math.random() * 88;
    const startY = mode === 'fall' ? (5 + Math.random() * 25) : (55 + Math.random() * 38);
    const dur = (1.6 + Math.random() * 1.1).toFixed(2);
    const delay = (Math.random() * 0.35).toFixed(2);
    const swayX = ((Math.random() * 60) - 30).toFixed(1) + 'px';
    p.style.cssText = `left:${leftPct}%;top:${startY}%;--fd:${dur}s;--fdelay:${delay}s;--fx-x:${swayX};`;
    layer.appendChild(p);
    setTimeout(() => p.remove(), (parseFloat(dur) + parseFloat(delay) + 0.2) * 1000);
  }
}

/* ─── SURPRISE CHOICE INTERACTION (YES / NO) ─── */
const DANCE_GIF_URL = "assets/special-delivery.gif";
const PLEADING_GIF_URL = "assets/pleading-nope.gif";
const EXCITED_GIF_URL = "assets/almost-there.gif";
const GIFT_CAMEO_GIF_URL = "assets/mystery-bunny.gif";

function handleChoice(choice) {
  const danceGif = document.getElementById('dance-gif');
  const mediaViewport = document.getElementById('surprise-media-viewport');
  const mediaFilename = document.getElementById('media-filename');
  const surpriseStage = document.querySelector('#surprise-screen .os-pastel-stage');
  const windowCard = document.querySelector('#surprise-screen .retro-window-card');
  const statusChip = document.querySelector('#surprise-screen .window-status-chip');

  if (choice === 'no') {
    if (surpriseStage) {
      surpriseStage.classList.remove('state-excited');
      surpriseStage.classList.add('state-pleading');
    }
    triggerStageWave('surprise-wave-layer', 'wave-pleading');
    spawnStageParticles('surprise-fx-layer', ['💧', '🥺', '☁️', '💙'], 'fall', 10);
    if (statusChip) {
      statusChip.textContent = "🥺 10%";
      statusChip.style.background = "#7c83db";
    }
    if (windowCard) {
      triggerElementAnim(windowCard, 'window-nudge');
    }
    if (danceGif) {
      danceGif.src = PLEADING_GIF_URL;
    }
    if (mediaViewport) {
      mediaViewport.classList.remove('state-excited');
      mediaViewport.classList.add('state-pleading');
    }
    if (mediaFilename) {
      mediaFilename.textContent = "pretty_please.gif";
    }
    const promptEl = document.getElementById('surprise-prompt');
    if (promptEl) {
      promptEl.innerHTML = "Aww pretty please? 🥺 Say YES! 💖";
      triggerElementAnim(promptEl, 'prompt-entrance-pop');
    }
    const noBtn = document.getElementById('btn-no');
    if (noBtn) {
      noBtn.style.animation = 'none';
      void noBtn.offsetWidth;
      noBtn.style.animation = 'cardShake 0.4s ease';
    }
    return;
  }

  // When choice === 'yes' -> Shift background to warm celebratory gold-rose & bounce window!
  if (surpriseStage) {
    surpriseStage.classList.remove('state-pleading');
    surpriseStage.classList.add('state-excited');
  }
  triggerStageWave('surprise-wave-layer', 'wave-excited');
  spawnStageParticles('surprise-fx-layer', ['✨', '💖', '🌟', '🎉', '🎀'], 'rise', 14);
  if (statusChip) {
    statusChip.textContent = "🔥 200%";
    statusChip.style.background = "#ff7b29";
  }
  if (windowCard) {
    triggerElementAnim(windowCard, 'window-pop-swap');
  }
  launchConfetti();

  const windowTitle = document.getElementById('window-title-pill');
  if (windowTitle) {
    windowTitle.textContent = "🎉 super_excited.exe";
  }
  const topTag = document.getElementById('surprise-top-tag');
  if (topTag) {
    topTag.textContent = "🎉 ALMOST THERE 🎉";
  }
  const headlineEl = document.getElementById('surprise-headline');
  if (headlineEl) {
    headlineEl.textContent = "Are you super excited?!";
    headlineEl.classList.add('excited-mode');
  }
  triggerTitleAnim('anim-excited-bounce');

  if (danceGif) {
    danceGif.src = EXCITED_GIF_URL;
  }
  if (mediaViewport) {
    mediaViewport.classList.remove('state-pleading');
    mediaViewport.classList.add('state-excited');
  }
  if (mediaFilename) {
    mediaFilename.textContent = "almost_there.gif";
  }
  const danceWrap = document.querySelector('.dance-gif-wrap');
  if (danceWrap) {
    triggerElementAnim(danceWrap, 'gif-entrance-pop');
  }
  const promptEl = document.getElementById('surprise-prompt');
  if (promptEl) {
    promptEl.style.display = 'none';
  }
  const btnGroup = document.querySelector('.surprise-btn-group');
  if (btnGroup) {
    btnGroup.innerHTML = `
      <button type="button" class="sticker-btn btn-primary-pink" onclick="handleExcitedChoice()">
        <span class="sticker-btn-icon">💖</span>
        <span class="sticker-btn-text">YESSS!</span>
      </button>
      <button type="button" class="sticker-btn btn-buttercream-gold" onclick="handleExcitedChoice()">
        <span class="sticker-btn-icon">✨</span>
        <span class="sticker-btn-text">LET'S GOOO!</span>
      </button>
    `;
    triggerElementAnim(btnGroup, 'btn-entrance-bounce');
  }
}

function handleExcitedChoice() {
  const surpriseEl = document.getElementById('surprise-screen');
  const giftEl = document.getElementById('gift-screen');
  const giftWindow = document.querySelector('#gift-screen .retro-window-card');

  if (surpriseEl) {
    surpriseEl.classList.remove('show-screen');
    surpriseEl.classList.add('hidden-screen');
  }
  if (giftEl) {
    giftEl.classList.remove('hidden-screen');
    giftEl.classList.add('show-screen');
  }
  if (giftWindow) {
    triggerElementAnim(giftWindow, 'window-pop-swap');
  }
  triggerStageWave('gift-wave-layer', 'wave-gift');
  spawnStageParticles('gift-fx-layer', ['🎁', '✨', '🌸', '💖', '🎀'], 'rise', 14);
  // Light celebration confetti burst once new screen transition settles
  setTimeout(launchConfetti, 240);
}

/* ─── RETRO OS PHOTO STUDIO GALLERY (BOX 1) ─── */
const GALLERY_MEMORIES = [
  {
    src: "assets/hana-memory-1.jpg",
    alt: "Birthday Cake Celebration",
    badge: "🎂 Sweet Celebration",
    title: "Strawberry Cake Time! 🎂",
    desc: "First slice goes straight to the birthday star — full of sweetness and smiles!",
    file: "📄 memory_01.jpg"
  },
  {
    src: "assets/hana-memory-2.jpg",
    alt: "Winking with Wrapped Birthday Gift",
    badge: "🎁 Mystery Present",
    title: "Special Surprise Box! 🎁",
    desc: "That cute playful wink when a ribbon-wrapped birthday surprise arrives!",
    file: "📄 memory_02.jpg"
  },
  {
    src: "assets/hana-memory-3.jpg",
    alt: "Hugging Fluffy Party Puppy",
    badge: "🐶 Bestie Cuddles",
    title: "Puppy Cuddle Time! 🐶💖",
    desc: "Fluffy hugs, heart balloons, and cherry blossom petals cheering for you!",
    file: "📄 memory_03.jpg"
  },
  {
    src: "assets/hana-memory-4.jpg",
    alt: "Making a Birthday Wish with Cupcake",
    badge: "🕯️ Make A Wish",
    title: "Make A Wish 🕯️✨",
    desc: "Close your eyes, make a sweet wish, and watch every dream glow bright!",
    file: "📄 memory_04.jpg"
  },
  {
    src: "assets/hana-memory-5.jpg",
    alt: "Peace Sign with Pink Polaroid Camera",
    badge: "📸 Snapshot Memory",
    title: "Snap & Smile Forever! 📸",
    desc: "Capturing every happy sparkle and favorite moment together forever!",
    file: "📄 memory_05.jpg"
  }
];

let currentGalleryIdx = 0;
const likedMemories = new Set();

function renderGalleryPhoto(animate = true) {
  const item = GALLERY_MEMORIES[currentGalleryIdx];
  if (!item) return;

  const imgEl = document.getElementById('gallery-active-img');
  const badgeEl = document.getElementById('gallery-badge');
  const titleEl = document.getElementById('gallery-title');
  const descEl = document.getElementById('gallery-desc');
  const fileEl = document.getElementById('gallery-file-pill');
  const counterEl = document.getElementById('gallery-counter');
  const heartBtn = document.getElementById('gallery-heart-btn');
  const cardEl = document.getElementById('gallery-featured-card');

  if (imgEl) {
    imgEl.src = item.src;
    imgEl.alt = item.alt;
  }
  if (badgeEl) badgeEl.textContent = item.badge;
  if (titleEl) titleEl.textContent = item.title;
  if (descEl) descEl.textContent = item.desc;
  if (fileEl) fileEl.textContent = item.file;
  if (counterEl) counterEl.textContent = `${currentGalleryIdx + 1} / ${GALLERY_MEMORIES.length}`;

  if (heartBtn) {
    const liked = likedMemories.has(currentGalleryIdx);
    heartBtn.classList.toggle('is-liked', liked);
    heartBtn.textContent = liked ? "💖 Loved!" : "♡ Love";
  }

  for (let i = 0; i < GALLERY_MEMORIES.length; i++) {
    const t = document.getElementById(`thumb-${i}`);
    if (t) t.classList.toggle('is-active', i === currentGalleryIdx);
  }

  if (animate && cardEl) {
    triggerElementAnim(cardEl, 'photo-swap-anim');
    triggerStageWave('memories-wave-layer', 'wave-gift');
  }
}

function selectGalleryPhoto(idx) {
  currentGalleryIdx = idx;
  renderGalleryPhoto(true);
}

function stepGallery(dir) {
  currentGalleryIdx = (currentGalleryIdx + dir + GALLERY_MEMORIES.length) % GALLERY_MEMORIES.length;
  renderGalleryPhoto(true);
}

function toggleMemoryLike() {
  if (likedMemories.has(currentGalleryIdx)) {
    likedMemories.delete(currentGalleryIdx);
  } else {
    likedMemories.add(currentGalleryIdx);
    spawnStageParticles('memories-fx-layer', ['💖', '✨', '🌸', '♥'], 'rise', 10);
  }
  renderGalleryPhoto(false);
}

function openMemoriesModal() {
  const modal = document.getElementById('memories-modal');
  if (modal) {
    currentGalleryIdx = 0;
    renderGalleryPhoto(false);
    modal.classList.remove('hidden');
    const container = document.getElementById('memories-board-container');
    if (container) {
      container.style.animation = 'none';
      void container.offsetWidth;
      container.style.animation = 'clotheslineDropIn 0.45s cubic-bezier(0.34, 1.35, 0.64, 1)';
    }
  }
}

function closeMemoriesModal() {
  const modal = document.getElementById('memories-modal');
  if (modal) {
    modal.classList.add('hidden');
  }
}

/* ─── MAKE A WISH: PASTEL CAKE STUDIO (BOX 2) ─── */
let isWishMade = false;
let isCakeSliced = false;
let blownCandlesCount = 0;

function openCakeModal() {
  resetCake();
  const modal = document.getElementById('cake-modal');
  if (modal) modal.classList.remove('hidden');
}

function closeCakeModal() {
  const modal = document.getElementById('cake-modal');
  if (modal) modal.classList.add('hidden');
}

function updateCakeCandlesPill() {
  const pill = document.getElementById('cake-candles-pill');
  if (!pill) return;
  if (isCakeSliced) {
    pill.textContent = '🍰 Slice Served!';
  } else if (isWishMade) {
    pill.textContent = '✨ Wish Granted!';
  } else {
    const litLeft = Math.max(0, 7 - blownCandlesCount);
    pill.textContent = `🕯️ ${litLeft} / 7 Lit`;
  }
}

function setCakeFlavor(flavor, e) {
  if (e) e.stopPropagation();
  const body = document.getElementById('cake-window-body');
  if (!body) return;
  body.classList.remove('flavor-berry', 'flavor-choco', 'flavor-lemon');
  body.classList.add(`flavor-${flavor}`);

  ['berry', 'choco', 'lemon'].forEach((key) => {
    const btn = document.getElementById(`flavor-btn-${key}`);
    if (btn) btn.classList.toggle('is-active', key === flavor);
  });

  const icons = { berry: ['🍓', '🍰', '💖'], choco: ['🍫', '🍪', '✨'], lemon: ['🍋', '🌼', '⭐'] };
  triggerStageWave('cake-wave-layer', 'wave-wish');
  spawnStageParticles('cake-fx-layer', icons[flavor] || ['✨'], 'burst', 8);
}

function handleCakeStageClick(e) {
  if (!isWishMade) {
    makeCakeWish(e);
  } else if (!isCakeSliced) {
    cutCakeSlice(e);
  }
}

function triggerCakePrimaryAction(e) {
  if (e) e.stopPropagation();
  if (!isWishMade) {
    makeCakeWish(e);
  } else {
    cutCakeSlice(e);
  }
}

function blowCandle(num, e) {
  if (e) e.stopPropagation();
  const flame = document.getElementById(`flame-${num}`);
  if (flame && !flame.classList.contains('extinguished')) {
    flame.classList.add('extinguished');
    blownCandlesCount++;
    updateCakeCandlesPill();
    spawnStageParticles('cake-fx-layer', ['💨', '✨'], 'rise', 4);
    if (blownCandlesCount >= 7) setTimeout(makeCakeWish, 300);
  }
}

function makeCakeWish(e) {
  if (isWishMade) return;
  isWishMade = true;
  blownCandlesCount = 7;

  // Extinguish all 7 candles
  for (let i = 1; i <= 7; i++) {
    const flame = document.getElementById(`flame-${i}`);
    if (flame) flame.classList.add('extinguished');
  }

  // Celebratory confetti burst + warm backdrop glow & rising wish stars
  const cakeBackdrop = document.querySelector('.cake-modal-backdrop');
  if (cakeBackdrop) cakeBackdrop.classList.add('wish-celebration');
  triggerStageWave('cake-wave-layer', 'wave-wish');
  spawnStageParticles('cake-fx-layer', ['✨', '🌟', '🎂', '💖', '🎉'], 'rise', 14);
  launchConfetti();
  setTimeout(launchConfetti, 350);

  const heroTitle = document.getElementById('cake-hero-title');
  if (heroTitle) heroTitle.textContent = '🎉 HAPPY BIRTHDAY! Wish Sent to the Stars! 🌟';

  const quickBtn = document.getElementById('cake-quick-wish-btn');
  if (quickBtn) quickBtn.textContent = '🍰 Cut a Slice!';

  updateCakeCandlesPill();

  // Hide hint and show celebration ribbon
  const hint = document.getElementById('cake-footer-hint');
  if (hint) hint.style.display = 'none';

  setTimeout(() => {
    const banner = document.getElementById('cake-wish-banner');
    if (banner) banner.classList.remove('hidden');
  }, 280);
}

function cutCakeSlice(e) {
  if (e) e.stopPropagation();
  if (!isWishMade) {
    makeCakeWish(e);
    return;
  }
  if (isCakeSliced) return;
  isCakeSliced = true;

  const sliceGroup = document.getElementById('cake-slice-group');
  if (sliceGroup) sliceGroup.classList.add('is-sliced');

  const sliceBtn = document.getElementById('cake-slice-btn');
  if (sliceBtn) {
    sliceBtn.textContent = '🍰 Yummy! Served!';
    sliceBtn.disabled = true;
  }

  const quickBtn = document.getElementById('cake-quick-wish-btn');
  if (quickBtn) quickBtn.textContent = '🍰 Slice Served!';

  const heroTitle = document.getElementById('cake-hero-title');
  if (heroTitle) heroTitle.textContent = '🍰 A Sweet Birthday Slice Just For You! 💖';

  updateCakeCandlesPill();
  triggerStageWave('cake-wave-layer', 'wave-wish');
  spawnStageParticles('cake-fx-layer', ['🍰', '🍓', '✨', '💖'], 'burst', 12);
  launchConfetti();
}

function resetCake() {
  isWishMade = false;
  isCakeSliced = false;
  blownCandlesCount = 0;

  const cakeBackdrop = document.querySelector('.cake-modal-backdrop');
  if (cakeBackdrop) cakeBackdrop.classList.remove('wish-celebration');

  for (let i = 1; i <= 7; i++) {
    const flame = document.getElementById(`flame-${i}`);
    if (flame) flame.classList.remove('extinguished');
  }

  const sliceGroup = document.getElementById('cake-slice-group');
  if (sliceGroup) sliceGroup.classList.remove('is-sliced');

  const sliceBtn = document.getElementById('cake-slice-btn');
  if (sliceBtn) {
    sliceBtn.textContent = '🍰 Cut a Slice!';
    sliceBtn.disabled = false;
  }

  const quickBtn = document.getElementById('cake-quick-wish-btn');
  if (quickBtn) quickBtn.textContent = '✨ Make Wish';

  const heroTitle = document.getElementById('cake-hero-title');
  if (heroTitle) heroTitle.textContent = '✨ Blow the Candles & Make a Wish! ✨';

  updateCakeCandlesPill();

  const hint = document.getElementById('cake-footer-hint');
  if (hint) hint.style.display = 'block';

  const banner = document.getElementById('cake-wish-banner');
  if (banner) banner.classList.add('hidden');
}

const BOX_OPENED_LABELS = {
  1: "Memories ✓",
  2: "Cake Wish ✓",
  3: "Love Letter ✓"
};
const openedBoxes = new Set();

function markBoxOpened(boxNum) {
  openedBoxes.add(boxNum);
  const boxEl = document.getElementById(`mystery-box-${boxNum}`);
  if (boxEl) boxEl.classList.add('is-opened');

  const tagEl = document.getElementById(`box-tag-${boxNum}`);
  if (tagEl && BOX_OPENED_LABELS[boxNum]) {
    tagEl.textContent = BOX_OPENED_LABELS[boxNum];
  }

  const progressPill = document.getElementById('gift-progress-pill');
  const giftScreen = document.getElementById('gift-screen');
  if (progressPill) {
    const count = openedBoxes.size;
    if (count >= 3) {
      progressPill.textContent = "3 / 3 Done 🎉";
      progressPill.classList.add('all-done');
      if (giftScreen) giftScreen.classList.add('all-unlocked');
    } else {
      progressPill.textContent = `${count} / 3 Opened`;
    }
  }
}

function triggerGiftCameoReaction(e) {
  if (e) e.stopPropagation();
  const cameoCard = document.getElementById('gift-cameo-card');
  if (cameoCard) triggerElementAnim(cameoCard, 'box-open-jump');
  triggerStageWave('gift-wave-layer', 'wave-gift');
  spawnStageParticles('gift-fx-layer', ['🎁', '💖', '✨', '🌸'], 'burst', 10);
}

function handleBoxKeydown(e, boxNum) {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    openMysteryBox(boxNum);
  }
}

function openMysteryBox(boxNum) {
  markBoxOpened(boxNum);
  const boxEl = document.getElementById(`mystery-box-${boxNum}`);
  if (boxEl) {
    triggerElementAnim(boxEl, 'box-open-jump');
  }
  triggerStageWave('gift-wave-layer', 'wave-gift');
  if (boxNum === 1) {
    openMemoriesModal();
    return;
  }
  if (boxNum === 2) {
    openCakeModal();
    return;
  }
  if (boxNum === 3) {
    openLetterModal();
    return;
  }
}

/* ─── SPECIAL BOX 3: LOVE & BIRTHDAY LETTER (TYPEWRITER ANIMATION) ─── */
const LETTER_SECTIONS = [
  {
    id: 'letter-headline-el',
    text: "Happy birthday, my\nfavourite person! ❤️"
  },
  {
    id: 'letter-p1-el',
    text: "May this year bring you endless smiles and everything your heart wishes for. Thank you for making every day brighter just by being in it. 🥺💖"
  },
  {
    id: 'letter-p2-el',
    text: "I'm so lucky to have you — can't wait to make a million more memories together. ✨"
  },
  {
    id: 'letter-closing-el',
    text: "Happy birthday, my love. Always yours. 🫶🏻🎂"
  }
];

function syncLetterGhostSizer() {
  const ghostSizer = document.getElementById('letter-ghost-sizer');
  if (!ghostSizer) return;
  ghostSizer.innerHTML = '';
  LETTER_SECTIONS.forEach(sec => {
    const sourceEl = document.getElementById(sec.id);
    if (!sourceEl) return;
    const clone = document.createElement(sourceEl.tagName.toLowerCase());
    clone.className = sourceEl.className;
    const lines = sec.text.split('\n');
    lines.forEach((line, idx) => {
      if (idx > 0) clone.appendChild(document.createElement('br'));
      clone.appendChild(document.createTextNode(line));
    });
    ghostSizer.appendChild(clone);
  });
}

let letterTypewriterTimer = null;
let isLetterTyping = false;

function splitGraphemes(str) {
  if (typeof Intl !== 'undefined' && Intl.Segmenter) {
    const segmenter = new Intl.Segmenter('en', { granularity: 'grapheme' });
    return Array.from(segmenter.segment(str), s => s.segment);
  }
  return Array.from(str);
}

function renderLetterInstant() {
  if (letterTypewriterTimer) {
    clearTimeout(letterTypewriterTimer);
    letterTypewriterTimer = null;
  }
  isLetterTyping = false;
  LETTER_SECTIONS.forEach(sec => {
    const el = document.getElementById(sec.id);
    if (!el) return;
    el.innerHTML = sec.text.replace(/\n/g, '<br>');
  });
  const existingCursor = document.getElementById('letter-typing-cursor');
  if (existingCursor) existingCursor.remove();
  const skipHint = document.getElementById('letter-skip-hint');
  if (skipHint) skipHint.classList.add('hidden-hint');
}

function skipLetterTypewriter() {
  if (isLetterTyping) {
    renderLetterInstant();
  }
}

function startLetterTypewriter() {
  if (letterTypewriterTimer) {
    clearTimeout(letterTypewriterTimer);
    letterTypewriterTimer = null;
  }
  isLetterTyping = true;

  const skipHint = document.getElementById('letter-skip-hint');
  if (skipHint) skipHint.classList.remove('hidden-hint');

  // Lock notepad box height to final text dimensions before typing starts
  syncLetterGhostSizer();

  // Clear target containers
  LETTER_SECTIONS.forEach(sec => {
    const el = document.getElementById(sec.id);
    if (el) el.innerHTML = '';
  });

  // Create or reuse blinking neon cursor
  let cursorEl = document.getElementById('letter-typing-cursor');
  if (!cursorEl) {
    cursorEl = document.createElement('span');
    cursorEl.id = 'letter-typing-cursor';
    cursorEl.className = 'typewriter-cursor';
  }

  let secIndex = 0;
  let charIndex = 0;
  let currentChars = splitGraphemes(LETTER_SECTIONS[0].text);

  function typeNextChar() {
    if (!isLetterTyping) return;

    if (secIndex >= LETTER_SECTIONS.length) {
      isLetterTyping = false;
      if (skipHint) skipHint.classList.add('hidden-hint');
      setTimeout(() => {
        if (cursorEl && cursorEl.parentNode) {
          cursorEl.style.transition = 'opacity 0.6s ease';
          cursorEl.style.opacity = '0';
          setTimeout(() => cursorEl.remove(), 600);
        }
      }, 1600);
      return;
    }

    const currentSection = LETTER_SECTIONS[secIndex];
    const el = document.getElementById(currentSection.id);

    if (charIndex < currentChars.length) {
      const ch = currentChars[charIndex];
      charIndex++;

      if (el) {
        if (ch === '\n') {
          el.appendChild(document.createElement('br'));
        } else {
          el.appendChild(document.createTextNode(ch));
        }
        el.appendChild(cursorEl);
      }

      // Natural emotional cadence (pause at punctuation/emojis)
      const delay = (ch === '.' || ch === '!' || ch === '?' || ch === '💖') ? 110 : (ch === ',' ? 50 : 25);
      letterTypewriterTimer = setTimeout(typeNextChar, delay);
    } else {
      secIndex++;
      charIndex = 0;
      if (secIndex < LETTER_SECTIONS.length) {
        currentChars = splitGraphemes(LETTER_SECTIONS[secIndex].text);
      }
      letterTypewriterTimer = setTimeout(typeNextChar, 140);
    }
  }

  // Brief pause after polaroid drop before typing begins
  letterTypewriterTimer = setTimeout(typeNextChar, 380);
}

function openLetterModal() {
  const modal = document.getElementById('letter-modal');
  if (modal) {
    modal.classList.remove('hidden');
    const card = modal.querySelector('.letter-card-container');
    if (card) {
      card.classList.remove('animate-letter');
      void card.offsetWidth;
      card.classList.add('animate-letter');
    }
    // Launch dynamic live typewriter typing
    startLetterTypewriter();
  }
}

function closeLetterModal() {
  if (letterTypewriterTimer) {
    clearTimeout(letterTypewriterTimer);
    letterTypewriterTimer = null;
  }
  isLetterTyping = false;
  const modal = document.getElementById('letter-modal');
  if (modal) modal.classList.add('hidden');
}

function handleLetterOverlayClick(e) {
  if (e.target.id === 'letter-modal' || e.target.classList.contains('letter-bg-backdrop')) {
    closeLetterModal();
  }
}

// Physical Keyboard Listener
window.addEventListener('keydown', (e) => {
  if (!isIntroRevealed) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      revealFromClouds();
    }
    return;
  }

  const letterModal = document.getElementById('letter-modal');
  if (letterModal && !letterModal.classList.contains('hidden')) {
    if (e.key === 'Escape') {
      closeLetterModal();
      return;
    }
  }

  const cakeModal = document.getElementById('cake-modal');
  if (cakeModal && !cakeModal.classList.contains('hidden')) {
    if (e.key === 'Escape') {
      closeCakeModal();
      return;
    } else if ((e.key === ' ' || e.key === 'Enter') && !e.target.closest('button')) {
      e.preventDefault();
      makeCakeWish();
      return;
    }
  }

  const memModal = document.getElementById('memories-modal');
  if (memModal && !memModal.classList.contains('hidden')) {
    if (e.key === 'ArrowRight' || e.key === ' ') {
      e.preventDefault();
      stepGallery(1);
      return;
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      stepGallery(-1);
      return;
    } else if (e.key === 'Escape') {
      closeMemoriesModal();
      return;
    }
  }

  if (!document.getElementById('quiz-screen').classList.contains('show')) return;
  if (isPasscodeLocked) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      resetQuiz();
    }
    return;
  }
  if (e.key >= '0' && e.key <= '9') {
    pressKey(e.key);
  } else if (e.key === 'Backspace') {
    deleteDigit();
  } else if (e.key === 'Enter') {
    submitBirthdayDate();
  }
});

/* ─── CONFETTI SYSTEM (OPTIMIZED & LEAK-FREE) ─── */
function launchConfetti() {
  const isMobile = window.innerWidth <= 768;
  const count = isMobile ? 35 : 65;
  const colors = ['#ff6b9d', '#ffd700', '#ff4db8', '#00bcd4', '#69f0ae', '#ff5722'];
  for (let i = 0; i < count; i++) {
    const c = document.createElement('div');
    c.className = 'confetti-piece';
    const sz = Math.random() * (isMobile ? 6 : 8) + 6;
    const dur = Math.random() * 2 + 2;
    const delay = Math.random() * 1.2;
    c.style.cssText = `left:${Math.random() * 100}%;top:-20px;width:${sz}px;height:${sz}px;background:${colors[Math.floor(Math.random() * colors.length)]};border-radius:${Math.random() > .5 ? '50%' : '3px'};--cf-d:${dur}s;--cf-delay:${delay}s;will-change:transform,opacity;`;
    document.body.appendChild(c);

    // Automatically remove element from DOM after animation completes to avoid memory leak & lag
    setTimeout(() => {
      c.remove();
    }, (dur + delay + 0.3) * 1000);
  }
}

/* ─── GLOBAL CLICK RIPPLE & SPARKLE BURST ─── */
function spawnClickBurst(x, y) {
  const ring = document.createElement('div');
  ring.className = 'click-ripple-ring';
  ring.style.left = x + 'px';
  ring.style.top = y + 'px';
  document.body.appendChild(ring);
  setTimeout(() => ring.remove(), 500);

  const glyphs = ['💖', '✦', '✨', '🌸', '★'];
  const count = 6;
  for (let i = 0; i < count; i++) {
    const sp = document.createElement('div');
    sp.className = 'click-burst-spark';
    const angle = (Math.PI * 2 * i) / count + (Math.random() * 0.4 - 0.2);
    const dist = 26 + Math.random() * 24;
    sp.textContent = glyphs[i % glyphs.length];
    sp.style.left = x + 'px';
    sp.style.top = y + 'px';
    sp.style.setProperty('--bx', `${Math.cos(angle) * dist}px`);
    sp.style.setProperty('--by', `${Math.sin(angle) * dist}px`);
    document.body.appendChild(sp);
    setTimeout(() => sp.remove(), 600);
  }
}

document.addEventListener('click', (e) => {
  const interactive = e.target.closest('button, .mystery-box-item, .hanging-polaroid-item, .candle-item, .click-me-heart-badge');
  if (!interactive) return;
  let cx = e.clientX;
  let cy = e.clientY;
  if (!cx && !cy) {
    const rect = interactive.getBoundingClientRect();
    cx = rect.left + rect.width / 2;
    cy = rect.top + rect.height / 2;
  }
  spawnClickBurst(cx, cy);
});

/* ─── MOUSE TRAIL HEARTS (DESKTOP ONLY) ─── */
let lastTrail = 0;
if (window.matchMedia('(pointer: fine)').matches) {
  document.addEventListener('mousemove', e => {
    const now = Date.now();
    if (now - lastTrail < 140 || !isIntroRevealed) return;
    lastTrail = now;
    const em = ['💖', '💗', '💕', '✨', '🌸'];
    const h = document.createElement('div');
    h.className = 'trail-heart';
    h.textContent = em[Math.floor(Math.random() * em.length)];
    h.style.left = (e.clientX - 10) + 'px';
    h.style.top = (e.clientY - 10) + 'px';
    document.body.appendChild(h);
    setTimeout(() => h.remove(), 700);
  });
}

