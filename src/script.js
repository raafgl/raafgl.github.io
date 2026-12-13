import { PROJECTS, WORKED_FOR_BRANDS } from './data.js';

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
CustomEase.create('fade', '.215,.61,.355,1');     // opacity

const DUR = { fast: 0.4, base: 0.6, slow: 1.1 };
const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const SPEED = REDUCED ? 12 : 1; // with "reduce motion" every sequence plays near-instantly
const timeline = (vars) => gsap.timeline(vars).timeScale(SPEED);
const LINE = 120; // % a masked line travels: a bit over 100 so descenders hide too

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
    'project.view_project': 'view project',
    'project.timeline': '.timeline',
    'project.toolkit': '.toolkit',
    'project.behance': '.behance project',
    'project.back': '.back to projects',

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
    'project.view_project': 'ver proyecto',
    'project.timeline': '.cronología',
    'project.toolkit': '.herramientas',
    'project.behance': '.proyecto en behance',
    'project.back': '.volver a proyectos',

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

const icon = (paths, cls) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="${cls}" aria-hidden="true">${paths}</svg>`;
const ICONS = {
  menu: '<path d="M4 6h16"/><path d="M4 12h16"/><path d="M4 18h16"/>',
  x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  arrowRight: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>'
};

// Label that rolls up on hover (second copy is hidden from screen readers)
// (wrapped in a mask so the whole label can also slide out/in when the language changes)
const roll = (text) => `<span class="roll-mask"><span class="roll"><span>${text}</span><span aria-hidden="true">${text}</span></span></span>`;

// ==========================================================================
// SPLIT TEXT: every [data-split] element is cut into masked lines
// ==========================================================================
let fontsReady = false;
const splits = new Map();

const splitEl = (el) => {
  splits.get(el)?.revert();
  splits.set(el, SplitText.create(el, { type: 'lines', mask: 'lines', linesClass: 'split-line', autoSplit: true }));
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
  // In Spanish "diseñador" goes above the rotating word
  const wrapper = $('#hero-heading-wrapper');
  wrapper.classList.toggle('flex-col-reverse', currentLang === 'es');
  wrapper.classList.toggle('flex-col', currentLang !== 'es');
};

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

const linesOf = (panel) => visible($$('.split-line, .ticker-word.is-current', panel));
const itemsOf = (panel) => visible($$('[data-reveal]', panel));
const bgOf = (panel) => $('.section-bg', panel);
const videoOf = (panel) => $('video', panel);

const loadVideo = (i) => {
  const v = panels[i] && videoOf(panels[i]);
  if (v && !v.getAttribute('src') && v.dataset.src) {
    v.preload = 'auto';
    v.src = v.dataset.src;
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
  gsap.set(to, { autoAlpha: 1, zIndex: 2 });
  gsap.set(from, { zIndex: 1 });
  const toLines = linesOf(to);
  const toItems = itemsOf(to);
  gsap.set(toLines, { yPercent: LINE * dir });
  gsap.set(toItems, { autoAlpha: 0, y: 30 * dir });

  // The old panel is fully covered once the wipe ends: clean it up and accept the
  // next move then, while the new text finishes its soft tail.
  const settle = () => {
    gsap.set(from, { autoAlpha: 0, zIndex: 0 });
    gsap.set(bgOf(from), { yPercent: 0 });
    gsap.set(to, { zIndex: 1 });
    videoOf(from)?.pause();
    [wrapIndex(next - 1), wrapIndex(next + 1)].forEach(loadVideo); // warm up the neighbours
    animating = false;
    if (pending) {
      const { index, dir: queuedDir } = pending;
      pending = null;
      goTo(index, queuedDir);
    }
  };

  timeline({ defaults: { ease: 'page', overwrite: 'auto' } })
    // outgoing: text leaves through its mask, background drifts away
    .to(fromLines, { yPercent: -LINE * dir, duration: 0.55, stagger: 0.04 }, 0)
    .to(fromItems, { autoAlpha: 0, y: -24 * dir, duration: 0.45, stagger: 0.02, ease: 'fade' }, 0)
    .to(bgOf(from), { yPercent: -14 * dir, duration: DUR.slow }, 0)
    // incoming: background wipes in over it while its video settles
    .fromTo(bgOf(to),
      { clipPath: dir > 0 ? 'inset(100% 0% 0% 0%)' : 'inset(0% 0% 100% 0%)', yPercent: 0 },
      { clipPath: 'inset(0% 0% 0% 0%)', duration: DUR.slow }, 0)
    .fromTo(videoOf(to), { scale: 1.25 }, { scale: 1, duration: 1.6, ease: 'reveal' }, 0)
    // incoming text rises while the old one is still finishing
    .to(toLines, { yPercent: 0, duration: DUR.slow, ease: 'reveal', stagger: 0.07 }, 0.45)
    .to(toItems, { autoAlpha: 1, y: 0, duration: 0.9, ease: 'reveal', stagger: 0.035 }, 0.6)
    .add(indicatorTween(prevIndex, next, dir), 0)
    .call(settle, null, DUR.slow);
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
      .to(out, { yPercent: -LINE, duration: 0.55, ease: 'page' }, 0)
      .fromTo(inn, { yPercent: LINE }, { yPercent: 0, duration: DUR.slow, ease: 'reveal' }, 0.3);
  }, 3000);
};

// ==========================================================================
// PROJECT LISTS & CLIENTS
// ==========================================================================
const renderProjectsLists = () => {
  const viewLabel = t('project.view_project');
  ['branding', 'interface', 'print'].forEach((category) => {
    $(`#${category}-grid`).innerHTML = PROJECTS.filter((p) => p.category === category).map((proj) => `
      <div onclick="openInlineProject('${proj.id}')" data-project="${proj.id}" data-reveal role="button" tabindex="0"
        class="proj-row fx-wipe fx-roll text-brand-text py-3 px-2 sm:px-4 rounded-sm flex flex-wrap sm:flex-nowrap justify-between items-baseline sm:items-center w-full gap-2">
        <h3 class="font-sans text-xl md:text-2xl font-bold lowercase tracking-tight break-words max-w-full">${roll(t(`project.${proj.id}.title`))}</h3>
        <span class="proj-cta inline-flex items-center gap-1 font-sans text-xs sm:text-sm uppercase tracking-wider text-brand-orange font-extrabold whitespace-nowrap">
          ${viewLabel} ${icon(ICONS.arrowRight, 'w-3 h-3 sm:w-4 sm:h-4 inline')}
        </span>
      </div>
    `).join('');
  });

  $('#worked-for-grid').innerHTML = WORKED_FOR_BRANDS.map((brand) => `
    <a href="${brand.url}" target="_blank" rel="noopener noreferrer" data-reveal
      class="chip fx-wipe py-1 px-2.5 text-[14px] md:text-[16px] border border-white/10 rounded-sm font-bold block">${brand.name}</a>
  `).join('');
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
// INLINE PROJECT VIEW: one interruptible sequence for open and for close
// ==========================================================================
const activeProjects = { branding: null, interface: null, print: null };
const projectTl = { branding: null, interface: null, print: null };
const galleryCleanups = { branding: null, interface: null, print: null };

const els = (cat) => ({
  heading: $(`#heading-${cat}`),
  list: $(`#${cat}-list-view`),
  detail: $(`#${cat}-detail-view`),
  video: $(`#video-${cat}`)
});

// Jump any running open/close sequence of this section to its end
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
    <span data-split class="font-sans text-5xl sm:text-6xl md:text-7xl lg:text-[84px] font-black lowercase tracking-tight text-brand-text m-0 leading-[0.95] break-words">${t(`project.${proj.id}.title`)}</span>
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

  const { heading, list, detail, video } = els(cat);
  video?.classList.add('is-dimmed');

  const tl = timeline({ defaults: { ease: 'page' } })
    .to(visible($$('.split-line', heading)), { yPercent: -LINE, duration: 0.5, stagger: 0.05 }, 0)
    .to(visible($$('[data-reveal]', list)), { autoAlpha: 0, y: -18, duration: 0.4, stagger: 0.04, ease: 'fade' }, 0)
    .call(() => {
      list.classList.add('hidden');
      detail.classList.remove('hidden');
      detail.scrollTop = 0;
      showProject(cat, proj);
      projectTl[cat] = timeline({ defaults: { ease: 'reveal' } })
        .fromTo($$('.split-line', heading), { yPercent: LINE }, { yPercent: 0, duration: 1, stagger: 0.07 }, 0)
        .fromTo($$('.auto-gallery-track img', detail), { autoAlpha: 0, x: 90 }, { autoAlpha: 1, x: 0, duration: DUR.slow, stagger: 0.06 }, 0.05)
        .fromTo($$('.split-line', detail), { yPercent: LINE }, { yPercent: 0, duration: 1, stagger: 0.04 }, 0.15)
        .fromTo($$('[data-reveal=""]', detail), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.07 }, 0.3);
    }, null, 0.48);
  projectTl[cat] = tl;
};

window.closeInlineProject = (cat, instant = false) => {
  if (!activeProjects[cat]) return;
  finishProjectTl(cat);
  activeProjects[cat] = null;

  const { heading, list, detail, video } = els(cat);
  video?.classList.remove('is-dimmed');

  const tl = timeline({ defaults: { ease: 'page' } })
    .to(visible($$('.split-line', heading)), { yPercent: -LINE, duration: 0.45, stagger: 0.04 }, 0)
    .to(visible($$('.split-line', detail)), { yPercent: -LINE, duration: 0.4 }, 0)
    .to(visible($$('.auto-gallery-track img, [data-reveal=""]', detail)), { autoAlpha: 0, y: -16, duration: 0.4, stagger: 0.015, ease: 'fade' }, 0)
    .call(() => {
      galleryCleanups[cat]?.();
      galleryCleanups[cat] = null;
      detail.classList.add('hidden');
      detail.innerHTML = '';
      heading.innerHTML = sectionHeadingHTML(cat);
      list.classList.remove('hidden');
      splitWithin(heading);
      forgetDetachedSplits();
      projectTl[cat] = timeline({ defaults: { ease: 'reveal' } })
        .fromTo($$('.split-line', heading), { yPercent: LINE }, { yPercent: 0, duration: 1, stagger: 0.07 }, 0)
        .fromTo($$('[data-reveal]', list), { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.05 }, 0.1);
    }, null, 0.45);
  projectTl[cat] = tl;
  if (instant) finishProjectTl(cat);
};

function renderInlineDetailContent(cat, proj) {
  const title = t(`project.${proj.id}.title`);
  const tools = proj.tools.join(', ');
  const timelineLabel = t('project.timeline');
  const toolkitLabel = t('project.toolkit');
  const loopImages = [...proj.gallery, ...proj.gallery]; // duplicated for a seamless loop

  $(`#${cat}-detail-view`).innerHTML = `
    <div class="w-full overflow-hidden select-none" data-reveal="gallery">
      <div id="auto-gallery-${cat}" class="auto-gallery-container py-1">
        <div class="auto-gallery-track gap-3 sm:gap-4">
          ${loopImages.map((src, idx) => `
            <img src="${src}" alt="${title} ${(idx % proj.gallery.length) + 1}" decoding="async" draggable="false"
              class="h-40 sm:h-52 md:h-60 lg:h-64 aspect-[16/10] object-cover shrink-0 select-none block rounded-sm pointer-events-none" />
          `).join('')}
        </div>
      </div>
    </div>

    <div class="flex flex-col gap-3.5 sm:gap-5 w-full">
      <div class="mobile-desc-scroll-box w-full">
        <p data-split class="font-sans text-xs sm:text-lg md:text-xl text-brand-text-muted lowercase leading-relaxed m-0">${t(`project.${proj.id}.desc`)}</p>
      </div>

      <div class="border-t border-white/10 pt-2.5 sm:pt-3" data-reveal>
        <div class="grid grid-cols-2 gap-x-4 gap-y-1 sm:hidden font-sans text-xs text-brand-text-muted lowercase">
          <span class="text-white/50">${timelineLabel}</span>
          <span class="text-white/50">${toolkitLabel}</span>
          <span class="text-brand-text font-semibold">${proj.year}</span>
          <span class="text-brand-text font-semibold">${tools || '-'}</span>
        </div>
        <div class="hidden sm:flex flex-wrap items-center gap-x-6 gap-y-1.5 font-sans text-base text-brand-text-muted lowercase">
          <div>
            <span class="text-white/50">${timelineLabel}:</span>
            <span class="text-brand-text font-semibold ml-1.5">${proj.year}</span>
          </div>
          ${tools ? `
            <div class="text-white/20">/</div>
            <div>
              <span class="text-white/50">${toolkitLabel}:</span>
              <span class="text-brand-text font-semibold ml-1.5">${tools}</span>
            </div>
          ` : ''}
        </div>
      </div>

      <div class="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-4 pt-1 w-full" data-reveal>
        ${proj.behanceUrl ? `
          <a href="${proj.behanceUrl}" target="_blank" rel="noopener noreferrer"
            class="btn w-full sm:w-auto px-4 sm:px-6 py-2.5 bg-[#053eff] hover:bg-[#002fcc] text-white font-sans text-xs sm:text-base font-bold lowercase tracking-wider rounded-sm inline-flex items-center justify-center border-0 text-center">
            <span class="sm:hidden">behance</span>
            <span class="hidden sm:inline">${t('project.behance')}</span>
          </a>
        ` : ''}
        <button onclick="closeInlineProject('${cat}')"
          class="btn w-full sm:w-auto px-4 sm:px-6 py-2.5 bg-brand-orange hover:bg-brand-orange-hover text-white font-sans text-xs sm:text-base font-bold lowercase tracking-wider rounded-sm border-0 inline-flex items-center justify-center text-center">
          <span class="sm:hidden">back</span>
          <span class="hidden sm:inline">${t('project.back')}</span>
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
    btn.style.setProperty('opacity', btn.dataset.lang === lang ? '1' : '0.5', 'important');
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
  langTl = timeline({ defaults: { ease: 'page' } })
    .to(lines(), { yPercent: -LINE, duration: 0.45, stagger: 0.015 }, 0)
    .to(items(), { autoAlpha: 0, y: -12, duration: 0.35, stagger: 0.01, ease: 'fade' }, 0)
    .call(() => {
      applyLanguage(lang);
      // New elements start hidden in the same frame, then rise in
      const newLines = lines();
      const newItems = items();
      gsap.set(newLines, { yPercent: LINE });
      gsap.set(newItems, { autoAlpha: 0, y: 16 });
      langTl = timeline({ defaults: { ease: 'reveal' }, onComplete: () => { langTl = null; langTarget = null; } })
        .to(newLines, { yPercent: 0, duration: 1, stagger: 0.03 }, 0)
        .to(newItems, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.02 }, 0.1)
        .call(() => { langSwitching = false; }, null, 0.4);
    }, null, 0.5);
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
  timeline({ onComplete: () => { overlay.classList.add('hidden'); overlay.classList.remove('flex'); } })
    .to('.mobile-item', { autoAlpha: 0, yPercent: -30, duration: 0.35, ease: 'page', stagger: 0.03 }, 0)
    .to(overlay, { autoAlpha: 0, duration: 0.4, ease: 'fade' }, 0.15);
  $('#mobile-menu-btn').innerHTML = icon(ICONS.menu, 'w-6 h-6');
};

// ==========================================================================
// CURSOR (difference blend) & SPOTLIGHT, both eased toward the pointer
// ==========================================================================
const initPointerEffects = () => {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  const stage = $('#stage');
  const spot = { x: -1000, y: -1000 };
  const applySpot = () => {
    stage.style.setProperty('--mouse-x', `${spot.x}px`);
    stage.style.setProperty('--mouse-y', `${spot.y}px`);
  };
  const spotX = gsap.quickTo(spot, 'x', { duration: 0.8, ease: 'power3', onUpdate: applySpot });
  const spotY = gsap.quickTo(spot, 'y', { duration: 0.8, ease: 'power3', onUpdate: applySpot });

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
      Object.assign(spot, { x: e.clientX, y: e.clientY });
    }
    curX(e.clientX);
    curY(e.clientY);
    spotX(e.clientX);
    spotY(e.clientY);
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
  const heroVideo = videoOf(panels[0]);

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

  const heroLines = linesOf(panels[0]);
  const navItems = $$('.nav-intro');
  gsap.set(heroLines, { yPercent: LINE });
  gsap.set(navItems, { autoAlpha: 0, y: -16 });
  gsap.set('#site-footer', { yPercent: 100 });
  gsap.set('#scroll-track', { autoAlpha: 0 });
  gsap.set(loader, { clipPath: 'inset(0% 0% 0% 0%)' });
  heroVideo.play().catch(() => {});

  timeline({ onComplete: () => { loader.remove(); window.__introDone = true; } })
    .to('.loader-anim', { yPercent: -110, duration: 0.6, ease: 'page', stagger: 0.05 }, 0)
    .to(loader, { clipPath: 'inset(0% 0% 100% 0%)', duration: DUR.slow, ease: 'page' }, 0.35)
    .fromTo(heroVideo, { scale: 1.3 }, { scale: 1, duration: 2, ease: 'reveal' }, 0.35)
    .to(heroLines, { yPercent: 0, duration: DUR.slow, ease: 'reveal', stagger: 0.08 }, 0.8)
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
  const cvLink = $('a[data-i18n="footer.curriculum"]');
  if (cvLink && window.matchMedia('(hover: none) and (pointer: coarse)').matches) cvLink.removeAttribute('download');

  gsap.set(panels.slice(1), { autoAlpha: 0 });
  applyLanguage(currentLang);
  initTicker();
  initPanelControls();
  initPointerEffects();
  runIntro();
};

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();
