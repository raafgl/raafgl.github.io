import { PROJECTS, WORKED_FOR_BRANDS } from './data.js';
import { initCRT, initUiCurve } from './crt.js';

// ==========================================================================
// MOTION SYSTEM
// One set of named curves and durations, used everywhere (mirrored in style.css).
// ==========================================================================
const { gsap, Observer, CustomEase, SplitText } = window;
gsap.registerPlugin(Observer, CustomEase, SplitText);
gsap.config({ nullTargetWarn: false }); // panels without lists/items pass empty sets

CustomEase.create('page', '.645,.045,.355,1');    // panels, wipes, things leaving
CustomEase.create('reveal', '.22,1,.36,1');       // text & items arriving: long soft tail
CustomEase.create('hoverIn', '.65,.05,.36,1');
CustomEase.create('hoverOut', '.23,1,.32,1');
CustomEase.create('fade', '.215,.61,.355,1');     // opacity arriving
CustomEase.create('fadeOut', '.47,0,.745,.715');  // opacity leaving: holds, then fades

const DUR = { fast: 0.4, base: 0.6, exit: 0.7, slow: 1.1 };
const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const SPEED = REDUCED ? 12 : 1; // with "reduce motion" every sequence plays near-instantly
const timeline = (vars) => gsap.timeline(vars).timeScale(SPEED);
const LINE = 120; // % a masked line travels: a bit over 100 so descenders hide too

// Anything arriving: the movement keeps the long soft tail of "reveal", while the
// opacity uses the calmer "fade" curve, so small text never seems to pop in.
// Anything leaving: the same language as arrive(), a little shorter (DUR.exit).
// Movement uses the smooth in-out "page" curve; opacity holds and then fades, so
// nothing blinks out. Masked lines (yPercent) just slide out of their mask.
// Returns the time at which the last element has left.
const leave = (tl, targets, at, { y = -20, yPercent, x, stagger = 0.05, duration = DUR.exit } = {}) => {
  const list = gsap.utils.toArray(targets);
  if (!list.length) return at;
  const each = Math.min(stagger, 0.35 / Math.max(1, list.length - 1)); // long lists still leave in time
  const masked = yPercent !== undefined;
  const move = masked ? { yPercent } : x !== undefined ? { x } : { y };
  tl.to(list, { ...move, duration, stagger: each, ease: 'page' }, at);
  if (!masked) tl.to(list, { autoAlpha: 0, duration: duration * 0.85, stagger: each, ease: 'fadeOut' }, at + duration * 0.15);
  return at + duration + each * (list.length - 1);
};

const arrive = (tl, targets, at, { y = 24, yPercent, stagger = 0.06, duration = 1 } = {}) => {
  const move = yPercent !== undefined ? [{ yPercent }, { yPercent: 0 }] : [{ y }, { y: 0 }];
  return tl
    .fromTo(targets, move[0], { ...move[1], duration, stagger, ease: 'reveal' }, at)
    .fromTo(targets, { autoAlpha: 0 }, { autoAlpha: 1, duration: duration * 0.75, stagger, ease: 'fade' }, at);
};

// ==========================================================================
// TRANSLATIONS
// ==========================================================================
const translations = {
  en: {
    'loader.label': '.loading',
    'nav.branding': '.branding',
    'nav.interface': '.ui/ux',
    'nav.print': '.print',
    'nav.worked_for': '.worked for',
    'hero.ticker0': '.visual',
    'hero.ticker1': '.branding',
    'hero.ticker2': '.ui/ux',
    'hero.ticker3': '.print',
    'hero.designer': 'designer',
    'hero.desc': 'spain-based graphic designer with +10 years of experience. work in advertising for +3 years with both national and international clients.',
    'section.branding.line1': '.branding',
    'section.branding.line2': 'design',
    'section.interface.line1': '.ui/ux',
    'section.interface.line2': 'design',
    'section.print.line1': '.print',
    'section.print.line2': 'design',
    'section.worked_for': '.worked for',
    'footer.curriculum': '.curriculum',
    'footer.mail': '.mail',
    'footer.behance': '.behance',
    'project.view_project': '.view project',
    'project.timeline': '.timeline',
    'project.toolkit': '.toolkit',
    'project.behance': '.behance project',
    'project.back': '.back to projects',
    'project.back_short': '.back',

    'project.torii-manga.title': '.torii manga',
    'project.torii-manga.subtitle': 'branding and visual identity',
    'project.torii-manga.desc': 'torii manga has three business areas: a publishing label, a magazine, and a bookstore. it establishes its brand proposition in the discovery, sale, and dissemination of japanese manga to encourage personal disruption, awaken a unique interest, and promote an open attitude towards new experiences.',
    'project.playlist.title': '.playlist',
    'project.playlist.subtitle': 'branding & website',
    'project.playlist.desc': 'playlist is a social network and library focused on gaming and videogames for users to interact, share, and record their most outstanding achievements',
    'project.deckdom.title': '.deckdom',
    'project.deckdom.subtitle': 'branding',
    'project.deckdom.desc': 'deckdom is a local card store chain based in elegance and royalty identities, representative of their quality and assurance',
    'project.layton.title': '.layton',
    'project.layton.subtitle': 'website & app design',
    'project.layton.desc': 'layton is an online puzzle-solving platform based on the Professor Layton video games, with daily puzzles, rankings, achievements and much more',
    'project.nintendo-comm.title': '.nintendo app',
    'project.nintendo-comm.subtitle': 'app design',
    'project.nintendo-comm.desc': 'Nintendo community is a fan-focused platform to discover games, news, people and content for fans, by fans',
    'project.collection.title': '.print series',
    'project.collection.subtitle': 'poster & print studies',
    'project.collection.desc': 'a collection of personal poster and print studies: grids, typography work, advertisement, maximalism, all with focus on my own hobbies and tastes'
  },
  es: {
    'loader.label': '.cargando',
    'nav.branding': '.branding',
    'nav.interface': '.ui/ux',
    'nav.print': '.editorial',
    'nav.worked_for': '.clientes',
    'hero.ticker0': '.gráfico',
    'hero.ticker1': '.branding',
    'hero.ticker2': '.ui/ux',
    'hero.ticker3': '.editorial',
    'hero.designer': 'diseñador',
    'hero.desc': 'diseñador gráfico español con más de 10 años de experiencia. trabajo en publicidad durante más de 3 años con clientes nacionales e internacionales.',
    'section.branding.line1': 'diseño',
    'section.branding.line2': '.branding',
    'section.interface.line1': 'diseño',
    'section.interface.line2': '.ui/ux',
    'section.print.line1': 'diseño',
    'section.print.line2': '.editorial',
    'section.worked_for': '.clientes',
    'footer.curriculum': '.currículum',
    'footer.mail': '.contacto',
    'footer.behance': '.behance',
    'project.view_project': '.ver proyecto',
    'project.timeline': '.cronología',
    'project.toolkit': '.herramientas',
    'project.behance': '.proyecto en behance',
    'project.back': '.volver a proyectos',
    'project.back_short': '.volver',

    'project.torii-manga.title': '.torii manga',
    'project.torii-manga.subtitle': 'branding e identidad visual',
    'project.torii-manga.desc': 'torii manga posee tres áreas de negocio: sello editorial, revista y librería. establece su propuesta de marca en el descubrimiento, venta y difusión de manga japonés para fomentar la disrupción personal, despertar un interés único y promover una actitud abierta hacia nuevas experiencias.',
    'project.playlist.title': '.playlist',
    'project.playlist.subtitle': 'branding y sitio web',
    'project.playlist.desc': 'playlist es una red social y biblioteca enfocada en videojuegos para que los usuarios interactúen, compartan y registren sus logros más destacados',
    'project.deckdom.title': '.deckdom',
    'project.deckdom.subtitle': 'branding',
    'project.deckdom.desc': 'deckdom es una cadena local de tiendas de cartas basada en identidades de elegancia y realeza, representativas de su calidad y garantía',
    'project.layton.title': '.layton',
    'project.layton.subtitle': 'diseño de sitio web y aplicación',
    'project.layton.desc': 'layton es una plataforma de resolución de rompecabezas en línea basada en los videojuegos del Profesor Layton, con rompecabezas diarios, clasificaciones, logros y mucho más',
    'project.nintendo-comm.title': '.nintendo app',
    'project.nintendo-comm.subtitle': 'diseño de aplicación',
    'project.nintendo-comm.desc': 'Nintendo community es una plataforma enfocada en los fanáticos para descubrir juegos, noticias, personas y contenido para fans, por fans',
    'project.collection.title': '.print series',
    'project.collection.subtitle': 'estudios de póster e impresión',
    'project.collection.desc': 'una colección de estudios personales de póster e impresión: cuadrículas, trabajo tipográfico, publicidad, maximalismo, todo enfocado en mis propios gustos y pasatiempos'
  }
};

let currentLang = 'en';
try { currentLang = localStorage.getItem('portfolio_lang') || 'en'; } catch (e) {}
const t = (key) => translations[currentLang]?.[key] ?? translations.en[key] ?? key;

// ==========================================================================
// SMALL HELPERS
// ==========================================================================
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const visible = (els) => [...els].filter((el) => el.offsetParent !== null);
// Elements currently inside the viewport horizontally (e.g. carousel images)
const onScreen = (els) => visible(els).filter((el) => {
  const r = el.getBoundingClientRect();
  return r.right > 0 && r.left < window.innerWidth;
});

const icon = (paths, cls) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="${cls}" aria-hidden="true">${paths}</svg>`;
const ICONS = {
  menu: '<path d="M4 6h16"/><path d="M4 12h16"/><path d="M4 18h16"/>',
  x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  arrowRight: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  arrowUpRight: '<path d="M7 17 17 7"/><path d="M7 7h10v10"/>',
  arrowLeft: '<path d="M19 12H5"/><path d="m12 19-7-7 7-7"/>'
};
// One arrow family: → goes somewhere in the site, ↗ leaves it, ← goes back
const ARROW = {
  next: () => icon(ICONS.arrowRight, 'arrow arrow-next'),
  out: () => icon(ICONS.arrowUpRight, 'arrow arrow-out'),
  back: () => icon(ICONS.arrowLeft, 'arrow arrow-back')
};

// Label that rolls up on hover (second copy is hidden from screen readers)
// (wrapped in a mask so the whole label can also slide out/in when the language changes)
const roll = (text) => `<span class="roll-mask"><span class="roll"><span>${text}</span><span aria-hidden="true">${text}</span></span></span>`;

// ==========================================================================
// SPLIT TEXT: every [data-split] element is cut into masked lines
// ==========================================================================
let fontsReady = false;
const splits = new Map();

// Split once. No autoSplit: it re-splits on any width change (e.g. a scrollbar
// appearing), and the fresh lines would skip their entrance animation.
const splitEl = (el) => {
  splits.get(el)?.revert();
  splits.set(el, SplitText.create(el, { type: 'lines', mask: 'lines', linesClass: 'split-line', aria: 'none' })); // lines only, so the text reads normally
};
const unsplitEl = (el) => {
  splits.get(el)?.revert();
  splits.delete(el);
};
const splitWithin = (root) => {
  if (fontsReady) $$('[data-split]', root).forEach(splitEl);
};
const forgetDetachedSplits = () => {
  for (const [el, s] of splits) if (!el.isConnected) { s.revert(); splits.delete(el); }
};

// Lines only need re-cutting when the window really changes width
let splitWidth = window.innerWidth;
let resplitTimer = null;
window.addEventListener('resize', () => {
  clearTimeout(resplitTimer);
  resplitTimer = setTimeout(() => {
    if (!fontsReady || window.innerWidth === splitWidth) return;
    splitWidth = window.innerWidth;
    forgetDetachedSplits();
    [...splits.keys()].forEach(splitEl);
  }, 250);
});

const translateContent = () => {
  $$('[data-i18n]').forEach((el) => {
    const text = t(el.dataset.i18n);
    if (el.hasAttribute('data-roll')) {
      el.innerHTML = roll(text);
    } else if (el.hasAttribute('data-split')) {
      unsplitEl(el);
      el.textContent = text;
      if (fontsReady) splitEl(el);
    } else {
      el.textContent = text;
    }
  });
  // In Spanish "diseñador" comes before the rotating word
  $('#hero-heading-wrapper').classList.toggle('is-es', currentLang === 'es');
  fitTicker();
};

// The rotating word's box is as wide as the longest word, so nothing beside it
// ever moves when the word changes.
const fitTicker = () => {
  const box = $('#hero-title-container');
  if (!box) return;
  const widest = Math.max(...$$('.ticker-word', box).map((w) => w.getBoundingClientRect().width));
  box.style.minWidth = `${Math.ceil(widest)}px`;
};
window.addEventListener('resize', () => fitTicker());

// ==========================================================================
// PANELS: wheel / swipe / keys / nav all trigger the same choreography
// ==========================================================================
const panels = $$('.panel');
const NAV_IDS = [null, 'nav-branding', 'nav-interface', 'nav-print', 'nav-worked-for'];
let current = 0;
let animating = false;
let pending = null;
let introDone = false;
let menuOpen = false;
let langSwitching = false;

// Backgrounds live in their own layer (#bg-stage), one per panel, in the same order.
// They are drawn through the CRT renderer (falls back to plain video).
const bgs = $$('#bg-stage .section-bg');
const IS_MOBILE = window.matchMedia('(max-width: 767px)').matches;
const CURVE = IS_MOBILE ? 0.04 : 0.05; // tube curvature, shared by video and interface
const crt = initCRT({ gsap, layers: bgs, curve: CURVE, fade: { duration: 0.9 / SPEED, ease: 'fade' } });

const linesOf = (panel) => visible($$('.split-line, .ticker-word.is-current', panel));
const itemsOf = (panel) => visible($$('[data-reveal]', panel));
const bgOf = (panel) => bgs[panels.indexOf(panel)];
const videoOf = (panel) => $('video', bgOf(panel));

const loadVideo = (i) => {
  const v = panels[i] && videoOf(panels[i]);
  if (v && !v.getAttribute('src') && v.dataset.src) {
    v.preload = 'auto';
    // Phones get the 1280x720 copy: a third of the weight, the same look on a small screen
    v.src = IS_MOBILE ? v.dataset.src.replace('1920x1080', '1280x720') : v.dataset.src;
  }
  return v;
};

const setActiveNav = (index) => {
  NAV_IDS.forEach((id, i) => id && document.getElementById(id).classList.toggle('is-active', i === index));
};

// dir: 1 = moving down, -1 = moving up. Wrapping moves (last → first) pass it explicitly
// so the motion follows the gesture instead of the index.
function goTo(next, forcedDir) {
  if (!introDone || animating || langSwitching || next === current || next < 0 || next >= panels.length) return false;
  const dir = forcedDir ?? (next > current ? 1 : -1);
  const prevIndex = current;
  const from = panels[prevIndex];
  const to = panels[next];
  animating = true;
  current = next;
  setActiveNav(next);
  loadVideo(next)?.play().catch(() => {});

  const fromLines = linesOf(from);
  const fromItems = itemsOf(from);
  gsap.set([to, bgOf(to)], { autoAlpha: 1, zIndex: 2 });
  gsap.set([from, bgOf(from)], { zIndex: 1 });
  const toLines = linesOf(to);
  const toItems = itemsOf(to);
  gsap.set(toLines, { yPercent: LINE * dir });
  gsap.set(toItems, { autoAlpha: 0, y: 30 * dir });

  // The old panel is fully covered once the wipe ends: clean it up and accept the
  // next move then, while the new text finishes its soft tail.
  const settle = () => {
    gsap.set([from, bgOf(from)], { autoAlpha: 0, zIndex: 0 });
    gsap.set(bgOf(from), { yPercent: 0 });
    gsap.set([to, bgOf(to)], { zIndex: 1 });
    videoOf(from)?.pause();
    [wrapIndex(next - 1), wrapIndex(next + 1)].forEach(loadVideo); // warm up the neighbours
    PROJECTS.filter((p) => p.category === PANEL_CATEGORY[next]).forEach((p) => preloadProject(p.id, 2));
    animating = false;
    if (pending) {
      const { index, dir: queuedDir } = pending;
      pending = null;
      goTo(index, queuedDir);
    }
  };

  const panelTl = timeline({ defaults: { ease: 'page', overwrite: 'auto' } });
  panelTl
    // outgoing: text leaves through its mask, background drifts away
    .to(bgOf(from), { yPercent: -14 * dir, duration: DUR.slow }, 0)
    // incoming: background wipes in over it while its video settles
    .fromTo(bgOf(to),
      { clipPath: dir > 0 ? 'inset(100% 0% 0% 0%)' : 'inset(0% 0% 100% 0%)', yPercent: 0 },
      { clipPath: 'inset(0% 0% 0% 0%)', duration: DUR.slow }, 0)
    .fromTo(crt.mediaOf(next), { scale: 1.25 }, { scale: 1, duration: 1.6, ease: 'reveal' }, 0)
    // incoming text rises while the old one is still finishing
    .to(toLines, { yPercent: 0, duration: DUR.slow, ease: 'reveal', stagger: 0.07 }, 0.45)
    .add(indicatorTween(prevIndex, next, dir), 0)
    .call(settle, null, DUR.slow);
  leave(panelTl, fromLines, 0, { yPercent: -LINE * dir, stagger: 0.05 });
  leave(panelTl, fromItems, 0, { y: -24 * dir, stagger: 0.03, duration: 0.6 });
  arrive(panelTl, toItems, 0.6, { y: 30 * dir, stagger: Math.min(0.035, 0.7 / Math.max(1, toItems.length)), duration: 0.9 });
  return true;
}

// Side progress bar. On a wrap it leaves through one end and comes back through the other.
const indicatorTween = (from, to, dir) => {
  const bar = '#scroll-indicator';
  const wraps = (to > from ? 1 : -1) !== dir;
  if (!wraps) return gsap.to(bar, { yPercent: to * 100, duration: DUR.slow, ease: 'page' });
  const exitAt = dir > 0 ? panels.length * 100 : -100;
  const enterFrom = dir > 0 ? -100 : panels.length * 100;
  return gsap.timeline()
    .to(bar, { yPercent: exitAt, duration: DUR.slow / 2, ease: 'power2.in' })
    .set(bar, { yPercent: enterFrom })
    .to(bar, { yPercent: to * 100, duration: DUR.slow / 2, ease: 'power2.out' });
};

// The panels form an endless loop: after ".worked for" comes the home panel again
const wrapIndex = (i) => (i + panels.length) % panels.length;

// Clicks and keys queue one move if a transition is running
const requestPanel = (index, dir) => {
  if (animating) pending = { index, dir };
  else goTo(index, dir);
};
const requestStep = (step) => requestPanel(wrapIndex((pending?.index ?? current) + step), step);
window.goToSection = (i) => requestPanel(i);

const initPanelControls = () => {
  // One gesture (including trackpad inertia) = one panel. Unlocks once input stops.
  let gestureLocked = false;
  const gesture = (step) => {
    if (menuOpen) return;
    if (!gestureLocked) goTo(wrapIndex(current + step), step);
    gestureLocked = true;
  };
  Observer.create({
    target: window,
    type: 'wheel,touch',
    wheelSpeed: -1,
    tolerance: 10,
    preventDefault: true,
    ignore: '.auto-gallery-container, .detail-view, .mobile-desc-scroll-box, #mobile-menu-overlay',
    onUp: () => gesture(1),
    onDown: () => gesture(-1),
    onStop: () => { gestureLocked = false; },
    onStopDelay: 0.15
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      Object.keys(activeProjects).forEach((cat) => window.closeInlineProject(cat));
      window.closeMobileMenu();
      return;
    }
    if (menuOpen) return;
    const steps = { ArrowDown: 1, PageDown: 1, ArrowUp: -1, PageUp: -1 };
    if (e.key in steps) {
      e.preventDefault();
      requestStep(steps[e.key]);
    } else if (e.key === 'Home') requestPanel(0);
    else if (e.key === 'End') requestPanel(panels.length - 1);
  });
};

// ==========================================================================
// HERO ROTATING WORD: old word leaves, new one rises before it has gone
// ==========================================================================
const initTicker = () => {
  const words = $$('.ticker-word');
  let index = 0;
  gsap.set(words.slice(1), { yPercent: LINE });
  setInterval(() => {
    if (!introDone || current !== 0 || animating || langSwitching || document.hidden) return;
    const out = words[index];
    index = (index + 1) % words.length;
    const inn = words[index];
    out.classList.remove('is-current');
    inn.classList.add('is-current');
    timeline()
      .to(out, { yPercent: -LINE, duration: DUR.exit, ease: 'page' }, 0)
      .fromTo(inn, { yPercent: LINE }, { yPercent: 0, duration: DUR.slow, ease: 'reveal' }, 0.3);
  }, 3000);
};

// ==========================================================================
// PROJECT LISTS & CLIENTS
// ==========================================================================
const renderProjectsLists = () => {
  const viewLabel = t('project.view_project');
  // Projects: full-width index rows (number, name, type, year, .view project).
  // On narrow screens each row becomes compact: number, name, arrow, "type / year" below.
  ['branding', 'interface', 'print'].forEach((category) => {
    const projects = PROJECTS.filter((p) => p.category === category);
    $(`#${category}-grid`).innerHTML = `
      ${projects.map((proj, i) => `
        <div onclick="openInlineProject('${proj.id}')" data-project="${proj.id}" data-reveal role="button" tabindex="0"
          class="idx-row proj-row fx-wipe fx-roll">
          <span class="idx-num">${String(i + 1).padStart(2, '0')}</span>
          <h2 class="idx-name">${roll(t(`project.${proj.id}.title`))}</h2>
          <span class="idx-meta">
            <span class="idx-type">${t(`project.${proj.id}.subtitle`)}</span>
            <span class="idx-year">${proj.year}</span>
          </span>
          <span class="proj-cta idx-cta"><span class="idx-cta-label">${viewLabel}</span> ${ARROW.next()}</span>
        </div>
      `).join('')}
    `;
  });

  // Clients: numbered list in columns (read top to bottom), same language as the projects
  $('#worked-for-grid').innerHTML = `
    <div class="client-list">
      ${WORKED_FOR_BRANDS.map((brand, i) => `
        <a href="${brand.url}" target="_blank" rel="noopener noreferrer" data-reveal class="client-row fx-wipe fx-roll">
          <span class="client-num">${String(i + 1).padStart(2, '0')}</span>
          <span class="client-name">${roll(brand.name)}</span>
          ${ARROW.out()}
        </a>
      `).join('')}
    </div>
  `;
};

// Enter / Space on a focused project row opens it
document.addEventListener('keydown', (e) => {
  const row = e.target.closest?.('[data-project]');
  if (row && (e.key === 'Enter' || e.key === ' ')) {
    e.preventDefault();
    e.stopPropagation();
    window.openInlineProject(row.dataset.project);
  }
}, true);

// ==========================================================================
// IMAGES: never pop in. Each one is revealed once it is decoded, keeping its
// place in the stagger; project images are preloaded before they are needed.
// ==========================================================================
const revealImages = (imgs, { delay = 0, stagger = 0.06 } = {}) => {
  const start = performance.now();
  gsap.set(imgs, { autoAlpha: 0, x: 90 });
  imgs.forEach((img, i) => {
    const play = () => {
      if (img.closest('[data-closing]')) return; // project is being closed: stay hidden
      const wait = Math.max(0, delay + i * stagger - (performance.now() - start) / 1000);
      gsap.to(img, { x: 0, duration: DUR.slow / SPEED, delay: wait / SPEED, ease: 'reveal' });
      gsap.to(img, { autoAlpha: 1, duration: 0.8 / SPEED, delay: wait / SPEED, ease: 'fade' });
    };
    if (img.complete && img.naturalWidth) play();
    else if (img.decode) img.decode().then(play, () => img.addEventListener('load', play, { once: true }));
    else img.addEventListener('load', play, { once: true });
  });
};

const preloaded = new Set();
const preloadProject = (id, count = Infinity) => {
  const proj = PROJECTS.find((p) => p.id === id);
  proj?.gallery.slice(0, count).forEach((src) => {
    if (preloaded.has(src)) return;
    preloaded.add(src);
    const img = new Image();
    img.decoding = 'async';
    img.src = src;
  });
};
// Pointing at (or touching / focusing) a project row starts loading its gallery
['pointerover', 'focusin'].forEach((evt) => document.addEventListener(evt, (e) => {
  const row = e.target.closest?.('[data-project]');
  if (row) preloadProject(row.dataset.project);
}));
const PANEL_CATEGORY = [null, 'branding', 'interface', 'print', null];

// ==========================================================================
// INLINE PROJECT VIEW: one interruptible sequence for open and for close
// ==========================================================================
const activeProjects = { branding: null, interface: null, print: null };
const projectTl = { branding: null, interface: null, print: null };
const galleryCleanups = { branding: null, interface: null, print: null };

const els = (cat) => ({
  panel: $(`#section-${cat}`),
  gallery: $(`#gallery-${cat}`),
  heading: $(`#heading-${cat}`),
  list: $(`#${cat}-list-view`),
  detail: $(`#${cat}-detail-view`),
  video: $(`#video-${cat}`)
});

// Jump any running open/close sequence of this section to its end
// Background dim (grey and dark behind an open project), tweened inside the project
// timelines so the video changes colour in step with the text, never ahead of it.
const dimBg = (tl, video, on, at, duration) => {
  if (!video) return;
  const state = video._dim || (video._dim = { v: video.classList.contains('is-dimmed') ? 1 : 0 });
  tl.to(state, {
    v: on ? 1 : 0, duration, ease: 'sine.inOut', overwrite: true, // gentle, no rush in the middle
    onStart: () => video.classList.toggle('is-dimmed', on) // CSS fallback when WebGL is off
  }, at);
};

// Frame-rate readout for the ?curva test mode: average fps over the last second
// and how many frames took longer than 50 ms (visible stutters) since loading.
function initFpsMeter() {
  const meter = document.createElement('div');
  meter.className = 'fps-meter font-sans lowercase';
  meter.setAttribute('aria-hidden', 'true');
  document.body.appendChild(meter);
  let frames = 0, stutters = 0, last = performance.now(), windowStart = last;
  const tick = (now) => {
    const dt = now - last;
    last = now;
    frames++;
    if (dt > 50 && !document.hidden) stutters++;
    if (now - windowStart >= 1000) {
      const fps = Math.round((frames * 1000) / (now - windowStart));
      meter.textContent = `.curva test · ${fps} fps · ${stutters} tirones`;
      frames = 0;
      windowStart = now;
    }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

const finishProjectTl = (cat) => {
  const first = projectTl[cat];
  if (!first) return;
  first.progress(1);
  const second = projectTl[cat];
  if (second && second !== first) second.progress(1);
  projectTl[cat] = null;
};

const projectHeadingHTML = (proj) => `
  <div class="flex flex-col items-start gap-1 sm:gap-2 w-full">
    <span data-split class="font-sans text-sm sm:text-base md:text-lg lg:text-xl text-brand-orange font-bold lowercase tracking-normal">${t(`project.${proj.id}.subtitle`)}</span>
    <span data-split class="font-sans text-5xl sm:text-6xl md:text-7xl lg:text-[84px] font-bold lowercase tracking-tight text-brand-text m-0 leading-[0.95] break-words">${t(`project.${proj.id}.title`)}</span>
  </div>
`;

const sectionHeadingHTML = (cat) => `
  <span data-i18n="section.${cat}.line1" data-split>${t(`section.${cat}.line1`)}</span>
  <span data-i18n="section.${cat}.line2" data-split>${t(`section.${cat}.line2`)}</span>
`;

const showProject = (cat, proj) => {
  const { heading, detail } = els(cat);
  heading.innerHTML = projectHeadingHTML(proj);
  renderInlineDetailContent(cat, proj);
  splitWithin(heading);
  splitWithin(detail);
  forgetDetachedSplits();
  initAutoGallery(cat);
};

window.openInlineProject = (id) => {
  const proj = PROJECTS.find((p) => p.id === id);
  if (!proj) return;
  const cat = proj.category;
  if (activeProjects[cat] === id) return;

  // Only one project open at a time
  Object.keys(activeProjects).forEach((c) => c !== cat && window.closeInlineProject(c, true));
  finishProjectTl(cat);
  activeProjects[cat] = id;

  const { panel, gallery, heading, list, detail, video } = els(cat);

  const tl = timeline({ defaults: { ease: 'page' } });
  const openOutEnd = Math.max(
    leave(tl, visible($$('.split-line', heading)), 0, { yPercent: -LINE, stagger: 0.07 }),
    leave(tl, visible($$('[data-reveal]', list)), 0.05, { y: -20, stagger: 0.06, duration: 0.65 })
  );
  // Darkens while the list leaves, fully dark just as the project arrives
  dimBg(tl, video, true, 0, Math.max(0.9, openOutEnd));
  tl.call(() => {
      list.classList.add('hidden');
      delete gallery.dataset.closing;
      gallery.innerHTML = '';
      gsap.set(gallery, { autoAlpha: 1, y: 0 });
      panel.classList.add('has-project'); // carousel on top, text below
      detail.classList.remove('hidden');
      detail.scrollTop = 0;
      showProject(cat, proj);
      // Title first, then images, then the description line by line, then details and buttons
      const tin = timeline({ defaults: { ease: 'reveal' } })
        .fromTo($$('.split-line', heading), { yPercent: LINE }, { yPercent: 0, duration: DUR.slow, stagger: 0.08 }, 0);
      arrive(tin, $$('.split-line', detail), 0.35, { yPercent: LINE, stagger: 0.09, duration: 1.2 });
      arrive(tin, $$('[data-reveal=""]', detail), 0.7, { y: 24, stagger: 0.15, duration: 1 });
      projectTl[cat] = tin;
      revealImages($$('.auto-gallery-track img', gallery), { delay: 0.15 });
    }, null, Math.max(0.5, openOutEnd - 0.08));
  projectTl[cat] = tl;
};

window.closeInlineProject = (cat, instant = false) => {
  if (!activeProjects[cat]) return;
  finishProjectTl(cat);
  activeProjects[cat] = null;

  const { panel, gallery, heading, list, detail, video } = els(cat);
  gallery.dataset.closing = '1';
  gsap.killTweensOf($$('.auto-gallery-track img', gallery));

  // Leaves in the reverse order it arrived: buttons and details, text, images, title
  const tl = timeline({ defaults: { ease: 'page' } });
  const closeOutEnd = Math.max(
    leave(tl, visible($$('[data-reveal=""]', detail)).reverse(), 0, { y: -20, stagger: 0.08 }),
    leave(tl, visible($$('.split-line', detail)).reverse(), 0.05, { yPercent: -LINE, stagger: 0.05 }),
    leave(tl, onScreen($$('.auto-gallery-track img', gallery)), 0.1, { x: -60, stagger: 0.05 }),
    leave(tl, visible($$('.split-line', heading)), 0.2, { yPercent: -LINE, stagger: 0.07 })
  );
  tl.call(() => {
      galleryCleanups[cat]?.();
      galleryCleanups[cat] = null;
      detail.classList.add('hidden');
      detail.innerHTML = '';
      gallery.innerHTML = '';
      panel.classList.remove('has-project');
      heading.innerHTML = sectionHeadingHTML(cat);
      list.classList.remove('hidden');
      splitWithin(heading);
      forgetDetachedSplits();
      const tin = timeline({ defaults: { ease: 'reveal' } })
        .fromTo($$('.split-line', heading), { yPercent: LINE }, { yPercent: 0, duration: DUR.slow, stagger: 0.08 }, 0);
      arrive(tin, $$('[data-reveal]', list), 0.2, { y: 24, stagger: 0.08, duration: 1 });
      projectTl[cat] = tin;
    }, null, Math.max(0.5, closeOutEnd - 0.08));
  // Colour comes back only once the project has gone, rising with the list
  dimBg(tl, video, false, Math.max(0.5, closeOutEnd - 0.2), 1.8);
  projectTl[cat] = tl;
  if (instant) finishProjectTl(cat);
};

function renderInlineDetailContent(cat, proj) {
  const title = t(`project.${proj.id}.title`);
  const tools = proj.tools.join(', ');
  const timelineLabel = t('project.timeline');
  const toolkitLabel = t('project.toolkit');
  const loopImages = [...proj.gallery, ...proj.gallery]; // duplicated for a seamless loop

  $(`#gallery-${cat}`).innerHTML = `
    <div id="auto-gallery-${cat}" class="auto-gallery-container">
      <div class="auto-gallery-track gap-3 sm:gap-4">
        ${loopImages.map((src, idx) => `
          <img src="${src}" alt="${title} ${(idx % proj.gallery.length) + 1}" decoding="async" draggable="false"
            class="shrink-0 select-none block rounded-sm pointer-events-none" />
        `).join('')}
      </div>
    </div>
  `;

  $(`#${cat}-detail-view`).innerHTML = `
    <div class="flex flex-col gap-3.5 sm:gap-5 w-full">
      <div class="mobile-desc-scroll-box w-full" tabindex="0">
        <p data-split class="font-sans text-xs sm:text-lg md:text-xl text-brand-text-muted lowercase leading-relaxed m-0">${t(`project.${proj.id}.desc`)}</p>
      </div>

      <div class="border-t border-brand-text/10 pt-2.5 sm:pt-3" data-reveal>
        <div class="grid grid-cols-2 gap-x-4 gap-y-1 sm:hidden font-sans text-xs text-brand-text-muted lowercase">
          <span class="text-brand-text-muted">${timelineLabel}:</span>
          <span class="text-brand-text-muted">${toolkitLabel}:</span>
          <span class="text-brand-text font-semibold">${proj.year}</span>
          <span class="text-brand-text font-semibold">${tools || '-'}</span>
        </div>
        <div class="hidden sm:flex flex-wrap items-center gap-x-6 gap-y-1.5 font-sans text-base text-brand-text-muted lowercase">
          <div>
            <span class="text-brand-text-muted">${timelineLabel}:</span>
            <span class="text-brand-text font-semibold ml-1.5">${proj.year}</span>
          </div>
          ${tools ? `
            <div class="text-brand-text-muted/40">/</div>
            <div>
              <span class="text-brand-text-muted">${toolkitLabel}:</span>
              <span class="text-brand-text font-semibold ml-1.5">${tools}</span>
            </div>
          ` : ''}
        </div>
      </div>

      <div class="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-4 pt-1 w-full" data-reveal>
        ${proj.behanceUrl ? `
          <a href="${proj.behanceUrl}" target="_blank" rel="noopener noreferrer"
            class="btn btn-behance fx-wipe fx-roll w-full sm:w-auto px-4 sm:px-6 py-2.5 font-sans text-xs sm:text-base font-bold lowercase rounded-sm inline-flex items-center justify-center gap-2 border-0 text-center">
            <span class="sm:hidden">${roll('.behance')}</span>
            <span class="hidden sm:inline">${roll(t('project.behance'))}</span>
            ${ARROW.out()}
          </a>
        ` : ''}
        <button onclick="closeInlineProject('${cat}')"
          class="btn btn-back fx-wipe fx-roll w-full sm:w-auto px-4 sm:px-6 py-2.5 font-sans text-xs sm:text-base font-bold lowercase rounded-sm border-0 inline-flex items-center justify-center gap-2 text-center">
          ${ARROW.back()}
          <span class="sm:hidden">${roll(t('project.back_short'))}</span>
          <span class="hidden sm:inline">${roll(t('project.back'))}</span>
        </button>
      </div>
    </div>
  `;
}

// Gallery: time-based drift (same speed on any screen), slows down on hover,
// can be dragged with inertia or scrolled with the wheel.
function initAutoGallery(cat) {
  galleryCleanups[cat]?.();
  const box = document.getElementById(`auto-gallery-${cat}`);
  if (!box) return;
  const track = box.firstElementChild;
  const imgs = [...track.children];
  const half = imgs.length / 2;
  const AUTO_SPEED = REDUCED ? 0 : 50; // px per second

  let pos = 0;
  let vel = AUTO_SPEED;
  let hovered = false;
  let dragging = false;
  let lastX = 0;
  let lastT = 0;

  const loopWidth = () => imgs[half].offsetLeft - imgs[0].offsetLeft;
  const tick = (time, deltaMs) => {
    const dt = Math.min(deltaMs, 50);
    if (!dragging) {
      const target = hovered ? 0 : AUTO_SPEED;
      vel += (target - vel) * (1 - Math.exp(-dt / (hovered ? 450 : 900)));
      pos += (vel * dt) / 1000;
    }
    const w = loopWidth();
    if (w > 0) pos = ((pos % w) + w) % w;
    track.style.transform = `translate3d(${-pos}px,0,0)`;
  };
  gsap.ticker.add(tick);

  const handlers = {
    pointerenter: (e) => { if (e.pointerType === 'mouse') hovered = true; },
    pointerleave: () => { if (!dragging) hovered = false; },
    pointerdown: (e) => {
      dragging = true;
      hovered = true;
      vel = 0;
      lastX = e.clientX;
      lastT = performance.now();
      box.setPointerCapture(e.pointerId);
      box.classList.add('is-dragging');
    },
    pointermove: (e) => {
      if (!dragging) return;
      const now = performance.now();
      const dx = e.clientX - lastX;
      pos -= dx;
      vel = gsap.utils.interpolate(vel, (-dx / Math.max(1, now - lastT)) * 1000, 0.5);
      lastX = e.clientX;
      lastT = now;
    },
    pointerup: (e) => {
      if (!dragging) return;
      dragging = false;
      box.classList.remove('is-dragging');
      if (e.pointerType !== 'mouse') hovered = false;
    },
    wheel: (e) => {
      e.preventDefault();
      pos += (Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY) * 0.8;
    }
  };
  handlers.pointercancel = handlers.pointerup;
  Object.entries(handlers).forEach(([evt, fn]) => box.addEventListener(evt, fn, evt === 'wheel' ? { passive: false } : undefined));

  galleryCleanups[cat] = () => {
    gsap.ticker.remove(tick);
    Object.entries(handlers).forEach(([evt, fn]) => box.removeEventListener(evt, fn));
  };
}

// ==========================================================================
// LANGUAGE
// ==========================================================================
const setLangButtons = (lang) => {
  $$('.lang-toggle-btn').forEach((btn) => {
    const on = btn.dataset.lang === lang;
    btn.classList.toggle('is-current', on);
    btn.setAttribute('aria-pressed', on);
  });
};

// Swap every text on the page to another language (no animation)
const applyLanguage = (lang) => {
  currentLang = lang;
  try { localStorage.setItem('portfolio_lang', lang); } catch (e) {}
  document.documentElement.lang = lang;
  setLangButtons(lang);

  translateContent();
  renderProjectsLists();

  // Re-render any open project in the new language
  Object.entries(activeProjects).forEach(([cat, id]) => {
    const proj = id && PROJECTS.find((p) => p.id === id);
    if (!proj) return;
    finishProjectTl(cat);
    showProject(cat, proj);
  });
  forgetDetachedSplits();
};

// Animated switch: what is on screen leaves through its masks, the text is swapped
// while hidden, and the new language rises in with the same curves as everything else.
let langTl = null;
const finishLangTl = () => {
  const first = langTl;
  if (!first) return;
  first.progress(1);
  if (langTl && langTl !== first) langTl.progress(1);
  langTl = null;
};

let langTarget = null; // language already on its way (a switch can be mid-animation)

window.changeLanguage = (lang) => {
  if (!introDone) return applyLanguage(lang);
  if (lang === (langTarget ?? currentLang)) return;
  finishLangTl(); // may complete an earlier switch (which clears langTarget)
  langTarget = lang;
  setLangButtons(lang);

  const panel = panels[current];
  // Everything that reads as text on screen right now
  const lines = () => [...linesOf(panel), ...visible($$('#top-nav .roll, #site-footer .roll'))];
  const items = () => [...itemsOf(panel), ...(menuOpen ? $$('.mobile-item') : [])];

  langSwitching = true;
  langTl = timeline({ defaults: { ease: 'page' } });
  const langOutEnd = Math.max(
    leave(langTl, lines(), 0, { yPercent: -LINE, stagger: 0.02, duration: 0.6 }),
    leave(langTl, items(), 0, { y: -12, stagger: 0.015, duration: 0.55 })
  );
  langTl.call(() => {
      applyLanguage(lang);
      // New elements start hidden in the same frame, then rise in
      const newLines = lines();
      const newItems = items();
      gsap.set(newLines, { yPercent: LINE });
      gsap.set(newItems, { autoAlpha: 0, y: 16 });
      langTl = timeline({ defaults: { ease: 'reveal' }, onComplete: () => { langTl = null; langTarget = null; } })
        .to(newLines, { yPercent: 0, duration: 1, stagger: 0.03 }, 0)
        .call(() => { langSwitching = false; }, null, 0.4);
      arrive(langTl, newItems, 0.1, { y: 16, stagger: 0.02, duration: 0.8 });
    }, null, Math.max(0.45, langOutEnd - 0.08));
};

// ==========================================================================
// MOBILE MENU
// ==========================================================================
const overlay = $('#mobile-menu-overlay');

window.toggleMobileMenu = () => (menuOpen ? window.closeMobileMenu() : openMobileMenu());

const openMobileMenu = () => {
  menuOpen = true;
  gsap.killTweensOf([overlay, '.mobile-item']);
  overlay.classList.remove('hidden');
  overlay.classList.add('flex');
  timeline()
    .fromTo(overlay, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.45, ease: 'fade' }, 0)
    .fromTo('.mobile-item', { autoAlpha: 0, yPercent: 60 }, { autoAlpha: 1, yPercent: 0, duration: 0.9, ease: 'reveal', stagger: 0.06 }, 0.1);
  $('#mobile-menu-btn').innerHTML = icon(ICONS.x, 'w-6 h-6');
};

window.closeMobileMenu = () => {
  if (!menuOpen) return;
  menuOpen = false;
  gsap.killTweensOf([overlay, '.mobile-item']);
  const menuTl = timeline({ onComplete: () => { overlay.classList.add('hidden'); overlay.classList.remove('flex'); } })
    .to(overlay, { autoAlpha: 0, duration: 0.55, ease: 'fadeOut' }, 0.25);
  leave(menuTl, $$('.mobile-item'), 0, { y: -16, stagger: 0.05, duration: 0.55 });
  $('#mobile-menu-btn').innerHTML = icon(ICONS.menu, 'w-6 h-6');
};

// ==========================================================================
// CURSOR (difference blend), eased toward the pointer
// ==========================================================================
const initPointerEffects = () => {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  const cursor = $('#custom-cursor');
  gsap.set(cursor, { xPercent: -50, yPercent: -50 });
  const curX = gsap.quickTo(cursor, 'x', { duration: 0.35, ease: 'power3' });
  const curY = gsap.quickTo(cursor, 'y', { duration: 0.35, ease: 'power3' });
  let shown = false;

  window.addEventListener('mousemove', (e) => {
    if (!shown) {
      shown = true;
      gsap.set(cursor, { x: e.clientX, y: e.clientY });
      gsap.to(cursor, { opacity: 1, duration: 0.3, ease: 'fade' });
    }
    curX(e.clientX);
    curY(e.clientY);
  });
  document.documentElement.addEventListener('mouseleave', () => {
    shown = false;
    gsap.to(cursor, { opacity: 0, duration: 0.3, ease: 'fade' });
  });

  let big = false;
  document.addEventListener('mouseover', (e) => {
    const hit = !!e.target.closest?.('a, button, [role="button"], .auto-gallery-container');
    if (hit === big) return;
    big = hit;
    gsap.to(cursor, { width: hit ? 56 : 14, height: hit ? 56 : 14, duration: DUR.base, ease: hit ? 'hoverIn' : 'hoverOut', overwrite: 'auto' });
  });
};

// ==========================================================================
// LOADING SEQUENCE → INTRO
// ==========================================================================
const runIntro = async () => {
  window.__introStarted = true;
  const loader = $('#loader');
  const count = $('#loader-count');
  const bar = $('#loader-bar');
  const heroVideo = loadVideo(0);

  // Counter follows real milestones: fonts, then the first video being playable
  const progress = { v: 0 };
  let target = 0;
  const render = () => {
    count.textContent = Math.round(progress.v * 100);
    bar.style.transform = `scaleX(${progress.v})`;
  };
  const advance = (v, onComplete) => {
    target = Math.max(target, v);
    gsap.to(progress, { v: target, duration: REDUCED ? 0 : 0.7, ease: 'page', overwrite: true, onUpdate: render, onComplete });
  };

  advance(0.2);
  const withTimeout = (promise, ms) => Promise.race([promise, new Promise((r) => setTimeout(r, ms))]);
  const fonts = withTimeout(document.fonts?.ready ?? Promise.resolve(), 3000).then(() => { advance(0.45); });
  const video = new Promise((resolve) => {
    if (heroVideo.readyState >= 3) return resolve();
    heroVideo.addEventListener('loadeddata', () => advance(0.75), { once: true });
    heroVideo.addEventListener('canplay', resolve, { once: true });
    setTimeout(resolve, 4000);
  });
  const minTime = new Promise((r) => setTimeout(r, REDUCED ? 0 : 1100));
  await Promise.all([fonts, video, minTime]);
  await new Promise((resolve) => advance(1, resolve));

  // Text can be split now that the real font is in
  fontsReady = true;
  splitWithin(document.body);

  fitTicker();
  const heroLines = linesOf(panels[0]);
  const heroItems = itemsOf(panels[0]);
  const navItems = $$('.nav-intro');
  gsap.set(heroLines, { yPercent: LINE });
  gsap.set(heroItems, { autoAlpha: 0, y: 24 });
  gsap.set(navItems, { autoAlpha: 0, y: -16 });
  gsap.set('#site-footer', { yPercent: 100 });
  gsap.set('#scroll-track', { autoAlpha: 0 });
  gsap.set(loader, { clipPath: 'inset(0% 0% 0% 0%)' });
  heroVideo.play().catch(() => {});

  timeline({ onComplete: () => { loader.remove(); window.__introDone = true; } })
    .to('.loader-anim', { yPercent: -110, duration: 0.6, ease: 'page', stagger: 0.05 }, 0)
    .to(loader, { clipPath: 'inset(0% 0% 100% 0%)', duration: DUR.slow, ease: 'page' }, 0.35)
    .fromTo(crt.mediaOf(0), { scale: 1.3 }, { scale: 1, duration: 2, ease: 'reveal' }, 0.35)
    .to(heroLines, { yPercent: 0, duration: DUR.slow, ease: 'reveal', stagger: 0.08 }, 0.8)
    .to(heroItems, { y: 0, duration: 1, ease: 'reveal', stagger: 0.12 }, 1.05)
    .to(heroItems, { autoAlpha: 1, duration: 0.8, ease: 'fade', stagger: 0.12 }, 1.05)
    .to(navItems, { autoAlpha: 1, y: 0, duration: 0.9, ease: 'reveal', stagger: 0.05 }, 0.95)
    .to('#site-footer', { yPercent: 0, duration: 0.9, ease: 'reveal' }, 0.95)
    .to('#scroll-track', { autoAlpha: 1, duration: DUR.base, ease: 'fade' }, 1.2)
    .call(() => {
      introDone = true;
      loadVideo(1);
    }, null, 1.3);
};

// ==========================================================================
// INIT
// ==========================================================================
const init = () => {
  // On touch devices open the CV in a new tab instead of forcing a download
  if (window.matchMedia('(hover: none) and (pointer: coarse)').matches) {
    $$('a[href$="_CV.pdf"]').forEach((a) => a.removeAttribute('download'));
  }

  gsap.set([...panels.slice(1), ...bgs.slice(1)], { autoAlpha: 0 });

  // Bend the interface with the tube where the browser handles SVG filters well:
  // desktop Chromium and Firefox. Elsewhere it stays flat (scanlines and glow still apply).
  // Test mode: add ?curva (or ?curve) to the address to force it in any browser,
  // with a small frame-rate readout to judge whether it stays smooth.
  const ua = navigator.userAgent;
  const params = new URLSearchParams(location.search);
  const forceCurve = params.has('curva') || params.has('curve');
  const curveEngine = /Chrome\/\d+|Firefox\/\d+/.test(ua); // Chromium and Firefox hold 60 fps with it
  const canCurveUi = forceCurve || (curveEngine && !/Mobile|Android/.test(ua) && window.matchMedia('(hover: hover) and (pointer: fine)').matches);
  if (canCurveUi) {
    try { initUiCurve($('#ui-layer'), CURVE); } catch (e) { console.warn('Interface curvature unavailable', e); }
  }
  if (forceCurve) initFpsMeter();
  applyLanguage(currentLang);
  initTicker();
  initPanelControls();
  initPointerEffects();
  runIntro();
};

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();
