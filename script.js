(() => {
  // =========================================================================
  // 0. OPTIONAL GOOGLE SHEETS SYNC (Zero-server cloud save!)
  // Paste your deployed Google Apps Script Web App URL below.
  // =========================================================================
  const GOOGLE_SHEET_WEBAPP_URL = "";

  // =========================================================================
  // 1. MULTI-EVENT PORTAL CONFIG
  // Anyone can enter their own Name as Username!
  // The Secret Password unlocks the matching celebration & mini-game.
  // =========================================================================
  const EVENTS = {
    christmas: {
      id: "christmas",
      passwordHashes: ["2d3904a13b987877", "23e4ea0c0e35d5da"],
      themeClass: "theme-christmas",
      defaultWeather: "snow",
      currencyPrefix: "$",
      counterIcon: "💰",
      occasionBadge: "✨ Christmas Special Delivery ✨",
      getIntroTitle: (name) => `Merry Christmas, ${name}!`,
      introSub: "Pingu (nawr) brought a fun little game & 5 secret gifts for you...",
      getGreetingTitle: (name) => `Merry Christmas, ${name}!`,
      greetingSubtitle:
        "Thank you so much for the lovely present! Tap Pingu to earn gold & cash, then unlock all 5 secret presents!",
      penguinHint: "Tap Pingu for Cash! 💸",
      actionBtn: { icon: "🎁", text: "Presents" },
      dockModes: [
        { id: "snow", icon: "❄️", label: "Snow" },
        { id: "rain", icon: "🌧️", label: "Rain" },
        { id: "money", icon: "💸", label: "Gold & Cash" },
        { id: "magic", icon: "✨", label: "All Mix" },
      ],
      speeches: [
        "NOOT NOOT! Cha-ching! Keep tapping! 🎺💰",
        "Here's a 999.9 Gold Bar for you! 💰✨",
        "Tap faster to unlock more presents! 🎁💵",
        "NOOT NOOT! Best vibes from nawr! 🐧💛",
        "So much cash! Check the Presents Shop! 🎁✨",
        "Stay cozy, happy & super rich! ❄️💰",
      ],
      presents: [
        {
          id: "golden-crown",
          icon: "👑",
          name: "Pingu's Golden Crown",
          cost: 50,
          desc: "Pingu wears a shiny royal crown & earns +$15 extra per tap!",
          effectType: "crown",
        },
        {
          id: "cash-rain",
          icon: "💸",
          name: "Make It Rain Machine",
          cost: 120,
          desc: "Triggers Gold & Cash Rain + auto-earns +$12 every second!",
          effectType: "cashRain",
        },
        {
          id: "treat-voucher",
          icon: "☕",
          name: "Real-Life Drink / Treat Voucher",
          cost: 220,
          desc: "Unlocks a screenshotable '1 Free Drink or Snack On Me' ticket!",
          effectType: "voucher",
        },
        {
          id: "backup-penguins",
          icon: "🐧",
          name: "Mini Pingu Backup Dancers",
          cost: 350,
          desc: "Summons 2 dancing baby penguins holding cash (+$25/tap & +$15/sec)!",
          effectType: "dancers",
        },
        {
          id: "vip-finale",
          icon: "💎",
          name: "Grand Mystery Gift & VIP Note",
          cost: 500,
          desc: "The ultimate heartfelt thank-you letter & Golden VIP Certificate from nawr!",
          effectType: "finale",
        },
      ],
    },

    ramadan: {
      id: "ramadan",
      passwordHashes: ["7d3ccf11f1e8e711", "862f2870f7549d7a"],
      themeClass: "theme-ramadan",
      defaultWeather: "lanterns",
      currencyPrefix: "⭐ ",
      counterIcon: "🌙",
      occasionBadge: "🌙 Ramadan Kareem Delivery 🌙",
      getIntroTitle: (name) => `Selamat Berpuasa, ${name}!`,
      introSub: "Pingu (nawr) bawa kurma, pelita & sedikit doa untuk bulan mulia ini...",
      getGreetingTitle: (name) => `Selamat Berpuasa, ${name}!`,
      greetingSubtitle:
        "Semoga dapat puasa penuh tahun ni! Tap Pingu untuk kumpul Bazar Coins & buka hadiah Ramadan!",
      penguinHint: "Tap Pingu! 🌙",
      actionBtn: { icon: "🏮", text: "Bazar Gifts" },
      dockModes: [
        { id: "lanterns", icon: "🏮", label: "Lanterns" },
        { id: "snow", icon: "✨", label: "Starlight" },
        { id: "rain", icon: "🌧️", label: "Evening Rain" },
      ],
      speeches: [
        "NOOT NOOT! Selamat Berpuasa! Jangan ponteng puasa tau! 🌙🐧",
        "Semoga dapat puasa penuh... lepas ni kau dah kena ikat dah, nanti aku rindu! 😂",
        "Jangan lupa bangun sahur! Minum air banyak-banyak! 💧✨",
        "Bazar Ramadan nanti jangan rambang mata beli semua air! 🧃😂",
        "Sabar sikit je lagi nak berbuka! Kurma dulu okay! 🌙⭐",
      ],
      presents: [
        {
          id: "sahur-alarm",
          icon: "⏰",
          name: "Pingu Sahur Wake-Up Call",
          cost: 40,
          desc: "Boosts tap power (+15 Bazar Coins/tap) so you never miss sahur!",
          effectType: "ramadanBoost",
        },
        {
          id: "bazar-pass",
          icon: "☕",
          name: "Bazar Ramadan Air Katira Voucher",
          cost: 100,
          desc: "Screenshotable voucher for 1x Bazar drink/kuih treat from nawr!",
          effectType: "ramadanVoucher",
        },
        {
          id: "ramadan-card",
          icon: "💌",
          name: "Kad Ucapan Ramadan dari nawr",
          cost: 180,
          desc: "Unlocks nawr's heartfelt Selamat Berpuasa greeting card!",
          effectType: "ramadanCard",
        },
      ],
    },

    raya: {
      id: "raya",
      passwordHashes: ["d36597e2ec1ae59c", "91e7b98e673857ec"],
      themeClass: "theme-raya",
      defaultWeather: "ketupat",
      currencyPrefix: "RM ",
      counterIcon: "🧧",
      occasionBadge: "🕌 Selamat Hari Raya Aidilfitri 🕌",
      getIntroTitle: (name) => `Selamat Hari Raya, ${name}!`,
      introSub: "Maaf Zahir & Batin! Pingu (nawr) ada Sampul Duit Raya khas untuk anda...",
      getGreetingTitle: (name) => `Selamat Hari Raya, ${name}!`,
      greetingSubtitle:
        "Maaf Zahir & Batin! Pilih SATU Sampul Duit Raya bertuah anda (RM1, RM5, RM10, RM20 atau RM100)!",
      penguinHint: "Tap Pingu / Pilih Duit Raya! 🐧",
      actionBtn: { icon: "🧧", text: "Duit Raya" },
      dockModes: [
        { id: "ketupat", icon: "✨", label: "Ketupat & Gold" },
        { id: "money", icon: "💸", label: "Duit Rain" },
        { id: "rain", icon: "🌧️", label: "Raya Rain" },
      ],
      speeches: [
        "NOOT NOOT! Selamat Hari Raya! Maaf Zahir & Batin! 🌙✨",
        "Semoga dapat puasa penuh! Lepas ni kau dah kena ikat dah, nanti aku rindu! 😂",
        "Jom makan ketupat & rendang dulu! Jangan lupa pilih 1 Sampul Duit Raya! 🧧",
        "Klik butang 'Duit Raya' kat atas untuk cabut sampul bertuah anda! 💰",
        "Harap-harap dapat RM100! Tapi ingat, satu sampul je tau! 🐧💚",
      ],
    },

    birthday: {
      id: "birthday",
      passwordHashes: ["ac22011a15989aa4", "00fb6552bf31215a"],
      themeClass: "theme-birthday",
      defaultWeather: "confetti",
      currencyPrefix: "🎂 ",
      counterIcon: "🎉",
      occasionBadge: "🎂 Happy Birthday Special Delivery 🎂",
      getIntroTitle: (name) => `Happy Birthday, ${name}!`,
      introSub: "Pingu (nawr) baked a cake & loaded the Birthday Wish Machine for you!",
      getGreetingTitle: (name) => `Happy Birthday, ${name}!`,
      greetingSubtitle:
        "Wishing you the brightest year ahead! Tap Pingu to blow out the candles & spin the Birthday Wish Machine!",
      penguinHint: "Tap Pingu for Birthday Wishes! 🎂",
      actionBtn: { icon: "🎲", text: "Wish Machine" },
      dockModes: [
        { id: "confetti", icon: "🎉", label: "Confetti" },
        { id: "money", icon: "💸", label: "Cash Rain" },
        { id: "snow", icon: "✨", label: "Sparkles" },
      ],
      speeches: [
        "NOOT NOOT! HAPPY BIRTHDAY!! Make a big wish! 🎂🎉",
        "May this new chapter bring endless joy, good health & lots of money! 💰✨",
        "Tap 'Wish Machine' at the top for random birthday wishes from nawr! 🎲",
        "Don't forget to treat yourself today — you deserve the best! 🐧💛",
        "Another level unlocked in life! Keep shining bright! 🌟",
      ],
    },
  };

  // =========================================================================
  // 2. GENERALIZED (GENDER-NEUTRAL) BIRTHDAY WISHES POOL
  // Works for friends, cousins, or family — no "he" or "she" pronouns!
  // =========================================================================
  const BIRTHDAY_WISHES = [
    "Happy Birthday, {name}! May your year ahead be packed with laughter, good health, unexpected blessings, and zero stress! 🎉✨",
    "Wishing you the happiest of birthdays, {name}! May every door you knock on open to something wonderful and every dream feel closer than ever! 🌟",
    "Happy Birthday, {name}! Hope today brings your favorite food, the coziest vibes, and plenty of reasons to smile from ear to ear! 🎂💛",
    "Another trip around the sun, {name}! May this new age bring you peace of mind, booming bank accounts, and unforgettable memories! 💰🎉",
    "Happy Birthday, {name}! Thank you for always being such an awesome presence in life. Wishing you endless happiness and bright days ahead! 🐧✨",
    "Cheers to you, {name}! May your coffee always be strong, your Wi-Fi always be fast, and your year be full of amazing plot twists! ☕🎈",
    "Happy Birthday, {name}! May you stay healthy, happy, protected, and surrounded by people who genuinely appreciate you! 💛🌟",
    "Level up unlocked! Happy Birthday, {name}! Wishing you strength for every challenge and double the joy for every win this year! 🏆🎂",
    "Happy Birthday, {name}! May good fortune follow you everywhere you go — and may your wallet stay as heavy as Pingu's gold bar! 💰🐧",
    "Sending the warmest birthday wishes your way, {name}! Never stop being amazing — the best chapters of your story are still ahead! 📖✨",
    "Happy Birthday, {name}! Hope your special day is as bright, kind, and wonderful as the energy you bring to everyone around you! 🌈🎉",
    "Wishing you a magical birthday, {name}! May all your quiet prayers and biggest goals come true one by one this year! 🌙💛",
    "Happy Birthday, {name}! Eat the cake, skip the worries, and celebrate yourself today — you truly deserve all the good things! 🎂🎈",
    "Happy Birthday, {name}! May your days be light, your heart be full, and your luck be 10/10 all year long! 🍀✨",
    "NOOT NOOT! Happy Birthday, {name}! Wishing you endless adventures, cozy nights, and success in everything you pursue! 🐧🎉",
  ];

  // =========================================================================
  // 3. CARTOON MALAYSIAN RINGGIT BANKNOTES (RM1, RM5, RM10, RM20, RM100)
  // =========================================================================
  const RINGGIT_NOTES = [
    {
      value: 1,
      label: "RM1",
      bg1: "#38bdf8",
      bg2: "#0284c7",
      border: "#bae6fd",
      motif: "Wau Bulan 🪁",
      reaction: "RM1! Rezeki tetap rezeki! Boleh beli ais krim Malaysia 2 batang! 😂💙",
      weight: 30,
    },
    {
      value: 5,
      label: "RM5",
      bg1: "#4ade80",
      bg2: "#15803d",
      border: "#bbf7d0",
      motif: "Burung Kenyalang 🐦",
      reaction: "RM5! Niceee! Lepas ni boleh beli air balang kat bazar! 💚✨",
      weight: 28,
    },
    {
      value: 10,
      label: "RM10",
      bg1: "#f87171",
      bg2: "#b91c1c",
      border: "#fecaca",
      motif: "Bunga Rafflesia 🌺",
      reaction: "RM10! Mantap! Boleh belanja diri sendiri nasi lemak ayam goreng! ❤️🔥",
      weight: 22,
    },
    {
      value: 20,
      label: "RM20",
      bg1: "#fb923c",
      bg2: "#c2410c",
      border: "#fed7aa",
      motif: "Penyu Malaysia 🐢",
      reaction: "RM20!! Wahh bertuah betul! Duit oren paling rare! 🧡🎉",
      weight: 13,
    },
    {
      value: 100,
      label: "RM100",
      bg1: "#c084fc",
      bg2: "#6b21a8",
      border: "#e9d5ff",
      motif: "Gunung Kinabalu 🏔️",
      reaction: "RM100!! JACKPOT KAYA RAYA!! Jangan lupa belanja nawr pulak! 💜🤩",
      weight: 7,
    },
  ];

  function pickRandomRinggit() {
    const total = RINGGIT_NOTES.reduce((s, n) => s + n.weight, 0);
    let r = Math.random() * total;
    for (const note of RINGGIT_NOTES) {
      r -= note.weight;
      if (r <= 0) return note;
    }
    return RINGGIT_NOTES[0];
  }

  function renderRinggitSVG(note) {
    return `
      <svg class="ringgit-svg" viewBox="0 0 320 156" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="rmBg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="${note.bg1}" />
            <stop offset="100%" stop-color="${note.bg2}" />
          </linearGradient>
        </defs>
        <rect x="4" y="4" width="312" height="148" rx="14" fill="url(#rmBg)" stroke="${note.border}" stroke-width="3" />
        <rect x="13" y="13" width="294" height="130" rx="9" fill="none" stroke="${note.border}" stroke-width="1.5" stroke-dasharray="6 4" opacity="0.75" />
        <!-- Decorative wave pattern -->
        <path d="M16 112 Q95 82 175 112 T304 108 L304 140 L16 140 Z" fill="#ffffff" opacity="0.14" />
        <!-- Bank Negara Cartoon Header -->
        <text x="26" y="34" fill="#ffffff" font-family="Fredoka, sans-serif" font-size="11" font-weight="700" opacity="0.9">BANK NEGARA PINGU 🇲🇾</text>
        <!-- Left Cute Pingu Watermark -->
        <circle cx="62" cy="84" r="30" fill="#ffffff" opacity="0.22" />
        <text x="62" y="95" text-anchor="middle" font-size="30">🐧</text>
        <!-- Big RM Amount -->
        <text x="195" y="88" text-anchor="middle" fill="#ffffff" font-family="Fredoka, sans-serif" font-size="48" font-weight="700">${note.label}</text>
        <text x="195" y="114" text-anchor="middle" fill="#fef08a" font-family="Nunito, sans-serif" font-size="12" font-weight="800">${note.motif}</text>
        <!-- Corner Badges -->
        <text x="292" y="36" text-anchor="end" fill="#fef08a" font-family="Fredoka, sans-serif" font-size="16" font-weight="700">${note.label}</text>
        <text x="26" y="134" fill="#ffffff" font-family="monospace" font-size="9" opacity="0.85">NAWR-RAYA-2026</text>
        <text x="292" y="134" text-anchor="end" fill="#ffffff" font-family="Fredoka, sans-serif" font-size="10" opacity="0.9">DUIT RAYA</text>
      </svg>
    `;
  }

  // =========================================================================
  // 4. STATE & STORAGE (Per User Name + Event ID)
  // =========================================================================
  let currentUser = "";
  let activeEvent = null;
  let gameState = {
    money: 0,
    unlocked: [],
    rayaPickIndex: null,
    rayaAmount: null,
    wishesDrawn: 0,
  };

  function storageKey() {
    const cleanUser = currentUser.trim().toLowerCase().replace(/\s+/g, "_");
    return activeEvent ? `pingu_portal_${activeEvent.id}_${cleanUser}` : "pingu_portal_default";
  }

  function getClickPower() {
    if (!activeEvent) return 10;
    let power = 10;
    if (activeEvent.id === "christmas") {
      if (gameState.unlocked.includes("golden-crown")) power += 15;
      if (gameState.unlocked.includes("backup-penguins")) power += 25;
    } else if (activeEvent.id === "ramadan") {
      if (gameState.unlocked.includes("sahur-alarm")) power += 15;
    }
    return power;
  }

  function getAutoIncome() {
    if (!activeEvent || activeEvent.id !== "christmas") return 0;
    let income = 0;
    if (gameState.unlocked.includes("cash-rain")) income += 12;
    if (gameState.unlocked.includes("backup-penguins")) income += 15;
    return income;
  }

  let cloudSaveTimer = null;

  function syncToGoogleSheet() {
    if (!GOOGLE_SHEET_WEBAPP_URL || !activeEvent || !currentUser) return;
    const payload = {
      username: currentUser.trim(),
      occasionId: activeEvent.id,
      money: gameState.money,
      unlocked: gameState.unlocked,
      extra: activeEvent.id === "raya" ? `RM${gameState.rayaAmount || 0}` : `wishes:${gameState.wishesDrawn || 0}`,
    };
    fetch(GOOGLE_SHEET_WEBAPP_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload),
    }).catch(() => {});
  }

  function saveState(immediateCloud = false) {
    try {
      localStorage.setItem(storageKey(), JSON.stringify(gameState));
    } catch (_) {}
    if (GOOGLE_SHEET_WEBAPP_URL && activeEvent) {
      clearTimeout(cloudSaveTimer);
      if (immediateCloud) syncToGoogleSheet();
      else cloudSaveTimer = setTimeout(syncToGoogleSheet, 1500);
    }
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(storageKey());
      if (raw) {
        const parsed = JSON.parse(raw);
        gameState = {
          money: Number(parsed.money) || 0,
          unlocked: Array.isArray(parsed.unlocked) ? parsed.unlocked : [],
          rayaPickIndex: parsed.rayaPickIndex ?? null,
          rayaAmount: parsed.rayaAmount ?? null,
          wishesDrawn: Number(parsed.wishesDrawn) || 0,
        };
        return;
      }
    } catch (_) {}
    gameState = { money: 0, unlocked: [], rayaPickIndex: null, rayaAmount: null, wishesDrawn: 0 };
  }

  async function loadFromGoogleSheet() {
    if (!GOOGLE_SHEET_WEBAPP_URL || !activeEvent || !currentUser) return;
    try {
      const url = `${GOOGLE_SHEET_WEBAPP_URL}?username=${encodeURIComponent(
        currentUser.trim()
      )}&occasionId=${encodeURIComponent(activeEvent.id)}`;
      const res = await fetch(url);
      if (!res.ok) return;
      const data = await res.json();
      if (data && data.found) {
        gameState.money = Math.max(gameState.money, Number(data.money) || 0);
        if (Array.isArray(data.unlocked)) {
          gameState.unlocked = Array.from(new Set([...gameState.unlocked, ...data.unlocked]));
        }
        if (activeEvent.id === "raya" && data.extra && String(data.extra).startsWith("RM")) {
          const amt = Number(String(data.extra).replace("RM", ""));
          if (amt > 0 && !gameState.rayaAmount) {
            gameState.rayaAmount = amt;
            gameState.rayaPickIndex = 2;
          }
        }
        saveState(false);
        applyVisualUnlocks();
        updateUI();
      }
    } catch (_) {}
  }

  // =========================================================================
  // 5. TWINKLING STARS & WEB AUDIO
  // =========================================================================
  const starsContainer = document.getElementById("starsContainer");
  for (let i = 0; i < 65; i++) {
    const star = document.createElement("span");
    star.className = "star";
    const size = Math.random() * 2.6 + 1;
    star.style.width = `${size}px`;
    star.style.height = `${size}px`;
    star.style.left = `${Math.random() * 100}%`;
    star.style.top = `${Math.random() * 62}%`;
    star.style.setProperty("--dur", `${(Math.random() * 3 + 1.8).toFixed(2)}s`);
    star.style.animationDelay = `${(Math.random() * 3).toFixed(2)}s`;
    starsContainer.appendChild(star);
  }

  let soundEnabled = false;
  let audioCtx = null;

  function ensureAudio() {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) audioCtx = new AC();
    }
    if (audioCtx && audioCtx.state === "suspended") audioCtx.resume();
  }

  function playNootNoot() {
    if (!soundEnabled) return;
    ensureAudio();
    if (!audioCtx) return;
    const now = audioCtx.currentTime;
    [0, 0.14].forEach((offset, idx) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "triangle";
      const baseFreq = idx === 0 ? 440 : 530;
      osc.frequency.setValueAtTime(baseFreq * 0.85, now + offset);
      osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.18, now + offset + 0.05);
      osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.92, now + offset + 0.12);
      gain.gain.setValueAtTime(0.001, now + offset);
      gain.gain.linearRampToValueAtTime(0.16, now + offset + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.13);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now + offset);
      osc.stop(now + offset + 0.14);
    });
  }

  function playChime() {
    if (!soundEnabled) return;
    ensureAudio();
    if (!audioCtx) return;
    const now = audioCtx.currentTime;
    [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now + i * 0.08);
      gain.gain.setValueAtTime(0.001, now + i * 0.08);
      gain.gain.linearRampToValueAtTime(0.12, now + i * 0.08 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.08 + 0.42);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now + i * 0.08);
      osc.stop(now + i * 0.08 + 0.44);
    });
  }

  const soundBtn = document.getElementById("soundBtn");
  const soundIcon = document.getElementById("soundIcon");
  soundBtn.addEventListener("click", () => {
    soundEnabled = !soundEnabled;
    soundBtn.setAttribute("aria-pressed", String(soundEnabled));
    soundIcon.textContent = soundEnabled ? "🔊" : "🔇";
    if (soundEnabled) {
      ensureAudio();
      playChime();
    }
  });

  // =========================================================================
  // 6. CANVAS PARTICLE ENGINE (Snow, Rain, Money, Lanterns, Ketupat, Confetti)
  // =========================================================================
  const canvas = document.getElementById("weatherCanvas");
  const ctx = canvas.getContext("2d");
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener("resize", () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  let currentWeather = "snow";
  const particles = [];
  const burstParticles = [];
  const splashes = [];

  function createWeatherParticle(randomY = false) {
    let type = currentWeather;
    if (currentWeather === "magic") {
      const r = Math.random();
      type = r < 0.45 ? "snow" : r < 0.72 ? "money" : "rain";
    }
    const base = {
      type,
      x: Math.random() * width,
      y: randomY ? Math.random() * height : -30 - Math.random() * 80,
    };

    if (type === "snow") {
      return {
        ...base,
        radius: Math.random() * 3.6 + 1.4,
        vy: Math.random() * 1.4 + 0.65,
        vx: (Math.random() - 0.5) * 0.6,
        swayOffset: Math.random() * Math.PI * 2,
        opacity: Math.random() * 0.6 + 0.35,
      };
    }
    if (type === "rain") {
      return {
        ...base,
        length: Math.random() * 16 + 12,
        vy: Math.random() * 9 + 11,
        vx: -2.2,
        opacity: Math.random() * 0.4 + 0.25,
      };
    }
    if (type === "lanterns") {
      return {
        ...base,
        y: randomY ? Math.random() * height : height + 30 + Math.random() * 60,
        radius: Math.random() * 5 + 4,
        vy: -(Math.random() * 0.9 + 0.5),
        vx: (Math.random() - 0.5) * 0.4,
        swayOffset: Math.random() * Math.PI * 2,
        opacity: Math.random() * 0.5 + 0.45,
      };
    }
    if (type === "ketupat") {
      return {
        ...base,
        size: Math.random() * 8 + 12,
        vy: Math.random() * 1.6 + 0.9,
        vx: (Math.random() - 0.5) * 0.7,
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.04,
        swayOffset: Math.random() * Math.PI * 2,
        isGold: Math.random() < 0.45,
      };
    }
    if (type === "confetti") {
      const colors = ["#f472b6", "#facc15", "#38bdf8", "#4ade80", "#c084fc", "#fb7185"];
      return {
        ...base,
        w: Math.random() * 8 + 6,
        h: Math.random() * 5 + 4,
        color: colors[Math.floor(Math.random() * colors.length)],
        vy: Math.random() * 2.2 + 1.2,
        vx: (Math.random() - 0.5) * 1.3,
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.12,
        swayOffset: Math.random() * Math.PI * 2,
      };
    }

    // Money
    const sr = Math.random();
    return {
      ...base,
      subtype: sr < 0.45 ? "bill" : sr < 0.8 ? "coin" : "goldbar",
      size: Math.random() * 10 + 16,
      vy: Math.random() * 2.1 + 1.4,
      vx: (Math.random() - 0.5) * 1.1,
      rotation: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.06,
      swayOffset: Math.random() * Math.PI * 2,
    };
  }

  function resetWeatherParticles() {
    particles.length = 0;
    const counts = { snow: 95, rain: 130, money: 50, magic: 100, lanterns: 45, ketupat: 42, confetti: 85 };
    const count = counts[currentWeather] || 75;
    for (let i = 0; i < count; i++) particles.push(createWeatherParticle(true));
  }

  function setWeather(mode) {
    currentWeather = mode;
    document.querySelectorAll(".dock-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.weather === mode);
    });
    resetWeatherParticles();
  }

  function spawnBurst(x, y, count = 20) {
    const emojiMap = {
      christmas: ["💰", "💵", "✨", "❄️", "💛", "🎁"],
      ramadan: ["🌙", "⭐", "✨", "🏮", "💛"],
      raya: ["🌙", "✨", "💵", "💚", "💛", "🧧"],
      birthday: ["🎉", "🎂", "🎈", "✨", "💖", "⭐"],
    };
    const emojis = emojiMap[activeEvent?.id] || emojiMap.christmas;
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      const speed = Math.random() * 6.5 + 2.4;
      burstParticles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2.6,
        gravity: 0.16,
        alpha: 1,
        emoji: emojis[Math.floor(Math.random() * emojis.length)],
        size: Math.random() * 10 + 16,
      });
    }
  }

  function drawMoneyParticle(p) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rotation);
    if (p.subtype === "bill") {
      const w = p.size * 1.5;
      const h = p.size * 0.82;
      ctx.fillStyle = "#22c55e";
      ctx.strokeStyle = "#dcfce7";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.roundRect(-w / 2, -h / 2, w, h, 3);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#dcfce7";
      ctx.beginPath();
      ctx.arc(0, 0, h * 0.28, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#14532d";
      ctx.font = `bold ${Math.round(h * 0.46)}px Fredoka, sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("$", 0, 1);
    } else if (p.subtype === "coin") {
      const r = p.size * 0.48;
      ctx.fillStyle = "#facc15";
      ctx.strokeStyle = "#fef08a";
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else {
      const w = p.size * 1.35;
      const h = p.size * 0.65;
      ctx.fillStyle = "#f59e0b";
      ctx.strokeStyle = "#fef08a";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(-w * 0.4, -h / 2);
      ctx.lineTo(w * 0.4, -h / 2);
      ctx.lineTo(w * 0.5, h / 2);
      ctx.lineTo(-w * 0.5, h / 2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();
  }

  let tick = 0;
  function animate() {
    ctx.clearRect(0, 0, width, height);
    tick += 0.02;

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      if (p.type === "snow") {
        p.y += p.vy;
        p.x += p.vx + Math.sin(tick + p.swayOffset) * 0.55;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${p.opacity})`;
        ctx.fill();
        if (p.y > height + 10) particles[i] = createWeatherParticle(false);
      } else if (p.type === "rain") {
        p.y += p.vy;
        p.x += p.vx;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x + p.vx * 1.5, p.y + p.length);
        ctx.strokeStyle = `rgba(186, 230, 253, ${p.opacity})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();
        if (p.y > height - 24) {
          if (Math.random() < 0.35) {
            splashes.push({ x: p.x, y: height - 18 - Math.random() * 20, r: 2, alpha: 0.55 });
          }
          particles[i] = createWeatherParticle(false);
        }
      } else if (p.type === "lanterns") {
        p.y += p.vy;
        p.x += p.vx + Math.sin(tick + p.swayOffset) * 0.5;
        ctx.save();
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(254, 240, 138, ${p.opacity})`;
        ctx.shadowBlur = 14;
        ctx.shadowColor = "#f59e0b";
        ctx.fill();
        ctx.restore();
        if (p.y < -20) particles[i] = createWeatherParticle(false);
      } else if (p.type === "ketupat") {
        p.y += p.vy;
        p.x += p.vx + Math.sin(tick + p.swayOffset) * 0.7;
        p.rotation += p.vRot;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        const s = p.size * 0.6;
        ctx.fillStyle = p.isGold ? "#facc15" : "#22c55e";
        ctx.strokeStyle = "#fef08a";
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(0, -s);
        ctx.lineTo(s, 0);
        ctx.lineTo(0, s);
        ctx.lineTo(-s, 0);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
        if (p.y > height + 30) particles[i] = createWeatherParticle(false);
      } else if (p.type === "confetti") {
        p.y += p.vy;
        p.x += p.vx + Math.sin(tick * 1.5 + p.swayOffset) * 0.9;
        p.rotation += p.vRot;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
        if (p.y > height + 20) particles[i] = createWeatherParticle(false);
      } else {
        p.y += p.vy;
        p.x += p.vx + Math.sin(tick * 1.4 + p.swayOffset) * 0.9;
        p.rotation += p.vRot;
        drawMoneyParticle(p);
        if (p.y > height + 30) particles[i] = createWeatherParticle(false);
      }
    }

    for (let i = splashes.length - 1; i >= 0; i--) {
      const s = splashes[i];
      s.r += 0.9;
      s.alpha -= 0.04;
      if (s.alpha <= 0) {
        splashes.splice(i, 1);
        continue;
      }
      ctx.beginPath();
      ctx.ellipse(s.x, s.y, s.r * 1.8, s.r * 0.55, 0, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(186, 230, 253, ${s.alpha})`;
      ctx.lineWidth = 1.1;
      ctx.stroke();
    }

    for (let i = burstParticles.length - 1; i >= 0; i--) {
      const b = burstParticles[i];
      b.x += b.vx;
      b.y += b.vy;
      b.vy += b.gravity;
      b.alpha -= 0.017;
      if (b.alpha <= 0) {
        burstParticles.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.globalAlpha = Math.max(0, b.alpha);
      ctx.font = `${b.size}px sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(b.emoji, b.x, b.y);
      ctx.restore();
    }

    requestAnimationFrame(animate);
  }
  resetWeatherParticles();
  animate();

  // =========================================================================
  // 7. CENTER LOGIN PORTAL & DYNAMIC EVENT SETUP
  // =========================================================================
  const loginOverlay = document.getElementById("loginOverlay");
  const loginCard = document.getElementById("loginCard");
  const loginForm = document.getElementById("loginForm");
  const usernameInput = document.getElementById("usernameInput");
  const passwordInput = document.getElementById("passwordInput");
  const togglePwBtn = document.getElementById("togglePwBtn");
  const loginError = document.getElementById("loginError");
  const giftOverlay = document.getElementById("giftOverlay");
  const openGiftBtn = document.getElementById("openGiftBtn");
  const lockBtn = document.getElementById("lockBtn");
  const controlsDock = document.getElementById("controlsDock");

  togglePwBtn.addEventListener("click", () => {
    const isPw = passwordInput.type === "password";
    passwordInput.type = isPw ? "text" : "password";
    togglePwBtn.textContent = isPw ? "🙈" : "👁️";
  });

  function formatDisplayName(raw) {
    return raw
      .trim()
      .split(/\s+/)
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(" ");
  }

  function renderDockForEvent(ev) {
    controlsDock.innerHTML = "";
    ev.dockModes.forEach((m) => {
      const btn = document.createElement("button");
      btn.className = `dock-btn ${m.id === ev.defaultWeather ? "active" : ""}`;
      btn.dataset.weather = m.id;
      btn.innerHTML = `<span class="dock-icon">${m.icon}</span><span>${m.label}</span>`;
      btn.addEventListener("click", () => setWeather(m.id));
      controlsDock.appendChild(btn);
    });
  }

  function activateEvent(ev, name) {
    activeEvent = ev;
    currentUser = formatDisplayName(name);

    document.body.className = ev.themeClass;
    document.title = `${ev.getGreetingTitle(currentUser)} 🐧✨`;
    document.getElementById("occasionBadge").textContent = ev.occasionBadge;
    document.getElementById("giftIntroTitle").textContent = ev.getIntroTitle(currentUser);
    document.getElementById("giftIntroSub").textContent = ev.introSub;
    document.getElementById("greetingTitle").textContent = ev.getGreetingTitle(currentUser);
    document.getElementById("greetingSubtitle").textContent = ev.greetingSubtitle;
    document.getElementById("penguinHint").textContent = ev.penguinHint;
    document.getElementById("counterIcon").textContent = ev.counterIcon;
    document.getElementById("actionMainIcon").textContent = ev.actionBtn.icon;
    document.getElementById("actionMainText").textContent = ev.actionBtn.text;

    renderDockForEvent(ev);
    setWeather(ev.defaultWeather);

    loadState();
    applyVisualUnlocks();
    updateUI();
    setSpeech(ev.speeches[0]);
    loadFromGoogleSheet();
  }

  async function hashPassword(raw) {
    const data = new TextEncoder().encode("nawr-pingu-2026:" + raw.trim().toLowerCase());
    const buf = await crypto.subtle.digest("SHA-256", data);
    return Array.from(new Uint8Array(buf))
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("")
      .slice(0, 16);
  }

  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const rawName = usernameInput.value.trim();
    const rawPass = passwordInput.value.trim().toLowerCase();

    if (!rawName) {
      loginError.textContent = "NOOT NOOT! Please enter your name first! 🐧";
      loginError.hidden = false;
      return;
    }

    const hashed = await hashPassword(rawPass);
    const matchedEvent = Object.values(EVENTS).find((ev) => ev.passwordHashes.includes(hashed));
    if (!matchedEvent) {
      loginError.textContent = "NOOT NOOT! Wrong secret password. Ask nawr for the right code! 🐧";
      loginError.hidden = false;
      loginCard.classList.remove("shake");
      void loginCard.offsetWidth;
      loginCard.classList.add("shake");
      return;
    }

    loginError.hidden = true;
    activateEvent(matchedEvent, rawName);
    loginOverlay.classList.add("hidden");
    giftOverlay.classList.remove("hidden");
    spawnBurst(width / 2, height / 2, 24);
  });

  openGiftBtn.addEventListener("click", () => {
    const rect = openGiftBtn.getBoundingClientRect();
    spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 34);
    giftOverlay.classList.add("hidden");
    playChime();
  });

  lockBtn.addEventListener("click", () => {
    passwordInput.value = "";
    loginError.hidden = true;
    loginOverlay.classList.remove("hidden");
  });

  // =========================================================================
  // 8. INTERACTIVE PINGU & EVENT UI SYNC
  // =========================================================================
  const penguinTrigger = document.getElementById("penguinTrigger");
  const speechBubble = document.getElementById("speechBubble");
  const speechText = document.getElementById("speechText");
  const wealthCounter = document.getElementById("wealthCounter");
  const wealthValueEl = document.getElementById("wealthValue");
  const incomeBadge = document.getElementById("incomeBadge");
  const actionMainBtn = document.getElementById("actionMainBtn");
  const shopCount = document.getElementById("shopCount");
  const floatingTextLayer = document.getElementById("floatingTextLayer");

  const goldenCrown = document.getElementById("goldenCrown");
  const miniPenguinLeft = document.getElementById("miniPenguinLeft");
  const miniPenguinRight = document.getElementById("miniPenguinRight");

  let speechIndex = 1;
  let nootTimeout = null;

  function setSpeech(text) {
    speechText.textContent = text;
    speechBubble.classList.remove("pop");
    void speechBubble.offsetWidth;
    speechBubble.classList.add("pop");
    setTimeout(() => speechBubble.classList.remove("pop"), 220);
  }

  function spawnFloatingText(x, y, text) {
    const el = document.createElement("span");
    el.className = "float-money";
    el.textContent = text;
    el.style.left = `${x + (Math.random() - 0.5) * 36}px`;
    el.style.top = `${y - 16}px`;
    floatingTextLayer.appendChild(el);
    setTimeout(() => el.remove(), 920);
  }

  function applyVisualUnlocks() {
    const isXmas = activeEvent?.id === "christmas";
    goldenCrown.classList.toggle("unlocked", isXmas && gameState.unlocked.includes("golden-crown"));
    const hasDancers = isXmas && gameState.unlocked.includes("backup-penguins");
    miniPenguinLeft.classList.toggle("unlocked", hasDancers);
    miniPenguinRight.classList.toggle("unlocked", hasDancers);
  }

  function updateUI() {
    if (!activeEvent) return;

    if (activeEvent.id === "raya") {
      wealthValueEl.textContent = gameState.rayaAmount ? `RM ${gameState.rayaAmount}` : "RM ???";
      incomeBadge.textContent = gameState.rayaAmount ? "Claimed!" : "Pick 1!";
      shopCount.textContent = gameState.rayaAmount ? "1/1" : "0/1";
      actionMainBtn.classList.toggle("can-afford", !gameState.rayaAmount);
    } else if (activeEvent.id === "birthday") {
      wealthValueEl.textContent = `${gameState.wishesDrawn} Wishes`;
      incomeBadge.textContent = "Unlimited!";
      shopCount.textContent = "🎲";
      actionMainBtn.classList.add("can-afford");
    } else {
      const presents = activeEvent.presents || [];
      wealthValueEl.textContent = `${activeEvent.currencyPrefix}${gameState.money.toLocaleString()}`;
      const auto = getAutoIncome();
      incomeBadge.textContent =
        auto > 0 ? `+${getClickPower()}/tap • +${auto}/s` : `+${getClickPower()}/tap`;
      shopCount.textContent = `${gameState.unlocked.length}/${presents.length}`;
      const canAffordNext = presents.some(
        (p) => !gameState.unlocked.includes(p.id) && gameState.money >= p.cost
      );
      actionMainBtn.classList.toggle("can-afford", canAffordNext);
    }

    if (!shopModal.hidden) renderShop();
  }

  function addMoney(amount, bump = true) {
    gameState.money += amount;
    saveState(false);
    updateUI();
    if (bump) {
      wealthCounter.classList.remove("bump");
      void wealthCounter.offsetWidth;
      wealthCounter.classList.add("bump");
    }
  }

  setInterval(() => {
    if (!activeEvent || !loginOverlay.classList.contains("hidden")) return;
    const auto = getAutoIncome();
    if (auto > 0) addMoney(auto, false);
  }, 1000);

  function triggerPenguin(clientX, clientY) {
    if (!activeEvent) return;
    penguinTrigger.classList.remove("nooting");
    void penguinTrigger.offsetWidth;
    penguinTrigger.classList.add("nooting");

    clearTimeout(nootTimeout);
    nootTimeout = setTimeout(() => penguinTrigger.classList.remove("nooting"), 440);
    playNootNoot();

    const rect = penguinTrigger.getBoundingClientRect();
    const bx = clientX || rect.left + rect.width / 2;
    const by = clientY || rect.top + rect.height * 0.42;
    spawnBurst(bx, by, 14);

    if (activeEvent.id === "raya") {
      spawnFloatingText(bx, by, gameState.rayaAmount ? `RM${gameState.rayaAmount}! 🧧` : "Pilih Sampul! 🧧");
      setSpeech(activeEvent.speeches[speechIndex % activeEvent.speeches.length]);
    } else if (activeEvent.id === "birthday") {
      spawnFloatingText(bx, by, "HBD! 🎂");
      setSpeech(activeEvent.speeches[speechIndex % activeEvent.speeches.length]);
    } else {
      const earned = getClickPower();
      addMoney(earned, true);
      spawnFloatingText(bx, by, `+${activeEvent.currencyPrefix}${earned}`);
      const affordable = (activeEvent.presents || []).find(
        (p) => !gameState.unlocked.includes(p.id) && gameState.money >= p.cost
      );
      if (affordable && speechIndex % 3 === 1) {
        setSpeech(`You can unlock "${affordable.name}" in ${activeEvent.actionBtn.icon} ${activeEvent.actionBtn.text}!`);
      } else {
        setSpeech(activeEvent.speeches[speechIndex % activeEvent.speeches.length]);
      }
    }
    speechIndex++;
  }

  penguinTrigger.addEventListener("click", (e) => {
    e.stopPropagation();
    triggerPenguin(e.clientX, e.clientY);
  });

  penguinTrigger.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      triggerPenguin();
    }
  });

  document.getElementById("mainStage").addEventListener("click", (e) => {
    if (e.target.closest("button") || e.target.closest("#penguinTrigger")) return;
    spawnBurst(e.clientX, e.clientY, 8);
    if (activeEvent && (activeEvent.id === "christmas" || activeEvent.id === "ramadan")) {
      addMoney(2, false);
      spawnFloatingText(e.clientX, e.clientY, `+${activeEvent.currencyPrefix}2`);
    }
  });

  // Eye tracking
  const pupilLeft = document.getElementById("pupilLeft");
  const pupilRight = document.getElementById("pupilRight");
  window.addEventListener("pointermove", (e) => {
    const rect = penguinTrigger.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height * 0.35;
    const dx = e.clientX - cx;
    const dy = e.clientY - cy;
    const angle = Math.atan2(dy, dx);
    const dist = Math.min(4.2, Math.hypot(dx, dy) / 60);
    const tx = Math.cos(angle) * dist;
    const ty = Math.sin(angle) * dist;
    pupilLeft.style.transform = `translate(${tx}px, ${ty}px)`;
    pupilRight.style.transform = `translate(${tx}px, ${ty}px)`;
  });

  // =========================================================================
  // 9. MODALS: SHOP (Christmas/Ramadan), DUIT RAYA (Raya), WISH MACHINE (Birthday)
  // =========================================================================
  const shopModal = document.getElementById("shopModal");
  const closeShopBtn = document.getElementById("closeShopBtn");
  const presentsList = document.getElementById("presentsList");
  const shopWallet = document.getElementById("shopWallet");
  const resetGameBtn = document.getElementById("resetGameBtn");

  const rayaModal = document.getElementById("rayaModal");
  const closeRayaBtn = document.getElementById("closeRayaBtn");
  const sampulGrid = document.getElementById("sampulGrid");
  const duitResult = document.getElementById("duitResult");
  const ringgitStage = document.getElementById("ringgitStage");
  const duitReaction = document.getElementById("duitReaction");

  const birthdayModal = document.getElementById("birthdayModal");
  const closeBdayBtn = document.getElementById("closeBdayBtn");
  const bdayModalTitle = document.getElementById("bdayModalTitle");
  const bdayWishBox = document.getElementById("bdayWishBox");
  const drawWishBtn = document.getElementById("drawWishBtn");

  const rewardModal = document.getElementById("rewardModal");
  const closeRewardBtn = document.getElementById("closeRewardBtn");
  const rewardActionBtn = document.getElementById("rewardActionBtn");
  const rewardEmoji = document.getElementById("rewardEmoji");
  const rewardTag = document.getElementById("rewardTag");
  const rewardTitle = document.getElementById("rewardTitle");
  const rewardContent = document.getElementById("rewardContent");

  actionMainBtn.addEventListener("click", () => {
    if (!activeEvent) return;
    if (activeEvent.id === "raya") {
      openRayaModal();
    } else if (activeEvent.id === "birthday") {
      openBirthdayModal();
    } else {
      renderShop();
      shopModal.hidden = false;
    }
  });

  // --- HARI RAYA: ONE-PICK SAMPUL DUIT RAYA ---
  function openRayaModal() {
    document.getElementById("rayaModalTitle").textContent = gameState.rayaAmount
      ? `Duit Raya ${currentUser}!`
      : `Pilih 1 Sampul Duit Raya, ${currentUser}!`;
    document.getElementById("rayaModalSub").textContent = gameState.rayaAmount
      ? "Anda sudah pun membuka sampul bertuah anda!"
      : "Pick ONE lucky green packet — RM1, RM5, RM10, RM20, or RM100 inside!";

    sampulGrid.innerHTML = "";
    for (let i = 0; i < 5; i++) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "sampul-btn";
      const alreadyPicked = gameState.rayaPickIndex !== null;
      if (alreadyPicked) {
        btn.disabled = true;
        if (gameState.rayaPickIndex === i) btn.classList.add("chosen");
      }
      btn.innerHTML = `
        <span class="sampul-flap"></span>
        <span style="font-size:1.35rem;margin-top:8px;">🌙</span>
        <span style="font-size:0.78rem;font-weight:700;">#${i + 1}</span>
      `;
      btn.addEventListener("click", () => {
        if (gameState.rayaPickIndex !== null) return;
        const note = pickRandomRinggit();
        gameState.rayaPickIndex = i;
        gameState.rayaAmount = note.value;
        saveState(true);
        updateUI();
        playChime();
        spawnBurst(width / 2, height / 2, 42);
        openRayaModal();
      });
      sampulGrid.appendChild(btn);
    }

    if (gameState.rayaAmount) {
      const note = RINGGIT_NOTES.find((n) => n.value === gameState.rayaAmount) || RINGGIT_NOTES[0];
      ringgitStage.innerHTML = renderRinggitSVG(note);
      duitReaction.textContent = note.reaction;
      duitResult.hidden = false;
    } else {
      duitResult.hidden = true;
    }

    rayaModal.hidden = false;
  }

  closeRayaBtn.addEventListener("click", () => (rayaModal.hidden = true));
  rayaModal.addEventListener("click", (e) => {
    if (e.target === rayaModal) rayaModal.hidden = true;
  });

  // --- BIRTHDAY: GENERALIZED RANDOM WISH MACHINE ---
  let lastWishIdx = -1;
  function drawBirthdayWish() {
    let idx = Math.floor(Math.random() * BIRTHDAY_WISHES.length);
    if (idx === lastWishIdx) idx = (idx + 1) % BIRTHDAY_WISHES.length;
    lastWishIdx = idx;

    const wish = BIRTHDAY_WISHES[idx].replace(/\{name\}/g, currentUser);
    bdayWishBox.textContent = wish;
    gameState.wishesDrawn = (gameState.wishesDrawn || 0) + 1;
    saveState(false);
    updateUI();
    playChime();
    spawnBurst(width / 2, height / 2, 28);
  }

  function openBirthdayModal() {
    bdayModalTitle.textContent = `Happy Birthday, ${currentUser}!`;
    drawBirthdayWish();
    birthdayModal.hidden = false;
  }

  drawWishBtn.addEventListener("click", drawBirthdayWish);
  closeBdayBtn.addEventListener("click", () => (birthdayModal.hidden = true));
  birthdayModal.addEventListener("click", (e) => {
    if (e.target === birthdayModal) birthdayModal.hidden = true;
  });

  // --- CHRISTMAS & RAMADAN PRESENTS SHOP ---
  function openRewardShowcase(present) {
    rewardEmoji.textContent = present.icon;
    rewardTag.textContent = "PRESENT UNLOCKED";
    rewardTitle.textContent = present.name;

    if (present.effectType === "crown") {
      rewardContent.innerHTML = `
        <p>Pingu is now wearing a <strong>Royal Golden Crown</strong>! 👑</p>
        <p style="margin-top:8px;color:#86efac;font-weight:700;">Upgrade active: +$15 extra per tap!</p>
      `;
    } else if (present.effectType === "cashRain") {
      setWeather("money");
      rewardContent.innerHTML = `
        <p>You unlocked the <strong>Make It Rain Machine</strong>! Gold bars, coins, and cash are now falling from the sky!</p>
        <p style="margin-top:8px;color:#86efac;font-weight:700;">Passive income active: +$12 every second!</p>
      `;
    } else if (present.effectType === "voucher") {
      const code = `${currentUser.toUpperCase().replace(/\s+/g, "")}-XMAS-2026`;
      rewardContent.innerHTML = `
        <p>Screenshot this ticket and show it to nawr anytime!</p>
        <div class="voucher-ticket">
          <div class="voucher-title">☕ 1x Free Drink or Snack On Me!</div>
          <p style="font-size:0.86rem;color:#cbd5e1;">Valid for ${currentUser} — Coffee, Boba, Matcha, or Dessert of your choice!</p>
          <p class="small-disclaimer">*(Small note: can claim once nawr gets a job! 😂)*</p>
          <span class="voucher-code">${code}</span>
        </div>
      `;
    } else if (present.effectType === "dancers") {
      rewardContent.innerHTML = `
        <p>Two mini baby penguins have joined Pingu on the snow to cheer for you! 🐧🐧✨</p>
        <p style="margin-top:8px;color:#86efac;font-weight:700;">Super boost active: +$25/tap &amp; +$15/sec!</p>
      `;
    } else if (present.effectType === "finale") {
      setWeather("magic");
      rewardTag.textContent = "GRAND FINALE UNLOCKED ✨";
      rewardContent.innerHTML = `
        <div class="vip-cert">
          <div style="font-size:0.78rem;letter-spacing:0.1em;color:#facc15;font-weight:800;">OFFICIAL VIP CERTIFICATE</div>
          <div class="vip-cert-name">🏆 ${currentUser} 🏆</div>
          <p style="font-size:0.9rem;color:#e2e8f0;margin-bottom:10px;">
            Hey ${currentUser}! Thank you so much for the present — it genuinely made my day!
            Even though I don't celebrate Christmas myself, I really wanted to make something fun and cozy to celebrate with you.
            May your holidays be bright, peaceful, and overflowing with happiness, laughter, and lots of gold bars &amp; cash! ✨
          </p>
          <p class="note-signoff">-nawr 🐧</p>
        </div>
      `;
    } else if (present.effectType === "ramadanBoost") {
      rewardContent.innerHTML = `
        <p>Pingu will make sure you never miss Sahur! ⏰🌙</p>
        <p style="margin-top:8px;color:#86efac;font-weight:700;">Upgrade active: +15 extra Bazar Coins per tap!</p>
      `;
    } else if (present.effectType === "ramadanVoucher") {
      rewardContent.innerHTML = `
        <p>Screenshot this Bazar Ramadan ticket!</p>
        <div class="voucher-ticket">
          <div class="voucher-title">☕ 1x Air Katira / Kuih Bazar On Me!</div>
          <p style="font-size:0.86rem;color:#cbd5e1;">Valid for ${currentUser} — Selamat Berbuka Puasa!</p>
          <p class="small-disclaimer">*(Small note: can claim once nawr gets a job! 😂)*</p>
          <span class="voucher-code">BAZAR-NAWR-2026</span>
        </div>
      `;
    } else if (present.effectType === "ramadanCard") {
      rewardTag.textContent = "RAMADAN KAREEM 🌙";
      rewardContent.innerHTML = `
        <div class="vip-cert">
          <div class="vip-cert-name">🌙 Selamat Berpuasa, ${currentUser}! 🌙</div>
          <p style="font-size:0.9rem;color:#e2e8f0;margin-bottom:10px;">
            Semoga Ramadan kali ini membawa ketenangan, keberkatan, dan dapat puasa penuh tahun ni!
            (Lepas ni kau dah kena ikat dah, nanti aku rindu 😂)
          </p>
          <p class="note-signoff">-nawr 🐧</p>
        </div>
      `;
    }

    shopModal.hidden = true;
    rewardModal.hidden = false;
    playChime();
    spawnBurst(width / 2, height / 2, 36);
  }

  function renderShop() {
    if (!activeEvent || !activeEvent.presents) return;
    document.getElementById("shopTitle").textContent = `${activeEvent.actionBtn.icon} Unlock ${activeEvent.actionBtn.text}`;
    shopWallet.textContent = `${activeEvent.counterIcon} ${activeEvent.currencyPrefix}${gameState.money.toLocaleString()}`;
    presentsList.innerHTML = "";

    activeEvent.presents.forEach((present) => {
      const isUnlocked = gameState.unlocked.includes(present.id);
      const canAfford = gameState.money >= present.cost;

      const row = document.createElement("div");
      row.className = `present-item ${isUnlocked ? "unlocked" : canAfford ? "affordable" : ""}`;
      row.innerHTML = `
        <div class="present-icon">${present.icon}</div>
        <div class="present-info">
          <div class="present-name">${present.name}</div>
          <div class="present-desc">${present.desc}</div>
        </div>
      `;

      const btn = document.createElement("button");
      btn.type = "button";
      if (isUnlocked) {
        btn.className = "present-btn view-btn";
        btn.textContent = "Open ✨";
        btn.addEventListener("click", () => openRewardShowcase(present));
      } else {
        btn.className = "present-btn buy-btn";
        btn.textContent = `Unlock ${activeEvent.currencyPrefix}${present.cost}`;
        btn.disabled = !canAfford;
        btn.addEventListener("click", () => {
          if (gameState.money < present.cost) return;
          gameState.money -= present.cost;
          gameState.unlocked.push(present.id);
          saveState(true);
          applyVisualUnlocks();
          updateUI();
          openRewardShowcase(present);
        });
      }

      row.appendChild(btn);
      presentsList.appendChild(row);
    });
  }

  closeShopBtn.addEventListener("click", () => (shopModal.hidden = true));
  shopModal.addEventListener("click", (e) => {
    if (e.target === shopModal) shopModal.hidden = true;
  });
  closeRewardBtn.addEventListener("click", () => (rewardModal.hidden = true));
  rewardActionBtn.addEventListener("click", () => (rewardModal.hidden = true));
  rewardModal.addEventListener("click", (e) => {
    if (e.target === rewardModal) rewardModal.hidden = true;
  });

  resetGameBtn.addEventListener("click", () => {
    gameState.money = 0;
    gameState.unlocked = [];
    saveState(true);
    applyVisualUnlocks();
    setWeather(activeEvent.defaultWeather);
    updateUI();
    renderShop();
  });
})();
