import React, { useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronDown,
  Clock,
  ExternalLink,
  Flame,
  Menu,
  MessageCircle,
  ShieldCheck,
  X,
} from 'lucide-react';
import { buildWhatsAppUrl, COMMERCIAL_CONFIG } from './config/commercial';
import { TrialRequestModal } from './components/TrialRequestModal';
import { AppShowcaseSection } from './components/AppShowcaseSection';
import {
  AppScreensGallery,
  HeroDeviceShowcase,
} from './components/AppScreensShowcase';

const FAQ_ITEMS = [
  {
    q: '¿Cómo funciona la prueba gratuita de 48 horas?',
    a: 'Hacés clic en "QUIERO MI PRUEBA GRATUITA", completás los datos de tu local y enviás el mensaje preparado al WhatsApp 1159204990 de WEST SOLUCIONES INFORMÁTICAS. Realizamos el alta manual y el control de las 48 horas comienza cuando te confirmamos el acceso.',
  },
  {
    q: '¿Mis clientes tienen que descargar alguna aplicación para pedir?',
    a: 'No. Tu carta digital interactiva se abre directamente en el navegador del celular escaneando el código QR de la mesa o ingresando desde un enlace compartido por WhatsApp o redes.',
  },
  {
    q: '¿Qué diferencia hay entre el Plan Trimestral y el Plan Anual?',
    a: 'El Plan 1 Promoción Trimestral tiene un valor de $150.000 ARS con 3 meses de acceso. El Plan 2 Suscripción Anual cuesta $300.000 ARS por 12 meses de servicio continuo, siendo la opción de mejor valor anual para acompañar todo el año de tu negocio.',
  },
  {
    q: '¿Los importes están expresados en pesos argentinos?',
    a: 'Sí, todos los planes publicados por WEST SOLUCIONES INFORMÁTICAS están expresados en pesos argentinos ($150.000 ARS trimestral y $300.000 ARS anual), sin cargos sorpresa ni comisiones ocultas en esta página.',
  },
  {
    q: '¿Quién brinda el soporte y la activación comercial?',
    a: 'La plataforma es comercializada y acompañada directamente por WEST SOLUCIONES INFORMÁTICAS a través de nuestro canal oficial de WhatsApp 1159204990.',
  },
];

export default function App() {
  const [isTrialModalOpen, setIsTrialModalOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const trimestralPlan = COMMERCIAL_CONFIG.plans[0];
  const anualPlan = COMMERCIAL_CONFIG.plans[1];

  const handleOpenTrial = () => {
    setIsMobileMenuOpen(false);
    setIsTrialModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#0C0A09] text-slate-900 flex flex-col overflow-x-clip">
      {/* Top Promo Banner */}
      <div className="bg-gradient-to-r from-[#991B1B] via-[#B91C1C] to-[#991B1B] text-white text-center text-[11px] sm:text-sm py-2 px-3 font-semibold tracking-wide flex items-center justify-center gap-2">
        <Flame className="w-4 h-4 text-amber-300 shrink-0 hidden sm:inline" />
        <span className="leading-snug">
          {COMMERCIAL_CONFIG.provider.name} · PROBÁ {COMMERCIAL_CONFIG.product.name} GRATIS 48 HS
        </span>
      </div>

      {/* Top Bar Contract: 3 clean zones separated by gap-8 */}
      <header className="sticky top-0 z-30 bg-[#14110F]/95 backdrop-blur border-b border-stone-800">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4 sm:gap-8">
          <a
            href="#inicio"
            className="text-base sm:text-lg font-display font-extrabold tracking-tight text-amber-400 whitespace-nowrap shrink-0"
          >
            {COMMERCIAL_CONFIG.product.name}
          </a>

          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-stone-300">
            <a
              href="#muestras"
              className="hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Muestras reales
            </a>
            <a
              href="#para-quien"
              className="hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Para quién es
            </a>
            <a
              href="#bondades"
              className="hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Bondades
            </a>
            <a
              href="#prueba-48hs"
              className="hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Prueba 48 hs
            </a>
            <a
              href="#planes"
              className="hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Planes ARS
            </a>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleOpenTrial}
              className="px-3.5 sm:px-4 py-2 text-xs font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              Prueba gratis 48 hs
            </button>
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((v) => !v)}
              aria-label="Abrir menú de navegación"
              aria-expanded={isMobileMenuOpen}
              className="lg:hidden p-2 text-stone-200 hover:text-white hover:bg-stone-800 rounded-lg transition-colors"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {isMobileMenuOpen && (
          <nav className="lg:hidden border-t border-stone-800 bg-[#14110F] px-4 py-3 flex flex-col gap-1 text-sm font-medium text-stone-200">
            {[
              { href: '#muestras', label: 'Muestras reales de la app' },
              { href: '#para-quien', label: '¿Para qué negocios es?' },
              { href: '#demo-carta', label: 'Simulador de pedidos' },
              { href: '#bondades', label: 'Bondades y funciones' },
              { href: '#prueba-48hs', label: 'Prueba gratuita 48 horas' },
              { href: '#planes', label: 'Planes y precios ARS' },
              { href: '#contacto', label: 'Contacto comercial' },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="py-2.5 px-3 rounded-lg hover:bg-stone-800 transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
        )}
      </header>

      <main id="inicio" className="flex-1">
        {/* HERO CENTRADO DE ALTO IMPACTO VISUAL */}
        <section className="relative overflow-hidden bg-gradient-to-b from-[#17120E] via-[#0F0C0A] to-[#120F0D] text-white px-4 sm:px-6 pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-14 lg:pb-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[700px] sm:w-[900px] h-[380px] rounded-full bg-amber-500/10 blur-3xl"
          />

          <div className="relative max-w-[1060px] mx-auto text-center">
            <p className="text-[11px] sm:text-sm font-semibold tracking-widest uppercase text-amber-400">
              {COMMERCIAL_CONFIG.provider.name} · {COMMERCIAL_CONFIG.provider.slogan}
            </p>

            <h1 className="mt-3 text-3xl sm:text-5xl lg:text-6xl font-display font-extrabold tracking-tight leading-[1.08] text-balance">
              <span className="text-amber-400 block">
                {COMMERCIAL_CONFIG.product.name}
              </span>
              <span className="text-white block mt-1.5 text-xl sm:text-4xl lg:text-[42px] font-bold">
                {COMMERCIAL_CONFIG.product.finalTagline}
              </span>
            </h1>

            <p className="mt-3.5 text-sm sm:text-lg text-stone-300 max-w-2xl mx-auto leading-relaxed">
              {COMMERCIAL_CONFIG.product.subtitle}. Carta digital interactiva con fotos
              reales de tus platos, promos del día, buscador inteligente y pedidos directo
              a tu WhatsApp.
            </p>

            {/* Centerpiece Showcase using the 4 real screenshots */}
            <div className="mt-7 sm:mt-10">
              <HeroDeviceShowcase />
            </div>

            {/* Hero Primary CTA Block */}
            <div className="mt-7 sm:mt-10 flex flex-col items-center">
              <p className="text-xs sm:text-sm font-medium text-amber-300 mb-3">
                Evaluá la plataforma en tu propio local durante 48 horas antes de contratar
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 w-full sm:w-auto max-w-md sm:max-w-none">
                <button
                  type="button"
                  onClick={handleOpenTrial}
                  className="inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-4 rounded-xl bg-gradient-to-b from-[#15803D] to-[#166534] hover:from-[#166534] hover:to-[#14532D] text-white text-sm sm:text-base font-extrabold shadow-lg shadow-emerald-950/50 transition-all text-center"
                >
                  <span>{COMMERCIAL_CONFIG.trial.buttonLabel}</span>
                  <ArrowRight className="w-5 h-5 shrink-0" />
                </button>
                <a
                  href="#planes"
                  className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-stone-800/90 hover:bg-stone-700 border border-stone-600 text-white text-sm font-bold transition-colors text-center"
                >
                  <span>VER PLANES Y PRECIOS ARS</span>
                </a>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs sm:text-sm text-stone-400">
                <span>Menú digital interactivo</span>
                <span aria-hidden="true">·</span>
                <span>Pedidos por WhatsApp</span>
                <span aria-hidden="true">·</span>
                <span className="font-tabular text-stone-300">
                  Contacto oficial: {COMMERCIAL_CONFIG.provider.whatsappDisplay}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* SECCIÓN 1: 4 PANTALLAS REALES DE LA APP CON ZOOM */}
        <AppScreensGallery />

        {/* SECCIÓN 2, 3 y 4: PARA QUIÉN ES + SIMULADOR EN VIVO + BONDADES COMPLETAS */}
        <AppShowcaseSection onOpenTrial={handleOpenTrial} />

        {/* SECCIÓN 5: PROMOCIÓN DESTACADA — PRUEBA GRATUITA DE 48 HORAS */}
        <section
          id="prueba-48hs"
          className="py-12 sm:py-16 lg:py-24 bg-[#14110F] text-white border-b border-stone-800"
        >
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              <div className="lg:col-span-7">
                <p className="text-xs font-semibold uppercase tracking-widest text-amber-400">
                  {COMMERCIAL_CONFIG.provider.name} · Promoción de evaluación sin costo
                </p>
                <h2 className="mt-3 text-2xl sm:text-5xl font-display font-extrabold tracking-tight text-white leading-[1.1] text-balance">
                  {COMMERCIAL_CONFIG.trial.title}
                </h2>
                <p className="mt-4 text-sm sm:text-lg text-stone-300 leading-relaxed max-w-2xl">
                  {COMMERCIAL_CONFIG.trial.subtitle}
                </p>

                <ul className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {COMMERCIAL_CONFIG.trial.benefits.map((benefit) => (
                    <li
                      key={benefit}
                      className="flex items-start gap-2.5 text-sm text-stone-100"
                    >
                      <Check className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                  <button
                    type="button"
                    onClick={handleOpenTrial}
                    className="inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-4 bg-amber-400 hover:bg-amber-300 text-slate-950 text-sm sm:text-base font-extrabold rounded-xl transition-colors text-center"
                  >
                    <span>{COMMERCIAL_CONFIG.trial.buttonLabel}</span>
                    <ArrowRight className="w-5 h-5 shrink-0" />
                  </button>
                  <a
                    href={buildWhatsAppUrl(
                      COMMERCIAL_CONFIG.trial.directDemoWhatsappMessage
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-4 border border-stone-700 hover:border-stone-500 text-stone-200 hover:text-white text-sm font-semibold rounded-xl transition-colors text-center"
                  >
                    <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>
                      WhatsApp directo ({COMMERCIAL_CONFIG.provider.whatsappDisplay})
                    </span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="bg-stone-900 border border-stone-700 rounded-xl p-5 sm:p-7 flex flex-col gap-5">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-lg bg-amber-400/15 border border-amber-400/30 flex items-center justify-center text-amber-400 shrink-0">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-display font-bold text-white">
                        Activación y control de 48 horas
                      </h3>
                      <p className="text-xs text-stone-400">
                        Procedimiento de solicitud y alta manual
                      </p>
                    </div>
                  </div>

                  <p className="text-sm text-stone-300 leading-relaxed">
                    La prueba gratuita requiere control y verificación previa. Mientras no
                    exista alta automatizada, gestionamos la activación de manera manual
                    para garantizar tus 48 horas completas de evaluación.
                  </p>

                  <div className="flex flex-col gap-3 pt-2 border-t border-stone-800 text-sm">
                    <div className="flex items-start gap-3">
                      <span className="font-tabular text-xs font-bold text-amber-400 mt-0.5">
                        01.
                      </span>
                      <p className="text-stone-200">
                        Completás tu solicitud en{' '}
                        <strong className="text-white">QUIERO MI PRUEBA GRATUITA</strong> y
                        se prepara el mensaje para WhatsApp{' '}
                        <span className="font-tabular">
                          {COMMERCIAL_CONFIG.provider.whatsappDisplay}
                        </span>
                        .
                      </p>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="font-tabular text-xs font-bold text-amber-400 mt-0.5">
                        02.
                      </span>
                      <p className="text-stone-200">
                        <strong className="text-white">
                          {COMMERCIAL_CONFIG.provider.name}
                        </strong>{' '}
                        verifica tu establecimiento y habilita el acceso manualmente.
                      </p>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="font-tabular text-xs font-bold text-amber-400 mt-0.5">
                        03.
                      </span>
                      <p className="text-stone-200">
                        El período de 48 horas comienza al confirmarte la entrega del acceso.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECCIÓN 6: PLANES DE PAGO Y MODALIDADES DE CONTRATACIÓN */}
        <section
          id="planes"
          className="py-12 sm:py-16 lg:py-24 bg-white border-b border-slate-200"
        >
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#B91C1C]">
                {COMMERCIAL_CONFIG.provider.name} · Planes en Pesos Argentinos
              </p>
              <h2 className="mt-2 text-2xl sm:text-4xl font-display font-extrabold tracking-tight text-slate-900 text-balance">
                ELEGÍ EL PLAN PARA TU NEGOCIO GASTRONÓMICO
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-600">
                Contratación directa en pesos argentinos ({COMMERCIAL_CONFIG.currency}) con
                acompañamiento comercial de{' '}
                <strong className="text-slate-900">
                  {COMMERCIAL_CONFIG.provider.name}
                </strong>
                .
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-stretch">
              {COMMERCIAL_CONFIG.plans.map((plan) => {
                const isAnnual = plan.id === 'anual';
                return (
                  <article
                    key={plan.id}
                    className={`rounded-2xl p-6 sm:p-9 flex flex-col justify-between border transition-colors ${
                      isAnnual
                        ? 'bg-[#14110F] text-white border-amber-500/50 shadow-xl'
                        : 'bg-[#FAF7F2] text-slate-900 border-stone-200'
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                        <h3
                          className={`text-xs sm:text-sm font-display font-bold tracking-wide uppercase ${
                            isAnnual ? 'text-stone-200' : 'text-slate-700'
                          }`}
                        >
                          {plan.name}
                        </h3>
                        {plan.badgeLabel && (
                          <span className="text-xs font-extrabold tracking-wider uppercase text-amber-400">
                            {plan.badgeLabel}
                          </span>
                        )}
                      </div>

                      <div className="flex flex-wrap items-baseline gap-2.5 pb-6 border-b border-current/15">
                        <span
                          className={`text-3xl sm:text-5xl font-display font-extrabold font-tabular tracking-tight ${
                            isAnnual ? 'text-white' : 'text-slate-900'
                          }`}
                        >
                          {plan.priceFormatted}
                        </span>
                        <span
                          className={`text-sm font-medium ${
                            isAnnual ? 'text-stone-300' : 'text-slate-600'
                          }`}
                        >
                          / {plan.durationLabel}
                        </span>
                      </div>

                      <p
                        className={`mt-5 text-sm font-bold tracking-wide leading-snug ${
                          isAnnual ? 'text-amber-300' : 'text-[#991B1B]'
                        }`}
                      >
                        &ldquo;{plan.presentation}&rdquo;
                      </p>

                      <ul className="mt-6 flex flex-col gap-3">
                        {plan.features.map((feat) => (
                          <li
                            key={feat}
                            className={`flex items-start gap-2.5 text-sm leading-relaxed ${
                              isAnnual ? 'text-stone-200' : 'text-slate-700'
                            }`}
                          >
                            <Check
                              className={`w-4 h-4 shrink-0 mt-1 ${
                                isAnnual ? 'text-amber-400' : 'text-emerald-700'
                              }`}
                            />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-8 pt-6 border-t border-current/15">
                      <a
                        href={buildWhatsAppUrl(plan.whatsappMessage)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`w-full inline-flex items-center justify-center gap-2 px-5 py-4 text-xs sm:text-sm font-extrabold rounded-xl transition-colors text-center ${
                          isAnnual
                            ? 'bg-amber-400 hover:bg-amber-300 text-slate-950'
                            : 'bg-slate-900 hover:bg-slate-800 text-white'
                        }`}
                      >
                        <span>{plan.buttonLabel}</span>
                        <ExternalLink className="w-4 h-4 shrink-0" />
                      </a>
                      <p
                        className={`mt-2.5 text-xs text-center ${
                          isAnnual ? 'text-stone-400' : 'text-slate-500'
                        }`}
                      >
                        {COMMERCIAL_CONFIG.provider.name} · WhatsApp{' '}
                        <span className="font-tabular">
                          {COMMERCIAL_CONFIG.provider.whatsappDisplay}
                        </span>
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECCIÓN 7: TABLA COMPARATIVA DE PLANES */}
        <section
          id="comparativa"
          className="py-12 sm:py-16 lg:py-20 bg-[#FAF7F2] border-b border-stone-200"
        >
          <div className="max-w-[980px] mx-auto px-4 sm:px-6">
            <div className="text-center mb-8">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#B91C1C]">
                Comparativa clara
              </p>
              <h2 className="mt-2 text-2xl sm:text-3xl font-display font-extrabold tracking-tight text-slate-900">
                COMPARACIÓN: PLAN TRIMESTRAL VS. PLAN ANUAL
              </h2>
            </div>

            <div className="bg-white border border-stone-200 rounded-xl overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[460px]">
                  <thead>
                    <tr className="bg-stone-100 border-b border-stone-200 text-xs uppercase tracking-wider text-slate-700">
                      <th className="py-3.5 px-4 sm:px-5 font-semibold">Característica</th>
                      <th className="py-3.5 px-4 sm:px-5 font-semibold">Trimestral</th>
                      <th className="py-3.5 px-4 sm:px-5 font-semibold text-[#991B1B]">
                        Anual
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-200 text-xs sm:text-sm">
                    {COMMERCIAL_CONFIG.comparisonRows.map((row) => (
                      <tr key={row.feature} className="hover:bg-stone-50">
                        <td className="py-3.5 px-4 sm:px-5 font-semibold text-slate-900">
                          {row.feature}
                        </td>
                        <td className="py-3.5 px-4 sm:px-5 text-slate-700 font-tabular">
                          {row.trimestral}
                        </td>
                        <td className="py-3.5 px-4 sm:px-5 text-slate-900 font-semibold font-tabular">
                          {row.anual}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <p className="mt-4 text-xs text-slate-600 flex items-start gap-2">
              <ShieldCheck className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
              <span>
                El alcance de la gestión de pedidos y las actualizaciones depende de los
                módulos implementados en la plataforma y del período contratado.
              </span>
            </p>
          </div>
        </section>

        {/* SECCIÓN 8: PREGUNTAS FRECUENTES */}
        <section className="py-12 sm:py-16 lg:py-20 bg-white border-b border-slate-200">
          <div className="max-w-[880px] mx-auto px-4 sm:px-6">
            <div className="text-center mb-8 sm:mb-10">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#B91C1C]">
                Información transparente
              </p>
              <h2 className="mt-2 text-2xl sm:text-3xl font-display font-extrabold tracking-tight text-slate-900">
                ANTES DE CONTRATAR, ACLARAMOS TUS DUDAS
              </h2>
            </div>

            <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl overflow-hidden bg-white">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div key={item.q}>
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full px-5 sm:px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors"
                    >
                      <span className="text-sm sm:text-base font-display font-bold text-slate-900">
                        {item.q}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-slate-500 shrink-0 transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 sm:px-6 pb-5 text-sm text-slate-600 leading-relaxed">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECCIÓN 9: CONTACTO COMERCIAL — WEST SOLUCIONES INFORMÁTICAS */}
        <section
          id="contacto"
          className="py-12 sm:py-16 lg:py-24 bg-[#FAF7F2] border-b border-stone-200"
        >
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="bg-white border border-stone-200 rounded-2xl p-6 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center shadow-sm">
              <div className="lg:col-span-7">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#B91C1C]">
                  {COMMERCIAL_CONFIG.provider.name} · {COMMERCIAL_CONFIG.provider.slogan}
                </p>
                <h2 className="mt-2 text-2xl sm:text-4xl font-display font-extrabold tracking-tight text-slate-900 text-balance">
                  {COMMERCIAL_CONFIG.contact.title}
                </h2>
                <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                  {COMMERCIAL_CONFIG.contact.text}
                </p>

                <div className="mt-6 pt-6 border-t border-stone-200 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
                  <div>
                    <span className="text-slate-500">Empresa desarrolladora y comercial: </span>
                    <strong className="text-slate-900">
                      {COMMERCIAL_CONFIG.provider.name}
                    </strong>
                  </div>
                  <div>
                    <span className="text-slate-500">WhatsApp oficial: </span>
                    <a
                      href={buildWhatsAppUrl(
                        COMMERCIAL_CONFIG.contact.generalWhatsappMessage
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold font-tabular text-emerald-800 hover:underline"
                    >
                      {COMMERCIAL_CONFIG.provider.whatsappDisplay}
                    </a>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col gap-3">
                <a
                  href={buildWhatsAppUrl(
                    COMMERCIAL_CONFIG.trial.directDemoWhatsappMessage
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-4 bg-[#B91C1C] hover:bg-[#991B1B] text-white text-sm font-bold rounded-xl transition-colors text-center"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  <span>SOLICITAR DEMOSTRACIÓN</span>
                </a>

                <a
                  href={buildWhatsAppUrl(
                    COMMERCIAL_CONFIG.contact.generalWhatsappMessage
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-4 bg-emerald-800 hover:bg-emerald-900 text-white text-sm font-bold rounded-xl transition-colors text-center"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  <span>CONSULTAR POR WHATSAPP</span>
                </a>

                <a
                  href={buildWhatsAppUrl(anualPlan.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold rounded-xl transition-colors text-center"
                >
                  <span>CONTRATAR AHORA</span>
                  <ExternalLink className="w-4 h-4 shrink-0" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* SECCIÓN 10: PRESENTACIÓN COMERCIAL FINAL */}
        <section className="py-12 sm:py-16 lg:py-24 bg-[#0C0A09] text-white">
          <div className="max-w-[1100px] mx-auto px-4 sm:px-6 text-center">
            <p className="text-xs font-semibold uppercase tracking-widest text-amber-400">
              {COMMERCIAL_CONFIG.provider.name}
            </p>
            <h2 className="mt-3 text-3xl sm:text-5xl font-display font-extrabold tracking-tight text-white">
              {COMMERCIAL_CONFIG.product.name}
            </h2>
            <p className="mt-4 text-base sm:text-2xl font-display font-semibold text-amber-300 text-balance max-w-3xl mx-auto">
              &ldquo;{COMMERCIAL_CONFIG.product.finalTagline}&rdquo;
            </p>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5 text-left">
              <div className="bg-stone-900 border border-stone-800 rounded-xl p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-amber-400">
                  Evaluación previa
                </p>
                <p className="mt-2 text-xl sm:text-2xl font-display font-bold text-white">
                  PRUEBA GRATIS 48 HORAS.
                </p>
                <p className="mt-2 text-xs text-stone-400">
                  Solicitud por WhatsApp y activación manual controlada.
                </p>
              </div>

              <div className="bg-stone-900 border border-stone-800 rounded-xl p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-stone-400">
                  Plan Trimestral
                </p>
                <p className="mt-2 text-lg sm:text-2xl font-display font-bold font-tabular text-white">
                  PLAN PROMOCIONAL: {trimestralPlan.priceFormatted} / 3 MESES.
                </p>
                <p className="mt-2 text-xs text-stone-400">
                  Para empezar a digitalizar tu local gastronómico.
                </p>
              </div>

              <div className="bg-stone-900 border border-amber-500/40 rounded-xl p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-amber-400">
                  {anualPlan.badgeLabel}
                </p>
                <p className="mt-2 text-lg sm:text-2xl font-display font-bold font-tabular text-white">
                  PLAN ANUAL: {anualPlan.priceFormatted} / 12 MESES.
                </p>
                <p className="mt-2 text-xs text-stone-400">
                  Acompañamiento comercial durante todo el año.
                </p>
              </div>
            </div>

            <div className="mt-10 pt-8 border-t border-stone-800 flex flex-col items-center gap-3">
              <p className="text-base font-display font-bold tracking-wide text-white">
                {COMMERCIAL_CONFIG.provider.name}.
              </p>
              <p className="text-base font-tabular text-emerald-400 font-semibold">
                WhatsApp: {COMMERCIAL_CONFIG.provider.whatsappDisplay}.
              </p>
              <p className="text-sm sm:text-base text-stone-300 font-medium text-balance">
                &ldquo;{COMMERCIAL_CONFIG.provider.closingSlogan}&rdquo;
              </p>

              <div className="mt-5 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5 w-full sm:w-auto max-w-md sm:max-w-none">
                <button
                  type="button"
                  onClick={handleOpenTrial}
                  className="px-7 py-4 bg-amber-400 hover:bg-amber-300 text-slate-950 text-sm font-extrabold rounded-xl transition-colors text-center"
                >
                  {COMMERCIAL_CONFIG.trial.buttonLabel}
                </button>
                <a
                  href={buildWhatsAppUrl(
                    COMMERCIAL_CONFIG.contact.generalWhatsappMessage
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-emerald-700 hover:bg-emerald-600 text-white text-sm font-bold rounded-xl transition-colors text-center"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  <span>
                    HABLAR POR WHATSAPP ({COMMERCIAL_CONFIG.provider.whatsappDisplay})
                  </span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Pie de página */}
      <footer className="bg-[#0C0A09] border-t border-stone-800 text-stone-400">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 text-xs">
          <div>
            <p className="font-display font-bold text-white text-sm">
              {COMMERCIAL_CONFIG.provider.name}
            </p>
            <p className="mt-1 text-stone-400">
              {COMMERCIAL_CONFIG.provider.slogan} · {COMMERCIAL_CONFIG.product.name}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <a href="#muestras" className="hover:text-white transition-colors">
              Muestras reales
            </a>
            <a href="#bondades" className="hover:text-white transition-colors">
              Bondades
            </a>
            <a href="#prueba-48hs" className="hover:text-white transition-colors">
              Prueba 48 horas
            </a>
            <a href="#planes" className="hover:text-white transition-colors">
              Planes en ARS
            </a>
            <a
              href={buildWhatsAppUrl(COMMERCIAL_CONFIG.contact.generalWhatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-400 hover:text-emerald-300 font-tabular font-semibold transition-colors"
            >
              WhatsApp {COMMERCIAL_CONFIG.provider.whatsappDisplay}
            </a>
          </div>
        </div>
      </footer>

      <TrialRequestModal
        isOpen={isTrialModalOpen}
        onClose={() => setIsTrialModalOpen(false)}
      />
    </div>
  );
}
