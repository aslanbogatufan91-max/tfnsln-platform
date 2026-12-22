window.FONT_PRESETS = {
  modern: {
    label: "Modern Sade",
    display: "'Plus Jakarta Sans', -apple-system, sans-serif",
    body: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif"
  },
  editorial: {
    label: "Editoryal Serif",
    display: "'Instrument Serif', Georgia, serif",
    body: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif"
  },
  cinema: {
    label: "Sinematik Zarif",
    display: "'Cormorant Garamond', Georgia, serif",
    body: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif"
  },
  magazine: {
    label: "Klasik Dergi",
    display: "'Playfair Display', Georgia, serif",
    body: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif"
  },
  avant: {
    label: "Avangart",
    display: "'Syne', sans-serif",
    body: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif"
  },
  tech: {
    label: "Net Geometrik",
    display: "'Space Grotesk', sans-serif",
    body: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif"
  },
  indie: {
    label: "Indie / Arşiv",
    display: "'JetBrains Mono', ui-monospace, monospace",
    body: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif"
  }
};

window.safeUrl = function (url, fallback = "#") {
  if (!url) return fallback;
  if (url.startsWith("data:image/")) return url;
  try {
    const parsed = new URL(url, window.location.href);
    return parsed.protocol === "http:" || parsed.protocol === "https:" ? parsed.href : fallback;
  } catch {
    return fallback;
  }
};

window.googleMovieSearchUrl = function (title, year) {
  const q = encodeURIComponent(`${title} ${year || ""} film`.trim());
  return `https://www.google.com/search?q=${q}`;
};

window.ytMusicArtistUrl = function (item) {
  const custom = (item.musicUrl || item.ytMusicUrl || "").trim();
  if (custom) {
    return window.safeUrl(custom, "https://www.google.com");
  }
  const q = encodeURIComponent(`${item.name || ""} ${item.track || ""}`.trim());
  return `https://www.google.com/search?q=${q}`;
};

window.createFallbackImage = function (label) {
  const safe = String(label || "Görsel").replace(/[<>&"']/g, "");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="500" viewBox="0 0 400 500">
    <rect width="400" height="500" fill="#1A1816"/>
    <text x="50%" y="50%" fill="#EDE8E0" font-family="sans-serif" font-size="20" text-anchor="middle">${safe}</text>
  </svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
};

function getSocialIconSvg(label, url) {
  const hint = `${label || ""} ${url || ""}`.toLowerCase();
  if (hint.includes("instagram")) {
    return `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>`;
  }
  if (hint.includes("yt music") || hint.includes("music.youtube")) {
    return `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><polygon points="10 8.5 16 12 10 15.5" fill="currentColor" stroke="none"/></svg>`;
  }
  if (hint.includes("youtube")) {
    return `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="4"/><polygon points="10 9 15.5 12 10 15" fill="currentColor" stroke="none"/></svg>`;
  }
  if (hint.includes("spotify")) {
    return `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><path d="M7.5 10c3-1 6.5-.8 9.5.6"/><path d="M8.5 13c2.5-.8 5.2-.6 7.5.5"/><path d="M9.5 15.8c1.8-.5 3.7-.3 5.2.4"/></svg>`;
  }
  if (hint.includes("x.com") || hint.includes("twitter") || hint.trim() === "x" || /^x\b/.test(hint.trim())) {
    return `<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`;
  }
  if (hint.includes("github")) {
    return `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>`;
  }
  if (hint.includes("letterboxd")) {
    return `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="7" cy="12" r="3"/><circle cx="12" cy="12" r="3"/><circle cx="17" cy="12" r="3"/></svg>`;
  }
  if (hint.includes("tiktok")) {
    return `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/></svg>`;
  }
  return `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><line x1="3" y1="12" x2="21" y2="12"/><path d="M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18z"/></svg>`;
}

function attachScrollFade(el, mode = "y") {
  if (!el) return;
  const update = () => {
    const useX = mode === "auto-movies" ? window.innerWidth >= 960 : mode === "x";
    el.classList.remove("has-fade-top", "has-fade-bottom", "has-fade-left", "has-fade-right");
    if (useX) {
      if (el.scrollWidth > el.clientWidth + 4) {
        if (el.scrollLeft > 4) el.classList.add("has-fade-left");
        if (el.scrollLeft + el.clientWidth < el.scrollWidth - 4) el.classList.add("has-fade-right");
      }
    } else {
      if (el.scrollHeight > el.clientHeight + 4) {
        if (el.scrollTop > 4) el.classList.add("has-fade-top");
        if (el.scrollTop + el.clientHeight < el.scrollHeight - 4) el.classList.add("has-fade-bottom");
      }
    }
  };
  el.addEventListener("scroll", update, { passive: true });
  window._fadeUpdaters = window._fadeUpdaters || [];
  window._fadeUpdaters.push(update);
  requestAnimationFrame(update);
  setTimeout(update, 160);
  return update;
}

window.applyVitrinTheme = function (data, allowProEffects = true) {
  const t = data?.theme || {};
  const root = document.documentElement.style;
  if (t.bg) root.setProperty("--bg", t.bg);
  if (t.surface) root.setProperty("--surface", t.surface);
  if (t.text) root.setProperty("--text", t.text);
  if (t.accent) root.setProperty("--accent", t.accent);
  const font = window.FONT_PRESETS[t.fontPreset] || window.FONT_PRESETS.modern;
  root.setProperty("--font-display", font.display);
  root.setProperty("--font-body", font.body);
  root.setProperty("--grain-opacity", t.grain === false ? "0" : "0.036");

  let bgLayer = document.getElementById("bg-photo-layer");
  const bgUrl = allowProEffects ? window.safeUrl(t.bgImageUrl, "") : "";
  if (bgUrl) {
    if (!bgLayer) {
      bgLayer = document.createElement("div");
      bgLayer.id = "bg-photo-layer";
      bgLayer.className = "bg-photo-layer";
      bgLayer.setAttribute("aria-hidden", "true");
      document.body.prepend(bgLayer);
    }
    bgLayer.style.backgroundImage = `url("${bgUrl.replace(/"/g, '\\"')}")`;
  } else if (bgLayer) {
    bgLayer.remove();
  }
};

window.renderShowcaseInto = function (rootEl, data, options = {}) {
  const isPro = !!options.isPro;
  const allowProEffects = isPro || !!options.studioPreview;
  const state = options.state || { mobileTab: "ben" };

  window.applyVitrinTheme(data, allowProEffects);
  document.title = data.pageTitle || data.profile?.name || "Vitrin";

  rootEl.classList.toggle("is-first-boot", !window._showcaseBooted);
  window._showcaseBooted = true;
  window._fadeUpdaters = [];
  rootEl.innerHTML = "";

  const profile = data.profile || {};
  const movies = data.movies || {};
  const music = data.music || {};
  const artists = data.artists || {};

  const availableTabs = [{ id: "ben", label: "Ben" }];
  if (movies.enabled) availableTabs.push({ id: "filmler", label: "Filmler" });
  if (music.enabled) availableTabs.push({ id: "dinlediklerim", label: "Dinlediklerim" });
  if (artists.enabled) availableTabs.push({ id: "sanatcilar", label: "Sanatçılar" });
  if (!availableTabs.some((t) => t.id === state.mobileTab)) {
    state.mobileTab = "ben";
  }

  const mTop = document.createElement("div");
  mTop.className = "mobile-topbar";
  const mHandle = document.createElement("span");
  mHandle.className = "live-pill";
  mHandle.innerHTML = `<span class="dot-live"></span>`;
  mHandle.appendChild(document.createTextNode(profile.handle || ""));
  const mLabel = document.createElement("span");
  mLabel.textContent = "kişisel vitrin";
  mTop.append(mHandle, mLabel);
  rootEl.appendChild(mTop);

  // Sol Bilgi Paneli
  const infoPanel = document.createElement("aside");
  infoPanel.className = `info-panel ${state.mobileTab === "ben" ? "is-mobile-active" : ""}`;

  const infoTop = document.createElement("div");
  infoTop.className = "info-top";

  const deskStatus = document.createElement("div");
  deskStatus.className = "desktop-status-row";
  const dLabel = document.createElement("span");
  dLabel.className = "live-pill";
  dLabel.innerHTML = `<span class="dot-live"></span><span>kişisel vitrin</span>`;
  deskStatus.appendChild(dLabel);
  if (isPro && !profile.hideProBadge) {
    const pBadge = document.createElement("span");
    pBadge.className = "pro-badge";
    pBadge.textContent = "PRO ★";
    deskStatus.appendChild(pBadge);
  }

  const pBox = document.createElement("div");
  pBox.className = "portrait-box";

  const pFrame = document.createElement("div");
  pFrame.className = "portrait-frame";
  pFrame.title = "Büyütmek için tıkla";
  const pImg = document.createElement("img");
  pImg.className = "portrait-img";
  pImg.referrerPolicy = "no-referrer";
  pImg.src = window.safeUrl(profile.avatarUrl, "") || window.createFallbackImage(profile.name);
  pImg.alt = profile.name || "Portre";
  pFrame.onclick = () => {
    const lb = document.getElementById("portrait-lightbox");
    const lbImg = document.getElementById("lightbox-img");
    if (lb && lbImg) {
      lbImg.src = pImg.src;
      lb.classList.add("is-open");
    }
  };
  pFrame.appendChild(pImg);

  const idText = document.createElement("div");
  const hSpan = document.createElement("span");
  hSpan.className = "identity-handle";
  hSpan.textContent = profile.handle || "";
  const h1 = document.createElement("h1");
  h1.className = "identity-name";
  h1.textContent = profile.name || "";
  idText.append(hSpan, h1);

  pBox.append(pFrame, idText);

  const bio = document.createElement("p");
  bio.className = "identity-bio";
  bio.textContent = profile.bio || "";

  const infoMain = document.createElement("div");
  infoMain.className = "info-main";
  infoMain.append(pBox, bio);

  if (profile.moodNote) {
    const mood = document.createElement("div");
    mood.className = "mood-note";
    mood.textContent = profile.moodNote;
    infoMain.appendChild(mood);
  }

  const spot = profile.spotlight;
  if (allowProEffects && spot && spot.enabled && spot.title) {
    const sCard = document.createElement("div");
    sCard.className = "spotlight-card";
    const imgUrl = window.safeUrl(spot.imageUrl, "");
    if (imgUrl) {
      const sImg = document.createElement("img");
      sImg.className = "spotlight-thumb";
      sImg.referrerPolicy = "no-referrer";
      sImg.src = imgUrl;
      sImg.alt = spot.title;
      sCard.appendChild(sImg);
    }
    const sBody = document.createElement("div");
    sBody.className = "spotlight-body";
    const sTag = document.createElement("span");
    sTag.className = "spotlight-tag";
    sTag.textContent = spot.tag || "Şu an öne çıkan";
    const sTitle = document.createElement("span");
    sTitle.className = "spotlight-title";
    sTitle.textContent = spot.title;
    sBody.append(sTag, sTitle);
    if (spot.note) {
      const sNote = document.createElement("span");
      sNote.className = "spotlight-note";
      sNote.textContent = spot.note;
      sBody.appendChild(sNote);
    }
    sCard.appendChild(sBody);
    infoMain.appendChild(sCard);
  }

  if (profile.tags && profile.tags.length > 0) {
    const tags = document.createElement("div");
    tags.className = "meta-tags";
    profile.tags.forEach((t) => {
      const span = document.createElement("span");
      span.className = "meta-tag";
      span.textContent = t;
      tags.appendChild(span);
    });
    infoMain.appendChild(tags);
  }

  infoTop.append(deskStatus, infoMain);

  const infoBottom = document.createElement("div");
  infoBottom.className = "info-bottom";

  if (profile.links && profile.links.length > 0) {
    const cLinks = document.createElement("div");
    cLinks.className = "custom-links";
    profile.links.forEach((l) => {
      const a = document.createElement("a");
      a.className = "link-row";
      a.href = window.safeUrl(l.url);
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      const lbl = document.createElement("span");
      lbl.textContent = l.label;
      const arr = document.createElement("span");
      arr.textContent = "↗";
      a.append(lbl, arr);
      cLinks.appendChild(a);
    });
    infoBottom.appendChild(cLinks);
  }

  const socials = document.createElement("nav");
  socials.className = "socials-row";
  (profile.socials || []).forEach((s) => {
    const a = document.createElement("a");
    a.className = "social-pill";
    a.href = window.safeUrl(s.url);
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.innerHTML = getSocialIconSvg(s.label, s.url);
    const txt = document.createElement("span");
    txt.textContent = `${s.label} ↗`;
    a.appendChild(txt);
    socials.appendChild(a);
  });

  const hasLinksOrSocials = (profile.links && profile.links.length > 0) || (profile.socials && profile.socials.length > 0);
  if (hasLinksOrSocials) {
    infoBottom.appendChild(socials);
  }

  if (!isPro) {
    const sig = document.createElement("a");
    sig.className = "brand-signature";
    sig.href = "/studio.html";
    const brand = window.TFNSLN_CONFIG?.BRAND_NAME || "tfnsln";
    sig.innerHTML = `<span>${brand} ile oluşturuldu</span><span>Sen de vitrinini oluştur ↗</span>`;
    infoBottom.appendChild(sig);
  }

  if (hasLinksOrSocials || !isPro) {
    infoPanel.append(infoTop, infoBottom);
  } else {
    infoPanel.appendChild(infoTop);
  }
  rootEl.appendChild(infoPanel);

  // Sağ Kürasyon Alanı
  const stage = document.createElement("section");
  stage.className = `curation-stage ${state.mobileTab === "ben" ? "is-mobile-hidden" : ""}`;

  if (movies.enabled) {
    const mPanel = document.createElement("div");
    mPanel.className = `stage-panel ${state.mobileTab === "filmler" ? "is-mobile-active" : ""}`;

    const head = document.createElement("div");
    head.className = "panel-head";
    const h2 = document.createElement("h2");
    h2.className = "panel-title";
    h2.textContent = movies.title || "Favori Filmler";
    const headRight = document.createElement("div");
    headRight.className = "movies-head-right";
    const sub = document.createElement("span");
    sub.className = "panel-sub";
    sub.textContent = movies.subtitle || "";
    headRight.appendChild(sub);

    const mGrid = document.createElement("div");
    mGrid.className = "movies-grid";
    if ((movies.items || []).length > 4) {
      const prevBtn = document.createElement("button");
      prevBtn.type = "button";
      prevBtn.className = "movies-nav-btn";
      prevBtn.textContent = "‹";
      prevBtn.onclick = () => mGrid.scrollBy({ left: -240, behavior: "smooth" });

      const nextBtn = document.createElement("button");
      nextBtn.type = "button";
      nextBtn.className = "movies-nav-btn";
      nextBtn.textContent = "›";
      nextBtn.onclick = () => mGrid.scrollBy({ left: 240, behavior: "smooth" });

      headRight.append(prevBtn, nextBtn);
      mGrid.addEventListener("wheel", (e) => {
        if (window.innerWidth >= 960 && Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
          e.preventDefault();
          mGrid.scrollLeft += e.deltaY;
        }
      }, { passive: false });
    }

    head.append(h2, headRight);
    (movies.items || []).forEach((m) => {
      const a = document.createElement("a");
      a.className = "movie-card";
      a.href = window.googleMovieSearchUrl(m.title, m.year);
      a.target = "_blank";
      a.rel = "noopener noreferrer";

      const pw = document.createElement("div");
      pw.className = "movie-poster-wrap";
      const img = document.createElement("img");
      img.className = "movie-poster";
      img.referrerPolicy = "no-referrer";
      img.src = window.safeUrl(m.posterUrl, "") || window.createFallbackImage(m.title);
      img.alt = m.title;
      img.onerror = () => {
        img.onerror = null;
        img.src = window.createFallbackImage(m.title);
      };
      const hint = document.createElement("span");
      hint.className = "movie-google-hint";
      hint.textContent = "Google ↗";
      pw.append(img, hint);

      const mt = document.createElement("span");
      mt.className = "movie-title";
      mt.textContent = m.title;

      const my = document.createElement("span");
      my.className = "movie-year";
      my.textContent = m.year || "";

      a.append(pw, mt, my);
      mGrid.appendChild(a);
    });

    mPanel.append(head, mGrid);
    stage.appendChild(mPanel);
    attachScrollFade(mGrid, "auto-movies");
  }

  const bottomRow = document.createElement("div");
  bottomRow.className = "bottom-row";

  if (music.enabled) {
    const muPanel = document.createElement("div");
    muPanel.className = `stage-panel ${state.mobileTab === "dinlediklerim" ? "is-mobile-active" : ""}`;

    const head = document.createElement("div");
    head.className = "panel-head";
    const h2 = document.createElement("h2");
    h2.className = "panel-title";
    h2.textContent = music.title || "Dinlediklerim";
    const sub = document.createElement("span");
    sub.className = "panel-sub";
    sub.textContent = (!music.subtitle || music.subtitle === "tıkla → YT Music") ? "tıkla → dinle" : music.subtitle;
    head.append(h2, sub);
    muPanel.appendChild(head);

    const stack = document.createElement("div");
    stack.className = "playlists-stack";
    (music.items || []).forEach((pl) => {
      const a = document.createElement("a");
      a.className = "playlist-card";
      a.href = window.safeUrl(pl.url, "#");
      a.target = "_blank";
      a.rel = "noopener noreferrer";

      const img = document.createElement("img");
      img.className = "playlist-cover";
      img.referrerPolicy = "no-referrer";
      img.src = window.safeUrl(pl.coverUrl, "") || window.createFallbackImage(pl.title);
      img.alt = pl.title;
      img.onerror = () => {
        img.onerror = null;
        img.src = window.createFallbackImage(pl.title);
      };

      const info = document.createElement("div");
      info.className = "playlist-info";
      const name = document.createElement("span");
      name.className = "playlist-name";
      name.textContent = pl.title;
      info.appendChild(name);
      if (pl.meta) {
        const meta = document.createElement("span");
        meta.className = "playlist-meta";
        meta.textContent = pl.meta === "YouTube Music · Çalma Listesi" ? "Çalma Listesi" : pl.meta;
        info.appendChild(meta);
      }

      const arr = document.createElement("span");
      arr.className = "playlist-arrow";
      arr.textContent = "Dinle ↗";

      a.append(img, info, arr);
      stack.appendChild(a);
    });
    muPanel.appendChild(stack);
    attachScrollFade(stack, "y");
    bottomRow.appendChild(muPanel);
  }

  if (artists.enabled) {
    const arPanel = document.createElement("div");
    arPanel.className = `stage-panel ${state.mobileTab === "sanatcilar" ? "is-mobile-active" : ""}`;

    const head = document.createElement("div");
    head.className = "panel-head";
    const h2 = document.createElement("h2");
    h2.className = "panel-title";
    h2.textContent = artists.title || "Sanatçılar & Şarkılar";
    const sub = document.createElement("span");
    sub.className = "panel-sub";
    sub.textContent = (!artists.subtitle || artists.subtitle === "tıkla → YT Music") ? "tıkla → dinle" : artists.subtitle;
    head.append(h2, sub);

    const grid = document.createElement("div");
    grid.className = "artists-circle-grid";
    (artists.items || []).forEach((item) => {
      const card = document.createElement("a");
      card.className = "artist-circle-card";
      card.href = window.ytMusicArtistUrl(item);
      card.target = "_blank";
      card.rel = "noopener noreferrer";

      const img = document.createElement("img");
      img.className = "artist-circle-img";
      img.referrerPolicy = "no-referrer";
      img.src = window.safeUrl(item.avatarUrl, "") || window.createFallbackImage(item.name);
      img.alt = item.name;
      img.onerror = () => {
        img.onerror = null;
        img.src = window.createFallbackImage(item.name);
      };

      const name = document.createElement("span");
      name.className = "artist-circle-name";
      name.textContent = item.name;

      card.append(img, name);
      if (item.track) {
        const tr = document.createElement("span");
        tr.className = "artist-circle-sub";
        tr.textContent = item.track;
        card.appendChild(tr);
      }
      grid.appendChild(card);
    });

    arPanel.append(head, grid);
    attachScrollFade(grid, "y");
    bottomRow.appendChild(arPanel);
  }

  stage.appendChild(bottomRow);
  rootEl.appendChild(stage);

  const mNav = document.createElement("nav");
  mNav.className = "mobile-nav";
  availableTabs.forEach((t) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = `mobile-tab-btn ${state.mobileTab === t.id ? "is-active" : ""}`;
    b.textContent = t.label;
    b.onclick = () => {
      state.mobileTab = t.id;
      window.renderShowcaseInto(rootEl, data, { isPro, state });
    };
    mNav.appendChild(b);
  });
  rootEl.appendChild(mNav);
};

window.setupMobileSwipe = function (rootEl, getData, options) {
  let startX = 0;
  let startY = 0;

  rootEl.addEventListener("touchstart", (e) => {
    if (window.innerWidth >= 960 || e.touches.length !== 1) return;
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
  }, { passive: true });

  rootEl.addEventListener("touchend", (e) => {
    if (window.innerWidth >= 960 || e.changedTouches.length !== 1) return;
    const dx = e.changedTouches[0].clientX - startX;
    const dy = e.changedTouches[0].clientY - startY;
    if (Math.abs(dx) < 55 || Math.abs(dx) < Math.abs(dy) * 1.4) return;

    const data = getData();
    if (!data) return;
    const tabs = ["ben"];
    if (data.movies?.enabled) tabs.push("filmler");
    if (data.music?.enabled) tabs.push("dinlediklerim");
    if (data.artists?.enabled) tabs.push("sanatcilar");

    const idx = tabs.indexOf(options.state.mobileTab);
    if (idx === -1) return;
    if (dx < 0 && idx < tabs.length - 1) {
      options.state.mobileTab = tabs[idx + 1];
      window.renderShowcaseInto(rootEl, data, options);
    } else if (dx > 0 && idx > 0) {
      options.state.mobileTab = tabs[idx - 1];
      window.renderShowcaseInto(rootEl, data, options);
    }
  }, { passive: true });
};
