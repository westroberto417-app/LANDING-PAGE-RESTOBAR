import React, { useState } from 'react';
import {
  Check,
  Coffee,
  Flame,
  MessageCircle,
  Pizza,
  QrCode,
  ShoppingBag,
  SlidersHorizontal,
  Smartphone,
  Store,
  Truck,
  UtensilsCrossed,
} from 'lucide-react';
import { COMMERCIAL_CONFIG } from '../config/commercial';

type ShowcaseCategory = 'cafeteria' | 'hamburguesas' | 'pizzas';
type DeliveryMode = 'mesa' | 'retiro' | 'delivery';
type PaymentMethod = 'efectivo' | 'transferencia';

interface DemoDish {
  id: string;
  category: ShowcaseCategory;
  name: string;
  description: string;
  price: number;
  tag?: string;
  image: string;
}

const DEMO_DISHES: DemoDish[] = [
  {
    id: 'torta-matilda',
    category: 'cafeteria',
    name: 'Porción de torta Matilda',
    description:
      'Bizcocho de chocolate con almíbar de café, relleno y cobertura de ganache.',
    price: 8500,
    tag: 'Cafetería',
    image: '/assets/aistudio/Screenshot_20261202-180027_e9be7017.jpg',
  },
  {
    id: 'promo-3-exprimido',
    category: 'cafeteria',
    name: 'Promo 3 · Exprimido + 2 Tostados',
    description:
      'Exprimido natural de naranja acompañado con 2 tostados recién hechos.',
    price: 10000,
    tag: 'Promo del día',
    image: '/assets/aistudio/Screenshot_20261202-175924_2a4074ad.jpg',
  },
  {
    id: 'burger-santinos',
    category: 'hamburguesas',
    name: "Hamburguesa Santino's Doble",
    description:
      'Doble medallón 100% carne, cheddar fundido, panceta crocante y papas fritas.',
    price: 12500,
    tag: 'Más pedida',
    image: '/src/assets/images/gastro_hamburguesa_cheddar_1796221558929.jpg',
  },
  {
    id: 'papas-cheddar',
    category: 'hamburguesas',
    name: 'Papas con Cheddar y Panceta',
    description:
      'Porción abundante de papas fritas crocantes con baño de cheddar y verdeo.',
    price: 8900,
    tag: 'Para compartir',
    image: '/src/assets/images/gastro_hamburguesa_cheddar_1796221558929.jpg',
  },
  {
    id: 'matambre-pizza',
    category: 'pizzas',
    name: 'Matambre a la Pizza',
    description:
      'Tiernizado a la parrilla con salsa de tomate, muzzarella fundida, morrones y olivas.',
    price: 18400,
    tag: 'Especial parrilla',
    image: '/src/assets/images/gastro_pizza_parrilla_1796221558963.jpg',
  },
  {
    id: 'pizza-napo',
    category: 'pizzas',
    name: 'Pizza Napolitana Artesanal',
    description:
      'Recién horneada con salsa de tomate, muzzarella, morrones asados y aceitunas negras.',
    price: 14200,
    tag: 'Recién horneada',
    image: '/src/assets/images/gastro_pizza_parrilla_1796221558963.jpg',
  },
];

const CATEGORY_TABS: Array<{ id: ShowcaseCategory; label: string }> = [
  { id: 'cafeteria', label: 'Cafetería y Promos' },
  { id: 'hamburguesas', label: 'Hamburguesas y Papas' },
  { id: 'pizzas', label: 'Pizzas y Parrilla' },
];

const TARGET_BUSINESSES = [
  {
    title: 'Restaurantes y Bodegones',
    description:
      'Carta siempre al día con Platos del Día y precios en pesos argentinos sin reimprimir menús de papel.',
    icon: UtensilsCrossed,
  },
  {
    title: 'Restobares y Cervecerías',
    description:
      'Escaneo rápido de código QR en mesas y barra para que tus clientes pidan hamburguesas, pizzas y picadas al instante.',
    icon: Flame,
  },
  {
    title: 'Pizzerías, Empanadas y Delivery',
    description:
      'Recepción ordenada de pedidos para retirar en el local o enviar a domicilio directo a tu WhatsApp.',
    icon: Pizza,
  },
  {
    title: 'Cafeterías y Desayunos',
    description:
      'Exhibición tentadora de Promos del día, tortas, lattes, tostados y medialunas desde el celular.',
    icon: Coffee,
  },
];

const CAPABILITY_CARDS = [
  {
    index: '01.',
    title: 'Menú digital interactivo con fotos reales',
    description:
      'Destacá tus mejores platos y promos del día con fotografía gastronómica protagonista, descripción de ingredientes y precios visibles en ARS.',
    icon: UtensilsCrossed,
  },
  {
    index: '02.',
    title: 'Buscador instantáneo y filtros por categoría',
    description:
      'El cliente busca pizza, hamburguesa o café en segundos o filtra entre Platos del Día, Cafetería, Empanadas y Tartas.',
    icon: QrCode,
  },
  {
    index: '03.',
    title: 'Salón, Retiro en el local y Delivery',
    description:
      'Una sola plataforma preparada para atender mesas presenciales, retiro programado y envíos a domicilio.',
    icon: Truck,
  },
  {
    index: '04.',
    title: 'Carrito flotante y envío directo a WhatsApp',
    description:
      'Cada pedido suma ítems en el botón Carrito y genera una comanda clara con modalidad, mesa o dirección y forma de pago.',
    icon: MessageCircle,
  },
  {
    index: '05.',
    title: 'Administración de productos y categorías',
    description:
      'Creá y editá categorías, actualizá valores, pausá productos sin stock y destacá promociones del día.',
    icon: SlidersHorizontal,
  },
  {
    index: '06.',
    title: 'Horarios, Local e Info y Acceso móvil',
    description:
      'Tus clientes consultan horarios y ubicación del local en la barra superior sin descargar aplicaciones externas.',
    icon: Smartphone,
  },
];

function formatArs(value: number): string {
  return `$${value.toLocaleString('es-AR')} ARS`;
}

export const AppShowcaseSection: React.FC<{ onOpenTrial: () => void }> = ({
  onOpenTrial,
}) => {
  const [activeCategory, setActiveCategory] =
    useState<ShowcaseCategory>('cafeteria');
  const [selectedDishId, setSelectedDishId] = useState<string>('torta-matilda');
  const [quantity, setQuantity] = useState<number>(2);
  const [deliveryMode, setDeliveryMode] = useState<DeliveryMode>('mesa');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('transferencia');

  const visibleDishes = DEMO_DISHES.filter((d) => d.category === activeCategory);
  const selectedDish =
    DEMO_DISHES.find((d) => d.id === selectedDishId) || DEMO_DISHES[0];

  const handleCategoryChange = (cat: ShowcaseCategory) => {
    setActiveCategory(cat);
    const firstInCat = DEMO_DISHES.find((d) => d.category === cat);
    if (firstInCat) {
      setSelectedDishId(firstInCat.id);
    }
  };

  const subtotal = selectedDish.price * quantity;
  const modeLabel =
    deliveryMode === 'mesa'
      ? 'Servir en mesa · Mesa N° 7'
      : deliveryMode === 'retiro'
        ? 'Retirar en el local · 20 min'
        : 'Delivery · Envío a domicilio';

  const paymentLabel =
    paymentMethod === 'efectivo' ? 'Efectivo' : 'Transferencia bancaria';

  const previewCommand = [
    `NUEVO PEDIDO — ${COMMERCIAL_CONFIG.product.name}`,
    `Modalidad: ${modeLabel}`,
    `Pago: ${paymentLabel}`,
    `Detalle: ${quantity}x ${selectedDish.name} (${formatArs(subtotal)})`,
    `Total estimado: ${formatArs(subtotal)}`,
  ].join('\n');

  return (
    <>
      {/* SECCIÓN 2: ¿PARA QUÉ NEGOCIOS ESTÁ PENSADA? */}
      <section
        id="para-quien"
        className="py-12 sm:py-16 lg:py-20 bg-[#FAF7F2] border-b border-stone-200"
      >
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#B91C1C]">
              Pensada para gastronomía real
            </p>
            <h2 className="mt-2 text-2xl sm:text-4xl font-display font-extrabold tracking-tight text-slate-900 text-balance">
              ¿PARA QUÉ NEGOCIOS ES SANTINO&apos;S RESTOBAR?
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600">
              Adaptable a distintos formatos gastronómicos que buscan mostrar mejor sus
              platos y ordenar la toma de pedidos.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {TARGET_BUSINESSES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-white border border-stone-200 rounded-xl p-6 flex flex-col gap-3"
                >
                  <div className="w-10 h-10 rounded-lg bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-800">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-display font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECCIÓN 3: DEMO INTERACTIVA DE LA CARTA GASTRONÓMICA + SIMULADOR DE COMANDA */}
      <section
        id="demo-carta"
        className="py-12 sm:py-16 lg:py-24 bg-white border-b border-slate-200"
      >
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-8 sm:mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#B91C1C]">
                Probá la experiencia del comensal ahora mismo
              </p>
              <h2 className="mt-2 text-2xl sm:text-4xl font-display font-extrabold tracking-tight text-slate-900 text-balance">
                Elegí platos reales y mirá cómo llega el pedido a tu WhatsApp
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                Cambiá de categoría, seleccioná un plato o promo y simulá cómo tu cliente
                elige mesa por QR, retiro o delivery.
              </p>
            </div>

            <div className="flex flex-wrap sm:flex-nowrap items-center gap-1 p-1 bg-slate-100 rounded-lg self-start lg:self-auto w-full sm:w-auto">
              {CATEGORY_TABS.map((tab) => {
                const active = activeCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => handleCategoryChange(tab.id)}
                    className={`flex-1 sm:flex-initial px-3 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {visibleDishes.map((dish) => {
                const isSelected = dish.id === selectedDish.id;
                return (
                  <article
                    key={dish.id}
                    className={`rounded-xl overflow-hidden border bg-white flex flex-col justify-between transition-all ${
                      isSelected
                        ? 'border-[#B91C1C] ring-2 ring-red-700/15'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div>
                      <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                        <img
                          src={dish.image}
                          alt={dish.name}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover object-center transition-transform duration-300 hover:scale-[1.03]"
                        />
                        {dish.tag && (
                          <span className="absolute top-3 left-3 px-2.5 py-1 bg-slate-950/85 text-white text-[11px] font-semibold rounded-md">
                            {dish.tag}
                          </span>
                        )}
                      </div>
                      <div className="p-5">
                        <h3 className="text-lg font-display font-bold text-slate-900">
                          {dish.name}
                        </h3>
                        <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                          {dish.description}
                        </p>
                      </div>
                    </div>

                    <div className="px-5 pb-5 pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
                      <span className="text-lg font-display font-bold font-tabular text-slate-900">
                        {formatArs(dish.price)}
                      </span>
                      <button
                        type="button"
                        onClick={() => setSelectedDishId(dish.id)}
                        className={`px-3.5 py-2.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                          isSelected
                            ? 'bg-[#B91C1C] text-white'
                            : 'bg-slate-900 hover:bg-slate-800 text-white'
                        }`}
                      >
                        {isSelected ? 'En el pedido demo' : 'Probar en pedido'}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>

            <div className="lg:col-span-5 bg-slate-950 text-white rounded-xl border border-slate-800 p-5 sm:p-6 flex flex-col justify-between gap-5">
              <div>
                <div className="flex items-center justify-between gap-2 pb-4 border-b border-slate-800">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-amber-400">
                      Simulador de pedido en vivo
                    </p>
                    <h3 className="mt-1 text-lg font-display font-bold text-white">
                      Así llega la comanda a tu celular
                    </h3>
                  </div>
                  <ShoppingBag className="w-5 h-5 text-amber-400 shrink-0" />
                </div>

                <div className="mt-4 flex flex-col gap-4">
                  <div className="flex items-center justify-between gap-3 bg-slate-900 border border-slate-800 rounded-lg p-3.5">
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-white truncate">
                        {selectedDish.name}
                      </p>
                      <p className="text-xs text-slate-400 font-tabular">
                        {formatArs(selectedDish.price)} c/u
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                        aria-label="Restar cantidad"
                        className="w-9 h-9 rounded-md bg-slate-800 hover:bg-slate-700 text-white font-bold text-sm"
                      >
                        -
                      </button>
                      <span className="w-6 text-center text-sm font-tabular font-bold">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => setQuantity((q) => Math.min(9, q + 1))}
                        aria-label="Sumar cantidad"
                        className="w-9 h-9 rounded-md bg-slate-800 hover:bg-slate-700 text-white font-bold text-sm"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div>
                    <span className="block text-xs font-medium text-slate-400 mb-1.5">
                      Modalidad de entrega
                    </span>
                    <div className="grid grid-cols-3 gap-1.5 p-1 bg-slate-900 rounded-lg">
                      {(
                        [
                          { id: 'mesa', label: 'Mesa QR' },
                          { id: 'retiro', label: 'Retirar' },
                          { id: 'delivery', label: 'Delivery' },
                        ] as Array<{ id: DeliveryMode; label: string }>
                      ).map((m) => (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => setDeliveryMode(m.id)}
                          className={`py-2 px-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                            deliveryMode === m.id
                              ? 'bg-[#B91C1C] text-white'
                              : 'text-slate-300 hover:text-white'
                          }`}
                        >
                          {m.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="block text-xs font-medium text-slate-400 mb-1.5">
                      Medio de pago
                    </span>
                    <div className="grid grid-cols-2 gap-1.5 p-1 bg-slate-900 rounded-lg">
                      <button
                        type="button"
                        onClick={() => setPaymentMethod('transferencia')}
                        className={`py-2 px-3 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                          paymentMethod === 'transferencia'
                            ? 'bg-white text-slate-900'
                            : 'text-slate-300 hover:text-white'
                        }`}
                      >
                        Transferencia
                      </button>
                      <button
                        type="button"
                        onClick={() => setPaymentMethod('efectivo')}
                        className={`py-2 px-3 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                          paymentMethod === 'efectivo'
                            ? 'bg-white text-slate-900'
                            : 'text-slate-300 hover:text-white'
                        }`}
                      >
                        Efectivo
                      </button>
                    </div>
                  </div>

                  <div>
                    <span className="block text-xs font-medium text-slate-400 mb-1.5">
                      Comanda lista para WhatsApp
                    </span>
                    <pre className="p-3.5 rounded-lg bg-[#0B141A] border border-emerald-900/50 text-xs text-emerald-300 whitespace-pre-wrap font-sans leading-relaxed">
                      {previewCommand}
                    </pre>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={onOpenTrial}
                className="w-full py-3.5 px-4 bg-amber-400 hover:bg-amber-300 text-slate-950 text-sm font-extrabold rounded-lg transition-colors text-center"
              >
                {COMMERCIAL_CONFIG.trial.buttonLabel}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECCIÓN 4: BONDADES Y OPERACIÓN INTEGRAL */}
      <section
        id="bondades"
        className="py-12 sm:py-16 lg:py-24 bg-[#FAF7F2] border-b border-stone-200"
      >
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#B91C1C]">
              Herramientas pensadas para trabajar mejor
            </p>
            <h2 className="mt-2 text-2xl sm:text-4xl font-display font-extrabold tracking-tight text-slate-900 text-balance">
              TODO LO QUE PODÉS HACER CON {COMMERCIAL_CONFIG.product.name}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              Centralizá tu carta digital, la gestión de productos y la recepción de pedidos
              con una interfaz diseñada para el ritmo real de un restaurante.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-10 items-stretch">
            <div className="lg:col-span-6 bg-white border border-stone-200 rounded-xl overflow-hidden flex flex-col">
              <div className="aspect-[16/9] w-full overflow-hidden bg-slate-100">
                <img
                  src="/src/assets/images/hero_santino_restobar_1796218109724.jpg"
                  alt="Salón y barra del restaurante operando con carta digital"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-display font-bold text-slate-900">
                    Presencia profesional en salón y pedidos online
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    Tus comensales acceden desde la mesa con código QR o desde su casa
                    mediante un enlace directo, viendo tus platos y promos del día en una
                    carta clara y rápida.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-stone-100 flex items-center gap-2 text-xs text-slate-600">
                  <Check className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>Sin comisiones por pedido ni aplicaciones externas</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 bg-white border border-stone-200 rounded-xl overflow-hidden flex flex-col">
              <div className="aspect-[16/9] w-full overflow-hidden bg-slate-100">
                <img
                  src="/src/assets/images/kitchen_order_flow_1796218110673.jpg"
                  alt="Cocina y despacho coordinando pedidos digitales"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-display font-bold text-slate-900">
                    Administración integrada para tu equipo
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    Administrá productos, categorías y promociones desde dispositivos
                    compatibles, adaptando tu menú en tiempo real según stock y horarios.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-stone-100 flex items-center gap-2 text-xs text-slate-600">
                  <Store className="w-4 h-4 text-[#B91C1C] shrink-0" />
                  <span>Herramientas de gestión y pedidos según módulos implementados</span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CAPABILITY_CARDS.map((cap) => {
              const Icon = cap.icon;
              return (
                <div
                  key={cap.index}
                  className="bg-white border border-stone-200 rounded-xl p-6 flex flex-col gap-3"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-bold font-tabular text-[#B91C1C]">
                      {cap.index}
                    </span>
                    <div className="w-9 h-9 rounded-lg bg-red-50 border border-red-100 flex items-center justify-center text-[#B91C1C]">
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>
                  <h3 className="text-base font-display font-bold text-slate-900">
                    {cap.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {cap.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};
