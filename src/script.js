import { PROJECTS, WORKED_FOR_BRANDS } from './data.js';

// ==========================================================================
// TRANSLATIONS
// ==========================================================================
const translations = {
  en: {
    'nav.branding': '.branding',
    'nav.interface': '.ui/ux',
    'nav.print': '.print',
    'nav.worked_for': '.worked for',
    'hero.ticker0': '.visual',
    'hero.ticker1': '.branding',
    'hero.ticker2': '.ui/ux',
    'hero.ticker3': '.print',
    'hero.ticker4': '.visual',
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
    'nav.branding': '.branding',
    'nav.interface': '.ui/ux',
    'nav.print': '.editorial',
    'nav.worked_for': '.clientes',
    'hero.ticker0': '.gráfico',
    'hero.ticker1': '.branding',
    'hero.ticker2': '.ui/ux',
    'hero.ticker3': '.editorial',
    'hero.ticker4': '.gráfico',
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

// Language preference (storage can be unavailable in some browsers/viewers)
let currentLang = 'en';
try { currentLang = localStorage.getItem('portfolio_lang') || 'en'; } catch (e) {}

const t = (key) => translations[currentLang]?.[key] ?? translations.en[key] ?? key;

const translateContent = () => {
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    el.innerText = t(el.getAttribute('data-i18n'));
  });
  // In Spanish "diseñador" goes above the rotating word
  const wrapper = document.getElementById('hero-heading-wrapper');
  if (wrapper) {
    wrapper.classList.toggle('flex-col-reverse', currentLang === 'es');
    wrapper.classList.toggle('flex-col', currentLang !== 'es');
  }
};

// ==========================================================================
// ICONS (inline SVG, Lucide style)
// ==========================================================================
const icon = (paths, cls) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="${cls}" aria-hidden="true">${paths}</svg>`;
const ICONS = {
  menu: '<path d="M4 6h16"/><path d="M4 12h16"/><path d="M4 18h16"/>',
  x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  arrowRight: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>'
};

// ==========================================================================
// SECTION SCROLLING & NAVIGATION
// ==========================================================================
const SEGMENTS = ['welcome', 'branding', 'interface', 'print', 'worked-for'];
const NAV_IDS = { branding: 'nav-branding', interface: 'nav-interface', print: 'nav-print', 'worked-for': 'nav-worked-for' };
let activeSegment = 'welcome';

const getContainer = () => document.getElementById('scroll-container');
const getSectionHeight = (container) => container.querySelector('.scroll-section')?.clientHeight || container.clientHeight;

window.scrollToSegment = (index) => {
  const container = getContainer();
  const sections = document.querySelectorAll('.scroll-section');
  if (!container || index < 0 || index >= sections.length) return;

  const startY = container.scrollTop;
  const distance = index * getSectionHeight(container) - startY;
  if (Math.abs(distance) < 5) return;

  const duration = 400;
  const easing = (p) => (p < 0.5 ? 8 * p ** 4 : 1 - Math.pow(-2 * p + 2, 4) / 2); // easeInOutQuart
  let start = null;

  // Disable CSS snap while animating to avoid conflicts
  container.style.scrollSnapType = 'none';
  const step = (now) => {
    if (start === null) start = now;
    const progress = Math.min((now - start) / duration, 1);
    container.scrollTop = startY + distance * easing(progress);
    if (progress < 1) requestAnimationFrame(step);
    else container.style.scrollSnapType = 'y mandatory';
  };
  requestAnimationFrame(step);
};

const updateNavigationHighlight = () => {
  Object.entries(NAV_IDS).forEach(([seg, id]) => {
    const el = document.getElementById(id);
    if (!el) return;
    const active = seg === activeSegment;
    el.classList.toggle('bg-brand-orange', active);
    el.classList.toggle('text-brand-orange-light', active);
    ['text-zinc-400', 'hover:bg-brand-orange', 'hover:text-brand-orange-light', 'bg-transparent']
      .forEach((c) => el.classList.toggle(c, !active));
  });
};

const handleScrollTracker = () => {
  const container = getContainer();
  const scrollY = container.scrollTop;
  const newActive = SEGMENTS[Math.round(scrollY / getSectionHeight(container))] || 'welcome';
  if (newActive !== activeSegment) {
    activeSegment = newActive;
    updateNavigationHighlight();
  }
  const maxScroll = container.scrollHeight - container.clientHeight;
  const percent = maxScroll > 0 ? scrollY / maxScroll : 0;
  const indicator = document.getElementById('scroll-indicator');
  if (indicator) indicator.style.transform = `translateY(${percent * 400}%)`;
};

// ==========================================================================
// PROJECT LISTS & CLIENTS
// ==========================================================================
const renderProjectsLists = () => {
  const viewLabel = t('project.view_project');
  ['branding', 'interface', 'print'].forEach((category) => {
    const grid = document.getElementById(`${category}-grid`);
    if (!grid) return;
    grid.innerHTML = PROJECTS.filter((p) => p.category === category).map((proj) => `
      <div
        onclick="openInlineProject('${proj.id}')"
        class="bg-transparent border-0 hover:bg-white text-brand-text hover:text-brand-surface py-3 px-2 sm:px-4 transition-all duration-300 cursor-pointer rounded-sm group flex flex-wrap sm:flex-nowrap justify-between items-baseline sm:items-center w-full gap-2"
      >
        <h3 class="font-sans text-xl md:text-2xl font-bold lowercase tracking-tight break-words max-w-full">${t(`project.${proj.id}.title`)}</h3>
        <span class="inline-flex items-center gap-1 font-sans text-xs sm:text-sm uppercase tracking-wider text-brand-orange group-hover:text-brand-surface font-extrabold transition-all whitespace-nowrap">
          ${viewLabel} ${icon(ICONS.arrowRight, 'w-3 h-3 sm:w-4 sm:h-4 inline')}
        </span>
      </div>
    `).join('');
  });

  const workedGrid = document.getElementById('worked-for-grid');
  if (workedGrid) {
    workedGrid.innerHTML = WORKED_FOR_BRANDS.map((brand) => `
      <a href="${brand.url}" target="_blank" rel="noopener noreferrer" class="py-1 px-2.5 text-[14px] md:text-[16px] border border-white/10 hover:bg-white hover:text-brand-surface hover:border-white rounded-sm transition-all cursor-pointer font-bold block">
        ${brand.name}
      </a>
    `).join('');
  }
};

// ==========================================================================
// INLINE PROJECT VIEW (title swap, dimmed video, auto-scrolling gallery)
// ==========================================================================
const activeInlineProjects = { branding: null, interface: null, print: null };
const galleryCleanups = { branding: null, interface: null, print: null };
const EASE = 'cubic-bezier(0.16, 1, 0.3, 1)';

const fade = (el, seconds, opacity, transform) => {
  el.style.transition = `opacity ${seconds}s ${EASE}, transform ${seconds}s ${EASE}`;
  el.style.opacity = opacity;
  el.style.transform = transform;
};

const projectHeadingHTML = (proj) => `
  <div class="flex flex-col items-start gap-1 sm:gap-2 w-full">
    <span class="font-sans text-sm sm:text-base md:text-lg lg:text-xl text-brand-orange font-bold lowercase tracking-normal">${t(`project.${proj.id}.subtitle`)}</span>
    <span class="font-sans text-5xl sm:text-6xl md:text-7xl lg:text-[84px] font-black lowercase tracking-tight text-brand-text m-0 leading-[0.95] break-words">${t(`project.${proj.id}.title`)}</span>
  </div>
`;

const sectionHeadingHTML = (category) => `
  <span data-i18n="section.${category}.line1">${t(`section.${category}.line1`)}</span>
  <span data-i18n="section.${category}.line2">${t(`section.${category}.line2`)}</span>
`;

window.openInlineProject = (id) => {
  const proj = PROJECTS.find((p) => p.id === id);
  if (!proj) return;
  const { category } = proj;

  // Close any project open in another section
  Object.keys(activeInlineProjects).forEach((cat) => {
    if (cat !== category && activeInlineProjects[cat]) window.closeInlineProject(cat);
  });
  activeInlineProjects[category] = id;

  // 1. Background video goes black & white and dim
  document.getElementById(`video-${category}`)?.classList.add('is-dimmed');

  // 2. Section title becomes the project title
  const headingWrapper = document.getElementById(`heading-wrapper-${category}`);
  const heading = document.getElementById(`heading-${category}`);
  fade(headingWrapper, 0.24, '0', 'translateY(-10px)');
  setTimeout(() => {
    heading.innerHTML = projectHeadingHTML(proj);
    fade(headingWrapper, 0.24, '1', 'translateY(0)');
  }, 220);

  // 3. Project list gives way to the detail view
  const listView = document.getElementById(`${category}-list-view`);
  const detailView = document.getElementById(`${category}-detail-view`);
  fade(listView, 0.24, '0', 'translateX(-16px)');
  listView.style.pointerEvents = 'none';
  setTimeout(() => {
    listView.classList.add('hidden');
    renderInlineDetailContent(category, proj);
    detailView.classList.remove('hidden');
    fade(detailView, 0.32, '0', 'translateX(16px)');
    requestAnimationFrame(() => {
      fade(detailView, 0.32, '1', 'translateX(0)');
      initAutoGallery(category);
    });
  }, 220);
};

window.closeInlineProject = (category) => {
  activeInlineProjects[category] = null;
  galleryCleanups[category]?.();
  galleryCleanups[category] = null;

  document.getElementById(`video-${category}`)?.classList.remove('is-dimmed');

  const headingWrapper = document.getElementById(`heading-wrapper-${category}`);
  const heading = document.getElementById(`heading-${category}`);
  fade(headingWrapper, 0.2, '0', 'translateY(-10px)');
  setTimeout(() => {
    heading.innerHTML = sectionHeadingHTML(category);
    fade(headingWrapper, 0.2, '1', 'translateY(0)');
  }, 190);

  const listView = document.getElementById(`${category}-list-view`);
  const detailView = document.getElementById(`${category}-detail-view`);
  fade(detailView, 0.2, '0', 'translateX(16px)');
  setTimeout(() => {
    detailView.classList.add('hidden');
    detailView.innerHTML = '';
    listView.classList.remove('hidden');
    fade(listView, 0.3, '0', 'translateX(-16px)');
    listView.style.pointerEvents = 'auto';
    requestAnimationFrame(() => fade(listView, 0.3, '1', 'translateX(0)'));
  }, 190);
};

function renderInlineDetailContent(category, proj) {
  const detailView = document.getElementById(`${category}-detail-view`);
  const title = t(`project.${proj.id}.title`);
  const tools = proj.tools.join(', ');
  const timelineLabel = t('project.timeline');
  const toolkitLabel = t('project.toolkit');
  // Gallery is duplicated so the auto-scroll can loop seamlessly
  const loopImages = [...proj.gallery, ...proj.gallery];

  detailView.innerHTML = `
    <div class="w-full overflow-hidden select-none">
      <div id="auto-gallery-track-${category}" class="auto-gallery-container flex gap-3 sm:gap-4 overflow-x-auto select-none py-1 cursor-grab">
        ${loopImages.map((src, idx) => `
          <img src="${src}" alt="${title} ${(idx % proj.gallery.length) + 1}" decoding="async"
            class="h-40 sm:h-52 md:h-60 lg:h-64 aspect-[16/10] object-cover shrink-0 select-none block rounded-sm pointer-events-none" />
        `).join('')}
      </div>
    </div>

    <div class="flex flex-col gap-3.5 sm:gap-5 w-full">
      <div class="mobile-desc-scroll-box w-full">
        <p class="font-sans text-xs sm:text-lg md:text-xl text-brand-text-muted lowercase leading-relaxed m-0">${t(`project.${proj.id}.desc`)}</p>
      </div>

      <div class="border-t border-white/10 pt-2.5 sm:pt-3">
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

      <div class="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-4 pt-1 w-full">
        ${proj.behanceUrl ? `
          <a href="${proj.behanceUrl}" target="_blank" rel="noopener noreferrer"
            class="w-full sm:w-auto px-4 sm:px-6 py-2.5 bg-[#053eff] hover:bg-[#002fcc] text-white font-sans text-xs sm:text-base font-bold lowercase tracking-wider rounded-sm transition-colors cursor-pointer inline-flex items-center justify-center border-0 text-center">
            <span class="sm:hidden">behance</span>
            <span class="hidden sm:inline">${t('project.behance')}</span>
          </a>
        ` : ''}
        <button onclick="closeInlineProject('${category}')"
          class="w-full sm:w-auto px-4 sm:px-6 py-2.5 bg-brand-orange hover:bg-brand-orange-hover text-white font-sans text-xs sm:text-base font-bold lowercase tracking-wider rounded-sm transition-colors cursor-pointer border-0 inline-flex items-center justify-center text-center">
          <span class="sm:hidden">back</span>
          <span class="hidden sm:inline">${t('project.back')}</span>
        </button>
      </div>
    </div>
  `;
}

function initAutoGallery(category) {
  galleryCleanups[category]?.();
  const track = document.getElementById(`auto-gallery-track-${category}`);
  if (!track) return;

  let isDown = false;
  let isHovered = false;
  let startX = 0;
  let scrollStart = 0;
  let rafId = null;
  const speed = 0.85;

  // Keep scrollLeft inside the first copy of the images for a seamless loop
  const wrap = () => {
    const half = track.scrollWidth / 2;
    if (half <= 0) return 0;
    if (track.scrollLeft >= half) { track.scrollLeft -= half; return -half; }
    if (track.scrollLeft <= 0) { track.scrollLeft += half; return half; }
    return 0;
  };

  const step = () => {
    if (!isDown && !isHovered) {
      track.scrollLeft += speed;
      const half = track.scrollWidth / 2;
      if (half > 0 && track.scrollLeft >= half) track.scrollLeft -= half;
    }
    rafId = requestAnimationFrame(step);
  };
  rafId = requestAnimationFrame(step);

  const handlers = {
    mouseenter: () => { isHovered = true; },
    mouseleave: () => { if (!isDown) isHovered = false; },
    touchstart: () => { isHovered = true; },
    touchend: () => { setTimeout(() => { isHovered = false; }, 800); },
    wheel: (e) => {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        e.preventDefault();
        track.scrollLeft += e.deltaY;
        wrap();
      }
    },
    mousedown: (e) => {
      isDown = true;
      isHovered = true;
      startX = e.pageX - track.offsetLeft;
      scrollStart = track.scrollLeft;
      track.classList.add('cursor-grabbing');
    },
    mousemove: (e) => {
      if (!isDown) return;
      e.preventDefault();
      track.scrollLeft = scrollStart - (e.pageX - track.offsetLeft - startX) * 1.5;
      scrollStart += wrap();
    }
  };
  const onMouseUp = () => {
    if (!isDown) return;
    isDown = false;
    track.classList.remove('cursor-grabbing');
    setTimeout(() => { isHovered = false; }, 400);
  };

  Object.entries(handlers).forEach(([evt, fn]) =>
    track.addEventListener(evt, fn, evt === 'wheel' ? { passive: false } : { passive: evt.startsWith('touch') }));
  window.addEventListener('mouseup', onMouseUp);

  galleryCleanups[category] = () => {
    cancelAnimationFrame(rafId);
    Object.entries(handlers).forEach(([evt, fn]) => track.removeEventListener(evt, fn));
    window.removeEventListener('mouseup', onMouseUp);
  };
}

window.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  Object.keys(activeInlineProjects).forEach((cat) => {
    if (activeInlineProjects[cat]) window.closeInlineProject(cat);
  });
});

// ==========================================================================
// LANGUAGE
// ==========================================================================
window.changeLanguage = (lang) => {
  currentLang = lang;
  try { localStorage.setItem('portfolio_lang', lang); } catch (e) {}

  document.querySelectorAll('.lang-toggle-btn').forEach((btn) => {
    btn.style.setProperty('opacity', btn.dataset.lang === lang ? '1' : '0.5', 'important');
  });

  translateContent();
  renderProjectsLists();

  // Re-render any open project in the new language
  Object.entries(activeInlineProjects).forEach(([cat, id]) => {
    const proj = id && PROJECTS.find((p) => p.id === id);
    if (!proj) return;
    renderInlineDetailContent(cat, proj);
    initAutoGallery(cat);
    document.getElementById(`heading-${cat}`).innerHTML = projectHeadingHTML(proj);
  });

  applyRevealAnimations();
};

// ==========================================================================
// MOBILE MENU
// ==========================================================================
window.toggleMobileMenu = () => {
  const overlay = document.getElementById('mobile-menu-overlay');
  if (!overlay.classList.contains('hidden')) return window.closeMobileMenu();
  overlay.classList.remove('hidden');
  setTimeout(() => overlay.classList.replace('opacity-0', 'opacity-100'), 10);
  document.getElementById('mobile-menu-btn').innerHTML = icon(ICONS.x, 'w-6 h-6');
};

window.closeMobileMenu = () => {
  const overlay = document.getElementById('mobile-menu-overlay');
  if (overlay.classList.contains('hidden')) return;
  overlay.classList.replace('opacity-100', 'opacity-0');
  setTimeout(() => overlay.classList.add('hidden'), 300);
  document.getElementById('mobile-menu-btn').innerHTML = icon(ICONS.menu, 'w-6 h-6');
};

// ==========================================================================
// HERO ROTATING TITLE
// ==========================================================================
const initHeroTitleSlider = () => {
  const slider = document.getElementById('hero-title-slider');
  const container = document.getElementById('hero-title-container');
  const totalItems = 4; // the 5th item duplicates the 1st for a seamless loop
  let index = 0;

  setInterval(() => {
    index++;
    slider.style.transition = `transform 600ms ${EASE}`;
    slider.style.transform = `translateY(-${index * container.clientHeight}px)`;
    if (index === totalItems) {
      setTimeout(() => {
        slider.style.transition = 'none';
        index = 0;
        slider.style.transform = 'translateY(0px)';
        void slider.offsetHeight;
      }, 600);
    }
  }, 3000);
};

// ==========================================================================
// BACKGROUND VIDEOS: load when the section is near, pause when off screen
// ==========================================================================
const initBackgroundVideos = (container) => {
  const videos = document.querySelectorAll('.scroll-section video');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(({ target: video, isIntersecting }) => {
      if (isIntersecting) {
        if (!video.getAttribute('src') && video.dataset.src) video.src = video.dataset.src;
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    });
  }, { root: container, rootMargin: '50% 0px' });
  videos.forEach((v) => observer.observe(v));
};

// ==========================================================================
// TEXT REVEAL ON SCROLL
// ==========================================================================
const textRevealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => entry.target.classList.toggle('in-view', entry.isIntersecting));
}, { rootMargin: '0px 0px -10% 0px', threshold: 0.1 });

function applyRevealAnimations() {
  document.querySelectorAll('h1, h2, h3, p, li').forEach((el) => {
    if (el.closest('nav, button, a') || el.classList.contains('reveal-text')) return;
    el.classList.add('reveal-text');
    textRevealObserver.observe(el);
  });
}

// ==========================================================================
// CUSTOM CURSOR & SPOTLIGHT
// ==========================================================================
const initPointerEffects = (container) => {
  let mouseX = null;
  let mouseY = null;
  let frame = null;

  const updateSpotlights = () => {
    frame = null;
    if (mouseX === null) return;
    document.querySelectorAll('.scroll-section').forEach((section) => {
      const rect = section.getBoundingClientRect();
      section.style.setProperty('--mouse-x', `${mouseX - rect.left}px`);
      section.style.setProperty('--mouse-y', `${mouseY - rect.top}px`);
    });
  };
  const queueSpotlights = () => { if (!frame) frame = requestAnimationFrame(updateSpotlights); };

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    queueSpotlights();
  });
  container.addEventListener('scroll', queueSpotlights, { passive: true });

  const cursor = document.getElementById('custom-cursor');
  if (!cursor || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  document.addEventListener('mousemove', (e) => {
    cursor.style.setProperty('--cx', `${e.clientX}px`);
    cursor.style.setProperty('--cy', `${e.clientY}px`);
    cursor.style.opacity = '1';
  });
  document.addEventListener('mouseleave', () => { cursor.style.opacity = '0'; });
  document.addEventListener('mouseenter', () => { cursor.style.opacity = '1'; });
  document.addEventListener('mouseover', (e) => {
    const target = e.target;
    if (!target?.closest) return;
    cursor.classList.toggle('cursor-hover',
      !!target.closest('a, button, input, select, textarea, [role="button"], .cursor-pointer, .nav-anchor'));
    cursor.classList.toggle('cursor-over-orange',
      !!target.closest('footer, .bg-brand-orange, .hover\\:bg-brand-orange, .hover\\:bg-brand-orange-hover'));
  });
};

// ==========================================================================
// INIT
// ==========================================================================
const initializePortfolio = () => {
  const container = getContainer();

  // On touch devices open the CV in a new tab instead of forcing a download
  const cvLink = document.querySelector('a[data-i18n="footer.curriculum"]');
  if (cvLink && window.matchMedia('(hover: none) and (pointer: coarse)').matches) {
    cvLink.removeAttribute('download');
  }

  window.changeLanguage(currentLang);
  initHeroTitleSlider();
  initBackgroundVideos(container);
  initPointerEffects(container);

  container.addEventListener('scroll', handleScrollTracker, { passive: true });

  // Discrete mouse wheels jump one section; trackpads keep native scrolling
  let isWheeling = false;
  container.addEventListener('wheel', (e) => {
    if (Math.abs(e.deltaY) < 40) return;
    e.preventDefault();
    if (isWheeling) return;
    isWheeling = true;
    const current = Math.round(container.scrollTop / getSectionHeight(container));
    const count = document.querySelectorAll('.scroll-section').length;
    window.scrollToSegment(Math.max(0, Math.min(current + Math.sign(e.deltaY), count - 1)));
    setTimeout(() => { isWheeling = false; }, 450);
  }, { passive: false });
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializePortfolio);
} else {
  initializePortfolio();
}
