export interface PlanConfig {
  id: 'trimestral' | 'anual';
  name: string;
  priceAmount: number;
  priceFormatted: string;
  durationLabel: string;
  badgeLabel?: string;
  presentation: string;
  features: string[];
  buttonLabel: string;
  whatsappMessage: string;
}

export const COMMERCIAL_CONFIG = {
  provider: {
    name: 'WEST SOLUCIONES INFORMÁTICAS',
    slogan: 'TECNOLOGÍA QUE IMPULSA TU NEGOCIO',
    closingSlogan: 'LA TECNOLOGÍA QUE TU NEGOCIO NECESITA PARA SEGUIR CRECIENDO.',
    whatsappDisplay: '1159204990',
    whatsappBaseUrl: 'https://wa.me/5491159204990',
  },
  product: {
    name: "SANTINO'S RESTOBAR",
    subtitle: 'Plataforma Digital para Negocios Gastronómicos',
    finalTagline: 'TU RESTAURANTE. TU MENÚ. TUS PEDIDOS. TODO EN UN SOLO LUGAR.',
  },
  currency: 'ARS',
  trial: {
    durationHours: 48,
    title: '¡PROBÁ LA PLATAFORMA GRATIS DURANTE 48 HORAS!',
    subtitle:
      "Antes de contratar, conocé cómo funciona. Explorá sus herramientas, probá su menú digital y descubrí todo lo que Santino's puede aportar a tu negocio.",
    benefits: [
      'Acceso de evaluación durante 48 horas.',
      'Exploración de las funcionalidades disponibles.',
      'Demostración del menú digital.',
      'Evaluación de la experiencia desde el celular.',
      'Conocimiento del sistema de administración.',
    ],
    buttonLabel: 'QUIERO MI PRUEBA GRATUITA',
    defaultWhatsappMessage:
      "Hola, quiero solicitar mi prueba gratuita de 48 horas de Santino's Restobar. Me gustaría conocer la plataforma y evaluar sus funcionalidades para mi negocio.",
    directDemoWhatsappMessage:
      "Hola, quiero probar gratuitamente Santino's Restobar durante 48 horas.",
  },
  plans: [
    {
      id: 'trimestral',
      name: 'PLAN 1 — PROMOCIÓN TRIMESTRAL',
      priceAmount: 150000,
      priceFormatted: '$150.000 ARS',
      durationLabel: '3 meses',
      presentation:
        'EMPEZÁ A DIGITALIZAR TU RESTAURANTE CON NUESTRA PROPUESTA PROMOCIONAL',
      features: [
        'Acceso a la plataforma durante 3 meses.',
        'Menú digital interactivo.',
        'Administración de productos y categorías.',
        'Herramientas de gestión disponibles en la plataforma.',
        'Sistema de pedidos y comunicación según funcionalidades implementadas.',
        'Acceso desde dispositivos compatibles.',
        'Actualizaciones de módulos que correspondan al plan y período contratado.',
      ],
      buttonLabel: 'CONTRATAR PLAN TRIMESTRAL',
      whatsappMessage:
        "Hola, quiero información para contratar Santino's Restobar por 3 meses, con la promoción de $150.000 ARS.",
    },
    {
      id: 'anual',
      name: 'PLAN 2 — SUSCRIPCIÓN ANUAL',
      priceAmount: 300000,
      priceFormatted: '$300.000 ARS',
      durationLabel: '12 meses',
      badgeLabel: 'MEJOR VALOR ANUAL',
      presentation:
        'UNA SOLUCIÓN PARA ACOMPAÑAR EL CRECIMIENTO DE TU NEGOCIO DURANTE TODO EL AÑO',
      features: [
        'Acceso a la plataforma durante 12 meses.',
        'Menú digital interactivo.',
        'Administración integrada.',
        'Gestión de productos y categorías.',
        'Herramientas de pedidos disponibles.',
        'Comunicación con clientes mediante WhatsApp, según configuración.',
        'Acceso desde dispositivos compatibles.',
        'Posibilidad de recibir actualizaciones y mejoras de los módulos de la plataforma durante la vigencia del servicio, según el alcance de cada actualización.',
      ],
      buttonLabel: 'CONTRATAR PLAN ANUAL',
      whatsappMessage:
        "Hola, quiero contratar Santino's Restobar por 12 meses, con el valor anual de $300.000 ARS.",
    },
  ] as PlanConfig[],
  comparisonRows: [
    {
      feature: 'Precio',
      trimestral: '$150.000 ARS',
      anual: '$300.000 ARS',
    },
    {
      feature: 'Vigencia',
      trimestral: '3 meses',
      anual: '12 meses',
    },
    {
      feature: 'Menú digital',
      trimestral: 'Incluido',
      anual: 'Incluido',
    },
    {
      feature: 'Administración',
      trimestral: 'Incluida',
      anual: 'Incluida',
    },
    {
      feature: 'Gestión de pedidos',
      trimestral: 'Según módulos disponibles',
      anual: 'Según módulos disponibles',
    },
    {
      feature: 'Actualizaciones',
      trimestral: 'Según alcance contratado',
      anual: 'Según alcance contratado',
    },
  ],
  contact: {
    title: '¿TENÉS UN RESTAURANTE? NOSOTROS TENEMOS LA SOLUCIÓN.',
    text: 'En WEST SOLUCIONES INFORMÁTICAS te ayudamos a incorporar tecnología a tu negocio gastronómico. Consultanos, solicitá una demostración y descubrí cómo digitalizar tu restaurante.',
    generalWhatsappMessage:
      "Hola, quiero conocer más sobre Santino's Restobar y las soluciones de WEST SOLUCIONES INFORMÁTICAS.",
  },
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `${COMMERCIAL_CONFIG.provider.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}
