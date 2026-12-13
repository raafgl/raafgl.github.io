// Project data. Titles, subtitles and descriptions live in the translations (script.js).
const gallery = (folder, count) =>
  Array.from({ length: count }, (_, i) => `./assets/${folder}/${folder}-${i + 1}.webp`);

export const PROJECTS = [
  {
    id: 'torii-manga',
    category: 'branding',
    gallery: gallery('torii', 5),
    year: '2025-2026',
    tools: ['photoshop', 'illustrator', 'after effects'],
    behanceUrl: 'https://www.behance.net/gallery/241669657/Torii-Manga'
  },
  {
    id: 'playlist',
    category: 'branding',
    gallery: gallery('playlist', 4),
    year: '2023-2024',
    tools: ['photoshop', 'illustrator', 'after effects', 'figma'],
    behanceUrl: 'https://www.behance.net/gallery/194449707/PLAYLIST'
  },
  {
    id: 'deckdom',
    category: 'branding',
    gallery: gallery('deckdom', 5),
    year: '2022-2023',
    tools: ['photoshop', 'illustrator'],
    behanceUrl: 'https://www.behance.net/gallery/167633823/Deckdom'
  },
  {
    id: 'layton',
    category: 'interface',
    gallery: gallery('layton', 5),
    year: '2020-2021',
    tools: ['photoshop', 'illustrator'],
    behanceUrl: 'https://www.behance.net/gallery/120765667/LAYTON-Platform'
  },
  {
    id: 'nintendo-comm',
    category: 'interface',
    gallery: gallery('nintendo', 5),
    year: '2020-2021',
    tools: ['photoshop'],
    behanceUrl: 'https://www.behance.net/gallery/112464123/Nintendo-Community'
  },
  {
    id: 'collection',
    category: 'print',
    gallery: gallery('print', 5),
    year: '2024-2026',
    tools: ['photoshop', 'illustrator']
  }
];

export const WORKED_FOR_BRANDS = [
  { name: '.airbus', url: 'https://www.airbus.com' },
  { name: '.amadeus', url: 'https://amadeus.com' },
  { name: '.ayesa', url: 'https://www.ayesa.com' },
  { name: '.bp', url: 'https://www.bp.com' },
  { name: '.caja rural', url: 'https://www.grupocajarural.es' },
  { name: '.cáritas', url: 'https://www.caritas.es' },
  { name: '.castellana properties', url: 'https://www.castellanaproperties.es' },
  { name: '.cruz roja', url: 'https://www.cruzroja.es' },
  { name: '.dunkin', url: 'https://www.dunkin.es' },
  { name: '.edwards', url: 'https://www.edwards.com' },
  { name: '.ericsson', url: 'https://www.ericsson.com' },
  { name: '.estrella galicia', url: 'https://estrellagalicia.es' },
  { name: '.fifa', url: 'https://www.fifa.com' },
  { name: '.firststop', url: 'https://www.firststop.es' },
  { name: '.gestamp', url: 'https://www.gestamp.com' },
  { name: '.habanos', url: 'https://www.habanos.com' },
  { name: '.indra', url: 'https://www.indracompany.com' },
  { name: '.iryo', url: 'https://iryo.eu' },
  { name: '.jti', url: 'https://www.jti.com' },
  { name: '.junta de andalucía', url: 'https://www.juntadeandalucia.es' },
  { name: '.línea directa', url: 'https://www.lineadirecta.com' },
  { name: '.másmóvil', url: 'https://www.masmovil.es' },
  { name: '.mercedes benz', url: 'https://www.mercedes-benz.es' },
  { name: '.oppo', url: 'https://www.oppo.com' },
  { name: '.pepsico', url: 'https://www.pepsico.es' },
  { name: '.phonak', url: 'https://www.phonak.com' },
  { name: '.pilot', url: 'https://www.pilotpen.es' },
  { name: '.prosegur', url: 'https://www.prosegur.es' },
  { name: '.samsung', url: 'https://www.samsung.com' },
  { name: '.santalucía', url: 'https://www.santalucia.es' },
  { name: '.volkswagen', url: 'https://www.volkswagen.es' }
];
