import { BuilderItem } from './types';

export const BUILDER_ITEMS: BuilderItem[] = [
  // MOBILIARIO INFANTIL
  {
    id: 'silla_tiffany',
    name: 'Silla Tiffany',
    description: 'Silla miniatura clásica en color dorado o madera para infantes.',
    price: 125,
    category: 'mobiliario',
    minQty: 10,
    maxQty: 100,
    unitLabel: 'sillas',
    icon: 'chair'
  },
  {
    id: 'silla_phoenix',
    name: 'Silla Phoenix',
    description: 'Respaldo ovalado tipo cristal o dorado, máxima sofisticación.',
    price: 150,
    category: 'mobiliario',
    minQty: 10,
    maxQty: 100,
    unitLabel: 'sillas',
    icon: 'chair_alt'
  },
  {
    id: 'silla_crossback',
    name: 'Silla Crossback',
    description: 'Estructura de madera rústica para eventos vintage idílicos.',
    price: 140,
    category: 'mobiliario',
    minQty: 10,
    maxQty: 100,
    unitLabel: 'sillas',
    icon: 'event_seat'
  },
  {
    id: 'mesas_vintage',
    name: 'Mesas Vintage',
    description: 'Mesas de madera sólida pulida a ras de suelo para 10 infantes.',
    price: 500,
    category: 'mobiliario',
    minQty: 1,
    maxQty: 10,
    unitLabel: 'mesas',
    icon: 'table_bar'
  },

  // DECORACION
  {
    id: 'globos_organicos',
    name: 'Arco de Globos Orgánicos',
    description: 'Guirnalda de globos premium en cascada pastel y detalles cromados.',
    price: 600,
    category: 'decoracion',
    minQty: 1,
    maxQty: 5,
    unitLabel: 'arcos',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAd_uWcEfKD7Kl6qMyKb0i2hnF0i2_FB9Cc0WNFiyoATaU2Y-9SmQK-T7_YtWMWlxYBHtgLFcf6b8bVz2tQUXjFcjMV-KM6rZaP5qyQT9VmMwYcv_IHfrTbQwWvgNagY_1fuwFIE0eKOGyXUAKX5QjRpMwUxalZIUMvX7jpE4hjfoXTrRWMr1GnlAJXsCOMxhFrHfh-o9w1TjpbXTScbEB5Ntz4CWP3DYH3_-iCsiXdJHx3Erfom3Zl1zzxzanzV8nQWR372BPBCFU'
  },
  {
    id: 'mamparas',
    name: 'Mamparas Temáticas',
    description: 'Estructuras decorativas para fotos de alta gama con telas y texturas.',
    price: 900,
    category: 'decoracion',
    minQty: 1,
    maxQty: 4,
    unitLabel: 'mamparas',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCK_WfoAtBlF7l5uRAmFvC3Hoz4jf9QpHgarpsm5t4wKCwErn3iCW_qQmYlGH-01H41W98YY8_Pb-j3-LxEcBrkSsf8RZ26eGnG3mBlcwSzgOk0kTD8sLkMEIEXMRAHMz3r5S7vtMzm1f5-pysGS2ac0gRJbwcwvrxgc0-WEFqwqGw9PCJzTOhW2vmJ05wTE1jlFtEG0xwu5r49WE-0N3per8T5XyeC7sFcACzxOrDN-3iywwoIRODJ1qh9EKmbUvBOaRztMzd6jys'
  },

  // EXTRAS
  {
    id: 'carrito_snacks',
    name: 'Carrito de Snacks',
    description: 'Golosinas premium ilimitadas: algodón de azúcar y palomitas gourmet.',
    price: 1200,
    category: 'extras',
    minQty: 1,
    maxQty: 3,
    unitLabel: 'carritos',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBHF9TBLjVR9-dmJMGAmU2cSrRYoqP1HQtJ7qLrv-of7tvN2Zgfgi6hdqoWcYXCWcw_yyv1RPUQhMKmCWcH3iwZvxcOFLVYlHVWjvYEsZDNCGQjSj9zD_pSP1_ODlbB1GsyrbEIlKgVB3Am0EwG4Fw7fD49MqaOVJUeEee4LFPqvAdbVq0lUJ8fkhoOPeE0agNlimncqzBmzm-8sT_yiLBnowcNtiVMsnOIl6-xh3TL3MgOrYtCW2LrWyYWi5A1Ng5G22TEI300Uws'
  },
  {
    id: 'animacion_pro',
    name: 'Animación Profesional',
    description: 'Animadores expertos con juegos lúdicos interactivos y vestuarios de alta costura.',
    price: 2500,
    category: 'extras',
    minQty: 1,
    maxQty: 2,
    unitLabel: 'shows',
    imageUrl: 'https://lh3.googleusercontent.com/aida/ADBb0uj8B2aZqrGdUvWUiUXAA1ANKZMfDniRs-WUcpEc0blxsZmlwlexguUNR91h1nNXAQOdAShUGINdwxkyREQnHODCxZxZ5DeIwAiXptcNZgjJ1yDGQnG9HdM3EzAltei1j80UYo3NZuELiUfKaUbhd0VZ9uFE-xchuZFPzIwrfEGTufso5NsIAeOuZ6aiLQIhd6AIJl0owFnkUVO1HS3EDfenudnGCEwNUHVbE7-zfqnJJp0da0wPvJLNgVAxOPkjRihzqILS9iBUJg'
  },
  {
    id: 'estacion_tradicional',
    name: 'Estación Tradicional',
    description: 'Marquesitas crujientes y elotes con servicio higiénico e impecable.',
    price: 800,
    category: 'extras',
    minQty: 1,
    maxQty: 3,
    unitLabel: 'estaciones',
    imageUrl: 'https://lh3.googleusercontent.com/aida/ADBb0ujlBLoiLXNIRHnmXCmZ9aJVEWNVQtqNjXsV_LwxBYcrMvNzwIZXpPkLGJMDUHuY2V47kp0XYM0SLaUbtuw9UUWUh_d24uNocqZzO5P15K-SUENcP4nff17Klu3pFmvdgc-pYOFhcml2qBly_Z5orQ4U3-6grBAc73ltFYq22h8ymiSZ-svdAYQPJ4Ac8EYcs19Bh1vSKPkFAhqrf4xu2-CnwiuqU7-DlsfLaAp85odCabXefU570jC8CPw'
  }
];

export const GALLERY_ITEMS = [
  {
    id: '1',
    title: 'Boutique Rose Garden',
    description: 'Celebración idílica con tonos rosados, sutiles toques dorados y mobiliario Phoenix.',
    imageUrl: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?q=80&w=1200&auto=format&fit=crop'
  },
  {
    id: '2',
    title: 'Safari Elegance',
    description: 'Mamparas personalizadas con temática silvestre y mini mesas vintage de ensueño.',
    imageUrl: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?q=80&w=1200&auto=format&fit=crop'
  },
  {
    id: '3',
    title: 'Royal Mint Tea Party',
    description: 'Mesa imperial con vajilla real y sillas Tiffany vestidas en guirnaldas florales.',
    imageUrl: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?q=80&w=1200&auto=format&fit=crop'
  }
];

export const AVAILABLE_HOURS = [
  '10:00 AM', '11:00 AM', '12:00 PM', '01:00 PM', '04:00 PM', '05:00 PM', '06:00 PM'
];

export const FREQUENT_QUESTIONS = [
  {
    question: '¿Con cuánta anticipación debo reservar?',
    answer: 'Recomendamos reservar con al menos 3 a 4 semanas de anticipación para asegurar la disponibilidad de las piezas de mobiliario y temáticas de decoración seleccionadas.'
  },
  {
    question: '¿Qué áreas de cobertura manejan?',
    answer: 'Nuestra tarifa base incluye transporte y montaje en toda la ciudad de Mérida, Yucatán. Realizamos eventos en zonas conurbadas y playas bajo cotización de flete adicional.'
  },
  {
    question: '¿Cómo garantizan la higiene del mobiliario?',
    answer: 'Cada artículo se somete a un proceso estricto de limpieza y desinfección en nuestro taller antes de ser empacado para su envío, y se realiza un repaso rápido durante el montaje.'
  },
  {
    question: '¿Hay un mínimo de renta en sillas or decoración?',
    answer: 'Para sillas el pedido mínimo sugerido es de 10 unidades. Nuestro cotizador incluye un cargo de montaje y flete mínimo ajustable según los artículos seleccionados.'
  }
];
