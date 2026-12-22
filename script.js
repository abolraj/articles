/* =========================================================
   LOAD MARKDOWN + KATEX (local UMD)
   ---------------------------------------------------------
   Loaded via <script defer> in index.html; they expose
   window.marked / window.katex before this module runs.
   ========================================================= */
const marked = window.marked;
const katex = window.katex;
if (!marked || !katex) {
  console.error('Vendor scripts failed to load — check <script> tags in index.html');
}

/* =========================================================
   CONFIG
   ========================================================= */
const SITE = {
  title: 'Abolfazl Rajaee',
  description: 'Essays, notes, and things I figure out.',
};

const ARTICLES_BASE = 'articles';   // must match ARTICLES_BASE in build.js

/* =========================================================
   ICONS
   ========================================================= */
const ICON_LIST = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true">
  <path d="M9 6h11M9 12h11M9 18h11"/>
  <circle cx="4.4" cy="6" r="1.3" fill="currentColor" stroke="none"/>
  <circle cx="4.4" cy="12" r="1.3" fill="currentColor" stroke="none"/>
  <circle cx="4.4" cy="18" r="1.3" fill="currentColor" stroke="none"/>
</svg>`;

const ICON_GRID = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
  <rect x="3.6" y="3.6" width="7" height="7" rx="1.6"/>
  <rect x="13.4" y="3.6" width="7" height="7" rx="1.6"/>
  <rect x="3.6" y="13.4" width="7" height="7" rx="1.6"/>
  <rect x="13.4" y="13.4" width="7" height="7" rx="1.6"/>
</svg>`;

const ICON_PRINT = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
  <path d="M7 9V4.5h10V9"/>
  <path d="M7 17H5.2A1.7 1.7 0 0 1 3.5 15.3v-4.1A1.7 1.7 0 0 1 5.2 9.5h13.6a1.7 1.7 0 0 1 1.7 1.7v4.1a1.7 1.7 0 0 1-1.7 1.7H17"/>
  <rect x="7" y="14" width="10" height="6" rx="1"/>
</svg>`;

const PHOTO_SVG = `<svg class="thumb-icon" viewBox="0 0 24 24" fill="none"
  stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"
  aria-hidden="true" focusable="false">
  <rect x="3" y="4.5" width="18" height="15" rx="2.5"/>
  <circle cx="8.3" cy="9.8" r="1.5"/>
  <path d="M20.5 16.2l-4.7-4.7-6.1 6.1"/>
</svg>`;

const ICON_SEARCH = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true" focusable="false">
  <circle cx="11" cy="11" r="7"/>
  <path d="m20 20-3.5-3.5"/>
</svg>`;

const ICON_CLOSE = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true" focusable="false">
  <path d="M6 6l12 12M18 6L6 18"/>
</svg>`;

/* =========================================================
   HELPERS
   ========================================================= */
const app = document.getElementById('app');
const header = document.getElementById('header');
header.dir = 'ltr';

const esc = s => String(s ?? '').replace(/[&<>"']/g,
  c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function heroSrc(p) {
  if (!p) return null;
  return /^(?:[a-z][a-z0-9+.-]*:|\/)/i.test(p) ? p : `${ARTICLES_BASE}/${p}`;
}

function fmtDate(iso) {
  if (!iso) return '';
  const s = /^\d{4}-\d{2}-\d{2}$/.test(iso) ? iso + 'T00:00:00' : iso;
  const d = new Date(s);
  return isNaN(d) ? iso
    : d.toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' });
}

let cache = null;
async function getArticles() {
  if (cache) return cache;
  const res = await fetch('articles.json', { cache: 'no-cache' });
  if (!res.ok) throw new Error(`articles.json → HTTP ${res.status}`);
  cache = await res.json();
  return cache;
}

let searchQuery = '';

function filterItems(items, query) {
  const q = (query || '').trim().toLowerCase();
  if (!q) return items;
  return items.filter(item => {
    if (item.slug && item.slug.toLowerCase().includes(q)) return true;
    for (const lang of item.langs || []) {
      const m = item.meta && item.meta[lang];
      if (!m) continue;
      if ((m.title || '').toLowerCase().includes(q)) return true;
      if ((m.excerpt || '').toLowerCase().includes(q)) return true;
    }
    return false;
  });
}

function setMeta(name, content) {
  if (!content) return;
  const isOg = name.startsWith('og:');
  const sel = isOg ? `meta[property="${name}"]` : `meta[name="${name}"]`;
  let el = document.querySelector(sel);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(isOg ? 'property' : 'name', name);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function langName(code) {
  try {
    const dn = new Intl.DisplayNames([navigator.language || 'en'], { type: 'language' });
    return dn.of(code) || code;
  } catch (_) { return code; }
}

/* =========================================================
   MATH PIPELINE
   ---------------------------------------------------------
   Match order (first alternative wins at a position):
     1 code  (line-anchored fences of 3+ ` or ~ whose closing
              fence matches the opener; or double/single
              backtick spans)
     2 escaped dollar  \$
     3 $$ … $$
     4 \[ … \]
     5 \( … \)
     6 $ … $   (no space after opening / before closing,
                closing not followed by a digit, may span a
                soft line break but not a blank line)
   Math → KaTeX HTML → placeholder → restored after marked.
   Persian/Arabic digits inside TeX are wrapped in \text{}.
   ========================================================= */
const FA_DIGITS = '۰۱۲۳۴۵۶۷۸۹';
const AR_DIGITS = '٠١٢٣٤٥٦٧٨٩';

// Wrap non-ASCII digit runs in \text{} unless already inside a text group
function texDigits(tex) {
  const stack = [];
  return tex.replace(
    /(\\[{}])|(\\(?:text|textrm|textbf|textit|mbox)\s*\{)|(\{)|(\})|([۰-۹٠-٩]+)/g,
    (m, escd, txt, open, close, run) => {
      if (escd) return m;
      if (txt) { stack.push(true); return m; }
      if (open) { stack.push(false); return m; }
      if (close) { stack.pop(); return m; }
      return stack.includes(true) ? m : `\\text{${run}}`;
    });
}

// ۱. / ١) / … at line start → ASCII so marked sees a real list.
function fixPersianListMarkers(text) {
  return text.replace(/^([ \t]{0,3})([۰-۹٠-٩]+)([.)])(?=\s|$)/gm,
    (_, ws, num, dot) => {
      const ascii = num
        .replace(/[۰-۹]/g, d => String(FA_DIGITS.indexOf(d)))
        .replace(/[٠-٩]/g, d => String(AR_DIGITS.indexOf(d)));
      return ws + ascii + dot;
    });
}

// Only treat the slice start as a line start when it really is one
function fixListMarkersSafe(text, atLineStart) {
  if (atLineStart) return fixPersianListMarkers(text);
  const i = text.indexOf('\n');
  if (i === -1) return text;
  return text.slice(0, i) + fixPersianListMarkers(text.slice(i));
}

const MATH_RE = new RegExp([
  // 1 code: line-anchored fences (closing fence must match the opener), or inline spans
  /(^[ \t>]*(`{3,}|~{3,})[^\n]*\n[\s\S]*?(?:^[ \t>]*\2[`~]*[ \t]*$|(?![\s\S]))|``[^\n]*?``|`[^`\n]+`)/.source,
  /(\\\$)/.source,                                                                // escaped $
  /(\$\$[\s\S]+?\$\$)/.source,                                                    // $$…$$
  /(\\\[[\s\S]+?\\\])/.source,                                                    // \[…\]
  /(\\\([\s\S]+?\\\))/.source,                                                    // \(…\)
  /(\$(?![\s$])(?:\\.|[^$\\\n]|\n(?![ \t]*\n))+?(?<![\s\\])\$(?!\d))/.source      // $…$
].join('|'), 'gm');

function extractMathAndFixDigits(md) {
  const store = [];
  const re = new RegExp(MATH_RE.source, 'gm');

  let out = '';
  let last = 0;
  let m;

  while ((m = re.exec(md)) !== null) {
    // group 2 is the fence marker (only used for the backreference)
    const [whole, code, , escDollar, dd, br, par, inl] = m;
    const before = md.slice(last, m.index);
    const atLineStart = last === 0 || md[last - 1] === '\n';
    out += fixListMarkersSafe(before, atLineStart);

    if (code || escDollar) {
      out += whole;
    } else {
      const display = !!(dd || br);
      let tex = dd ? dd.slice(2, -2)
        : br ? br.slice(2, -2)
          : par ? par.slice(2, -2)
            : inl.slice(1, -1);
      // strip blockquote markers left inside multi-line math
      tex = tex.replace(/^[ \t]*>[ \t]?/gm, '');
      tex = texDigits(tex.trim());

      let html;
      try {
        html = katex.renderToString(tex, {
          displayMode: display,
          throwOnError: false,
          strict: 'ignore',
        });
      } catch (_) {
        html = esc(whole);
      }
      out += `MATHPH${store.length}END`;
      store.push(html);
    }

    last = m.index + whole.length;
  }

  out += fixListMarkersSafe(md.slice(last), last === 0 || md[last - 1] === '\n');
  return { md: out, store };
}

function restoreMath(html, store) {
  return html
    .replace(/<p>\s*MATHPH(\d+)END\s*<\/p>/g, (_, i) => store[+i])
    .replace(/MATHPH(\d+)END/g, (_, i) => store[+i]);
}

/* =========================================================
   THEME
   ========================================================= */
const THEME_ICON = { auto: '◐', dark: '☾', light: '☀' };
const THEME_LABEL = { auto: 'Theme: auto (follows system)', dark: 'Theme: dark', light: 'Theme: light' };

function currentTheme() {
  return document.documentElement.dataset.theme || 'auto';
}

function applyTheme(t) {
  if (t === 'auto') {
    delete document.documentElement.dataset.theme;
    try { localStorage.removeItem('theme'); } catch (_) { }
  } else {
    document.documentElement.dataset.theme = t;
    try { localStorage.setItem('theme', t); } catch (_) { }
  }
  syncThemeButtons();
}

function cycleTheme() {
  const cur = currentTheme();
  applyTheme(cur === 'auto' ? 'dark' : cur === 'dark' ? 'light' : 'auto');
}

function syncThemeButtons() {
  const t = currentTheme();
  document.querySelectorAll('[data-theme-btn]').forEach(btn => {
    btn.textContent = THEME_ICON[t];
    btn.title = THEME_LABEL[t];
    btn.setAttribute('aria-label', THEME_LABEL[t]);
  });
}

/* =========================================================
   VIEW MODE  (list | grid)
   ========================================================= */
const VIEW_KEY = 'view';

function currentView() {
  try {
    const v = localStorage.getItem(VIEW_KEY);
    if (v === 'grid' || v === 'list') return v;
  } catch (_) { }
  return 'list';
}

function setView(v) {
  if (v !== 'grid' && v !== 'list') return;
  try { localStorage.setItem(VIEW_KEY, v); } catch (_) { }
  syncViewButtons();
  if (!new URLSearchParams(location.search).get('q')) updateIndexList();
}

function syncViewButtons() {
  const v = currentView();
  document.querySelectorAll('[data-view]').forEach(btn => {
    const on = btn.dataset.view === v;
    btn.classList.toggle('is-active', on);
    btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    btn.title = btn.dataset.view === 'grid' ? 'Grid view' : 'List view';
    btn.setAttribute('aria-label', btn.title);
  });
}

window.setView = setView;
window.cycleTheme = cycleTheme;

function printArticle() {
  window.print();
}
window.printArticle = printArticle;

/* =========================================================
   HEADER
   ========================================================= */
function renderHeader(withDescription, opts = {}) {
  const showViewSwitch = !!opts.viewToggle;
  const showPrint = !!opts.printBtn;
  const showSearch = !!opts.search;

  header.innerHTML = `
    <div class="head-top">
      <div>
        <a class="brand" href="./">${esc(SITE.title)}</a>
        ${withDescription && SITE.description
        ? `<p class="site-desc">${esc(SITE.description)}</p>` : ''}
      </div>
      <div class="head-controls">
        ${showViewSwitch ? `
          <div class="view-switch" role="group" aria-label="Layout">
            <button class="view-pill" type="button" data-view="list"
                    onclick="setView('list')">${ICON_LIST}</button>
            <button class="view-pill" type="button" data-view="grid"
                    onclick="setView('grid')">${ICON_GRID}</button>
          </div>` : ''}
        ${showPrint ? `
          <button class="theme-btn print-btn" type="button" onclick="printArticle()"
                  title="Print / Save as PDF" aria-label="Print / Save as PDF">${ICON_PRINT}</button>` : ''}
        <button class="theme-btn" type="button" data-theme-btn onclick="cycleTheme()"></button>
      </div>
    </div>
    ${showSearch ? `
      <div class="head-search" dir="ltr">
        <span class="search-icon" aria-hidden="true">${ICON_SEARCH}</span>
        <input type="search" class="search-input" dir="auto"
               placeholder="Search articles…" aria-label="Search articles"
               autocomplete="off" spellcheck="false">
        <button class="search-clear" type="button" aria-label="Clear search" hidden>${ICON_CLOSE}</button>
      </div>` : ''}
  `;

  syncThemeButtons();
  if (showViewSwitch) syncViewButtons();

  if (showSearch) {
    const input = header.querySelector('.search-input');
    const clear = header.querySelector('.search-clear');
    if (input && clear) {
      input.value = searchQuery;
      clear.hidden = !searchQuery;

      input.addEventListener('input', () => {
        searchQuery = input.value;
        clear.hidden = !searchQuery;
        updateIndexList();
      });

      clear.addEventListener('click', () => {
        searchQuery = '';
        input.value = '';
        clear.hidden = true;
        input.focus();
        updateIndexList();
      });
    }
  }
}

/* =========================================================
   LANGUAGE PICKING
   ========================================================= */
function pickLang(item, requested) {
  if (requested && item.meta[requested]) return requested;

  try {
    const stored = localStorage.getItem('lang');
    if (stored && item.meta[stored]) return stored;
  } catch (_) { }

  const nav = (navigator.language || '').split('-')[0].toLowerCase();
  if (nav && item.meta[nav]) return nav;

  return item.defaultLang;
}

function resetDir() {
  document.documentElement.lang = 'en';
  document.documentElement.dir = 'ltr';
}

/* =========================================================
   INDEX
   ========================================================= */
async function renderIndex() {
  renderHeader(true, { viewToggle: true, search: true });
  resetDir();
  document.title = SITE.title;
  setMeta('description', SITE.description);

  if (!cache) app.innerHTML = `<p class="status">Loading…</p>`;

  await updateIndexList();
}

async function updateIndexList() {
  try {
    const items = await getArticles();

    if (!items.length) {
      app.innerHTML = `<p class="status">No articles yet. Create a folder
        inside <code>${esc(ARTICLES_BASE)}/</code> with one or more language files
        (e.g. <code>en.md</code>, <code>fa.md</code>), then run
        <code>node build.js</code>.</p>`;
      return;
    }

    const filtered = filterItems(items, searchQuery);

    if (!filtered.length) {
      app.innerHTML = `<p class="status">No articles match <strong>${esc(searchQuery)}</strong>.</p>`;
      return;
    }

    if (currentView() === 'grid') {
      app.innerHTML = gridHtml(filtered);
      attachThumbFallbacks();
    } else {
      app.innerHTML = listHtml(filtered);
    }
  } catch (err) {
    showError(err);
  }
}

function listHtml(items) {
  return `<ul class="post-list">${items.map(item => {
    const lang = pickLang(item, null);
    const m = item.meta[lang];
    return `
      <li>
        <a class="post" href="?q=${encodeURIComponent(item.slug)}">
          <h2 class="post-title" lang="${esc(lang)}" dir="${esc(m.dir)}">${esc(m.title)}</h2>
          ${item.date
        ? `<time class="post-date" datetime="${esc(item.date)}">${esc(fmtDate(item.date))}</time>`
        : ''}
          ${m.excerpt
        ? `<p class="post-excerpt" lang="${esc(lang)}" dir="${esc(m.dir)}">${esc(m.excerpt)}</p>`
        : ''}
          ${item.langs.length > 1
        ? `<div class="post-langs">${item.langs.map(esc).join(' · ').toUpperCase()}</div>`
        : ''}
        </a>
      </li>`;
  }).join('')}</ul>`;
}

function gridHtml(items) {
  return `<ul class="post-grid">${items.map(item => {
    const lang = pickLang(item, null);
    const m = item.meta[lang];
    const src = heroSrc(m.hero);

    const thumb = src
      ? `<div class="thumb">
           <img src="${esc(src)}" alt="" loading="lazy" decoding="async">
         </div>`
      : `<div class="thumb thumb-empty" aria-hidden="true">${PHOTO_SVG}</div>`;

    return `
      <li>
        <a class="post-card" href="?q=${encodeURIComponent(item.slug)}"
           title="${esc(m.title)}">
          ${thumb}
          <div class="card-body">
            <h2 class="post-title" lang="${esc(lang)}" dir="${esc(m.dir)}">${esc(m.title)}</h2>
            ${item.date
        ? `<time class="post-date" datetime="${esc(item.date)}">${esc(fmtDate(item.date))}</time>`
        : ''}
          </div>
        </a>
      </li>`;
  }).join('')}</ul>`;
}

function attachThumbFallbacks() {
  app.querySelectorAll('.post-card .thumb img').forEach(img => {
    img.addEventListener('error', () => {
      const thumb = img.closest('.thumb');
      if (!thumb) return;
      thumb.classList.add('thumb-empty');
      thumb.setAttribute('aria-hidden', 'true');
      thumb.innerHTML = PHOTO_SVG;
    }, { once: true });
  });
}

/* =========================================================
   ARTICLE
   ========================================================= */
async function renderArticle(slug, requestedLang) {
  renderHeader(false, { printBtn: true });
  app.innerHTML = `<p class="status">Loading…</p>`;

  try {
    if (typeof marked === 'undefined' || typeof katex === 'undefined') {
      throw new Error('Markdown/math renderers failed to load (offline?)');
    }

    const items = await getArticles();
    const item = items.find(a => a.slug === slug);
    if (!item) return notFound(slug);

    const lang = pickLang(item, requestedLang);
    const meta = item.meta[lang];
    if (!meta) throw new Error(`No metadata for language "${lang}"`);

    document.documentElement.lang = lang;
    document.documentElement.dir = meta.dir || 'ltr';

    const folderPath = `${ARTICLES_BASE}/${encodeURIComponent(item.dir)}`;
    const path = `${folderPath}/${encodeURIComponent(lang)}.md`;

    const res = await fetch(path);
    if (!res.ok) throw new Error(`${path} → HTTP ${res.status}`);

    let mdRaw = (await res.text())
      .replace(/^---\r?\n[\s\S]*?\r?\n---[ \t]*(?:\r?\n|$)/, '');

    // Strip a leading "# Heading" only if it's the same text as the frontmatter title.
    // Otherwise leave it alone — the author may want a real H1 in the body.
    mdRaw = mdRaw.replace(/^\s*#\s+([^\n]*)(?:\n+|$)/, (match, h1Text) => {
      const norm = s => s.replace(/\s+/g, ' ').trim().toLowerCase();
      return norm(h1Text) === norm(meta.title || '') ? '' : match;
    });

    const words = mdRaw.trim().split(/\s+/).filter(Boolean).length;
    const mins = Math.max(1, Math.round(words / 220));

    const { md: mdPre, store } = extractMathAndFixDigits(mdRaw);
    const renderedHtml = restoreMath(marked.parse(mdPre), store);

    const heroUrl = heroSrc(meta.hero);

    document.title = `${meta.title} — ${SITE.title}`;
    setMeta('description', meta.excerpt || '');
    setMeta('og:type', 'article');
    setMeta('og:title', meta.title);
    setMeta('og:description', meta.excerpt || '');
    if (heroUrl) setMeta('og:image', new URL(heroUrl, location.href).href);

    const heroHtml = heroUrl ? `
      <figure class="hero">
        <img src="${esc(heroUrl)}"
             alt="${esc(meta.heroAlt || meta.title)}"
             loading="eager" decoding="async"
             onerror="this.closest('figure').remove()">
        ${meta.heroCaption ? `<figcaption>${esc(meta.heroCaption)}</figcaption>` : ''}
      </figure>` : '';

    const langNav = item.langs.length > 1 ? `
      <nav class="lang-switch" aria-label="Language">
        ${item.langs.map(l => `
          <a class="lang-pill${l === lang ? ' is-active' : ''}"
             href="?q=${encodeURIComponent(item.slug)}&lang=${encodeURIComponent(l)}"
             hreflang="${esc(l)}"
             lang="${esc(l)}"
             title="${esc(langName(l))}"
             ${l === lang ? 'aria-current="page"' : ''}>${esc(l.toUpperCase())}</a>
        `).join('')}
      </nav>` : '';

    app.innerHTML = `
      <article>
        <div class="article-top" dir="ltr">
          <a class="back" href="./">
            All articles
          </a>
          ${langNav}
        </div>
        <header class="article-head">
          <h1>${esc(meta.title)}</h1>
          <div class="article-meta">
            ${item.date ? `<time datetime="${esc(item.date)}">${esc(fmtDate(item.date))}</time>
                           <span aria-hidden="true">·</span>` : ''}
            <span>${mins} min read</span>
          </div>
        </header>
        ${heroHtml}
        <div class="prose" id="prose">${renderedHtml}</div>
      </article>`;

    const prose = document.getElementById('prose');
    absolutize(prose, `${folderPath}/`);
    enhance(prose);
    addHeadingAnchors(prose);

    // deep link (…#section): scroll once rendered, and again after fonts settle
    if (location.hash) {
      scrollToHash(false);
      const y0 = window.scrollY;
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => {
          if (Math.abs(window.scrollY - y0) < 4) scrollToHash(false);
        });
      }
    }

    document.querySelectorAll('.lang-pill').forEach(pill => {
      pill.addEventListener('click', () => {
        try { localStorage.setItem('lang', pill.getAttribute('hreflang')); } catch (_) { }
      });
    });
  } catch (err) {
    showError(err);
  }
}

/* =========================================================
   RELATIVE URL FIXUP
   ========================================================= */
const SRC_SEL = 'img[src], video[src], audio[src], iframe[src], source[src], track[src], embed[src]';

function absolutize(root, base) {
  const external = s => /^(?:[a-z][a-z0-9+.-]*:|\/|\?|#)/i.test(s);

  root.querySelectorAll(SRC_SEL).forEach(el => {
    const src = el.getAttribute('src');
    if (!src || external(src)) return;
    el.setAttribute('src', base + src);
  });

  root.querySelectorAll('a[href]').forEach(el => {
    const href = el.getAttribute('href');
    if (!href || external(href)) return;
    el.setAttribute('href', base + href);
  });
}

/* =========================================================
   SYNTAX HIGHLIGHTING — speed-highlight (CDN, lazy ESM)
   ---------------------------------------------------------
   marked emits <pre><code class="language-xxx">. The language
   is read from marked's class and passed to highlightHTML()
   (block:false → plain token <span>s), then split into lines. We write
   it into the existing <code> so the <pre><code> structure
   stays intact. Line numbers are drawn by CSS counters, so
   they never end up in selected/copied text. Unknown tags or
   an unreachable CDN just leave the block plain.
   ========================================================= */
const SHJ_CDN = './vendor/speed-highlight/dist/index.js';

const SHJ_ALIAS = {
  javascript: 'js', mjs: 'js', cjs: 'js', jsx: 'js',
  typescript: 'ts', tsx: 'ts',
  python: 'py',
  sh: 'bash', shell: 'bash', zsh: 'bash', console: 'bash',
  markdown: 'md',
  yml: 'yaml',
  htm: 'html', vue: 'html', svg: 'xml',
  rust: 'rs',
  golang: 'go',
  perl: 'pl',
  dockerfile: 'docker',
  makefile: 'make',
  'c++': 'c', cpp: 'c', cc: 'c', cxx: 'c',
  scss: 'css', sass: 'css', less: 'css',
  jsonc: 'json', json5: 'json',
  text: 'plain', txt: 'plain', plaintext: 'plain',
};

let shjPromise = null;

function shjLangOf(code) {
  const m = code.className.match(/(?:^|\s)language-([\w+#.-]+)/);
  if (!m) return null;
  const tag = m[1].toLowerCase();
  return SHJ_ALIAS[tag] || tag;
}

/* Split an HTML string of (possibly nested) spans into one <div> per line,
   re-opening any span that is still "open" when a newline is crossed
   (multi-line comments, template strings, …). */
function htmlToLines(html) {
  const tpl = document.createElement('template');
  tpl.innerHTML = html;

  const lines = [];
  const chain = [];   // original elements currently open
  let open = [];      // clones of `chain` inside the current line
  let line;

  const startLine = () => {
    line = document.createElement('div');
    lines.push(line);
    open = [];
    let parent = line;
    for (const el of chain) {
      const c = el.cloneNode(false);
      parent.appendChild(c);
      open.push(c);
      parent = c;
    }
  };
  const target = () => open.length ? open[open.length - 1] : line;

  const walk = node => {
    for (const n of Array.from(node.childNodes)) {
      if (n.nodeType === 3) {
        n.nodeValue.split('\n').forEach((part, i) => {
          if (i > 0) startLine();
          if (part) target().appendChild(document.createTextNode(part));
        });
      } else if (n.nodeType === 1) {
        const c = n.cloneNode(false);
        target().appendChild(c);
        chain.push(n);
        open.push(c);
        walk(n);
        chain.pop();
        open.pop();
      }
    }
  };

  startLine();
  walk(tpl.content);
  return lines;
}

function applyLines(code, html) {
  const lines = htmlToLines(html);
  code.replaceChildren(...lines);
  code.classList.add('has-lines');
}

function highlightCodeBlocks(root) {
  const jobs = [];
  root.querySelectorAll('pre > code').forEach(code => {
    jobs.push([code, shjLangOf(code), code.textContent]);
  });
  if (!jobs.length) return;

  // 1) numbered plain lines right away (works with no CDN, no language tag)
  for (const [code, , raw] of jobs) {
    if (raw.includes('\n')) applyLines(code, esc(raw));
  }

  // 2) upgrade tagged blocks with colors
  const tagged = jobs.filter(j => j[1]);
  if (!tagged.length) return;

  shjPromise ??= import(SHJ_CDN).catch(err => {
    console.warn('speed-highlight failed to load — code blocks stay plain', err);
    return null;
  });

  shjPromise.then(async shj => {
    // v2.2+ exports highlightHTML(src, lang, { block }); older v2 builds export highlightText(src, lang, multiline)
    const toHtml = shj && (typeof shj.highlightHTML === 'function'
      ? (src, lang) => shj.highlightHTML(src, lang, { block: false })   // block:false → only the token <span>s
      : typeof shj.highlightText === 'function'
        ? (src, lang) => shj.highlightText(src, lang, false)
        : null);
    if (!toHtml) {
      console.warn('speed-highlight: no highlightHTML/highlightText export found', shj && Object.keys(shj));
      return;
    }
    for (const [code, lang, raw] of tagged) {
      try {
        const html = await toHtml(raw, lang);
        if (!code.isConnected) continue;
        applyLines(code, html);
        code.classList.add('shj-highlighted');
      } catch (err) {
        console.warn(`speed-highlight: language "${lang}" failed`, err);
      }
    }
  });
}

/* =========================================================
   POST-RENDER SUGAR
   ========================================================= */
function enhance(root) {
  root.querySelectorAll('pre').forEach(pre => {
    if (pre.closest('.code-wrap')) return;

    const codeEl = pre.querySelector(':scope > code');
    if (codeEl) codeEl.textContent = codeEl.textContent.replace(/\n$/, ''); // marked's trailing newline
    const raw = (codeEl || pre).textContent;   // captured BEFORE highlighting

    const wrap = document.createElement('div');
    wrap.className = 'code-wrap';

    const bar = document.createElement('div');
    bar.className = 'code-bar';

    const langMatch = codeEl && codeEl.className.match(/(?:^|\s)language-([\w+#.-]+)/);
    const label = document.createElement('span');
    label.className = 'code-lang';
    label.textContent = langMatch ? langMatch[1] : '';

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'copy';
    btn.textContent = 'Copy';
    btn.addEventListener('click', async () => {
      btn.textContent = (await copyText(raw)) ? 'Copied' : 'Failed';
      setTimeout(() => { btn.textContent = 'Copy'; }, 1400);
    });

    bar.append(label, btn);
    pre.replaceWith(wrap);
    wrap.append(bar, pre);
  });

  root.querySelectorAll('table').forEach(table => {
    const wrap = document.createElement('div');
    wrap.className = 'table-wrap';
    table.replaceWith(wrap);
    wrap.appendChild(table);
  });

  root.querySelectorAll('a[href^="http"]').forEach(a => {
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
  });

  highlightCodeBlocks(root);
}

/* =========================================================
   HEADING ANCHORS
   ---------------------------------------------------------
   Every heading gets a unicode-safe id (Persian/Arabic ok)
   and a leading "#"-marker link that points to it. Clicking
   it updates the hash (query string stays), scrolls, and
   copies the full URL. Deep links scroll after render.
   ========================================================= */
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function slugify(text) {
  return text
    .normalize('NFKC')
    .replace(/[\u064B-\u065F\u0670\u0640]/g, '')      // harakat, tatweel
    .replace(/[\u200c\u200d]/g, '-')                  // ZWNJ / ZWJ → hyphen
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s_-]/gu, '')
    .trim()
    .replace(/[\s_]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

function headingText(h) {
  const c = h.cloneNode(true);
  // KaTeX emits MathML + HTML; keep one copy, drop the TeX source
  c.querySelectorAll('.katex-html, annotation, .hash').forEach(n => n.remove());
  return c.textContent.replace(/\s+/g, ' ').trim();
}

async function copyText(t) {
  try { await navigator.clipboard.writeText(t); return true; } catch (_) { return false; }
}

function addHeadingAnchors(root) {
  const used = new Set(Array.from(document.querySelectorAll('[id]')).map(e => e.id));
  const LABEL = 'Copy link to this section';
  let n = 0;

  root.querySelectorAll('h1, h2, h3, h4, h5, h6').forEach(h => {
    n++;
    const base = slugify(headingText(h)) || `section-${n}`;
    let id = base, i = 2;
    while (used.has(id)) id = `${base}-${i++}`;
    used.add(id);
    h.id = id;

    // whole heading becomes one link: [marker] + original content
    const a = document.createElement('a');
    a.className = 'heading-link';
    a.href = `#${encodeURIComponent(id)}`;
    a.title = LABEL;

    const hash = document.createElement('span');
    hash.className = 'hash';
    hash.setAttribute('aria-hidden', 'true');
    hash.textContent = '#'.repeat(Number(h.tagName[1]));
    a.appendChild(hash);

    while (h.firstChild) a.appendChild(h.firstChild);
    h.appendChild(a);

    a.addEventListener('click', async e => {
      e.preventDefault();
      history.replaceState(null, '', `#${encodeURIComponent(id)}`);
      h.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
      const ok = await copyText(location.href);
      a.classList.add('is-copied');
      if (ok) a.title = 'Link copied';
      setTimeout(() => { a.classList.remove('is-copied'); a.title = LABEL; }, 1400);
    });
  });
}

function scrollToHash(smooth) {
  const raw = location.hash.slice(1);
  if (!raw) return;
  let id;
  try { id = decodeURIComponent(raw); } catch (_) { id = raw; }
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ block: 'start', behavior: smooth && !reduceMotion ? 'smooth' : 'auto' });
}

/* =========================================================
   STATES
   ========================================================= */
function notFound(slug) {
  resetDir();
  document.title = `Not found — ${SITE.title}`;
  app.innerHTML = `
    <div class="notice">
      <h1>Article not found</h1>
      <p>Nothing matches <code>${esc(slug)}</code>.</p>
      <p><a class="back" href="./"><span class="arrow" aria-hidden="true">←</span>All articles</a></p>
    </div>`;
}

function showError(err) {
  resetDir();
  app.innerHTML = `
    <div class="notice">
      <h1>Couldn't load</h1>
      <p>${esc(err.message)}</p>
      <p>Serve the folder over HTTP (not <code>file://</code>) and make sure
         <code>articles.json</code> exists — run <code>node build.js</code> to generate it.</p>
    </div>`;
}

/* =========================================================
   BOOT
   ========================================================= */
const params = new URLSearchParams(location.search);
const q = params.get('q');
const langQ = params.get('lang');

const viewQ = params.get('view');
if (viewQ === 'grid' || viewQ === 'list') {
  try { localStorage.setItem(VIEW_KEY, viewQ); } catch (_) { }
}

window.addEventListener('hashchange', () => scrollToHash(true));

q ? renderArticle(q, langQ) : renderIndex();