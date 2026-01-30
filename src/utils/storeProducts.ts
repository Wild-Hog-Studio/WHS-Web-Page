// src/utils/storeProducts.ts
export type StoreVariant = {
  id: string
  label: string
  priceMXN: number
  inventory?: number
  tags?: string[]
}

export type StoreProduct = {
  id: string
  name: string
  description: string
  imageSrc: string
  inventory?: number
  priceMXN?: number
  discountPct?: number
  tags?: string[]
  variants?: StoreVariant[]
  noDiscount?: boolean
}

export const STORE_DISCOUNT_DEFAULT = 10

export const STORE_PRODUCTS: StoreProduct[] = [
  {
    id: "boosterbox-flores-y-tumbas",
    name: 'Booster Box "Flores y Tumbas"',
    description:
      'Booster box más reciente de Kodem con cartas de la expansión "Flores y Tumbas". Contiene 12 sobres y un paquete especial con 2 cartas Súper Raras como Top Box.',
    imageSrc: "/assets/store/01-BoosterFYT.png",
    inventory: 9,
    priceMXN: 850,
    discountPct: 10,
    tags: ["Top Box", "Nuevo"],
  },
  {
  id: "boosterbox-ojos-y-corteza",
  name: 'Booster Box "Ojos y Corteza"',
  description:
    'La expansión "Ojos y Corteza" combina dinosaurios colosales y bestias marinas ancestrales, ofreciendo nuevas sinergias y estrategias de juego. Contiene 12 sobres y una cartas Súper Raras como Top Box.',
  imageSrc: "/assets/store/02-BoosterOjosCorteza.png",
  inventory: 6,
  priceMXN: 800,
  discountPct: 10,
  tags: ["Dinosaurios", "Océano", "Top Box"],
},
{
  id: "boosterbox-the-red-war",
  name: 'Booster Box "The Red War"',
  description:
    'La expansión "The Red War" marca el inicio del universo del juego, introduciendo las mecánicas base y las primeras estrategias competitivas. Actualmente disponible únicamente en inglés. Contiene 12 sobres y un paquete especial con 1 carta Súper Rara como Top Box.',
  imageSrc: "/assets/store/03-BoosterRedWar.png",
  inventory: 5,
  priceMXN: 700,
  discountPct: 10,
  tags: ["Primera expansión", "Solo inglés", "Top Box"],
},
{
  id: "sobres-sueltos",
  name: "Sobres sueltos",
  description:
    "Elige la expansión e idioma. Ideales para complementar tu colección o buscar cartas específicas. Nota: estos sobres no participan en el descuento de febrero.",
  imageSrc: "/assets/store/04-SobreIndividual.png",
  noDiscount: true,
  tags: ["Sobre individual"],
  variants: [
    { id: "gr-en", label: 'Guerra Roja (Inglés)', priceMXN: 60 },
    { id: "toc-oo", label: 'Titanes de la Corteza / Ojos del Océano', priceMXN: 70 },
    { id: "mini-fyt", label: 'Mini Flores y Tumbas', priceMXN: 60 },
    { id: "fyt", label: 'Flores y Tumbas', priceMXN: 80 },
    { id: "gr-es", label: 'Guerra Roja (Español)', priceMXN: 100 },
  ],
},
{
  id: "mazo-rami",
  name: 'Mazo "Raices Misticas"',
  description:
    "Disfruta las cartas más usadas de las primeras expansiones, junto con algunas cartas nuevas. Incluye 22 cartas comunes y 3 cartas Foiled al azar.",
  imageSrc: "/assets/store/05-MazoRAMI.png",
  inventory: 12,
  priceMXN: 300,
  discountPct: 10,
  tags: ["Mazo", "Foiled", "-10% Febrero"],
},
{
  id: "mazo-ojos-del-oceano",
  name: 'Mazo "Ojos del Océano"',
  description:
    "Mazo enfocado en criaturas abisales que emergen desde las profundidades para recuperar el control del campo de juego. Diseñado para crear sinergias entre criaturas del océano, permitiendo presión constante y control estratégico a lo largo de la partida.",
  imageSrc: "/assets/store/06-MazoOjosDelOceano.png",
  inventory: 14,
  priceMXN: 300,
  discountPct: 10,
  tags: ["Mazo", "Criaturas abisales", "-10% Febrero"],
},
{
  id: "mazo-titanes",
  name: 'Mazo "Titanes De La Corteza"',
  description:
    "Mazo centrado en dinosaurios y criaturas colosales. Este deck reúne cartas meta que aprovechan la fuerza bruta de los Titanes para dominar el campo de juego con ataques contundentes y presencia constante. Incluye 22 cartas comunes y 3 cartas Foiled al azar.",
  imageSrc: "/assets/store/07-MazoTitanes.png",
  inventory: 3,
  priceMXN: 250,
  discountPct: 10,
  tags: ["Mazo", "Dinosaurios", "Meta", "-10% Febrero"],
},
{
  id: "comic-odem-02",
  name: 'Cómic "Odem – Encuentro"',
  description:
    "Cómic enfocado en el lore del universo de Kodem, creado por Alan Mac Donald. Esta edición incluye la carta única \"Ariam, Encuentro\", convirtiéndolo en una pieza especial tanto para coleccionistas como para jugadores interesados en la historia del mundo de Kodem.",
  imageSrc: "/assets/store/08-ComicOdem02.png",
  inventory: 4,
  priceMXN: 100,
  discountPct: 10,
  tags: ["Cómic", "Lore", "Carta única", "-10% Febrero"],
},
{
  id: "playmat-ariam-balance",
  name: 'Playmat "Ariam Balance"',
  description:
    "Playmat oficial de Kodem protagonizado por Ariam, diseñado con las zonas de juego impresas para partidas organizadas. Este playmat es un objeto de colección, actualmente agotado en tiendas oficiales, lo que lo convierte en una pieza exclusiva para jugadores y coleccionistas.",
  imageSrc: "/assets/store/09-PlaymatAriamBalance.png",
  inventory: 1,
  priceMXN: 500,
  noDiscount: true,
  tags: ["Playmat", "Oficial", "Colección", "Agotado en tiendas"],
},
{
  id: "playmat-hypex",
  name: 'Playmat "Hypex"',
  description:
    "Playmat oficial de Kodem protagonizado por Hypex, diseñado con las zonas de juego impresas para partidas organizadas. Al igual que otros playmats oficiales, es un objeto de colección con disponibilidad muy limitada, ideal para jugadores que buscan piezas exclusivas del universo Kodem.",
  imageSrc: "/assets/store/10-PlaymatHypex.png",
  inventory: 1,
  priceMXN: 500,
  noDiscount: true,
  tags: ["Playmat", "Oficial", "Colección", "Zonas impresas"],
},
{
  id: "playmat-ariam-carga-pirica",
  name: 'Playmat "Ariam – Carga Pírica"',
  description:
    "Playmat oficial de Kodem protagonizado por Ariam en su forma Carga Pírica. A diferencia de otros playmats, este modelo no cuenta con zonas de juego impresas, priorizando la ilustración completa del personaje. Pieza de colección ideal para jugadores y coleccionistas.",
  imageSrc: "/assets/store/11-PlaymatAriamPirico.png",
  inventory: 2,
  priceMXN: 500,
  noDiscount: true,
  tags: ["Playmat", "Oficial", "Colección", "Ilustrado"],
},
{
  id: "playmat-kickstarter-hypex-vs-draxes",
  name: 'Playmat "Hypex vs Draxes – Batalla Prehistórica"',
  description:
    "Playmat exclusivo distribuido únicamente durante la campaña de Kickstarter de Kodem. Presenta el enfrentamiento épico entre Hypex y Draxes en la Batalla Prehistórica. Este playmat nunca estuvo disponible para venta regular, lo que lo convierte en una pieza extremadamente rara y altamente buscada por coleccionistas.",
  imageSrc: "/assets/store/12-PlaymatKS.png",
  inventory: 1,
  priceMXN: 800,
  noDiscount: true,
  tags: ["Playmat", "Kickstarter", "Colección", "Extremadamente raro"],
},
{
  id: "binder-kodem",
  name: 'Binder oficial Kodem',
  description:
    "Binder oficial de Kodem diseñado para almacenar y proteger tu colección de cartas. Cuenta con hojas de doble lado que permiten guardar una mayor cantidad de cartas de forma segura y organizada. Ideal tanto para jugadores activos como para coleccionistas.",
  imageSrc: "/assets/store/13-Binder.png",
  inventory: 2,
  priceMXN: 800,
  discountPct: 10,
  tags: ["Binder", "Oficial", "Almacenamiento", "-10% Febrero"],
},

]
