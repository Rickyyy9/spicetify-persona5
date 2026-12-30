/* ==========================================================================
   Persona 5 Royal — Spicetify theme script
   Original implementation inspired in spirit by mfayaadh/spicetify-persona.
   No code or assets from that project are copied; see README.md.

   Features:
   - P5 palette fallback (works even if the Spicetify colour scheme fails)
   - Profile menu > Persona 5 Royal: wallpapers, Background off, Baton Pass,
     angular frame, album colours, Comfort mode, What's new
   - Top-bar Phantom Calendar (date, weekday, time of day, moon phase)
   - Clicking the calendar cycles the original SVG wallpapers
   - Cut-paper shelf titles: one strip per word, one accent strip
   - Playlist entrance, Baton Pass and paired Now Playing credits
   - Calendar changes on the day or time period, not each minute
   - Secret "TIME TO STEAL" cut-in when typing p5 (outside text fields)
   - Calendar-local full moon detail, reduced-motion support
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
  const VERSION = "1.4.0";
  const THEME_NAME = "Persona 5 Royal";
  const LS = {
    wallpaper: "persona5:wallpaper",
    bg: "persona5:bg",
    transition: "persona5:transition",
    angular: "persona5:angular",
    album: "persona5:album-colors",
    comfort: "persona5:comfort",
    seen: "persona5:seen-version",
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
        "Baton Pass: a paper slash runs along the player when the song changes. The dock has a layered ivory edge even at rest, and a marker lands on the playing row when visible. Toggle the animation in the profile menu.",
        "Playlist and album headers become comic panels with original calling-card art. The playlist slash clears wrapped titles, album covers stay intact, and supported Home shelves get paper captions. Comfort mode keeps the simpler layout.",
        "Showtime: two linked artists share the spotlight in Now Playing. The player keeps one byline, without a song banner or click sparks.",
        "Filter chips stay square and separate. Comfort mode and reduced motion still turn off the decorative motion and restore plain headings.",
      ],
    },
    id: {
      released: "Rilis",
      calTitle: (part, phase) => `Klik untuk ganti wallpaper · ${phase} · ${part}`,
      calAria: (date, month, weekday, part, phase) => `Tanggal ${date} ${month}, hari ${weekday}, ${part}, fase bulan ${phase}. Klik untuk mengganti wallpaper.`,
      changelog: [
        "Baton Pass: garis kertas menyapu tepi pemutar saat lagu berganti. Bingkai putih gading tetap terlihat berlapis saat pemutar diam, dan penanda pindah ke baris lagu jika terlihat. Atur animasinya lewat menu profil.",
        "Daftar putar dan album tampil seperti panel komik dengan ilustrasi kartu tantangan orisinal. Garis berada di bawah judul daftar putar meski judulnya panjang, sampul album tetap utuh, dan judul kartu di rak Beranda yang didukung tampil di atas potongan kertas. Comfort mode memakai tata letak yang lebih tenang.",
        "Showtime: dua tautan artis tampil berdampingan di Now Playing. Nama artis di pemutar tidak lagi berulang. Banner lagu dan percikan klik dihapus.",
        "Chip filter tetap kotak dan terpisah. Comfort mode dan pengurangan gerak tetap menghentikan animasi dekoratif dan mengembalikan judul polos.",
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
    date: "2026-12-27",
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
        '<h2 id="p5-whats-new-title"><span></span> <span class="p5-news-version"></span></h2>' +
      "</header>" +
      '<div class="p5-news-body">' +
        '<p class="p5-news-date"></p>' +
        '<ul class="p5-news-list"></ul>' +
      "</div>" +
      '<footer class="p5-news-foot">' +
        '<span>TAKE YOUR HEART</span>' +
        '<button type="button" class="p5-news-close">GOT IT</button>' +
      "</footer>";

    dialog.querySelector("h2 > span").textContent = THEME_NAME.toUpperCase();
    dialog.querySelector(".p5-news-version").textContent = `— v${VERSION}`;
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

  /* ---------- Playlist entrance: wait for the new heading, not just a click ---------- */
  const historyApi = Spicetify.Platform?.History;
  const headerSelector = ".Root__main-view .main-entityHeader-container";
  const playlistSelector = '[data-testid="playlist-page"]';
  let styledHeader = null;
  let styledAlbum = null;
  function routePath(location) {
    const path = location?.pathname || historyApi?.location?.pathname || window.location.pathname;
    return path.replace(/\/+$/, "");
  }

  let currentPath = routePath();
  let previousHeader = document.querySelector(headerSelector);
  let previousTitle = previousHeader?.querySelector(".main-entityHeader-title")?.textContent;
  let pendingEntrance = 0;

  function updateEntrance() {
    const header = document.querySelector(headerSelector);
    const title = header?.querySelector(".main-entityHeader-title")?.textContent;
    const page = header?.closest(playlistSelector);
    const album = header?.closest('[data-testid="album-page"]');
    const plainTitle = !!title?.trim() && (title.length > 24 || !/^[A-Za-z0-9 .&'!?-]+$/.test(title));
    const albumHeader = album ? header : null;
    if (styledAlbum !== albumHeader) styledAlbum?.classList.remove("p5-album-plain-title");
    styledAlbum = albumHeader;
    styledAlbum?.classList.toggle("p5-album-plain-title", plainTitle);

    const playlist = header && !album && (page || /\/playlist\/[^/]+$/.test(currentPath));
    if (styledHeader !== header || !playlist) {
      styledHeader?.classList.remove("p5-playlist", "p5-plain-title", "p5-arrive");
      styledHeader = playlist ? header : null;
    }
    if (!header || !title?.trim()) return;
    if (playlist) {
      header.classList.add("p5-playlist");
      header.classList.toggle("p5-plain-title", plainTitle);
    }
    const pageUri = page?.dataset.testUri;
    if (!playlist || (pageUri && pageUri !== `spotify:playlist:${currentPath.split("/").pop()}`)) {
      if (!playlist) { previousHeader = header; previousTitle = title; }
      return;
    }
    if (pendingEntrance > performance.now() && (pageUri || header !== previousHeader || title !== previousTitle)) {
      pendingEntrance = 0;
      if (canMove()) {
        restartAnimation(header, "p5-arrive");
        header.addEventListener("animationend", (event) => {
          if (event.animationName === "p5-arrival") header.classList.remove("p5-arrive");
        }, { once: true });
      }
    }
    previousHeader = header;
    previousTitle = title;
  }

  function handleRouteChange(event) {
    const path = routePath(event?.location || event);
    if (path === currentPath) return;
    currentPath = path;
    styledHeader?.classList.remove("p5-arrive");
    pendingEntrance = /(?:^|\/)playlist\/[^/]+$/.test(path) && canMove() ? performance.now() + 1600 : 0;
    updateEntrance();
    scheduleRansom(80);
  }

  /* ---------- Cut-paper headings: one strip per word ---------- */
  const RANSOM_SELECTOR = ".main-shelf-title";
  const RANSOM_MAX_LENGTH = 28;
  const RANSOM_MAX_WORDS = 4;
  let ransomTimer = 0;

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
    if (el.children.length > 0 || el.hasAttribute("aria-label") || el.hasAttribute("aria-labelledby")) return false;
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

    words.forEach((word, wordIndex) => {
      if (wordIndex > 0) wrap.appendChild(document.createTextNode(" "));
      const wordEl = document.createElement("span");
      wordEl.className = wordIndex === words.length - 1 ? "p5-rw p5-rw-red" : "p5-rw";
      wordEl.textContent = word;
      wordEl.style.setProperty("--p5-rw-i", String(wordIndex));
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
      if (el.closest("[contenteditable='true']")) continue;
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
      stopMotion();
    }
    refreshRansom();
    scheduleCredits();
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

      menuItems.transition = new Spicetify.Menu.Item("Baton Pass", trOn, () => {
        trOn = !trOn;
        writeLocal(LS.transition, trOn ? "on" : "off");
        menuItems.transition.setState(trOn);
        if (!trOn) cancelHandoff();
        notify(`Baton Pass ${trOn ? "ON" : "OFF"}`);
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
      new Spicetify.Menu.SubMenu(THEME_NAME, items).register();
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

  let lastCalendarPeriod = null;

  function updateCalendar() {
    const now = new Date();
    const phase = moonPhase(now);
    const hour = now.getHours();
    const part = timeOfDay(hour);
    const day = DAYS[now.getDay()];
    const month = MONTHS[now.getMonth()];

    const period = `${now.toDateString()} ${part}`;
    if (lastCalendarPeriod !== null && lastCalendarPeriod !== period && canMove()) {
      restartAnimation(calendar, "p5-tick");
    }
    lastCalendarPeriod = period;

    calendar.querySelector(".p5-cal-date b").textContent = String(now.getDate()).padStart(2, "0");
    calendar.querySelector(".p5-cal-date small").textContent = month;
    calendar.querySelector(".p5-cal-weekday").textContent = day;
    calendar.querySelector(".p5-cal-time").textContent = part;
    calendar.querySelector(".p5-moon-glyph").textContent = phase.glyph;
    calendar.querySelector(".p5-moon-label").textContent = phase.name;

    calendar.title = COPY.calTitle(part, phase.name);
    calendar.setAttribute("aria-label", COPY.calAria(now.getDate(), month, day, part, phase.name));

    calendar.classList.toggle("p5-moon-midnight", phase.index === 4 && hour === 0);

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

      return {
        uri: item.uri || meta.uri || "",
        albumUri: meta.album_uri || (item.album && item.album.uri) || "",
        image,
      };
    } catch (_) {
      return null;
    }
  }

  /* ---------- Baton Pass: do not confuse selection with playback ---------- */
  const rowSelector = ".main-trackList-trackListRow";
  const playingSelector = `${rowSelector}:has(.main-trackList-rowMarker img[src*="equaliser-"], .main-trackList-playingIcon)`;
  const dockSelector = ".main-nowPlayingBar-container";
  let lastRow = null;
  let handoffTimer = 0;
  let handoffAnimation = null;
  let handoffTarget = null;
  let dockPassTarget = null;
  let dockPassTimer = 0;

  function canMove() {
    return !comfortOn && !reduceMotion && !document.hidden;
  }

  function visibleRow(row) {
    if (!row?.isConnected || !row.getClientRects().length) return false;
    const rect = row.getBoundingClientRect();
    const view = row.closest(".Root__main-view")?.getBoundingClientRect();
    return rect.height > 0 && rect.width > 0 && rect.top >= (view?.top ?? 0) &&
      rect.bottom <= (view?.bottom ?? window.innerHeight) && rect.bottom <= window.innerHeight &&
      getComputedStyle(row).visibility === "visible";
  }

  function playingRow(uri) {
    // A client may expose the exact track URI on the row instead of an equaliser.
    const matches = [...document.querySelectorAll(`${rowSelector}[data-uri]`)].filter(row => row.dataset.uri === uri);
    const rows = document.querySelectorAll(playingSelector);
    if (matches.length === 1) return matches[0];
    if (rows.length !== 1 || rows[0].dataset.uri || matches.length) return null;
    return rows[0];
  }

  function clearRowPass() {
    clearTimeout(handoffTimer);
    handoffAnimation?.cancel();
    handoffAnimation = null;
    handoffTarget?.classList.remove("p5-handoff");
    handoffTarget = null;
  }

  function clearDockPass() {
    clearTimeout(dockPassTimer);
    dockPassTarget?.classList.remove("p5-dock-pass");
    dockPassTarget = null;
  }

  function cancelHandoff() {
    clearRowPass();
    clearDockPass();
  }

  function stopMotion() {
    cancelHandoff();
    pendingEntrance = 0;
    document.querySelector(".p5-arrive")?.classList.remove("p5-arrive");
    calendar.classList.remove("p5-tick");
    steal.classList.remove("p5-show");
  }

  function passBaton(uri) {
    cancelHandoff();
    const from = lastRow;
    if (!trOn || !canMove()) return;
    const dock = document.querySelector(dockSelector) || document.querySelector(".Root__now-playing-bar");
    if (dock) {
      dockPassTarget = dock;
      restartAnimation(dock, "p5-dock-pass");
      dockPassTimer = setTimeout(clearDockPass, 440);
    }
    // Spotify sometimes commits the new row a frame after the player event.
    const started = performance.now();
    const settle = () => {
      if (!trOn || !canMove() || getTrack()?.uri !== uri) return;
      const to = playingRow(uri);
      if (to === from && to && !to.dataset.uri && performance.now() - started < 150) {
        handoffTimer = setTimeout(settle, 36);
        return;
      }
      lastRow = to;
      const target = visibleRow(to) && (from !== to || to.dataset.uri === uri) ? to : document.querySelector(dockSelector);
      if (!target) return;
      handoffTarget = target;
      target.classList.add("p5-handoff");
      if (target === to && visibleRow(from) && from.closest(".main-trackList-trackList") === to.closest(".main-trackList-trackList")) {
        const delta = from.getBoundingClientRect().top - to.getBoundingClientRect().top;
        if (delta && Math.abs(delta) < 440) {
          handoffAnimation = target.animate([
            { transform: `translateY(${delta}px) scaleY(.55)`, opacity: 0.4 },
            { transform: "translateY(0) scaleY(1)", opacity: 1 },
          ], { pseudoElement: "::before", duration: 260, easing: "cubic-bezier(.18,.9,.22,1)" });
        }
      }
      handoffTimer = setTimeout(clearRowPass, 320);
    };
    handoffTimer = setTimeout(settle, 40);
  }

  /* ---------- Showtime: measure the actual credit links, never split names ---------- */
  const creditSelector = ".Root__right-sidebar :is(.main-nowPlayingView-artistName, .main-nowPlayingView-contextItemInfo .main-trackInfo-artists, [data-testid='now-playing-artist'])";
  const creditResize = new ResizeObserver(() => scheduleCredits());
  let creditFrame = 0;
  let creditBox = null;
  let creditKey = "";
  const measure = document.createElement("canvas").getContext("2d");

  function scheduleCredits() {
    if (!creditFrame) creditFrame = requestAnimationFrame(updateCredits);
  }

  function updateCredits() {
    creditFrame = 0;
    const box = document.querySelector(creditSelector);
    if (box !== creditBox) {
      creditBox?.classList.remove("p5-showtime");
      creditResize.disconnect();
      creditBox = box;
      creditKey = "";
      if (box) creditResize.observe(box);
    }
    if (!box) return;
    const links = [...box.querySelectorAll("a")];
    const width = box.clientWidth;
    const key = `${width}:${comfortOn}:${box.textContent}:${links.map(a => a.getAttribute("href")).join("|")}:${box.querySelector("button, img, svg")?.tagName}`;
    if (key === creditKey) return;
    creditKey = key;
    const pair = links.length === 2 && links.every(a => /(?:^|\/)artist\/[^/]+/.test(a.getAttribute("href")) && a.textContent.trim()) &&
      links[0].href !== links[1].href && !box.querySelector("button, img, svg") &&
      box.textContent.trim() === links.map(a => a.textContent.trim()).join(", ");
    if (measure) measure.font = `800 15px ${getComputedStyle(box).getPropertyValue("--p5-font-condensed")}`;
    const fits = pair && measure && !comfortOn && width >= 180 && links.every(a => {
      const name = a.textContent.trim().toUpperCase();
      return measure.measureText(name).width + name.length * 0.6 + 32 <= width / 2;
    });
    box.classList.toggle("p5-showtime", !!fits);
  }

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
  let lastKeyAt = 0;

  function triggerSteal() {
    if (reduceMotion || comfortOn || document.hidden) return false;
    restartAnimation(steal, "p5-show");
    clearTimeout(stealTimer);
    stealTimer = setTimeout(() => steal.classList.remove("p5-show"), 2300);
    return true;
  }

  window.addEventListener("keydown", (event) => {
    if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey || event.repeat || event.isComposing || performance.now() - lastKeyAt > 800) keyBuffer = "";
    if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey || event.repeat || event.isComposing) return;
    lastKeyAt = performance.now();
    const target = event.target;
    if (target && (target.isContentEditable || /^(input|textarea|select)$/i.test(target.tagName || ""))) {
      keyBuffer = "";
      return;
    }
    if (typeof event.key !== "string" || event.key.length !== 1) { keyBuffer = ""; return; }
    keyBuffer = (keyBuffer + event.key.toLowerCase()).slice(-8);
    if (keyBuffer.endsWith("p5")) {
      keyBuffer = "";
      triggerSteal();
    }
  });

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
    if (mutations.some((mutation) => mutation.type === "characterData" || mutation.type === "attributes" || mutation.addedNodes.length > 0)) {
      scheduleRansom();
      updateEntrance();
    }
  });
  ransomObserver.observe(mainView, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ["data-test-uri"] });
  updateEntrance();

  // Watch credit changes and remounts without rewriting native links.
  const creditObserver = new MutationObserver(scheduleCredits);
  let rightPanel;
  function watchCredits() {
    const panel = document.querySelector(".Root__right-sidebar");
    if (panel === rightPanel) return;
    rightPanel = panel;
    creditObserver.disconnect();
    if (panel) creditObserver.observe(panel, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ["href"] });
    scheduleCredits();
  }
  watchCredits();
  scheduleCredits();
  document.fonts?.ready.then(() => { creditKey = ""; scheduleCredits(); });
  document.addEventListener("visibilitychange", () => { if (document.hidden) stopMotion(); });

  try {
    if (historyApi && typeof historyApi.listen === "function") historyApi.listen(handleRouteChange);
  } catch (_) {}
  window.addEventListener("hashchange", handleRouteChange);
  window.addEventListener("popstate", handleRouteChange);

  // Follow live OS reduced-motion changes instead of reading the flag once.
  const onMotionPreferenceChange = (event) => {
    reduceMotion = !!event.matches;
    if (reduceMotion) {
      stopMotion();
    }
    refreshRansom();
  };
  if (typeof motionQuery.addEventListener === "function") motionQuery.addEventListener("change", onMotionPreferenceChange);
  else if (typeof motionQuery.addListener === "function") motionQuery.addListener(onMotionPreferenceChange);

  let lastUri = getTrack()?.uri || null;
  let retryTimer = 0;
  let retryUntil = 0;
  lastRow = playingRow(lastUri);
  if (albumColorsOn && lastUri) updateAlbumAccent(getTrack(), false);

  function syncTrack() {
    const track = getTrack();
    const uri = track?.uri || null;
    // Some skips pass through an empty player state. Keep the last confirmed
    // URI so even a slow handoff still compares two actual tracks.
    if (!uri || uri === lastUri) return false;
    const previous = lastUri;
    lastUri = uri;
    if (albumColorsOn) updateAlbumAccent(track, canMove());
    if (previous) passBaton(uri);
    else cancelHandoff();
    return true;
  }

  Spicetify.Player.addEventListener("songchange", () => {
    clearTimeout(retryTimer);
    retryUntil = performance.now() + 480;
    const retry = () => {
      if (syncTrack() || performance.now() >= retryUntil) {
        retryUntil = 0;
        return;
      }
      retryTimer = setTimeout(retry, 80);
    };
    retry();
    scheduleCredits();
  });

  // Progress and the slow reconciliation loop back up songchange without
  // treating clicks, pause/resume or progress resets as a track change.
  Spicetify.Player.addEventListener("onprogress", () => {
    if (!retryUntil) syncTrack();
  });

  setInterval(() => {
    if (!retryUntil) syncTrack();
    if (!handoffTarget && !retryUntil) lastRow = playingRow(lastUri);
    watchCredits();
    if (!creditBox?.isConnected) scheduleCredits();
    if (!styledHeader?.isConnected && document.querySelector(headerSelector)) updateEntrance();
  }, 1000);

  // First run (or a new version): show the release notes once, shortly after
  // the UI has settled.
  setTimeout(() => {
    if (readLocal(LS.seen) !== VERSION && !document.getElementById("p5-whats-new")) showChangelog(true);
  }, 2200);
})(false);
