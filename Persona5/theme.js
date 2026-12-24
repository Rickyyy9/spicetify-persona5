/* ==========================================================================
   Persona 5 — Spicetify theme script
   Original implementation inspired in spirit by mfayaadh/spicetify-persona.
   No code or assets from that project are copied; see README.md.

   Features:
   - P5 palette fallback (works even if the Spicetify colour scheme fails)
   - Profile menu > Persona 5: wallpapers, Background off, transition,
     angular frame, album colours, What's new
   - Top-bar Phantom Calendar (date, weekday, time of day, moon phase)
   - Clicking the calendar cycles the original SVG wallpapers
   - Artist nameplate + typewriter title in the player bar
   - "TAKE YOUR HEART / NOW PLAYING" calling-card banner on song change
   - Full-moon-at-midnight easter egg, reduced-motion support
   ========================================================================== */

(function persona5(paletteApplied = false) {
  if (window.__persona5ThemeLoaded) return;

  /* ---------- Palette fallback (keep in sync with color.ini [phantom]) ---------- */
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
    button: "E60012",
    "button-secondary": "A8000F",
    "button-active": "FF2B3A",
    "button-disabled": "4A3A3E",
    "tab-active": "2A1116",
    notification: "E60012",
    "notification-error": "FF5A66",
    misc: "8A7D82",
    "nav-active": "E60012",
    "nav-active-text": "F5EFE2",
    "play-button": "E60012",
    "playback-bar": "E60012",
  };

  const root = document.documentElement;

  function hexToRgb(hex) {
    const clean = String(hex).replace(/^#/, "");
    if (!/^[\da-f]{6}$/i.test(clean)) return [230, 0, 18];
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
  const VERSION = "1.0.0";
  const LS = {
    wallpaper: "persona5:wallpaper",
    bg: "persona5:bg",
    transition: "persona5:transition",
    angular: "persona5:angular",
    album: "persona5:album-colors",
    seen: "persona5:seen-version",
    moon: "persona5:moon-seen",
  };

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

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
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

  if (WALLPAPERS.some((w) => w.key === readLocal(LS.wallpaper))) wall = readLocal(LS.wallpaper);
  bgOn = readLocal(LS.bg) !== "off";
  trOn = readLocal(LS.transition) !== "off";
  angularOn = readLocal(LS.angular) !== "off";
  albumColorsOn = readLocal(LS.album) === "on";

  body.classList.add("p5-theme");
  body.classList.toggle("p5-angular", angularOn);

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
    date: "2026-12-24",
    changes: [
      "Palet Persona 5: crimson, ink, dan paper dengan frame miring, kartu album bergaya calling card, dan aksen bintang.",
      "Kalender Phantom di top bar: tanggal, hari, waktu, dan fase bulan. Klik kalender untuk mengganti wallpaper.",
      "Tiga wallpaper SVG orisinal: Shibuya Scramble, Velvet Blue, dan Calling Card. Semuanya berfungsi offline.",
      "Menu Persona 5 di profil: pilih wallpaper, Background off, Calling card transition, Angular frame, Album colors, dan What's new.",
      "Banner TAKE YOUR HEART setiap ganti lagu, efek ketik pada judul, dan easter egg FULL MOON saat tengah malam bulan purnama.",
      "Menghormati prefers-reduced-motion: banner, efek ketik, dan animasi besar dimatikan otomatis.",
    ],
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
    dialog.querySelector(".p5-news-date").textContent = `Rilis ${CHANGELOG[0].date}`;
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
    closeButton.focus();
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

      menuItems.news = new Spicetify.Menu.Item("What's new", false, () => showChangelog(false));

      items.push(menuItems.off, menuItems.transition, menuItems.angular, menuItems.album, menuItems.news);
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

  function updateCalendar() {
    const now = new Date();
    const phase = moonPhase(now);
    const hour = now.getHours();
    const part = timeOfDay(hour);
    const day = DAYS[now.getDay()];
    const month = MONTHS[now.getMonth()];

    calendar.querySelector(".p5-cal-date b").textContent = String(now.getDate()).padStart(2, "0");
    calendar.querySelector(".p5-cal-date small").textContent = month;
    calendar.querySelector(".p5-cal-weekday").textContent = day;
    calendar.querySelector(".p5-cal-time").textContent = part;
    calendar.querySelector(".p5-moon-glyph").textContent = phase.glyph;
    calendar.querySelector(".p5-moon-label").textContent = phase.name;

    calendar.title = `Klik untuk ganti wallpaper · ${phase.name} · ${part}`;
    calendar.setAttribute(
      "aria-label",
      `Tanggal ${now.getDate()} ${month}, hari ${day}, ${part}, fase bulan ${phase.name}. Klik untuk mengganti wallpaper.`
    );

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

    if (animate && !reduceMotion) {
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
    if (!trOn || reduceMotion || document.hidden || !track) return;
    bannerTitle.textContent = track.title || "UNKNOWN TRACK";
    bannerArtist.textContent = track.artist || "";
    restartAnimation(banner, "p5-show");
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

  /* ---------- Wiring ---------- */
  setupMenu();
  setWallpaper(wall, false, bgOn);

  updateCalendar();
  setInterval(updateCalendar, 30000);
  setInterval(mountCalendar, 3000);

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
