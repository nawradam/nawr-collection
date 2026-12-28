(() => {
  // =========================================================================
  // 0. OPTIONAL GOOGLE SHEETS SYNC (Zero-server cloud save!)
  // =========================================================================
  const GOOGLE_SHEET_WEBAPP_URL = "";
  const DAY_MS = 24 * 60 * 60 * 1000;

  // One-time cleanup of old Aiwa test records
  try {
    ["pingu_gift_state_christmas-aiwa", "pingu_portal_christmas_aiwa", "pingu_portal_ramadan_aiwa", "pingu_portal_raya_aiwa", "pingu_portal_birthday_aiwa"].forEach(
      (k) => localStorage.removeItem(k)
    );
  } catch (_) {}

  // =========================================================================
  // 1. VIP INVITED USERS REGISTRY (Only listed users can log in!)
  // Roles:
  //   - "lover"    : Girlfriend (sweet, romantic-cute)
  //   - "bestie_f" : Female best friend (warm, fun, playful)
  //   - "bestie_m" : Male best friend (chill bro banter, zero cheesy lines!)
  //   - "friend"   : General friend template (auto-uses displayName)
  //   - "family"   : Family template (set familyType: "mom" | "father" | "sister" | "brother")
  //   - "tester"   : nawr's testing account (can also reset 24h daily timer)
  // =========================================================================
  const USERS = [
    {
      id: "aiwa",
      aliases: ["aiwa"],
      displayName: "Aiwa",
      role: "bestie_f",
    },
    {
      id: "duckpress",
      aliases: ["duckpress", "duck press"],
      displayName: "Duckpress",
      role: "bestie_m",
    },
    {
      id: "gummyaster",
      aliases: ["gummyaster", "gummy aster", "baby", "arleya"],
      displayName: "Arleya",
      role: "lover",
    },
    {
      id: "noor_adam",
      aliases: ["noor adam", "nur adam"],
      displayName: "Noor Adam",
      role: "tester",
    },
    /*
    // Easy templates to add more friends or family anytime:
    {
      id: "friend_example",
      aliases: ["sarah"],
      displayName: "Sarah",
      role: "friend",
    },
    {
      id: "mom",
      aliases: ["ibu", "mak", "mom"],
      displayName: "Ibu",
      role: "family",
      familyType: "mom", // "mom" | "father" | "sister" | "brother"
    },
    */
  ];

  // =========================================================================
  // 2. ROLE-PERSONALIZED TONE TEMPLATES
  // Keeps lover sweet, bestie_f fun, bestie_m chill bro (never cheesy!),
  // friend warm, and family respectful.
  // =========================================================================
  function getRoleCopy(user) {
    const name = user.activeName || user.displayName;
    switch (user.role) {
      case "lover":
        return {
          dailyEmoji: "💕🐧",
          dailyIntro: `Hey ${name}, here's your daily reminder from nawr 💕`,
          dailyOutro: `I'm always proud of you and always rooting for you, baby! — nawr 🐧❤️`,
          xmasNote: `Hey ${name} 💕 Thank you for always making my days brighter just by being in them. Even though I don't celebrate Christmas, I wanted to make this cozy little world just for you. Wishing you endless warmth, happiness, and all the love (plus gold & cash)! ✨`,
          ramadanNote: `Selamat Berpuasa, ${name} 🌙💕 Semoga dipermudahkan segala urusan, kekal sihat dan bertenaga sepanjang Ramadan ni. Jangan lupa sahur okay baby!`,
          rayaJoke: `Selamat Hari Raya, ${name} 💕 Maaf zahir & batin! Semoga dapat puasa penuh — lepas ni dah tak payah tahan rindu dah! 🌙✨`,
          signoff: "-yours, nawr 🐧💕",
          voucherLine: `Valid for ${name} — Any boba, coffee, matcha, or dessert date on me!`,
        };
      case "bestie_f":
        return {
          dailyEmoji: "✨🐧",
          dailyIntro: `Hey bestie ${name}! Daily boost from nawr ✨`,
          dailyOutro: `You've totally got this, bestie! Keep shining! — nawr 🐧💛`,
          xmasNote: `Hey bestie ${name}! Thank you so much for the present you gave me — it genuinely made my day! Even though I don't celebrate Christmas myself, I really wanted to make something fun and cozy to celebrate with you. Wishing you endless joy, laughter, and lots of gold bars & cash! ✨`,
          ramadanNote: `Selamat Berpuasa bestie ${name}! 🌙 Semoga dapat puasa penuh tahun ni! (Lepas ni kau dah kena ikat dah, nanti aku rindu 😂)`,
          rayaJoke: `"Selamat Hari Raya bestie! Semoga dapat puasa penuh! Lepas ni kau dah kena ikat dah, nanti aku rindu! 😂🌙"`,
          signoff: "-nawr 🐧",
          voucherLine: `Valid for bestie ${name} — Coffee, Boba, Matcha, or Dessert of your choice!`,
        };
      case "bestie_m":
        return {
          dailyEmoji: "🔥🐧",
          dailyIntro: `Yo bro ${name}, daily grind check-in from nawr 👊`,
          dailyOutro: `Stay locked in and keep winning, bro! — nawr 🐧🔥`,
          xmasNote: `Yo ${name}! Appreciate you always being a real one, bro. Put this little Pingu mini-game together for the holidays — hope your year ahead is loaded with wins, good health, and heavy wallets! 👊💰`,
          ramadanNote: `Selamat Berpuasa bro ${name}! 🌙 Jangan ponteng puasa kat mamak pulak 😂 Semoga dapat puasa penuh tahun ni!`,
          rayaJoke: `"Selamat Hari Raya bro! Semoga dapat puasa penuh! Lepas ni kau dah kena ikat dah, nanti aku rindu nak lepak! 😂🌙"`,
          signoff: "-nawr 🐧👊",
          voucherLine: `Valid for bro ${name} — 1x Teh Tarik / Mamak / Coffee session on me!`,
        };
      case "family": {
        const famLabel =
          user.familyType === "mom"
            ? "Thank you for always praying for and taking care of me."
            : user.familyType === "father"
              ? "Thank you for always being our pillar of strength."
              : "So grateful to have you in the family!";
        return {
          dailyEmoji: "💛🐧",
          dailyIntro: `Assalamualaikum / Hi ${name}! Daily reminder from nawr 💛`,
          dailyOutro: `Semoga sentiasa sihat dan dipermudahkan segala urusan hari ini! — nawr 🐧💛`,
          xmasNote: `Hi ${name}! ${famLabel} Wishing you good health, peace, and endless blessings always! 💛`,
          ramadanNote: `Selamat Berpuasa, ${name}! 🌙 ${famLabel} Semoga Ramadan kali ini penuh keberkatan dan ketenangan buat kita sekeluarga.`,
          rayaJoke: `"Selamat Hari Raya Aidilfitri, ${name}! Maaf zahir & batin dari nawr! Semoga sentiasa sihat dan murah rezeki! 🌙💛"`,
          signoff: "-nawr 🐧💛",
          voucherLine: `Valid for ${name} — 1x Special Meal or Drink treat from nawr!`,
        };
      }
      case "tester":
        return {
          dailyEmoji: "🧪🐧",
          dailyIntro: `Test Mode (${name}) — Daily Chat Preview 🧪`,
          dailyOutro: `24h timestamp & streak logging active! — nawr 🐧`,
          xmasNote: `Hey ${name}! Testing mode active — everything is working smoothly with -nawr 🐧 sign-off and hashed passwords!`,
          ramadanNote: `Selamat Berpuasa, ${name}! 🌙 Semoga dapat puasa penuh tahun ni! (Lepas ni kau dah kena ikat dah, nanti aku rindu 😂)`,
          rayaJoke: `"Selamat Hari Raya, semoga dapat puasa penuh! Lepas ni kau dah kena ikat dah, nanti aku rindu! 😂🌙"`,
          signoff: "-nawr 🐧",
          voucherLine: `Valid for ${name} — Coffee, Boba, Matcha, or Dessert of your choice!`,
        };
      default: // "friend"
        return {
          dailyEmoji: "💬🐧",
          dailyIntro: `Hey ${name}! Here's your daily motivation from nawr ✨`,
          dailyOutro: `Wishing you an awesome day ahead! — nawr 🐧`,
          xmasNote: `Hey ${name}! Wishing you a wonderful holiday season filled with good vibes, laughter, and lots of gold & good fortune! ✨`,
          ramadanNote: `Selamat Berpuasa, ${name}! 🌙 Semoga Ramadan kali ini membawa ketenangan, keberkatan, dan dapat puasa penuh tahun ni! (Lepas ni kau dah kena ikat dah, nanti aku rindu 😂)`,
          rayaJoke: `"Selamat Hari Raya, ${name}! Semoga dapat puasa penuh! Lepas ni kau dah kena ikat dah, nanti aku rindu! 😂🌙"`,
          signoff: "-nawr 🐧",
          voucherLine: `Valid for ${name} — 1x Free Drink or Snack treat on me!`,
        };
    }
  }

  // =========================================================================
  // 3. MULTI-EVENT PORTAL CONFIG (SHA-256 Hashed Passwords)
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
        "Tap Pingu to earn gold & cash, unlock all 5 secret presents, and check your Daily Chat!",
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
        "Don't forget to check 💬 Daily Chat for today's boost! ✨",
        "NOOT NOOT! Best vibes from nawr! 🐧💛",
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
          desc: "The ultimate heartfelt letter & Golden VIP Certificate from nawr!",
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
        "Semoga dapat puasa penuh tahun ni! Tap Pingu untuk kumpul Bazar Coins & cek Daily Chat!",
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
        "Cek 💬 Daily Chat kat atas untuk kata-kata semangat hari ni! ✨",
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
        "Jom makan ketupat & rendang dulu! Jangan lupa pilih 1 Sampul Duit Raya! 🧧",
        "Klik butang 'Duit Raya' kat atas untuk cabut sampul bertuah anda! 💰",
        "Jangan lupa tekan 💬 Daily Chat untuk ucapan semangat harian! ✨",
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
        "Wishing you the brightest year ahead! Tap Pingu, spin the Wish Machine & check Daily Chat!",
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
        "Tap 💬 Daily Chat for your 24-hour motivational boost! ✨",
        "Another level unlocked in life! Keep shining bright! 🌟",
      ],
    },
  };

  // Generalized gender-neutral birthday wishes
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

  // Cartoon Malaysian Ringgit Banknotes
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
        <path d="M16 112 Q95 82 175 112 T304 108 L304 140 L16 140 Z" fill="#ffffff" opacity="0.14" />
        <text x="26" y="34" fill="#ffffff" font-family="Fredoka, sans-serif" font-size="11" font-weight="700" opacity="0.9">BANK NEGARA PINGU 🇲🇾</text>
        <circle cx="62" cy="84" r="30" fill="#ffffff" opacity="0.22" />
        <text x="62" y="95" text-anchor="middle" font-size="30">🐧</text>
        <text x="195" y="88" text-anchor="middle" fill="#ffffff" font-family="Fredoka, sans-serif" font-size="48" font-weight="700">${note.label}</text>
        <text x="195" y="114" text-anchor="middle" fill="#fef08a" font-family="Nunito, sans-serif" font-size="12" font-weight="800">${note.motif}</text>
        <text x="292" y="36" text-anchor="end" fill="#fef08a" font-family="Fredoka, sans-serif" font-size="16" font-weight="700">${note.label}</text>
        <text x="26" y="134" fill="#ffffff" font-family="monospace" font-size="9" opacity="0.85">NAWR-RAYA-2026</text>
        <text x="292" y="134" text-anchor="end" fill="#ffffff" font-family="Fredoka, sans-serif" font-size="10" opacity="0.9">DUIT RAYA</text>
      </svg>
    `;
  }

  // =========================================================================
  // 4. STATE & STORAGE (v3 clean namespace + Daily Chat 24h record)
  // =========================================================================
  let currentUserObj = null;
  let activeEvent = null;
  let gameState = {
    money: 0,
    unlocked: [],
    rayaPickIndex: null,
    rayaAmount: null,
    wishesDrawn: 0,
  };
  let dailyState = {
    lastTimestamp: 0,
    lastQuoteIndex: null,
    history: [], // [{ date, time, iso, quoteIndex, quote }]
  };

  function eventStorageKey() {
    return currentUserObj && activeEvent
      ? `pingu_v3_${activeEvent.id}_${currentUserObj.id}`
      : "pingu_v3_default";
  }

  function dailyStorageKey() {
    return currentUserObj ? `pingu_v3_daily_${currentUserObj.id}` : "pingu_v3_daily_default";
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

  let localSaveTimer = null;
  let cloudSaveTimer = null;

  function saveState(immediate = false) {
    if (immediate) {
      clearTimeout(localSaveTimer);
      try { localStorage.setItem(eventStorageKey(), JSON.stringify(gameState)); } catch (_) {}
    } else if (!localSaveTimer) {
      // Debounce synchronous localStorage disk I/O during spam clicking
      localSaveTimer = setTimeout(() => {
        localSaveTimer = null;
        try { localStorage.setItem(eventStorageKey(), JSON.stringify(gameState)); } catch (_) {}
      }, 450);
    }
    if (GOOGLE_SHEET_WEBAPP_URL && activeEvent) {
      clearTimeout(cloudSaveTimer);
      if (immediate) syncToGoogleSheet();
      else cloudSaveTimer = setTimeout(() => syncToGoogleSheet(), 1800);
    }
  }

  window.addEventListener("beforeunload", () => {
    if (localSaveTimer && currentUserObj && activeEvent) {
      try { localStorage.setItem(eventStorageKey(), JSON.stringify(gameState)); } catch (_) {}
    }
  });

  function syncToGoogleSheet(extraAction = null) {
    if (!GOOGLE_SHEET_WEBAPP_URL || !activeEvent || !currentUserObj) return;
    const payload = {
      type: extraAction ? "daily_chat" : "game_data",
      username: currentUserObj.id,
      displayName: currentUserObj.activeName || currentUserObj.displayName,
      role: currentUserObj.role,
      occasionId: activeEvent.id,
      money: gameState.money,
      unlocked: gameState.unlocked,
      extra: activeEvent.id === "raya" ? `RM${gameState.rayaAmount || 0}` : `wishes:${gameState.wishesDrawn || 0}`,
      dailyRecord: extraAction || null,
    };
    fetch(GOOGLE_SHEET_WEBAPP_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload),
    }).catch(() => {});
  }

  function saveDailyState(newRecord = null) {
    try {
      localStorage.setItem(dailyStorageKey(), JSON.stringify(dailyState));
    } catch (_) {}
    if (newRecord) syncToGoogleSheet(newRecord);
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(eventStorageKey());
      if (raw) {
        const parsed = JSON.parse(raw);
        gameState = {
          money: Number(parsed.money) || 0,
          unlocked: Array.isArray(parsed.unlocked) ? parsed.unlocked : [],
          rayaPickIndex: parsed.rayaPickIndex ?? null,
          rayaAmount: parsed.rayaAmount ?? null,
          wishesDrawn: Number(parsed.wishesDrawn) || 0,
        };
      } else {
        gameState = { money: 0, unlocked: [], rayaPickIndex: null, rayaAmount: null, wishesDrawn: 0 };
      }
    } catch (_) {
      gameState = { money: 0, unlocked: [], rayaPickIndex: null, rayaAmount: null, wishesDrawn: 0 };
    }

    try {
      const dRaw = localStorage.getItem(dailyStorageKey());
      if (dRaw) {
        const dp = JSON.parse(dRaw);
        dailyState = {
          lastTimestamp: Number(dp.lastTimestamp) || 0,
          lastQuoteIndex: dp.lastQuoteIndex ?? null,
          history: Array.isArray(dp.history) ? dp.history : [],
        };
      } else {
        dailyState = { lastTimestamp: 0, lastQuoteIndex: null, history: [] };
      }
    } catch (_) {
      dailyState = { lastTimestamp: 0, lastQuoteIndex: null, history: [] };
    }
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

  let soundEnabled = true;
  let audioCtx = null;
  let masterGain = null;
  let bgmTimer = null;
  let bgmStep = 0;
  let activeClickNodes = [];
  let activeUiNodes = [];

  function ensureAudio() {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      audioCtx = new AC();
      masterGain = audioCtx.createGain();
      masterGain.gain.value = soundEnabled ? 0.85 : 0;
      masterGain.connect(audioCtx.destination);
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
    if (soundEnabled && !bgmTimer) startIndieBgm();
    return audioCtx;
  }

  // Auto-unlock audio & start indie BGM on very first user gesture anywhere
  function unlockAudioOnce() {
    if (soundEnabled) ensureAudio();
    window.removeEventListener("pointerdown", unlockAudioOnce);
    window.removeEventListener("keydown", unlockAudioOnce);
  }
  window.addEventListener("pointerdown", unlockAudioOnce, { passive: true });
  window.addEventListener("keydown", unlockAudioOnce, { passive: true });

  // Warm Lo-Fi Indie Background Music (Rhodes chords + soft kalimba pluck)
  function startIndieBgm() {
    if (bgmTimer || !audioCtx) return;
    // Cozy indie chord progression: Fmaj7 -> Em7 -> Dm7 -> Cmaj7
    const chords = [
      [174.61, 220.0, 261.63, 329.63], // Fmaj7
      [164.81, 196.0, 246.94, 293.66], // Em7
      [146.83, 174.61, 220.0, 261.63], // Dm7
      [130.81, 164.81, 196.0, 246.94], // Cmaj7
    ];
    const melody = [523.25, 659.25, 587.33, 523.25, 440.0, 523.25, 392.0, 440.0];

    function playBgmStep() {
      if (!soundEnabled || !audioCtx || audioCtx.state !== "running") return;
      const now = audioCtx.currentTime;
      const chordIdx = Math.floor(bgmStep / 4) % chords.length;
      const beatInBar = bgmStep % 4;

      // Play warm filtered electric-piano chord on beat 0 of each bar
      if (beatInBar === 0) {
        const filter = audioCtx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.value = 820;
        const chordGain = audioCtx.createGain();
        chordGain.gain.setValueAtTime(0.0001, now);
        chordGain.gain.linearRampToValueAtTime(0.042, now + 0.14);
        chordGain.gain.exponentialRampToValueAtTime(0.0008, now + 2.3);
        filter.connect(chordGain);
        chordGain.connect(masterGain);

        chords[chordIdx].forEach((freq) => {
          const osc = audioCtx.createOscillator();
          osc.type = "triangle";
          osc.frequency.value = freq;
          osc.connect(filter);
          osc.start(now);
          osc.stop(now + 2.35);
        });
      }

      // Soft indie kalimba/plucked note on alternating beats
      if (beatInBar === 0 || beatInBar === 2 || (beatInBar === 3 && chordIdx % 2 === 1)) {
        const noteFreq = melody[bgmStep % melody.length];
        const osc = audioCtx.createOscillator();
        const g = audioCtx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(noteFreq, now);
        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(0.028, now + 0.015);
        g.gain.exponentialRampToValueAtTime(0.0005, now + 0.65);
        osc.connect(g);
        g.connect(masterGain);
        osc.start(now);
        osc.stop(now + 0.68);
      }

      bgmStep++;
    }

    playBgmStep();
    bgmTimer = setInterval(playBgmStep, 620);
  }

  function stopNodes(list) {
    while (list.length > 0) {
      const n = list.pop();
      try { n.stop(); } catch (_) {}
      try { n.disconnect(); } catch (_) {}
    }
  }

  // Crisp, clean money/coin click sound — immediately stops previous click so spam-clicking never lags!
  function playMoneyClick() {
    if (!soundEnabled) return;
    const ctx = ensureAudio();
    if (!ctx) return;
    stopNodes(activeClickNodes);

    const now = ctx.currentTime;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.14, now + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0008, now + 0.13);
    g.connect(masterGain);

    // Classic satisfying two-tone metallic coin clink (B5 -> E6)
    const osc = ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.setValueAtTime(987.77, now);
    osc.frequency.setValueAtTime(1318.51, now + 0.042);
    osc.connect(g);
    osc.start(now);
    osc.stop(now + 0.14);

    activeClickNodes.push(osc, g);
  }

  // Clean tactile UI interaction click (for buttons, modals, lock, etc.)
  function playUiClick(pitch = 620) {
    if (!soundEnabled) return;
    const ctx = ensureAudio();
    if (!ctx) return;
    stopNodes(activeUiNodes);

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(pitch, now);
    osc.frequency.exponentialRampToValueAtTime(pitch * 1.35, now + 0.055);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.09, now + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0008, now + 0.075);
    osc.connect(g);
    g.connect(masterGain);
    osc.start(now);
    osc.stop(now + 0.08);
    activeUiNodes.push(osc, g);
  }

  // Distinct playful weather switch sounds (snow sparkle, rain drop, money shimmer, etc.)
  function playWeatherSound(mode) {
    if (!soundEnabled) return;
    const ctx = ensureAudio();
    if (!ctx) return;
    stopNodes(activeUiNodes);
    const now = ctx.currentTime;

    if (mode === "rain") {
      // Soft water droplet "bloop"
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(340, now);
      osc.frequency.exponentialRampToValueAtTime(760, now + 0.09);
      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(0.11, now + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0008, now + 0.13);
      osc.connect(g); g.connect(masterGain);
      osc.start(now); osc.stop(now + 0.14);
      activeUiNodes.push(osc, g);
    } else if (mode === "money" || mode === "ketupat" || mode === "magic") {
      // Bright coin shimmer arpeggio
      [987.77, 1318.51, 1567.98].forEach((f, i) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(f, now + i * 0.045);
        g.gain.setValueAtTime(0.0001, now + i * 0.045);
        g.gain.linearRampToValueAtTime(0.085, now + i * 0.045 + 0.01);
        g.gain.exponentialRampToValueAtTime(0.0008, now + i * 0.045 + 0.18);
        osc.connect(g); g.connect(masterGain);
        osc.start(now + i * 0.045); osc.stop(now + i * 0.045 + 0.19);
        activeUiNodes.push(osc, g);
      });
    } else {
      // Crystalline snow / sparkle / lantern chime
      [880, 1174.66].forEach((f, i) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(f, now + i * 0.055);
        g.gain.setValueAtTime(0.0001, now + i * 0.055);
        g.gain.linearRampToValueAtTime(0.075, now + i * 0.055 + 0.012);
        g.gain.exponentialRampToValueAtTime(0.0008, now + i * 0.055 + 0.24);
        osc.connect(g); g.connect(masterGain);
        osc.start(now + i * 0.055); osc.stop(now + i * 0.055 + 0.25);
        activeUiNodes.push(osc, g);
      });
    }
  }

  // Warm uplifting 3-note chime for Daily Chat & Present unlocks
  function playChime() {
    if (!soundEnabled) return;
    const ctx = ensureAudio();
    if (!ctx) return;
    const now = ctx.currentTime;
    [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now + i * 0.065);
      gain.gain.setValueAtTime(0.0001, now + i * 0.065);
      gain.gain.linearRampToValueAtTime(0.095, now + i * 0.065 + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + i * 0.065 + 0.36);
      osc.connect(gain);
      gain.connect(masterGain);
      osc.start(now + i * 0.065);
      osc.stop(now + i * 0.065 + 0.38);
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
      if (masterGain) masterGain.gain.value = 0.85;
      playUiClick(740);
    } else {
      stopNodes(activeClickNodes);
      stopNodes(activeUiNodes);
      if (masterGain) masterGain.gain.value = 0;
    }
  });

  // =========================================================================
  // 5B. ANTIGRAVITY WAVY PENGUIN-HEAD PARTICLE FIELD (Login Background)
  // =========================================================================
  const loginCanvas = document.getElementById("loginBgCanvas");
  const lCtx = loginCanvas ? loginCanvas.getContext("2d") : null;
  let lWidth = 0;
  let lHeight = 0;
  const loginPointer = { x: -9999, y: -9999, active: false };

  // Pre-render a crisp cartoon Pingu head sprite for buttery 60fps wave animation
  const pinguSprite = document.createElement("canvas");
  pinguSprite.width = 64;
  pinguSprite.height = 64;
  const pCtx = pinguSprite.getContext("2d");
  (function buildPinguHeadSprite() {
    pCtx.translate(32, 32);
    // Soft outer glow
    const grad = pCtx.createRadialGradient(-6, -8, 4, 0, 0, 24);
    grad.addColorStop(0, "#384661");
    grad.addColorStop(0.6, "#181d2b");
    grad.addColorStop(1, "#0b0e17");
    pCtx.beginPath();
    pCtx.ellipse(0, 0, 22, 20, 0, 0, Math.PI * 2);
    pCtx.fillStyle = grad;
    pCtx.fill();
    pCtx.strokeStyle = "rgba(148, 163, 184, 0.4)";
    pCtx.lineWidth = 1.4;
    pCtx.stroke();

    // Eyes
    [[-8, -2], [8, -2]].forEach(([ex, ey], idx) => {
      pCtx.beginPath();
      pCtx.arc(ex, ey, 4.9, 0, Math.PI * 2);
      pCtx.fillStyle = "#f8fafc";
      pCtx.fill();
      pCtx.beginPath();
      pCtx.arc(ex + (idx === 0 ? 0.8 : -0.8), ey, 2.6, 0, Math.PI * 2);
      pCtx.fillStyle = "#0f172a";
      pCtx.fill();
      pCtx.beginPath();
      pCtx.arc(ex + (idx === 0 ? 1.6 : 0.2), ey - 1.1, 1, 0, Math.PI * 2);
      pCtx.fillStyle = "#ffffff";
      pCtx.fill();
    });

    // Cute rosy cheeks
    pCtx.fillStyle = "rgba(251, 113, 133, 0.35)";
    pCtx.beginPath();
    pCtx.ellipse(-13, 4.5, 3.1, 1.8, 0, 0, Math.PI * 2);
    pCtx.ellipse(13, 4.5, 3.1, 1.8, 0, 0, Math.PI * 2);
    pCtx.fill();

    // Coral-red Pingu beak
    const bGrad = pCtx.createLinearGradient(0, 1, 0, 9);
    bGrad.addColorStop(0, "#ff6b4a");
    bGrad.addColorStop(1, "#dc2626");
    pCtx.beginPath();
    pCtx.ellipse(0, 5.2, 6.4, 4.2, 0, 0, Math.PI * 2);
    pCtx.fillStyle = bGrad;
    pCtx.fill();
  })();

  let waveNodes = [];
  let waveDots = [];

  function initLoginWaveField() {
    if (!loginCanvas) return;
    lWidth = loginCanvas.width = window.innerWidth;
    lHeight = loginCanvas.height = window.innerHeight;
    waveNodes = [];
    waveDots = [];

    // Flowing wavy grid of stacked/staggered Pingu penguin heads
    const colSpacing = lWidth < 600 ? 78 : 96;
    const rowSpacing = lWidth < 600 ? 74 : 88;
    const cols = Math.ceil(lWidth / colSpacing) + 2;
    const rows = Math.ceil(lHeight / rowSpacing) + 2;

    for (let r = -1; r < rows; r++) {
      for (let c = -1; c < cols; c++) {
        const staggerX = (r % 2 === 0 ? 0 : colSpacing * 0.5);
        waveNodes.push({
          baseX: c * colSpacing + staggerX,
          baseY: r * rowSpacing,
          phase: c * 0.45 + r * 0.65,
          size: 24 + ((c + r) % 3) * 5,
          alpha: 0.22 + ((c * 3 + r) % 4) * 0.07,
          vx: 0,
          vy: 0,
          ox: 0,
          oy: 0,
        });
      }
    }

    // Antigravity glowing stardust particles drifting between penguin heads
    const dotCount = lWidth < 600 ? 45 : 85;
    for (let i = 0; i < dotCount; i++) {
      waveDots.push({
        x: Math.random() * lWidth,
        y: Math.random() * lHeight,
        r: Math.random() * 2 + 0.9,
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.45 + 0.2,
        color: i % 3 === 0 ? "#fde047" : i % 3 === 1 ? "#38bdf8" : "#c084fc",
      });
    }
  }

  window.addEventListener("resize", initLoginWaveField);
  window.addEventListener("pointermove", (e) => {
    loginPointer.x = e.clientX;
    loginPointer.y = e.clientY;
    loginPointer.active = true;
  });
  window.addEventListener("pointerleave", () => {
    loginPointer.active = false;
  });

  let waveTime = 0;
  function animateLoginWave() {
    requestAnimationFrame(animateLoginWave);
    if (!lCtx || !document.body.classList.contains("is-locked")) return;

    waveTime += 0.016;
    lCtx.clearRect(0, 0, lWidth, lHeight);

    // Subtle soft glowing aurora ribbon wave behind particles
    const ribbonGrad = lCtx.createLinearGradient(0, 0, lWidth, lHeight);
    ribbonGrad.addColorStop(0, "rgba(56, 189, 248, 0.07)");
    ribbonGrad.addColorStop(0.5, "rgba(250, 204, 21, 0.06)");
    ribbonGrad.addColorStop(1, "rgba(168, 85, 247, 0.07)");
    lCtx.fillStyle = ribbonGrad;
    lCtx.beginPath();
    lCtx.moveTo(0, lHeight * 0.55);
    for (let x = 0; x <= lWidth; x += 40) {
      const y = lHeight * 0.5 + Math.sin(x * 0.0045 + waveTime * 1.1) * 58 + Math.cos(x * 0.002 - waveTime * 0.7) * 32;
      lCtx.lineTo(x, y);
    }
    lCtx.lineTo(lWidth, lHeight);
    lCtx.lineTo(0, lHeight);
    lCtx.closePath();
    lCtx.fill();

    // Draw drifting antigravity stardust
    for (let i = 0; i < waveDots.length; i++) {
      const d = waveDots[i];
      d.y -= d.speed;
      const dx = Math.sin(waveTime * 1.4 + d.phase) * 14;
      if (d.y < -10) {
        d.y = lHeight + 10;
        d.x = Math.random() * lWidth;
      }
      lCtx.save();
      lCtx.globalAlpha = 0.25 + 0.35 * Math.abs(Math.sin(waveTime + d.phase));
      lCtx.fillStyle = d.color;
      lCtx.beginPath();
      lCtx.arc(d.x + dx, d.y, d.r, 0, Math.PI * 2);
      lCtx.fill();
      lCtx.restore();
    }

    // Draw Antigravity wavy penguin heads with soft cursor repulsion physics
    for (let i = 0; i < waveNodes.length; i++) {
      const n = waveNodes[i];
      const waveY = Math.sin(waveTime * 1.35 + n.phase) * 16 + Math.cos(waveTime * 0.8 + n.baseX * 0.008) * 10;
      const waveX = Math.cos(waveTime * 0.95 + n.phase * 0.8) * 12;
      const targetX = n.baseX + waveX;
      const targetY = n.baseY + waveY;

      // Antigravity cursor ripple push
      if (loginPointer.active) {
        const px = targetX + n.ox - loginPointer.x;
        const py = targetY + n.oy - loginPointer.y;
        const dist = Math.hypot(px, py);
        const radius = 155;
        if (dist < radius && dist > 1) {
          const force = ((radius - dist) / radius) * 2.4;
          n.vx += (px / dist) * force;
          n.vy += (py / dist) * force;
        }
      }

      // Spring back smoothly to wave position
      n.vx = (n.vx - n.ox * 0.055) * 0.86;
      n.vy = (n.vy - n.oy * 0.055) * 0.86;
      n.ox += n.vx;
      n.oy += n.vy;

      const drawX = targetX + n.ox;
      const drawY = targetY + n.oy;
      const tilt = Math.sin(waveTime * 1.1 + n.phase) * 0.16 + n.ox * 0.008;
      const pulseScale = 0.92 + 0.14 * Math.sin(waveTime * 1.2 + n.phase);
      const drawSize = n.size * pulseScale;

      lCtx.save();
      lCtx.translate(drawX, drawY);
      lCtx.rotate(tilt);
      lCtx.globalAlpha = n.alpha + (Math.hypot(n.ox, n.oy) > 4 ? 0.25 : 0);
      lCtx.drawImage(pinguSprite, -drawSize / 2, -drawSize / 2, drawSize, drawSize);
      lCtx.restore();
    }
  }

  initLoginWaveField();
  animateLoginWave();

  // =========================================================================
  // 6. CANVAS PARTICLE ENGINE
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
  const floatingTexts = [];
  const splashes = [];
  const MAX_BURST = 36;
  const MAX_FLOATS = 14;

  // Cache emoji burst sprites on offscreen canvases (15x faster than ctx.fillText per frame!)
  const emojiSpriteCache = {};
  function getEmojiSprite(emoji) {
    if (emojiSpriteCache[emoji]) return emojiSpriteCache[emoji];
    const c = document.createElement("canvas");
    c.width = 36;
    c.height = 36;
    const sctx = c.getContext("2d");
    sctx.font = "24px sans-serif";
    sctx.textAlign = "center";
    sctx.textBaseline = "middle";
    sctx.fillText(emoji, 18, 19);
    emojiSpriteCache[emoji] = c;
    return c;
  }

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
      return { ...base, radius: Math.random() * 3.6 + 1.4, vy: Math.random() * 1.4 + 0.65, vx: (Math.random() - 0.5) * 0.6, swayOffset: Math.random() * Math.PI * 2, opacity: Math.random() * 0.6 + 0.35 };
    }
    if (type === "rain") {
      return { ...base, length: Math.random() * 16 + 12, vy: Math.random() * 9 + 11, vx: -2.2, opacity: Math.random() * 0.4 + 0.25 };
    }
    if (type === "lanterns") {
      return { ...base, y: randomY ? Math.random() * height : height + 30 + Math.random() * 60, radius: Math.random() * 5 + 4, vy: -(Math.random() * 0.9 + 0.5), vx: (Math.random() - 0.5) * 0.4, swayOffset: Math.random() * Math.PI * 2, opacity: Math.random() * 0.5 + 0.45 };
    }
    if (type === "ketupat") {
      return { ...base, size: Math.random() * 8 + 12, vy: Math.random() * 1.6 + 0.9, vx: (Math.random() - 0.5) * 0.7, rotation: Math.random() * Math.PI * 2, vRot: (Math.random() - 0.5) * 0.04, swayOffset: Math.random() * Math.PI * 2, isGold: Math.random() < 0.45 };
    }
    if (type === "confetti") {
      const colors = ["#f472b6", "#facc15", "#38bdf8", "#4ade80", "#c084fc", "#fb7185"];
      return { ...base, w: Math.random() * 8 + 6, h: Math.random() * 5 + 4, color: colors[Math.floor(Math.random() * colors.length)], vy: Math.random() * 2.2 + 1.2, vx: (Math.random() - 0.5) * 1.3, rotation: Math.random() * Math.PI * 2, vRot: (Math.random() - 0.5) * 0.12, swayOffset: Math.random() * Math.PI * 2 };
    }

    const sr = Math.random();
    return { ...base, subtype: sr < 0.45 ? "bill" : sr < 0.8 ? "coin" : "goldbar", size: Math.random() * 10 + 16, vy: Math.random() * 2.1 + 1.4, vx: (Math.random() - 0.5) * 1.1, rotation: Math.random() * Math.PI * 2, vRot: (Math.random() - 0.5) * 0.06, swayOffset: Math.random() * Math.PI * 2 };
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

  function spawnBurst(x, y, count = 10) {
    const emojiMap = {
      christmas: ["💰", "💵", "✨", "❄️", "💛", "🎁"],
      ramadan: ["🌙", "⭐", "✨", "🏮", "💛"],
      raya: ["🌙", "✨", "💵", "💚", "💛", "🧧"],
      birthday: ["🎉", "🎂", "🎈", "✨", "💖", "⭐"],
    };
    const emojis = emojiMap[activeEvent?.id] || emojiMap.christmas;
    const toSpawn = Math.min(count, 10);
    for (let i = 0; i < toSpawn; i++) {
      if (burstParticles.length >= MAX_BURST) burstParticles.shift();
      const angle = (Math.PI * 2 * i) / toSpawn + (Math.random() - 0.5) * 0.4;
      const speed = Math.random() * 5.8 + 2.2;
      burstParticles.push({
        x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed - 2.4,
        gravity: 0.18, alpha: 1, sprite: getEmojiSprite(emojis[Math.floor(Math.random() * emojis.length)]),
        size: Math.random() * 8 + 18,
      });
    }
  }

  function drawMoneyParticle(p) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rotation);
    if (p.subtype === "bill") {
      const w = p.size * 1.5, h = p.size * 0.82;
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
      const w = p.size * 1.35, h = p.size * 0.65;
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
    requestAnimationFrame(animate);
    if (document.body.classList.contains("is-locked")) return;
    ctx.clearRect(0, 0, width, height);
    tick += 0.02;

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      if (p.type === "snow") {
        p.y += p.vy; p.x += p.vx + Math.sin(tick + p.swayOffset) * 0.55;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${p.opacity})`; ctx.fill();
        if (p.y > height + 10) particles[i] = createWeatherParticle(false);
      } else if (p.type === "rain") {
        p.y += p.vy; p.x += p.vx;
        ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x + p.vx * 1.5, p.y + p.length);
        ctx.strokeStyle = `rgba(186, 230, 253, ${p.opacity})`; ctx.lineWidth = 1.5; ctx.stroke();
        if (p.y > height - 24) {
          if (Math.random() < 0.35) splashes.push({ x: p.x, y: height - 18 - Math.random() * 20, r: 2, alpha: 0.55 });
          particles[i] = createWeatherParticle(false);
        }
      } else if (p.type === "lanterns") {
        p.y += p.vy; p.x += p.vx + Math.sin(tick + p.swayOffset) * 0.5;
        ctx.save(); ctx.beginPath(); ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(254, 240, 138, ${p.opacity})`; ctx.shadowBlur = 14; ctx.shadowColor = "#f59e0b"; ctx.fill(); ctx.restore();
        if (p.y < -20) particles[i] = createWeatherParticle(false);
      } else if (p.type === "ketupat") {
        p.y += p.vy; p.x += p.vx + Math.sin(tick + p.swayOffset) * 0.7; p.rotation += p.vRot;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rotation);
        const s = p.size * 0.6;
        ctx.fillStyle = p.isGold ? "#facc15" : "#22c55e"; ctx.strokeStyle = "#fef08a"; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.moveTo(0, -s); ctx.lineTo(s, 0); ctx.lineTo(0, s); ctx.lineTo(-s, 0); ctx.closePath();
        ctx.fill(); ctx.stroke(); ctx.restore();
        if (p.y > height + 30) particles[i] = createWeatherParticle(false);
      } else if (p.type === "confetti") {
        p.y += p.vy; p.x += p.vx + Math.sin(tick * 1.5 + p.swayOffset) * 0.9; p.rotation += p.vRot;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rotation);
        ctx.fillStyle = p.color; ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); ctx.restore();
        if (p.y > height + 20) particles[i] = createWeatherParticle(false);
      } else {
        p.y += p.vy; p.x += p.vx + Math.sin(tick * 1.4 + p.swayOffset) * 0.9; p.rotation += p.vRot;
        drawMoneyParticle(p);
        if (p.y > height + 30) particles[i] = createWeatherParticle(false);
      }
    }

    for (let i = splashes.length - 1; i >= 0; i--) {
      const s = splashes[i]; s.r += 0.9; s.alpha -= 0.04;
      if (s.alpha <= 0) { splashes.splice(i, 1); continue; }
      ctx.beginPath(); ctx.ellipse(s.x, s.y, s.r * 1.8, s.r * 0.55, 0, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(186, 230, 253, ${s.alpha})`; ctx.lineWidth = 1.1; ctx.stroke();
    }

    for (let i = burstParticles.length - 1; i >= 0; i--) {
      const b = burstParticles[i]; b.x += b.vx; b.y += b.vy; b.vy += b.gravity; b.alpha -= 0.026;
      if (b.alpha <= 0) { burstParticles.splice(i, 1); continue; }
      ctx.globalAlpha = Math.max(0, b.alpha);
      ctx.drawImage(b.sprite, b.x - b.size / 2, b.y - b.size / 2, b.size, b.size);
    }
    ctx.globalAlpha = 1;

    // Canvas-rendered floating +$ popups (zero DOM thrashing!)
    if (floatingTexts.length > 0) {
      ctx.font = "700 20px Fredoka, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      for (let i = floatingTexts.length - 1; i >= 0; i--) {
        const f = floatingTexts[i];
        f.y -= 1.65;
        f.alpha -= 0.026;
        if (f.alpha <= 0) { floatingTexts.splice(i, 1); continue; }
        ctx.globalAlpha = Math.max(0, f.alpha);
        ctx.fillStyle = "rgba(15, 23, 42, 0.7)";
        ctx.fillText(f.text, f.x + 1.5, f.y + 1.5);
        ctx.fillStyle = "#fef08a";
        ctx.fillText(f.text, f.x, f.y);
      }
      ctx.globalAlpha = 1;
    }
  }
  resetWeatherParticles();
  animate();

  // =========================================================================
  // 7. WHITELIST LOGIN PORTAL & DYNAMIC EVENT SETUP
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
    return raw.trim().split(/\s+/).map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
  }

  function findInvitedUser(rawName) {
    const clean = rawName.trim().toLowerCase().replace(/\s+/g, " ");
    const found = USERS.find((u) => u.aliases.includes(clean));
    if (!found) return null;
    // If lover logs in as "baby" or "arleya", greet with that affectionate name; otherwise displayName
    const typedPretty = formatDisplayName(rawName);
    return {
      ...found,
      activeName: found.role === "lover" && (clean === "baby" || clean === "arleya") ? typedPretty : found.displayName,
    };
  }

  async function hashPassword(raw) {
    const data = new TextEncoder().encode("nawr-pingu-2026:" + raw.trim().toLowerCase());
    const buf = await crypto.subtle.digest("SHA-256", data);
    return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("").slice(0, 16);
  }

  function renderDockForEvent(ev) {
    controlsDock.innerHTML = "";
    ev.dockModes.forEach((m) => {
      const btn = document.createElement("button");
      btn.className = `dock-btn ${m.id === ev.defaultWeather ? "active" : ""}`;
      btn.dataset.weather = m.id;
      btn.innerHTML = `<span class="dock-icon">${m.icon}</span><span>${m.label}</span>`;
      btn.addEventListener("click", () => {
        setWeather(m.id);
        playWeatherSound(m.id);
      });
      controlsDock.appendChild(btn);
    });
  }

  function activateEvent(ev, userObj) {
    activeEvent = ev;
    currentUserObj = userObj;
    const name = userObj.activeName;

    document.body.className = ev.themeClass;
    document.body.classList.remove("is-locked");
    document.title = `${ev.getGreetingTitle(name)} 🐧✨`;
    document.getElementById("occasionBadge").textContent = ev.occasionBadge;
    document.getElementById("giftIntroTitle").textContent = ev.getIntroTitle(name);
    document.getElementById("giftIntroSub").textContent = ev.introSub;
    document.getElementById("greetingTitle").textContent = ev.getGreetingTitle(name);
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
  }

  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const rawName = usernameInput.value.trim();
    const rawPass = passwordInput.value.trim().toLowerCase();

    const invitedUser = findInvitedUser(rawName);
    if (!invitedUser) {
      loginError.textContent = "NOOT NOOT! Your username isn't on nawr's VIP guest list yet! Ask nawr to add you 🐧🔒";
      loginError.hidden = false;
      loginCard.classList.remove("shake");
      void loginCard.offsetWidth;
      loginCard.classList.add("shake");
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
    activateEvent(matchedEvent, invitedUser);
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
    playUiClick(480);
    passwordInput.value = "";
    loginError.hidden = true;
    document.body.classList.add("is-locked");
    document.title = "nawradam · nawr collection 🐧🔒";
    loginOverlay.classList.remove("hidden");
  });

  // =========================================================================
  // 8. INTERACTIVE PINGU & UI SYNC
  // =========================================================================
  const penguinTrigger = document.getElementById("penguinTrigger");
  const speechBubble = document.getElementById("speechBubble");
  const speechText = document.getElementById("speechText");
  const wealthCounter = document.getElementById("wealthCounter");
  const wealthValueEl = document.getElementById("wealthValue");
  const incomeBadge = document.getElementById("incomeBadge");
  const actionMainBtn = document.getElementById("actionMainBtn");
  const dailyChatBtn = document.getElementById("dailyChatBtn");
  const shopCount = document.getElementById("shopCount");
  const floatingTextLayer = document.getElementById("floatingTextLayer");

  const goldenCrown = document.getElementById("goldenCrown");
  const miniPenguinLeft = document.getElementById("miniPenguinLeft");
  const miniPenguinRight = document.getElementById("miniPenguinRight");

  let speechIndex = 1;
  let nootTimeout = null;
  let lastNootAnim = 0;
  let lastSoundAt = 0;
  let lastSpeechAt = 0;

  function setSpeech(text) {
    speechText.textContent = text;
  }

  function spawnFloatingText(x, y, text) {
    if (floatingTexts.length >= MAX_FLOATS) floatingTexts.shift();
    floatingTexts.push({
      x: x + (Math.random() - 0.5) * 34,
      y: y - 16,
      text,
      alpha: 1,
    });
  }

  function applyVisualUnlocks() {
    const isXmas = activeEvent?.id === "christmas";
    goldenCrown.classList.toggle("unlocked", isXmas && gameState.unlocked.includes("golden-crown"));
    const hasDancers = isXmas && gameState.unlocked.includes("backup-penguins");
    miniPenguinLeft.classList.toggle("unlocked", hasDancers);
    miniPenguinRight.classList.toggle("unlocked", hasDancers);
  }

  function isDailyChatReady() {
    return !dailyState.lastTimestamp || Date.now() - dailyState.lastTimestamp >= DAY_MS;
  }

  function updateUI() {
    if (!activeEvent) return;

    dailyChatBtn.classList.toggle("ready", isDailyChatReady());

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
      incomeBadge.textContent = auto > 0 ? `+${getClickPower()}/tap • +${auto}/s` : `+${getClickPower()}/tap`;
      shopCount.textContent = `${gameState.unlocked.length}/${presents.length}`;
      const canAffordNext = presents.some((p) => !gameState.unlocked.includes(p.id) && gameState.money >= p.cost);
      actionMainBtn.classList.toggle("can-afford", canAffordNext);
    }

    if (!shopModal.hidden) renderShop();
  }

  function addMoney(amount) {
    gameState.money += amount;
    saveState(false);
    updateUI();
  }

  setInterval(() => {
    if (!activeEvent || !loginOverlay.classList.contains("hidden")) return;
    const auto = getAutoIncome();
    if (auto > 0) addMoney(auto, false);
  }, 1000);

  function triggerPenguin(clientX, clientY) {
    if (!activeEvent) return;
    const now = performance.now();

    // Throttle jump/noot CSS animation & audio so 20-clicks/sec never causes reflow lag
    if (now - lastNootAnim > 170) {
      lastNootAnim = now;
      penguinTrigger.classList.add("nooting");
      clearTimeout(nootTimeout);
      nootTimeout = setTimeout(() => penguinTrigger.classList.remove("nooting"), 220);
    }

    // Every press cleanly stops previous coin sound and plays crisp new money click!
    playMoneyClick();

    const rect = penguinTrigger.getBoundingClientRect();
    const bx = clientX || rect.left + rect.width / 2;
    const by = clientY || rect.top + rect.height * 0.42;
    spawnBurst(bx, by, 5);

    const shouldUpdateSpeech = now - lastSpeechAt > 900;
    if (activeEvent.id === "raya") {
      spawnFloatingText(bx, by, gameState.rayaAmount ? `RM${gameState.rayaAmount}!` : "Pilih Sampul!");
      if (shouldUpdateSpeech) { lastSpeechAt = now; setSpeech(activeEvent.speeches[speechIndex++ % activeEvent.speeches.length]); }
    } else if (activeEvent.id === "birthday") {
      spawnFloatingText(bx, by, "HBD! 🎂");
      if (shouldUpdateSpeech) { lastSpeechAt = now; setSpeech(activeEvent.speeches[speechIndex++ % activeEvent.speeches.length]); }
    } else {
      const earned = getClickPower();
      addMoney(earned);
      spawnFloatingText(bx, by, `+${activeEvent.currencyPrefix}${earned}`);
      if (shouldUpdateSpeech) {
        lastSpeechAt = now;
        const affordable = (activeEvent.presents || []).find((p) => !gameState.unlocked.includes(p.id) && gameState.money >= p.cost);
        if (affordable && speechIndex % 3 === 1) {
          setSpeech(`You can unlock "${affordable.name}" in ${activeEvent.actionBtn.icon} ${activeEvent.actionBtn.text}!`);
        } else {
          setSpeech(activeEvent.speeches[speechIndex % activeEvent.speeches.length]);
        }
        speechIndex++;
      }
    }
  }

  penguinTrigger.addEventListener("click", (e) => { e.stopPropagation(); triggerPenguin(e.clientX, e.clientY); });
  penguinTrigger.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); triggerPenguin(); } });

  document.getElementById("mainStage").addEventListener("click", (e) => {
    if (e.target.closest("button") || e.target.closest("#penguinTrigger")) return;
    spawnBurst(e.clientX, e.clientY, 8);
    if (activeEvent && (activeEvent.id === "christmas" || activeEvent.id === "ramadan")) {
      addMoney(2, false);
      spawnFloatingText(e.clientX, e.clientY, `+${activeEvent.currencyPrefix}2`);
    }
  });

  // Throttled eye tracking (zero layout thrashing)
  const pupilLeft = document.getElementById("pupilLeft");
  const pupilRight = document.getElementById("pupilRight");
  let eyeFramePending = false;
  let lastPtrX = 0, lastPtrY = 0;
  window.addEventListener("pointermove", (e) => {
    if (document.body.classList.contains("is-locked")) return;
    lastPtrX = e.clientX;
    lastPtrY = e.clientY;
    if (eyeFramePending) return;
    eyeFramePending = true;
    requestAnimationFrame(() => {
      eyeFramePending = false;
      const rect = penguinTrigger.getBoundingClientRect();
      const cx = rect.left + rect.width / 2, cy = rect.top + rect.height * 0.35;
      const dx = lastPtrX - cx, dy = lastPtrY - cy;
      const angle = Math.atan2(dy, dx), dist = Math.min(4.2, Math.hypot(dx, dy) / 60);
      const t = `translate(${(Math.cos(angle) * dist).toFixed(1)}px, ${(Math.sin(angle) * dist).toFixed(1)}px)`;
      pupilLeft.style.transform = t;
      pupilRight.style.transform = t;
    });
  });

  // =========================================================================
  // 9. DAILY CHAT (100 Motivational Speeches, 1 per 24h + Timestamp Log)
  // =========================================================================
  const dailyChatModal = document.getElementById("dailyChatModal");
  const closeDailyBtn = document.getElementById("closeDailyBtn");
  const dailyDoneBtn = document.getElementById("dailyDoneBtn");
  const dailyEmoji = document.getElementById("dailyEmoji");
  const dailyStreakTag = document.getElementById("dailyStreakTag");
  const dailyModalTitle = document.getElementById("dailyModalTitle");
  const dailyIntro = document.getElementById("dailyIntro");
  const dailyQuoteBox = document.getElementById("dailyQuoteBox");
  const dailyOutro = document.getElementById("dailyOutro");
  const dailyTimestamp = document.getElementById("dailyTimestamp");
  const dailyCountdown = document.getElementById("dailyCountdown");
  const dailyHistoryWrap = document.getElementById("dailyHistoryWrap");
  const dailyHistoryList = document.getElementById("dailyHistoryList");
  const resetDailyTestBtn = document.getElementById("resetDailyTestBtn");

  let countdownInterval = null;

  function formatCountdown(ms) {
    if (ms <= 0) return "Ready for a new Daily Chat! ✨";
    const totalSec = Math.floor(ms / 1000);
    const h = Math.floor(totalSec / 3600);
    const m = Math.floor((totalSec % 3600) / 60);
    const s = totalSec % 60;
    return `Next Daily Chat unlocks in ${h}h ${String(m).padStart(2, "0")}m ${String(s).padStart(2, "0")}s ⏳`;
  }

  function updateDailyCountdown() {
    if (!dailyState.lastTimestamp) {
      dailyCountdown.textContent = "";
      return;
    }
    const remaining = DAY_MS - (Date.now() - dailyState.lastTimestamp);
    dailyCountdown.textContent = formatCountdown(remaining);
  }

  function openDailyChat() {
    if (!currentUserObj) return;
    const quotes = window.DAILY_MOTIVATION_QUOTES || ["Keep going — you've got this!"];
    const copy = getRoleCopy(currentUserObj);
    const now = Date.now();

    let unlockedNew = false;
    if (isDailyChatReady()) {
      // Pick random quote avoiding the last 10 seen
      const recentIndices = new Set(dailyState.history.slice(0, 10).map((h) => h.quoteIndex));
      let idx = Math.floor(Math.random() * quotes.length);
      let tries = 0;
      while (recentIndices.has(idx) && tries < 25) {
        idx = Math.floor(Math.random() * quotes.length);
        tries++;
      }

      const d = new Date(now);
      const record = {
        date: d.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" }),
        time: d.toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit", second: "2-digit" }),
        iso: d.toISOString(),
        quoteIndex: idx,
        quote: quotes[idx],
      };

      dailyState.lastTimestamp = now;
      dailyState.lastQuoteIndex = idx;
      dailyState.history.unshift(record);
      if (dailyState.history.length > 30) dailyState.history.length = 30;
      saveDailyState(record);
      unlockedNew = true;
    }

    const latest = dailyState.history[0];
    dailyEmoji.textContent = copy.dailyEmoji;
    dailyStreakTag.textContent = `DAILY MOTIVATION • ${dailyState.history.length} CHECK-IN${dailyState.history.length === 1 ? "" : "S"}`;
    dailyModalTitle.textContent = unlockedNew ? "Today's Daily Chat Unlocked!" : "Today's Daily Chat";
    dailyIntro.textContent = copy.dailyIntro;
    dailyQuoteBox.textContent = `"${latest ? latest.quote : quotes[0]}"`;
    dailyOutro.textContent = copy.dailyOutro;
    dailyTimestamp.textContent = latest ? `📅 Recorded: ${latest.date} at ${latest.time}` : "";

    if (dailyState.history.length > 0) {
      dailyHistoryWrap.hidden = false;
      dailyHistoryList.innerHTML = dailyState.history
        .slice(0, 5)
        .map((item) => `<li>🕒 <strong>${item.date} (${item.time})</strong> — "${item.quote.slice(0, 54)}..."</li>`)
        .join("");
    } else {
      dailyHistoryWrap.hidden = true;
    }

    resetDailyTestBtn.hidden = currentUserObj.role !== "tester";

    updateDailyCountdown();
    clearInterval(countdownInterval);
    countdownInterval = setInterval(updateDailyCountdown, 1000);

    updateUI();
    dailyChatModal.hidden = false;
    if (unlockedNew) {
      playChime();
      spawnBurst(width / 2, height / 2, 30);
    }
  }

  function closeDailyModal() {
    dailyChatModal.hidden = true;
    clearInterval(countdownInterval);
  }

  dailyChatBtn.addEventListener("click", () => {
    playUiClick(780);
    openDailyChat();
  });
  closeDailyBtn.addEventListener("click", closeDailyModal);
  dailyDoneBtn.addEventListener("click", closeDailyModal);
  dailyChatModal.addEventListener("click", (e) => { if (e.target === dailyChatModal) closeDailyModal(); });

  resetDailyTestBtn.addEventListener("click", () => {
    dailyState.lastTimestamp = 0;
    saveDailyState();
    openDailyChat();
  });

  // =========================================================================
  // 10. EVENT MODALS (SHOP, DUIT RAYA, BIRTHDAY WISHES, REWARDS)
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
    playUiClick(680);
    if (activeEvent.id === "raya") openRayaModal();
    else if (activeEvent.id === "birthday") openBirthdayModal();
    else { renderShop(); shopModal.hidden = false; }
  });

  function openRayaModal() {
    const name = currentUserObj.activeName;
    const copy = getRoleCopy(currentUserObj);
    document.getElementById("rayaModalTitle").textContent = gameState.rayaAmount
      ? `Duit Raya ${name}!`
      : `Pilih 1 Sampul Duit Raya, ${name}!`;
    document.getElementById("rayaModalSub").textContent = gameState.rayaAmount
      ? "Anda sudah pun membuka sampul bertuah anda!"
      : "Pick ONE lucky green packet — RM1, RM5, RM10, RM20, or RM100 inside!";
    document.querySelector(".duit-joke").textContent = copy.rayaJoke;
    document.querySelector("#duitResult .note-signoff").textContent = copy.signoff;

    sampulGrid.innerHTML = "";
    for (let i = 0; i < 5; i++) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "sampul-btn";
      if (gameState.rayaPickIndex !== null) {
        btn.disabled = true;
        if (gameState.rayaPickIndex === i) btn.classList.add("chosen");
      }
      btn.innerHTML = `<span class="sampul-flap"></span><span style="font-size:1.35rem;margin-top:8px;">🌙</span><span style="font-size:0.78rem;font-weight:700;">#${i + 1}</span>`;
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
  rayaModal.addEventListener("click", (e) => { if (e.target === rayaModal) rayaModal.hidden = true; });

  let lastWishIdx = -1;
  function drawBirthdayWish() {
    const name = currentUserObj.activeName;
    let idx = Math.floor(Math.random() * BIRTHDAY_WISHES.length);
    if (idx === lastWishIdx) idx = (idx + 1) % BIRTHDAY_WISHES.length;
    lastWishIdx = idx;
    bdayWishBox.textContent = BIRTHDAY_WISHES[idx].replace(/\{name\}/g, name);
    gameState.wishesDrawn = (gameState.wishesDrawn || 0) + 1;
    saveState(false);
    updateUI();
    playChime();
    spawnBurst(width / 2, height / 2, 28);
  }

  function openBirthdayModal() {
    const copy = getRoleCopy(currentUserObj);
    bdayModalTitle.textContent = `Happy Birthday, ${currentUserObj.activeName}!`;
    document.querySelector("#birthdayModal .note-signoff").textContent = copy.signoff;
    drawBirthdayWish();
    birthdayModal.hidden = false;
  }

  drawWishBtn.addEventListener("click", drawBirthdayWish);
  closeBdayBtn.addEventListener("click", () => (birthdayModal.hidden = true));
  birthdayModal.addEventListener("click", (e) => { if (e.target === birthdayModal) birthdayModal.hidden = true; });

  function openRewardShowcase(present) {
    const name = currentUserObj.activeName;
    const copy = getRoleCopy(currentUserObj);
    rewardEmoji.textContent = present.icon;
    rewardTag.textContent = "PRESENT UNLOCKED";
    rewardTitle.textContent = present.name;

    if (present.effectType === "crown") {
      rewardContent.innerHTML = `<p>Pingu is now wearing a <strong>Royal Golden Crown</strong>! 👑</p><p style="margin-top:8px;color:#86efac;font-weight:700;">Upgrade active: +$15 extra per tap!</p>`;
    } else if (present.effectType === "cashRain") {
      setWeather("money");
      rewardContent.innerHTML = `<p>You unlocked the <strong>Make It Rain Machine</strong>! Gold bars, coins, and cash are now falling from the sky!</p><p style="margin-top:8px;color:#86efac;font-weight:700;">Passive income active: +$12 every second!</p>`;
    } else if (present.effectType === "voucher") {
      const code = `${name.toUpperCase().replace(/\s+/g, "")}-XMAS-2026`;
      rewardContent.innerHTML = `
        <p>Screenshot this ticket and show it to nawr anytime!</p>
        <div class="voucher-ticket">
          <div class="voucher-title">☕ 1x Free Drink or Snack On Me!</div>
          <p style="font-size:0.86rem;color:#cbd5e1;">${copy.voucherLine}</p>
          <p class="small-disclaimer">*(Small note: can claim once nawr gets a job! 😂)*</p>
          <span class="voucher-code">${code}</span>
        </div>
      `;
    } else if (present.effectType === "dancers") {
      rewardContent.innerHTML = `<p>Two mini baby penguins have joined Pingu on the snow to cheer for you! 🐧🐧✨</p><p style="margin-top:8px;color:#86efac;font-weight:700;">Super boost active: +$25/tap &amp; +$15/sec!</p>`;
    } else if (present.effectType === "finale") {
      setWeather("magic");
      rewardTag.textContent = "GRAND FINALE UNLOCKED ✨";
      rewardContent.innerHTML = `
        <div class="vip-cert">
          <div style="font-size:0.78rem;letter-spacing:0.1em;color:#facc15;font-weight:800;">OFFICIAL VIP CERTIFICATE</div>
          <div class="vip-cert-name">🏆 ${name} 🏆</div>
          <p style="font-size:0.9rem;color:#e2e8f0;margin-bottom:10px;">${copy.xmasNote}</p>
          <p class="note-signoff">${copy.signoff}</p>
        </div>
      `;
    } else if (present.effectType === "ramadanBoost") {
      rewardContent.innerHTML = `<p>Pingu will make sure you never miss Sahur! ⏰🌙</p><p style="margin-top:8px;color:#86efac;font-weight:700;">Upgrade active: +15 extra Bazar Coins per tap!</p>`;
    } else if (present.effectType === "ramadanVoucher") {
      rewardContent.innerHTML = `
        <p>Screenshot this Bazar Ramadan ticket!</p>
        <div class="voucher-ticket">
          <div class="voucher-title">☕ 1x Air Katira / Kuih Bazar On Me!</div>
          <p style="font-size:0.86rem;color:#cbd5e1;">Valid for ${name} — Selamat Berbuka Puasa!</p>
          <p class="small-disclaimer">*(Small note: can claim once nawr gets a job! 😂)*</p>
          <span class="voucher-code">BAZAR-NAWR-2026</span>
        </div>
      `;
    } else if (present.effectType === "ramadanCard") {
      rewardTag.textContent = "RAMADAN KAREEM 🌙";
      rewardContent.innerHTML = `
        <div class="vip-cert">
          <div class="vip-cert-name">🌙 Selamat Berpuasa, ${name}! 🌙</div>
          <p style="font-size:0.9rem;color:#e2e8f0;margin-bottom:10px;">${copy.ramadanNote}</p>
          <p class="note-signoff">${copy.signoff}</p>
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
  shopModal.addEventListener("click", (e) => { if (e.target === shopModal) shopModal.hidden = true; });
  closeRewardBtn.addEventListener("click", () => (rewardModal.hidden = true));
  rewardActionBtn.addEventListener("click", () => (rewardModal.hidden = true));
  rewardModal.addEventListener("click", (e) => { if (e.target === rewardModal) rewardModal.hidden = true; });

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
