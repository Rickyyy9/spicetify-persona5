/* ==========================================================================
   Persona 5 — Spicetify theme script
   Original implementation inspired in spirit by mfayaadh/spicetify-persona.
   No code or assets from that project are copied; see README.md.

   Features:
   - P5 palette fallback (works even if the Spicetify colour scheme fails)
   - Profile menu > Persona 5: wallpapers, Background off, transition,
     angular frame, album colours, Comfort mode, What's new
   - Top-bar Phantom Calendar (date, weekday, time of day, moon phase)
   - Clicking the calendar cycles the original SVG wallpapers
   - Ransom-note shelf titles: one boxed, inverted letter per word
   - White guide-line slash on view changes, wallpaper switches and banners
   - Artist nameplate + typewriter title in the player bar
   - "TAKE YOUR HEART / NOW PLAYING" calling-card banner on song change
   - Click sparks, ransom-letter cascade, card hover glint, calendar tick
   - Secret "TIME TO STEAL" cut-in when typing p5 (outside text fields)
   - Full-moon-at-midnight easter egg, reduced-motion support
   ========================================================================== */

(function persona5(paletteApplied = false) {
  if (window.__persona5ThemeLoaded) return;

  /* ---------- Palette fallback (keep in sync with color.ini [phantom]) ----------
     Base crimson E52823 is sampled from the 2016 Persona 5 Style Guide.
     button-active (FF2B3A) doubles as --p5-accent-text on dark surfaces. */
  const PALETTE = {
    text: "F5EFE2",
    subtext: "B9AEB0",
    main: "0B0A0C",
    "main-elevated": "151216",
    highlight: "241C21",
    "highlight-elevated": "32242B",
    sidebar: "080708",
    player: "0E0C0F",
    card: "171318",
    shadow: "000000",
    "selected-row": "38141B",
    button: "E52823",
    "button-secondary": "A81A18",
    "button-active": "FF2B3A",
    "button-disabled": "4A3A3E",
    "tab-active": "2A1116",
    notification: "E52823",
    "notification-error": "FF5A66",
    misc: "8A7D82",
    "nav-active": "E52823",
    "nav-active-text": "F5EFE2",
    "play-button": "E52823",
    "playback-bar": "E52823",
  };

  const root = document.documentElement;

  function hexToRgb(hex) {
    const clean = String(hex).replace(/^#/, "");
    if (!/^[\da-f]{6}$/i.test(clean)) return [229, 40, 35];
    return [0, 2, 4].map((i) => parseInt(clean.slice(i, i + 2), 16));
  }

  function rgbToHex(rgb) {
    return rgb.map((c) => Math.max(0, Math.min(255, Math.round(c))).toString(16).padStart(2, "0")).join("").toUpperCase();
  }

  function rgbString(rgb) {
    return rgb.map((c) => Math.max(0, Math.min(255, Math.round(c)))).join(", ");
  }

  function setSpiceColor(role, rgb) {
    if (!root) return;
    root.style.setProperty(`--spice-${role}`, `#${rgbToHex(rgb)}`, "important");
    root.style.setProperty(`--spice-rgb-${role}`, rgbString(rgb), "important");
  }

  if (root && !paletteApplied) {
    for (const [role, hex] of Object.entries(PALETTE)) setSpiceColor(role, hexToRgb(hex));
    paletteApplied = true;
  }

  const ready =
    window.Spicetify &&
    Spicetify.Platform &&
    Spicetify.Player &&
    typeof Spicetify.Player.addEventListener === "function" &&
    document.querySelector(".Root__main-view");

  if (!ready) {
    setTimeout(() => persona5(paletteApplied), 300);
    return;
  }

  window.__persona5ThemeLoaded = true;

  /* ---------- Small helpers ---------- */
  const body = document.body;
  const VERSION = "1.3.0";
  const LS = {
    wallpaper: "persona5:wallpaper",
    bg: "persona5:bg",
    transition: "persona5:transition",
    angular: "persona5:angular",
    album: "persona5:album-colors",
    comfort: "persona5:comfort",
    seen: "persona5:seen-version",
    moon: "persona5:moon-seen",
  };
  const MOTION_QUERY = "(prefers-reduced-motion: reduce)";

  function readLocal(key) {
    try { return localStorage.getItem(key); } catch (_) { return null; }
  }

  function writeLocal(key, value) {
    try { localStorage.setItem(key, value); } catch (_) {}
  }

  function notify(message) {
    try {
      if (typeof Spicetify.showNotification === "function") Spicetify.showNotification(message);
    } catch (_) {}
  }

  function restartAnimation(el, className) {
    if (!el) return;
    el.classList.remove(className);
    void el.offsetWidth;
    el.classList.add(className);
  }

  /* ---------- Copy (follows Spotify's UI language: Indonesian or English) ---------- */
  const LANG = /^id\b/i.test((typeof navigator !== "undefined" && navigator.language) || "") ? "id" : "en";
  const TEXT = {
    en: {
      released: "Released",
      calTitle: (part, phase) => `Click to change wallpaper · ${phase} · ${part}`,
      calAria: (date, month, weekday, part, phase) => `Date ${date} ${month}, ${weekday}, ${part}, moon phase ${phase}. Click to change wallpaper.`,
      changelog: [
        "Filter chips are square again: sub-chips such as Following no longer tuck under their parent chip, the inner rounded pill layer stays transparent, and selected chips are detected from ARIA state or selected classes.",
        "New gimmicks: click sparks burst into a star and slash, cover cards flash a crimson glint on hover, ransom-note letters pop in one by one, and the calendar time ticks on every minute.",
        "Secret heist cut-in: type p5 anywhere outside a text field to slam a TIME TO STEAL / TAKE YOUR HEART band across the screen (play/pause also fires the guide-line slash).",
        "Player controls fixed for real Spotify: the play/pause tile is square again without the white inner circle, previous/next stay paper, shuffle/repeat remain readable with a red tick when on, and secondary buttons use square hover tiles.",
        "Official Style Guide crimson (#E52823) across the palette, cards, wallpapers, and cursor. Small accent text now uses a brighter hover red (#FF2B3A) and crimson blocks use black text to clear WCAG AA.",
        "Ransom-note titles: short shelf and page headings get one boxed, inverted letter per word plus cut-paper tilts. Long titles stay clean, and screen readers hear the original text.",
        "A white guide-line slash now sweeps across view changes, wallpaper switches, and calling-card banners.",
        "Comfort mode in the Persona 5 menu: stops the slash, banner, typewriter, click sparks, card glint, and tilted decorations, and brightens secondary text.",
        "Phantom Calendar in the top bar: date, weekday, time of day, and moon phase. Click the calendar to cycle wallpapers.",
        "Three original offline SVG wallpapers: Shibuya Scramble, Velvet Blue, and Calling Card.",
        "Profile menu > Persona 5: wallpapers, Background off, Calling card transition, Angular frame, Album colors, Comfort mode, and What's new.",
        "TAKE YOUR HEART banner on song changes, typewriter title, and the FULL MOON midnight easter egg.",
        "Respects prefers-reduced-motion (including live changes): banner, slash, typewriter, click sparks, the secret cut-in, and large animations switch off.",
      ],
    },
    id: {
      released: "Rilis",
      calTitle: (part, phase) => `Klik untuk ganti wallpaper · ${phase} · ${part}`,
      calAria: (date, month, weekday, part, phase) => `Tanggal ${date} ${month}, hari ${weekday}, ${part}, fase bulan ${phase}. Klik untuk mengganti wallpaper.`,
      changelog: [
        "Chip filter kembali kotak: sub-chip seperti Following tidak lagi terselip di bawah chip induknya, lapisan pill bulat di dalam tombol tetap transparan, dan chip terpilih dikenali dari status ARIA atau kelas selected.",
        "Gimik baru: klik memicu percikan bintang dan tebasan, kartu sampul berkilat crimson saat hover, huruf judul surat tebusan muncul satu per satu, dan waktu di kalender berganti dengan sentakan kecil tiap menit.",
        "Cut-in rahasia: ketik p5 di luar kolom teks untuk menampilkan pita TIME TO STEAL / TAKE YOUR HEART melintasi layar (tombol play/pause juga memicu garis pemandu).",
        "Kontrol pemutar diperbaiki untuk Spotify asli: ubin play/pause kembali kotak tanpa lingkaran putih di dalamnya, sebelumnya/berikutnya tetap berwarna kertas, shuffle/repeat tetap terbaca dengan garis merah saat aktif, dan tombol sekunder memakai latar hover kotak.",
        "Merah panduan gaya resmi (#E52823) dipakai di palet, kartu, wallpaper, dan kursor. Teks aksen kecil kini memakai merah hover lebih terang (#FF2B3A) dan teks di blok merah menjadi hitam agar lolos WCAG AA.",
        "Judul surat tebusan: judul rak dan halaman yang pendek mendapat satu huruf terbalik dalam kotak per kata plus kemiringan potongan kertas. Judul panjang tetap polos, dan pembaca layar tetap mendengar teks aslinya.",
        "Garis pemandu putih melintas saat tampilan berganti, wallpaper diganti, dan banner calling card muncul.",
        "Mode Nyaman di menu Persona 5: menghentikan garis tebas, banner, efek ketik, percikan klik, kilau kartu, dan hiasan miring, serta mencerahkan teks sekunder.",
        "Kalender Phantom di top bar: tanggal, hari, waktu, dan fase bulan. Klik kalender untuk mengganti wallpaper.",
        "Tiga wallpaper SVG orisinal yang berfungsi offline: Shibuya Scramble, Velvet Blue, dan Calling Card.",
        "Menu profil > Persona 5: wallpaper, Background off, Calling card transition, Angular frame, Album colors, Comfort mode, dan What's new.",
        "Banner TAKE YOUR HEART tiap ganti lagu, efek ketik pada judul, dan easter egg FULL MOON saat tengah malam.",
        "Menghormati prefers-reduced-motion (termasuk perubahan langsung): banner, garis tebas, efek ketik, percikan klik, cut-in rahasia, dan animasi besar dimatikan otomatis.",
      ],
    },
  };
  const COPY = TEXT[LANG];

  const motionQuery = typeof window.matchMedia === "function" ? window.matchMedia(MOTION_QUERY) : { matches: false };
  let reduceMotion = !!motionQuery.matches;
  const WALLPAPERS = [
    { key: "shibuya", label: "Shibuya Scramble" },
    { key: "velvet", label: "Velvet Blue" },
    { key: "heist", label: "Calling Card" },
  ];

  let wall = "shibuya";
  let bgOn = true;
  let trOn = true;
  let angularOn = true;
  let albumColorsOn = false;
  let comfortOn = false;

  if (WALLPAPERS.some((w) => w.key === readLocal(LS.wallpaper))) wall = readLocal(LS.wallpaper);
  bgOn = readLocal(LS.bg) !== "off";
  trOn = readLocal(LS.transition) !== "off";
  angularOn = readLocal(LS.angular) !== "off";
  albumColorsOn = readLocal(LS.album) === "on";
  comfortOn = readLocal(LS.comfort) === "on";

  body.classList.add("p5-theme");
  body.classList.toggle("p5-angular", angularOn);
  body.classList.toggle("p5-comfort", comfortOn);

  /* ---------- Album colours ---------- */
  const ACCENT_ROLES = ["button", "button-active", "notification"];
  const accentCache = new Map();
  let accentRequest = 0;
  let requestedAccentUri = null;

  function luminance(rgb) {
    const [r, g, b] = rgb.map((value) => {
      const s = value / 255;
      return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  }

  // Album colours are used behind dark ink icons, so keep the colour bright
  // enough for a play triangle, while leaving greyscales out of the party.
  function readableAccent(hex) {
    if (typeof hex !== "string" || !/^#?[\da-f]{6}$/i.test(hex)) return null;
    const base = hexToRgb(hex);
    const max = Math.max(...base);
    const min = Math.min(...base);
    const chroma = (max - min) / 255;
    if (chroma < 0.08) return null;

    let rgb = base.slice();
    let lift = 0;
    while (luminance(rgb) < 0.26 && lift < 0.86) {
      lift += 0.04;
      rgb = base.map((c) => Math.round(c + (245 - c) * lift));
    }
    return rgb;
  }

  function hotAccent(rgb) {
    return rgb.map((c) => Math.round(c + (245 - c) * 0.2));
  }

  async function extractAccent(track) {
    const uri = track && track.uri;
    if (!uri) return null;

    try {
      if (typeof Spicetify.colorExtractor === "function") {
        const colors = await Spicetify.colorExtractor(uri);
        for (const name of ["VIBRANT", "LIGHT_VIBRANT", "PROMINENT", "DARK_VIBRANT"]) {
          const accent = readableAccent(colors && (colors[name] || colors[name.toLowerCase()]));
          if (accent) return accent;
        }
      }
    } catch (_) {}

    // Some Spotify builds only expose a track colour through GraphQL.
    try {
      const graphql = Spicetify.GraphQL;
      const definition = graphql && graphql.Definitions && graphql.Definitions.fetchExtractedColorForTrackEntity;
      if (definition && typeof graphql.Request === "function") {
        const response = await graphql.Request(definition, { uri });
        const artwork = response && response.data && response.data.trackUnion && response.data.trackUnion.albumOfTrack && response.data.trackUnion.albumOfTrack.coverArt;
        const accent = readableAccent(
          artwork && artwork.extractedColors && (
            (artwork.extractedColors.colorDark && artwork.extractedColors.colorDark.hex) ||
            (artwork.extractedColors.colorRaw && artwork.extractedColors.colorRaw.hex)
          )
        );
        if (accent) return accent;
      }
    } catch (_) {}

    return null;
  }

  async function updateAlbumAccent(track, animate = true) {
    const request = ++accentRequest;
    const uri = (track && track.uri) || null;
    requestedAccentUri = uri;
    let accent = null;

    if (albumColorsOn && track) {
      const cacheKey = track.albumUri || uri;
      if (cacheKey && accentCache.has(cacheKey)) accent = accentCache.get(cacheKey);
      if (!accent) {
        accent = await extractAccent(track);
        if (accent && cacheKey) accentCache.set(cacheKey, accent);
      }
    }

    const current = getTrack();
    if (request !== accentRequest || uri !== ((current && current.uri) || null)) return;

    root.classList.toggle("p5-anim-accent", albumColorsOn && animate);

    const base = {
      button: hexToRgb(PALETTE.button),
      "button-active": hexToRgb(PALETTE["button-active"]),
      notification: hexToRgb(PALETTE.notification),
    };
    const hot = accent ? hotAccent(accent) : null;
    for (const role of ACCENT_ROLES) {
      const value = !accent
        ? base[role]
        : role === "button-active"
          ? hot
          : accent;
      setSpiceColor(role, value);
    }
  }

  /* ---------- What's new ---------- */
  const CHANGELOG = [{
    version: VERSION,
    date: "2026-12-26",
    changes: COPY.changelog,
  }];

  function showChangelog(markSeen = false) {
    const existing = document.getElementById("p5-whats-new");
    if (existing) {
      try { if (existing.open) existing.close(); } catch (_) {}
      existing.remove();
    }

    const dialog = document.createElement("dialog");
    dialog.id = "p5-whats-new";
    dialog.setAttribute("aria-labelledby", "p5-whats-new-title");
    dialog.innerHTML =
      '<header class="p5-news-head">' +
        '<span class="p5-news-kicker">PHANTOM THIEVES // UPDATE LOG</span>' +
        '<h2 id="p5-whats-new-title"></h2>' +
      "</header>" +
      '<div class="p5-news-body">' +
        '<p class="p5-news-date"></p>' +
        '<ul class="p5-news-list"></ul>' +
      "</div>" +
      '<footer class="p5-news-foot">' +
        '<span>TAKE YOUR HEART</span>' +
        '<button type="button" class="p5-news-close">GOT IT</button>' +
      "</footer>";

    dialog.querySelector("h2").textContent = `PERSONA 5 — v${VERSION}`;
    dialog.querySelector(".p5-news-date").textContent = `${COPY.released} ${CHANGELOG[0].date}`;
    const list = dialog.querySelector(".p5-news-list");
    for (const change of CHANGELOG[0].changes) {
      const li = document.createElement("li");
      li.textContent = change;
      list.appendChild(li);
    }

    function mark() {
      if (markSeen) writeLocal(LS.seen, VERSION);
    }

    const closeButton = dialog.querySelector(".p5-news-close");
    closeButton.addEventListener("click", () => {
      mark();
      if (typeof dialog.close === "function" && dialog.open) dialog.close();
      else dialog.remove();
    });
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) {
        mark();
        if (typeof dialog.close === "function" && dialog.open) dialog.close();
        else dialog.remove();
      }
    });
    dialog.addEventListener("cancel", mark);
    dialog.addEventListener("close", () => {
      mark();
      dialog.remove();
    });

    document.body.appendChild(dialog);
    playSlash();
    if (typeof dialog.showModal === "function") {
      try { dialog.showModal(); } catch (_) { dialog.setAttribute("open", ""); }
    } else {
      dialog.setAttribute("open", "");
    }
    // Focus the close button for keyboard users without jumping past the notes.
    dialog.scrollTop = 0;
    try { closeButton.focus({ preventScroll: true }); } catch (_) { closeButton.focus(); }
    dialog.scrollTop = 0;
  }

  /* ---------- White guide-line slash (view changes, wallpaper switches, banners) ---------- */
  const slash = document.createElement("div");
  slash.id = "p5-guide-line";
  slash.setAttribute("aria-hidden", "true");
  body.appendChild(slash);
  slash.addEventListener("animationend", (event) => {
    if (event.target === slash) slash.classList.remove("p5-cut");
  });
  let lastSlashAt = 0;

  function playSlash() {
    if (reduceMotion || comfortOn || document.hidden) return;
    const now = Date.now();
    if (now - lastSlashAt < 220) return;
    lastSlashAt = now;
    restartAnimation(slash, "p5-cut");
  }

  function handleRouteChange() {
    playSlash();
    scheduleRansom(80);
  }

  /* ---------- Ransom-note headings: one boxed, inverted letter per word ---------- */
  const RANSOM_SELECTOR = ".main-shelf-title, .main-entityHeader-title, .main-entityHeader-title h1";
  const RANSOM_MAX_LENGTH = 28;
  const RANSOM_MAX_WORDS = 4;
  let ransomTimer = 0;

  function hashText(text) {
    let hash = 2166136261;
    for (let i = 0; i < text.length; i++) {
      hash ^= text.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }
    return hash >>> 0;
  }

  function ransomText(el) {
    return String(el.textContent || "").replace(/\s+/g, " ").trim();
  }

  function ransomWrapOf(el) {
    const first = el.firstElementChild;
    return first && first.classList && first.classList.contains("p5-ransom") ? first : null;
  }

  function canRansom(el) {
    if (!el || el.getAttribute("data-p5-ransom") !== null) return false;
    // Only touch plain text leaves: links, buttons and React-owned wrappers stay intact.
    if (el.children.length > 0) return false;
    const raw = ransomText(el);
    if (!raw || raw.length > RANSOM_MAX_LENGTH) return false;
    if (raw.split(" ").length > RANSOM_MAX_WORDS) return false;
    if (!/[A-Za-z0-9]{2}/.test(raw)) return false;
    if (/v?\d+\.\d+/i.test(raw)) return false;
    return true;
  }

  function ransomize(el) {
    if (!canRansom(el)) return false;
    const raw = ransomText(el);
    const words = raw.split(" ");
    const wrap = document.createElement("span");
    wrap.className = "p5-ransom";
    wrap.setAttribute("aria-hidden", "true");

    let charIndex = 0;
    words.forEach((word, wordIndex) => {
      if (wordIndex > 0) wrap.appendChild(document.createTextNode(" "));
      const wordEl = document.createElement("span");
      wordEl.className = "p5-rw";
      const chars = Array.from(word);
      const alpha = [];
      chars.forEach((ch, i) => { if (/[A-Za-z0-9]/.test(ch)) alpha.push(i); });

      const wordHash = hashText(`${word}:${wordIndex}`);
      const boxIndex = alpha.length >= 2 ? alpha[1 + (wordHash % (alpha.length - 1))] : -1;
      let serifIndex = -1;
      if (alpha.length >= 4) {
        serifIndex = alpha[1 + ((wordHash >>> 7) % (alpha.length - 2))];
        if (serifIndex === boxIndex) serifIndex = alpha[1 + (((wordHash >>> 7) + 1) % (alpha.length - 2))];
        if (serifIndex === boxIndex) serifIndex = -1;
      }

      chars.forEach((ch, i) => {
        const span = document.createElement("span");
        span.className = "p5-rl";
        span.textContent = ch;
        // Stagger the cut-out letters when a heading is first enhanced.
        span.style.setProperty("--p5-rl-i", String(Math.min(charIndex, 18)));
        charIndex++;
        if (/[A-Za-z0-9]/.test(ch)) {
          const h = hashText(`${word}:${i}:${ch}`);
          const rot = (((h % 7) - 3) * 0.85).toFixed(2);
          const y = ((((h >>> 3) % 5) - 2) * 0.018).toFixed(3);
          const scale = (0.95 + ((h >>> 6) % 5) * 0.03).toFixed(2);
          span.style.setProperty("--p5-rl-r", `${rot}deg`);
          span.style.setProperty("--p5-rl-y", `${y}em`);
          span.style.setProperty("--p5-rl-s", scale);
          if (i === boxIndex) span.classList.add("p5-rl-box");
          if (i === serifIndex) span.classList.add("p5-rl-serif");
        } else {
          span.classList.add("p5-rl-plain");
        }
        wordEl.appendChild(span);
      });
      wrap.appendChild(wordEl);
    });

    el.textContent = "";
    el.appendChild(wrap);
    el.setAttribute("data-p5-ransom", raw);
    el.setAttribute("aria-label", raw);
    return true;
  }

  function enhanceRansom(scope = document) {
    if (reduceMotion || comfortOn) return;
    const nodes = [];
    if (scope.nodeType === 1 && scope.matches && scope.matches(RANSOM_SELECTOR)) nodes.push(scope);
    if (scope.querySelectorAll) scope.querySelectorAll(RANSOM_SELECTOR).forEach((node) => nodes.push(node));
    for (const el of nodes) {
      if (el.closest("#p5-transition, [contenteditable='true']")) continue;
      if (el.querySelector(RANSOM_SELECTOR)) continue;
      // React can replace a heading's children while keeping the element and
      // our data attribute. Only treat a heading as done if its wrapper is
      // intact; otherwise clear the stale marker and treat the new text.
      if (el.getAttribute("data-p5-ransom") !== null) {
        const wrap = ransomWrapOf(el);
        if (wrap && el.getAttribute("aria-label") === ransomText(wrap)) continue;
        el.removeAttribute("data-p5-ransom");
        el.removeAttribute("aria-label");
      }
      ransomize(el);
    }
  }

  function restoreRansom(scope = document) {
    scope.querySelectorAll("[data-p5-ransom]").forEach((el) => {
      const raw = el.getAttribute("data-p5-ransom");
      const wrap = ransomWrapOf(el);
      // Never overwrite fresh React content with a stale stored title.
      if (raw !== null && wrap && ransomText(wrap) === raw) el.textContent = raw;
      el.removeAttribute("data-p5-ransom");
      el.removeAttribute("aria-label");
    });
  }

  function refreshRansom(scope = document) {
    if (reduceMotion || comfortOn) restoreRansom(scope);
    else enhanceRansom(scope);
  }

  function scheduleRansom(delay = 160) {
    if (ransomTimer) clearTimeout(ransomTimer);
    ransomTimer = setTimeout(() => {
      ransomTimer = 0;
      refreshRansom(document);
    }, delay);
  }

  /* ---------- Comfort mode: calmer motion, stronger secondary text ---------- */
  function setComfort(enabled, showNote) {
    comfortOn = !!enabled;
    body.classList.toggle("p5-comfort", comfortOn);
    writeLocal(LS.comfort, comfortOn ? "on" : "off");
    if (menuItems.comfort) menuItems.comfort.setState(comfortOn);
    if (comfortOn) {
      banner.classList.remove("p5-show");
      slash.classList.remove("p5-cut");
      calendar.classList.remove("p5-tick");
      steal.classList.remove("p5-show");
      nameplateText.classList.remove("p5-pop");
      const typingTarget = getTypingTarget();
      if (typingTarget) typingTarget.classList.remove("p5-typing");
    }
    refreshRansom();
    if (showNote) notify(`Comfort mode ${comfortOn ? "ON" : "OFF"}`);
  }

  /* ---------- Wallpapers & Persona 5 profile menu ---------- */
  const menuItems = {};

  function refreshMenu() {
    for (const w of WALLPAPERS) {
      if (menuItems[w.key]) menuItems[w.key].setState(bgOn && w.key === wall);
    }
    if (menuItems.off) menuItems.off.setState(!bgOn);
  }

  function setWallpaper(key, showNote, enabled = true) {
    if (!WALLPAPERS.some((w) => w.key === key)) key = "shibuya";
    for (const w of WALLPAPERS) body.classList.remove(`p5-wall-${w.key}`);
    body.classList.add(`p5-wall-${key}`);
    body.classList.toggle("p5-bg", enabled);
    wall = key;
    bgOn = enabled;
    writeLocal(LS.wallpaper, wall);
    writeLocal(LS.bg, bgOn ? "on" : "off");
    refreshMenu();
    if (showNote) {
      playSlash();
      const label = WALLPAPERS.find((w) => w.key === key).label;
      notify(enabled ? `Background — ${label}` : "Background OFF");
    }
  }

  function setBackgroundOff() {
    body.classList.remove("p5-bg");
    bgOn = false;
    writeLocal(LS.bg, "off");
    refreshMenu();
    notify("Background OFF");
  }

  function currentWallpaper() {
    const found = WALLPAPERS.find((w) => body.classList.contains(`p5-wall-${w.key}`));
    return found ? found.key : wall;
  }

  function cycleWallpaper() {
    const current = currentWallpaper();
    if (!body.classList.contains("p5-bg")) {
      setWallpaper(current, true, true);
      return;
    }
    const index = WALLPAPERS.findIndex((w) => w.key === current);
    setWallpaper(WALLPAPERS[(index + 1) % WALLPAPERS.length].key, true, true);
  }

  function setupMenu() {
    if (!Spicetify.Menu || !Spicetify.Menu.Item || !Spicetify.Menu.SubMenu) return;
    try {
      const items = [];

      for (const { key, label } of WALLPAPERS) {
        menuItems[key] = new Spicetify.Menu.Item(label, false, () => setWallpaper(key, true, true));
        items.push(menuItems[key]);
      }

      menuItems.off = new Spicetify.Menu.Item("Background off", false, setBackgroundOff);

      menuItems.transition = new Spicetify.Menu.Item("Calling card transition", trOn, () => {
        trOn = !trOn;
        writeLocal(LS.transition, trOn ? "on" : "off");
        menuItems.transition.setState(trOn);
        notify(`Calling card transition ${trOn ? "ON" : "OFF"}`);
      });

      menuItems.angular = new Spicetify.Menu.Item("Angular frame", angularOn, () => {
        angularOn = !angularOn;
        body.classList.toggle("p5-angular", angularOn);
        writeLocal(LS.angular, angularOn ? "on" : "off");
        menuItems.angular.setState(angularOn);
        notify(`Angular frame ${angularOn ? "ON" : "OFF"}`);
      });

      menuItems.album = new Spicetify.Menu.Item("Album colors", albumColorsOn, () => {
        albumColorsOn = !albumColorsOn;
        writeLocal(LS.album, albumColorsOn ? "on" : "off");
        menuItems.album.setState(albumColorsOn);
        updateAlbumAccent(getTrack(), true);
        notify(`Album colors ${albumColorsOn ? "ON" : "OFF"}`);
      });

      menuItems.comfort = new Spicetify.Menu.Item("Comfort mode", comfortOn, () => {
        setComfort(!comfortOn, true);
      });

      menuItems.news = new Spicetify.Menu.Item("What's new", false, () => showChangelog(false));

      items.push(menuItems.off, menuItems.transition, menuItems.angular, menuItems.album, menuItems.comfort, menuItems.news);
      new Spicetify.Menu.SubMenu("Persona 5", items).register();
      refreshMenu();
    } catch (error) {
      console.warn("[Persona 5] Could not register the profile menu:", error);
    }
  }

  /* ---------- Phantom calendar ---------- */
  const DAYS = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
  const MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
  const MOON_PHASES = [
    { name: "NEW MOON", glyph: "○" },
    { name: "WAXING CRESCENT", glyph: "☽" },
    { name: "FIRST QUARTER", glyph: "◐" },
    { name: "WAXING GIBBOUS", glyph: "◕" },
    { name: "FULL MOON", glyph: "●" },
    { name: "WANING GIBBOUS", glyph: "◔" },
    { name: "LAST QUARTER", glyph: "◑" },
    { name: "WANING CRESCENT", glyph: "☾" },
  ];

  function timeOfDay(hour) {
    if (hour < 5) return "LATE NIGHT";
    if (hour < 8) return "EARLY MORNING";
    if (hour < 11) return "MORNING";
    if (hour < 15) return "AFTERNOON";
    if (hour < 18) return "AFTER SCHOOL";
    if (hour < 22) return "EVENING";
    return "LATE NIGHT";
  }

  function moonPhase(date) {
    const synodic = 29.530588853;
    const reference = Date.UTC(2000, 0, 6, 18, 14); // a known new moon
    const age = (((date.getTime() - reference) / 86400000) % synodic + synodic) % synodic;
    const index = Math.floor((age / synodic) * 8 + 0.5) % 8;
    return { age, index, name: MOON_PHASES[index].name, glyph: MOON_PHASES[index].glyph };
  }

  const calendar = document.createElement("button");
  calendar.type = "button";
  calendar.id = "p5-calendar";
  calendar.className = "p5-calendar";
  calendar.innerHTML =
    '<span class="p5-cal-date"><b></b><small></small></span>' +
    '<span class="p5-cal-main">' +
      '<span class="p5-cal-weekday"></span>' +
      '<span class="p5-cal-time"></span>' +
    "</span>" +
    '<span class="p5-cal-moon">' +
      '<span class="p5-moon-glyph" aria-hidden="true"></span>' +
      '<span class="p5-moon-label"></span>' +
    "</span>";
  calendar.addEventListener("click", cycleWallpaper);
  calendar.addEventListener("animationend", (event) => {
    if (event.target === calendar.querySelector(".p5-cal-time")) calendar.classList.remove("p5-tick");
  });

  function mountCalendar() {
    const right = document.querySelector(".main-globalNav-contentRight");
    if (right) {
      if (calendar.parentElement !== right) {
        calendar.classList.remove("p5-floating");
        right.prepend(calendar);
      }
    } else if (calendar.parentElement !== body) {
      calendar.classList.add("p5-floating");
      body.appendChild(calendar);
    }
  }

  let lastCalendarMinute = null;

  function updateCalendar() {
    const now = new Date();
    const phase = moonPhase(now);
    const hour = now.getHours();
    const part = timeOfDay(hour);
    const day = DAYS[now.getDay()];
    const month = MONTHS[now.getMonth()];

    // A small snap on the time label when the minute rolls over.
    const minute = now.getMinutes();
    if (lastCalendarMinute !== null && lastCalendarMinute !== minute && !reduceMotion && !comfortOn) {
      restartAnimation(calendar, "p5-tick");
    }
    lastCalendarMinute = minute;

    calendar.querySelector(".p5-cal-date b").textContent = String(now.getDate()).padStart(2, "0");
    calendar.querySelector(".p5-cal-date small").textContent = month;
    calendar.querySelector(".p5-cal-weekday").textContent = day;
    calendar.querySelector(".p5-cal-time").textContent = part;
    calendar.querySelector(".p5-moon-glyph").textContent = phase.glyph;
    calendar.querySelector(".p5-moon-label").textContent = phase.name;

    calendar.title = COPY.calTitle(part, phase.name);
    calendar.setAttribute("aria-label", COPY.calAria(now.getDate(), month, day, part, phase.name));

    // Easter egg: a full moon at midnight lets the Phantom Thieves' star shine.
    const fullMoonMidnight = phase.index === 4 && hour === 0;
    body.classList.toggle("p5-moon-midnight", fullMoonMidnight);
    if (fullMoonMidnight) {
      const nightKey = `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`;
      if (readLocal(LS.moon) !== nightKey) {
        writeLocal(LS.moon, nightKey);
        notify("FULL MOON TONIGHT — TAKE YOUR HEART");
      }
    }

    mountCalendar();
  }

  /* ---------- Current track ---------- */
  function getTrack() {
    try {
      const item = Spicetify.Player.data && Spicetify.Player.data.item;
      if (!item) return null;
      const meta = item.metadata || {};
      let image = meta.image_xlarge_url || meta.image_large_url || meta.image_url || "";
      if (!image && item.album && Array.isArray(item.album.images) && item.album.images[0]) image = item.album.images[0].url || "";
      if (typeof image === "string" && image.startsWith("spotify:image:")) image = `https://i.scdn.co/image/${image.slice(14)}`;

      let artist = meta.artist_name || meta.album_artist_name || "";
      if (!artist && Array.isArray(item.artists)) artist = item.artists.map((a) => a && a.name).filter(Boolean).join(", ");

      return {
        uri: item.uri || meta.uri || "",
        albumUri: meta.album_uri || (item.album && item.album.uri) || "",
        title: meta.title || item.name || "",
        artist,
        image,
      };
    } catch (_) {
      return null;
    }
  }

  /* ---------- Player bar: artist nameplate + typing title ---------- */
  const nameplate = document.createElement("div");
  nameplate.id = "p5-nameplate";
  nameplate.setAttribute("aria-hidden", "true");
  const nameplateText = document.createElement("span");
  nameplateText.className = "p5-np-text";
  nameplate.appendChild(nameplateText);

  function mountNameplate() {
    const bar = document.querySelector(".main-nowPlayingBar-container");
    if (bar && nameplate.parentElement !== bar) bar.appendChild(nameplate);
  }

  function getTypingTarget() {
    // Current Spotify builds expose .main-nowPlayingWidget-trackInfo directly;
    // older snapshots wrapped it in .main-nowPlayingWidget-nowPlaying.
    const info = document.querySelector(".main-nowPlayingWidget-trackInfo");
    if (info) return info;
    const scope = document.querySelector(".main-nowPlayingWidget-nowPlaying");
    if (!scope) return null;
    return scope.querySelector(":scope > div:nth-child(2)");
  }

  function updateDialog(animate) {
    mountNameplate();
    const track = getTrack();
    if (!track) {
      nameplate.style.display = "none";
      return;
    }
    nameplate.style.display = track.artist ? "" : "none";
    nameplateText.textContent = track.artist || "UNKNOWN ARTIST";

    if (animate && !reduceMotion && !comfortOn) {
      restartAnimation(nameplateText, "p5-pop");
      restartAnimation(getTypingTarget(), "p5-typing");
    }
  }

  /* ---------- Song-change calling-card banner ---------- */
  const banner = document.createElement("div");
  banner.id = "p5-transition";
  banner.setAttribute("role", "status");
  banner.setAttribute("aria-live", "polite");
  banner.innerHTML =
    '<div class="p5-tr-kicker">TAKE YOUR HEART</div>' +
    '<div class="p5-tr-main">' +
      '<span class="p5-tr-label">NOW PLAYING</span>' +
      '<strong class="p5-tr-title"></strong>' +
      '<span class="p5-tr-artist"></span>' +
    "</div>";
  body.appendChild(banner);

  const bannerTitle = banner.querySelector(".p5-tr-title");
  const bannerArtist = banner.querySelector(".p5-tr-artist");
  banner.addEventListener("animationend", (event) => {
    if (event.target === banner) banner.classList.remove("p5-show");
  });

  function showBanner(track) {
    if (!trOn || reduceMotion || comfortOn || document.hidden || !track) return;
    bannerTitle.textContent = track.title || "UNKNOWN TRACK";
    bannerArtist.textContent = track.artist || "";
    restartAnimation(banner, "p5-show");
    playSlash();
  }

  /* ---------- Full-moon easter egg overlay ---------- */
  const easter = document.createElement("div");
  easter.id = "p5-easter";
  easter.setAttribute("aria-hidden", "true");
  easter.innerHTML =
    '<div class="p5-easter-star">' +
      '<svg viewBox="0 0 200 200" focusable="false">' +
        '<polygon points="100,4 124,68 190,48 138,100 190,152 124,132 100,196 76,132 10,152 62,100 10,48 76,68"></polygon>' +
        '<circle cx="100" cy="100" r="16"></circle>' +
      "</svg>" +
    "</div>" +
    '<div class="p5-easter-word">FULL MOON</div>';
  body.appendChild(easter);

  /* ---------- Click sparks: a tiny star + slash where the pointer lands ---------- */
  let lastSparkAt = 0;

  function spawnSpark(x, y) {
    if (reduceMotion || comfortOn || document.hidden) return;
    const now = Date.now();
    if (now - lastSparkAt < 78) return;
    lastSparkAt = now;
    const spark = document.createElement("span");
    spark.className = "p5-spark";
    spark.setAttribute("aria-hidden", "true");
    spark.style.left = `${Math.round(x)}px`;
    spark.style.top = `${Math.round(y)}px`;
    spark.addEventListener("animationend", (event) => {
      if (event.target === spark) spark.remove();
    });
    body.appendChild(spark);
    setTimeout(() => spark.remove(), 700);
  }

  document.addEventListener("pointerdown", (event) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    spawnSpark(event.clientX, event.clientY);
  }, { capture: true, passive: true });

  /* ---------- Secret "TIME TO STEAL" cut-in (type p5 outside text fields) ---------- */
  const steal = document.createElement("div");
  steal.id = "p5-steal";
  steal.setAttribute("aria-hidden", "true");
  steal.innerHTML =
    '<div class="p5-steal-band">' +
      '<span class="p5-steal-kicker">TIME TO STEAL</span>' +
      '<strong class="p5-steal-word">TAKE YOUR HEART</strong>' +
    "</div>";
  body.appendChild(steal);

  let stealTimer = 0;
  let keyBuffer = "";

  function triggerSteal() {
    if (reduceMotion || comfortOn || document.hidden) return false;
    restartAnimation(steal, "p5-show");
    playSlash();
    clearTimeout(stealTimer);
    stealTimer = setTimeout(() => steal.classList.remove("p5-show"), 2300);
    return true;
  }

  window.addEventListener("keydown", (event) => {
    if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey) return;
    const target = event.target;
    if (target && (target.isContentEditable || /^(input|textarea|select)$/i.test(target.tagName || ""))) {
      keyBuffer = "";
      return;
    }
    if (typeof event.key !== "string" || event.key.length !== 1) return;
    keyBuffer = (keyBuffer + event.key.toLowerCase()).slice(-8);
    if (keyBuffer.endsWith("p5")) {
      keyBuffer = "";
      triggerSteal();
    }
  });

  /* ---------- Play/pause also fires the guide-line slash ---------- */
  const PLAY_TOGGLE_SELECTOR = [
    '[data-testid="control-button-playpause"]',
    '[data-testid="play-button"]',
    ".main-playButton-PlayButton button",
    "button.main-playButton-PlayButton",
    ".main-playPauseButton-button",
  ].join(", ");

  document.addEventListener("click", (event) => {
    const target = event.target instanceof Element ? event.target.closest(PLAY_TOGGLE_SELECTOR) : null;
    if (target) playSlash();
  }, true);

  /* ---------- Wiring ---------- */
  setupMenu();
  setWallpaper(wall, false, bgOn);
  refreshRansom(document);

  updateCalendar();
  setInterval(updateCalendar, 30000);
  setInterval(mountCalendar, 3000);

  // Spotify re-renders shelves and headers as views change: re-run the
  // ransom treatment only on the main view so player-bar ticks stay cheap.
  const mainView = document.querySelector(".Root__main-view") || body;
  const ransomObserver = new MutationObserver((mutations) => {
    if (mutations.some((mutation) => mutation.type === "characterData" || mutation.addedNodes.length > 0)) {
      scheduleRansom();
    }
  });
  ransomObserver.observe(mainView, { childList: true, subtree: true, characterData: true });

  // White guide-line on navigation (Spicetify's History API, plus browser fallbacks).
  try {
    const historyApi = Spicetify.Platform && Spicetify.Platform.History;
    if (historyApi && typeof historyApi.listen === "function") historyApi.listen(() => handleRouteChange());
  } catch (_) {}
  window.addEventListener("hashchange", handleRouteChange);
  window.addEventListener("popstate", handleRouteChange);

  // Follow live OS reduced-motion changes instead of reading the flag once.
  const onMotionPreferenceChange = (event) => {
    reduceMotion = !!event.matches;
    if (reduceMotion) {
      banner.classList.remove("p5-show");
      slash.classList.remove("p5-cut");
      calendar.classList.remove("p5-tick");
      steal.classList.remove("p5-show");
      nameplateText.classList.remove("p5-pop");
      const typingTarget = getTypingTarget();
      if (typingTarget) typingTarget.classList.remove("p5-typing");
    }
    refreshRansom();
  };
  if (typeof motionQuery.addEventListener === "function") motionQuery.addEventListener("change", onMotionPreferenceChange);
  else if (typeof motionQuery.addListener === "function") motionQuery.addListener(onMotionPreferenceChange);

  let lastUri = null;
  let songChangePending = false;

  function applySongChange(track, animate) {
    if (!track) return false;
    if (track.uri === lastUri) return false;
    lastUri = track.uri;
    updateDialog(animate);
    if (Date.now() - startedAt > 4000) showBanner(track);
    return true;
  }

  const startedAt = Date.now();
  const initial = getTrack();
  lastUri = (initial && initial.uri) || null;
  updateDialog(false);
  if (albumColorsOn && initial) updateAlbumAccent(initial, false);

  Spicetify.Player.addEventListener("songchange", () => {
    accentRequest++;
    const track = getTrack();
    if (albumColorsOn) updateAlbumAccent(track, true);

    // Player.data is normally updated before "songchange" fires, so the
    // banner and typing can start right away.
    if (applySongChange(track, true)) return;

    // If the metadata lags behind the event (or matches the previous URI
    // briefly), retry once. The polling fallback below pauses meanwhile so
    // it cannot consume the change before the banner gets its cue.
    songChangePending = true;
    setTimeout(() => {
      songChangePending = false;
      const next = getTrack();
      if (albumColorsOn) updateAlbumAccent(next, true);
      applySongChange(next, true);
    }, 160);
  });

  // React may re-render the player bar or top bar at any time, so keep our
  // injected pieces attached and fill in metadata once it becomes available.
  setInterval(() => {
    mountCalendar();
    mountNameplate();

    const track = getTrack();
    const uri = (track && track.uri) || null;
    if (albumColorsOn && uri && uri !== requestedAccentUri) updateAlbumAccent(track, false);

    if (!songChangePending && track && (uri !== lastUri || !nameplateText.textContent)) {
      lastUri = uri;
      updateDialog(false);
    }
  }, 1000);

  // First run (or a new version): show the release notes once, shortly after
  // the UI has settled.
  setTimeout(() => {
    if (readLocal(LS.seen) !== VERSION && !document.getElementById("p5-whats-new")) showChangelog(true);
  }, 2200);
})(false);
