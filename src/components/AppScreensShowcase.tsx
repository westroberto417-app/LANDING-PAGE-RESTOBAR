import React, { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
} from 'lucide-react';
import { COMMERCIAL_CONFIG } from '../config/commercial';

export interface AppScreenItem {
  id: string;
  step: string;
  title: string;
  shortLabel: string;
  caption: string;
  highlight: string;
  imageSrc: string;
  imageAlt: string;
}

export const REAL_APP_SCREENS: AppScreenItem[] = [
  {
    id: 'inicio-buscador',
    step: '01 · Pantalla Principal',
    shortLabel: 'Inicio y Buscador',
    title: "Portada Santino's con buscador inteligente",
    caption:
      'Barra superior de acceso rápido (Inicio, Orden, Horarios, WhatsApp, Más), identidad del local y buscador instantáneo de platos.',
    highlight: 'Navegación rápida · Identidad de marca · Buscador en vivo',
    imageSrc: '/assets/aistudio/Screenshot_20261202-175904_df44894c.jpg',
    imageAlt:
      "Pantalla principal real de la app Santino's Restobar con buscador de pizzas, hamburguesas y café",
  },
  {
    id: 'promos-dia',
    step: '02 · Promos del Día',
    shortLabel: 'Promos del Día',
    title: 'Destacados y combos con agregado en 1 toque',
    caption:
      'Sección visual de Promos del día con fotos reales de los combos, precios claros en pesos y botón "+" directo al carrito.',
    highlight: 'Fotos reales · Etiquetas PROMO · Botón rápido al carrito',
    imageSrc: '/assets/aistudio/Screenshot_20261202-175924_2a4074ad.jpg',
    imageAlt:
      "Pantalla real de Promos del día en Santino's Restobar con Promo 1, Promo 2 y Promo 3",
  },
  {
    id: 'nuestra-carta',
    step: '03 · Nuestra Carta',
    shortLabel: 'Categorías',
    title: 'Categorías organizadas con contador de opciones',
    caption:
      'Platos del Día, Cafetería, Pizzas, Empanadas, Tartas individuales y Hamburguesas con acceso a Menú completo y Local e info.',
    highlight: 'Menú completo · Local e info · Categorías visuales',
    imageSrc: '/assets/aistudio/Screenshot_20261202-175945_9fea413b.jpg',
    imageAlt:
      "Pantalla real de categorías de Nuestra carta en Santino's Restobar",
  },
  {
    id: 'productos-carrito',
    step: '04 · Catálogo y Carrito',
    shortLabel: 'Productos y Carrito',
    title: 'Fichas detalladas, carrito y botón de WhatsApp',
    caption:
      'Filtros superiores por categoría, descripción de cada plato, precio en pesos argentinos y botones flotantes de Carrito y WhatsApp.',
    highlight: 'Filtros por categoría · Carrito flotante · WhatsApp directo',
    imageSrc: '/assets/aistudio/Screenshot_20261202-180027_e9be7017.jpg',
    imageAlt:
      "Pantalla real de productos de Cafetería con Torta Matilda, Té en hebras y Latte con tostadas",
  },
];

export const HeroDeviceShowcase: React.FC = () => {
  const [activeHeroIdx, setActiveHeroIdx] = useState<number>(0);
  const activeScreen = REAL_APP_SCREENS[activeHeroIdx];

  return (
    <div className="relative mx-auto w-full max-w-[1040px] rounded-2xl bg-gradient-to-b from-stone-900/95 to-stone-950 border border-amber-500/25 p-4 sm:p-6 lg:p-8 shadow-2xl">
      {/* Desktop 3-Phone Fan Composition using the real app screenshots */}
      <div className="hidden md:grid grid-cols-12 gap-5 lg:gap-7 items-center">
        {/* Left Phone: Promos del Día */}
        <div className="col-span-3 flex flex-col items-center">
          <div className="w-full max-w-[230px] aspect-[9/18] rounded-[26px] p-2 bg-stone-950 border border-stone-700 shadow-xl overflow-hidden">
            <img
              src={REAL_APP_SCREENS[1].imageSrc}
              alt={REAL_APP_SCREENS[1].imageAlt}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-top rounded-[20px]"
            />
          </div>
          <span className="mt-2.5 text-xs font-medium text-stone-400">
            {REAL_APP_SCREENS[1].shortLabel}
          </span>
        </div>

        {/* Center Hero Phone: Portada Principal */}
        <div className="col-span-6 flex flex-col items-center">
          <div className="relative w-full max-w-[300px] lg:max-w-[320px] aspect-[9/18] rounded-[32px] p-2.5 bg-stone-950 border-2 border-amber-400/70 shadow-[0_20px_60px_-15px_rgba(245,158,11,0.28)] overflow-hidden">
            <img
              src={activeScreen.imageSrc}
              alt={activeScreen.imageAlt}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-top rounded-[24px]"
            />
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-1.5 p-1 bg-stone-900 border border-stone-800 rounded-xl">
            {REAL_APP_SCREENS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveHeroIdx(idx)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                  activeHeroIdx === idx
                    ? 'bg-amber-400 text-slate-950'
                    : 'text-stone-300 hover:text-white hover:bg-stone-800'
                }`}
              >
                {item.shortLabel}
              </button>
            ))}
          </div>
        </div>

        {/* Right Phone: Nuestra Carta */}
        <div className="col-span-3 flex flex-col items-center">
          <div className="w-full max-w-[230px] aspect-[9/18] rounded-[26px] p-2 bg-stone-950 border border-stone-700 shadow-xl overflow-hidden">
            <img
              src={REAL_APP_SCREENS[2].imageSrc}
              alt={REAL_APP_SCREENS[2].imageAlt}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-top rounded-[20px]"
            />
          </div>
          <span className="mt-2.5 text-xs font-medium text-stone-400">
            {REAL_APP_SCREENS[2].shortLabel}
          </span>
        </div>
      </div>

      {/* Mobile Interactive Single Phone Showcase */}
      <div className="md:hidden flex flex-col items-center gap-4">
        <div className="w-full max-w-[270px] aspect-[9/18] rounded-[28px] p-2 bg-stone-950 border-2 border-amber-400/70 shadow-2xl overflow-hidden">
          <img
            src={activeScreen.imageSrc}
            alt={activeScreen.imageAlt}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-top rounded-[22px]"
          />
        </div>

        <div className="w-full grid grid-cols-2 gap-1.5 p-1 bg-stone-900 border border-stone-800 rounded-xl">
          {REAL_APP_SCREENS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveHeroIdx(idx)}
              className={`px-2.5 py-2 text-xs font-semibold rounded-lg transition-colors truncate ${
                activeHeroIdx === idx
                  ? 'bg-amber-400 text-slate-950'
                  : 'text-stone-300 hover:text-white'
              }`}
            >
              {item.shortLabel}
            </button>
          ))}
        </div>

        <p className="text-xs text-stone-300 text-center leading-relaxed px-2">
          <strong className="text-amber-400">{activeScreen.step}:</strong>{' '}
          {activeScreen.caption}
        </p>
      </div>
    </div>
  );
};

export const AppScreensGallery: React.FC = () => {
  const [zoomIndex, setZoomIndex] = useState<number | null>(null);
  const [mobileIndex, setMobileIndex] = useState<number>(0);

  useEffect(() => {
    if (zoomIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomIndex(null);
      if (e.key === 'ArrowRight') {
        setZoomIndex((i) => (i === null ? null : (i + 1) % REAL_APP_SCREENS.length));
      }
      if (e.key === 'ArrowLeft') {
        setZoomIndex((i) =>
          i === null
            ? null
            : (i - 1 + REAL_APP_SCREENS.length) % REAL_APP_SCREENS.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [zoomIndex]);

  const activeZoom = zoomIndex !== null ? REAL_APP_SCREENS[zoomIndex] : null;

  return (
    <section
      id="muestras"
      className="py-12 sm:py-16 lg:py-20 bg-[#120F0D] text-white border-y border-stone-800"
      aria-label="Capturas reales de la aplicación Santino's Restobar"
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-widest text-amber-400">
            {COMMERCIAL_CONFIG.product.name} · Capturas reales de la aplicación
          </p>
          <h2 className="mt-2 text-2xl sm:text-4xl font-display font-extrabold tracking-tight text-amber-400 text-balance">
            MIRÁ LA APP REAL POR DENTRO
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-stone-300">
            Estas son capturas reales de la aplicación funcionando en celular. Tocá
            cualquier pantalla para ampliarla en detalle.
          </p>
        </div>

        {/* Tablet & Desktop 4-Column Vertical Screens Grid */}
        <div className="mt-10 hidden md:grid grid-cols-2 lg:grid-cols-4 gap-6">
          {REAL_APP_SCREENS.map((screen, index) => (
            <div key={screen.id} className="flex flex-col gap-3">
              <button
                type="button"
                onClick={() => setZoomIndex(index)}
                className="group relative w-full aspect-[9/18] rounded-[24px] p-1.5 overflow-hidden border-2 border-stone-700 hover:border-amber-400 bg-stone-950 shadow-xl transition-all text-left cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                aria-label={`Ampliar captura ${screen.title}`}
              >
                <img
                  src={screen.imageSrc}
                  alt={screen.imageAlt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top rounded-[18px]"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <span className="px-3.5 py-2 rounded-lg bg-slate-950/90 text-white text-xs font-semibold inline-flex items-center gap-1.5 border border-white/20">
                    <Maximize2 className="w-3.5 h-3.5 text-amber-400" />
                    <span>Ampliar captura</span>
                  </span>
                </div>
              </button>
              <div className="px-1">
                <p className="text-xs font-semibold uppercase tracking-wider text-amber-400">
                  {screen.step}
                </p>
                <h3 className="mt-0.5 text-base font-display font-bold text-white">
                  {screen.title}
                </h3>
                <p className="mt-1 text-xs text-stone-400 leading-relaxed">
                  {screen.caption}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile Interactive Carousel */}
        <div className="mt-8 md:hidden flex flex-col items-center gap-4">
          <div className="flex items-center justify-between w-full max-w-[300px]">
            <button
              type="button"
              onClick={() =>
                setMobileIndex(
                  (i) => (i - 1 + REAL_APP_SCREENS.length) % REAL_APP_SCREENS.length
                )
              }
              aria-label="Captura anterior"
              className="w-11 h-11 flex items-center justify-center rounded-lg bg-stone-800 hover:bg-stone-700 text-white"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <span className="text-xs font-semibold text-amber-400 font-tabular">
              Captura {mobileIndex + 1} de {REAL_APP_SCREENS.length}
            </span>
            <button
              type="button"
              onClick={() =>
                setMobileIndex((i) => (i + 1) % REAL_APP_SCREENS.length)
              }
              aria-label="Captura siguiente"
              className="w-11 h-11 flex items-center justify-center rounded-lg bg-stone-800 hover:bg-stone-700 text-white"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => setZoomIndex(mobileIndex)}
            className="relative w-full max-w-[270px] aspect-[9/18] rounded-[26px] p-1.5 overflow-hidden border-2 border-amber-400/70 bg-stone-950 shadow-xl text-left"
          >
            <img
              src={REAL_APP_SCREENS[mobileIndex].imageSrc}
              alt={REAL_APP_SCREENS[mobileIndex].imageAlt}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-top rounded-[20px]"
            />
          </button>

          <div className="text-center max-w-[300px]">
            <p className="text-xs font-semibold text-amber-400">
              {REAL_APP_SCREENS[mobileIndex].step}
            </p>
            <h3 className="text-base font-display font-bold text-white mt-0.5">
              {REAL_APP_SCREENS[mobileIndex].title}
            </h3>
            <p className="text-xs text-stone-400 mt-1 leading-relaxed">
              {REAL_APP_SCREENS[mobileIndex].caption}
            </p>
          </div>
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      {activeZoom && zoomIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={activeZoom.title}
        >
          <div className="relative w-full max-w-[420px] flex flex-col items-center gap-3">
            <div className="w-full flex items-center justify-between gap-3 text-white">
              <div className="min-w-0">
                <p className="text-xs font-semibold text-amber-400">{activeZoom.step}</p>
                <p className="text-sm font-display font-bold truncate">
                  {activeZoom.title}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setZoomIndex(null)}
                aria-label="Cerrar vista ampliada"
                className="w-10 h-10 flex items-center justify-center rounded-lg bg-stone-800 hover:bg-stone-700 text-white shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="w-full max-w-[340px] aspect-[9/18] max-h-[75vh] rounded-[28px] p-2 bg-stone-950 overflow-hidden border-2 border-amber-400/70 shadow-2xl">
              <img
                src={activeZoom.imageSrc}
                alt={activeZoom.imageAlt}
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain rounded-[20px] bg-black"
              />
            </div>

            <div className="w-full flex items-center justify-between gap-2 text-xs text-stone-300">
              <button
                type="button"
                onClick={() =>
                  setZoomIndex(
                    (zoomIndex - 1 + REAL_APP_SCREENS.length) %
                      REAL_APP_SCREENS.length
                  )
                }
                className="px-3.5 py-2.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-white font-semibold inline-flex items-center gap-1 shrink-0"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Anterior</span>
              </button>
              <span className="text-center text-stone-300 text-[11px] leading-snug">
                {activeZoom.highlight}
              </span>
              <button
                type="button"
                onClick={() =>
                  setZoomIndex((zoomIndex + 1) % REAL_APP_SCREENS.length)
                }
                className="px-3.5 py-2.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-white font-semibold inline-flex items-center gap-1 shrink-0"
              >
                <span>Siguiente</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
