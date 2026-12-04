/* Content for the Fieldstone concept site (a fictional business). */

export const BUSINESS = {
  name: "Fieldstone",
  full: "Fieldstone Landscape Co.",
  phone: "(555) 019-7731",
  phoneHref: "tel:+15550197731",
  email: "hello@fieldstone.example",
  area: "San Fernando Valley, CA",
  hours: "Mon–Fri 7am–5pm · Sat 8am–1pm",
};

/*
  Free-license photography from Unsplash (unsplash.com/license), served from
  Unsplash's image CDN. These are stock photos standing in for project
  photography, since Fieldstone is a fictional business.
*/
export type Photo = { id: string; alt: string };

export const photoUrl = (p: Photo, w: number, h?: number) =>
  `https://images.unsplash.com/${p.id}?auto=format&fit=crop&q=72&w=${w}${h ? `&h=${h}` : ""}`;

export const PHOTOS = {
  hero: { id: "photo-1552423310-ba74b8de5e6f", alt: "A gravel path winding under old olive trees through low, layered planting" },
  courtyard: { id: "photo-1762608675427-09ac2dbd1540", alt: "A covered terrace with outdoor sofas and tables, framed by planting" },
  agave: { id: "photo-1781030332057-09f9f3331432", alt: "Agaves and low-water plants along a gravel path beside a house" },
  terraces: { id: "photo-1780914071879-082812cf4971", alt: "Stepped stone terraces planted with shrubs and grasses" },
  pool: { id: "photo-1782203601219-c772fac676dc", alt: "A pool with a paver deck, low walls and flowering planters" },
  stoneWall: { id: "photo-1792532601734-bb65f2bad090", alt: "A dry-stacked stone wall beside tall ornamental grasses" },
  poppies: { id: "photo-1786328577373-c31307259764", alt: "California poppies blooming among fine grey-green foliage" },
  grasses: { id: "photo-1697197970304-8d94bd30e219", alt: "Feathery ornamental grasses catching the light" },
  lawn: { id: "photo-1786348522216-5c03494c1569", alt: "A green lawn and gravel seating area in a planted backyard" },
  crew: { id: "photo-1734079692160-fcbe4be6ab96", alt: "A gardener pushing a wheelbarrow across a lawn" },
  beds: { id: "photo-1770460063079-4849ef1b876e", alt: "Raised planting beds in a sunny garden with trees behind" },
  patio: { id: "photo-1780838446281-9394772d07a8", alt: "A round paved patio edged with a low stone wall and shrubs" },
} satisfies Record<string, Photo>;

export const NAV = [
  { href: "/services", label: "Services" },
  { href: "/work", label: "Our work" },
  { href: "/about", label: "About" },
];

export type Service = {
  slug: string;
  name: string;
  short: string;
  body: string;
  includes: string[];
  from: string;
  photo: Photo;
};

export const SERVICES: Service[] = [
  {
    slug: "design",
    photo: PHOTOS.beds,
    name: "Landscape design",
    short: "A plan drawn for your yard, your sun and your water bill.",
    body: "We measure, photograph and study how you use the space, then draw a full plan: planting, paths, patios, lighting and irrigation. You see it before anything is dug.",
    includes: ["On-site walkthrough & measurements", "Scaled plan drawing with plant list", "Two rounds of revisions", "Fixed build price"],
    from: "from $650",
  },
  {
    slug: "hardscape",
    photo: PHOTOS.patio,
    name: "Stone & hardscape",
    short: "Patios, paths, steps and low walls in flagstone or pavers.",
    body: "Properly compacted bases, clean joints and edges that stay straight. We work in natural flagstone, concrete pavers, decomposed granite and stacked stone.",
    includes: ["Patios & seating areas", "Walkways & stepping-stone paths", "Low seat walls & steps", "Fire-pit surrounds"],
    from: "from $4,800",
  },
  {
    slug: "planting",
    photo: PHOTOS.poppies,
    name: "Planting & gardens",
    short: "Native and drought-tolerant gardens that look good in August.",
    body: "Layered plantings chosen for the Valley's heat and clay soil: sages, grasses, manzanita and fruit trees, mulched and set up to thrive with little water.",
    includes: ["Soil prep & amendment", "California-native & low-water plants", "Trees & large shrubs", "Mulch & finishing"],
    from: "from $1,400",
  },
  {
    slug: "irrigation",
    photo: PHOTOS.grasses,
    name: "Irrigation",
    short: "Drip systems and smart controllers that water only what needs it.",
    body: "We convert thirsty spray systems to drip, fix leaks and pressure problems, and install weather-aware controllers that skip watering when it rains.",
    includes: ["Drip conversions", "Smart controller setup", "Leak & pressure repair", "Seasonal schedule tuning"],
    from: "from $850",
  },
  {
    slug: "lawn",
    photo: PHOTOS.lawn,
    name: "Lawn & sod",
    short: "Fresh sod, or a smaller lawn that's easier to keep green.",
    body: "Old lawn removed, grade corrected and soil prepped before new sod goes down. Many clients choose a smaller lawn framed by planting to cut water use.",
    includes: ["Lawn removal & grading", "Soil prep", "New sod installation", "Watering plan for the first month"],
    from: "from $2.10 / sq ft",
  },
  {
    slug: "care",
    photo: PHOTOS.crew,
    name: "Garden care",
    short: "Weekly or monthly care so it stays the way we built it.",
    body: "The same small crew every visit. Mowing, edging, pruning, weeding and irrigation checks, with a note after each visit telling you what we did.",
    includes: ["Weekly, bi-weekly or monthly visits", "Pruning & weeding", "Irrigation checks", "Seasonal cleanups"],
    from: "from $160 / month",
  },
];

export type Project = {
  slug: string;
  title: string;
  place: string;
  scope: string;
  size: string;
  weeks: string;
  summary: string;
  features: string[];
  photo: Photo;
  plan: PlanConfig;
};

export type PlanConfig = {
  /** house footprint: x, y, w, h (in a 600 × 420 drawing) */
  house: [number, number, number, number];
  patio?: [number, number, number, number];
  lawn?: string;
  path?: string;
  beds: string[];
  trees: [number, number, number][];
  shrubs: [number, number][];
  /** pool: x, y, w, h */
  pool?: [number, number, number, number];
  /** fire pit: x, y, r */
  firepit?: [number, number, number];
  labels: [number, number, string][];
};

export const PROJECTS: Project[] = [
  {
    slug: "encino-courtyard",
    photo: PHOTOS.courtyard,
    title: "A shaded courtyard for long dinners",
    place: "Encino",
    scope: "Design · Hardscape · Planting",
    size: "1,900 sq ft",
    weeks: "6 weeks",
    summary:
      "A flat, sun-baked backyard turned into an outdoor dining room: a flagstone terrace under two new oaks, a gravel path to the side gate, and low-water planting all around.",
    features: ["Flagstone terrace for 10", "Two coast live oaks", "Drip irrigation throughout", "Path lighting"],
    plan: {
      house: [40, 40, 220, 120],
      patio: [70, 180, 200, 110],
      lawn: "M290 185 C 380 178 500 196 560 210 L 560 395 L 330 395 C 300 350 280 260 290 185 Z",
      path: "M270 235 C 340 235 380 300 440 325 S 495 372 492 408",
      beds: [
        "M40 310 C 120 300 220 330 300 380 L 40 390 Z",
        "M300 60 C 380 50 520 60 560 90 L 560 200 C 480 190 380 170 300 160 Z",
      ],
      trees: [[320, 230, 54], [520, 250, 46], [205, 368, 30]],
      shrubs: [[62, 345], [95, 330], [128, 360], [160, 372], [250, 380], [330, 95], [372, 82], [418, 100], [462, 92], [508, 112], [540, 150], [470, 150], [400, 140], [345, 135]],
      labels: [[170, 235, "A"], [320, 230, "B"], [445, 328, "C"]],
    },
  },
  {
    slug: "sherman-oaks-front",
    photo: PHOTOS.agave,
    title: "A front yard that stopped drinking",
    place: "Sherman Oaks",
    scope: "Design · Lawn removal · Planting",
    size: "1,200 sq ft",
    weeks: "3 weeks",
    summary:
      "A thirsty front lawn replaced with a meadow of sages and grasses, a curving decomposed-granite path and a bench under a new olive tree.",
    features: ["Lawn replaced with native meadow", "Decomposed granite path", "Olive tree & bench", "About 60% less water"],
    plan: {
      house: [40, 30, 520, 90],
      path: "M300 120 C 300 200 200 230 210 300 S 258 385 252 400",
      beds: [
        "M40 140 C 140 150 220 180 230 260 C 240 340 120 380 40 400 Z",
        "M330 140 C 420 150 540 170 560 220 L 560 400 C 450 390 330 380 300 330 C 280 260 330 210 330 140 Z",
      ],
      trees: [[430, 290, 48]],
      shrubs: [[80, 200], [120, 240], [90, 300], [150, 330], [100, 360], [380, 200], [480, 200], [520, 330], [380, 360], [340, 260]],
      labels: [[255, 260, "A"], [430, 290, "B"], [110, 290, "C"]],
    },
  },
  {
    slug: "studio-city-terraces",
    photo: PHOTOS.terraces,
    title: "Terracing a steep hillside",
    place: "Studio City",
    scope: "Hardscape · Irrigation · Planting",
    size: "2,600 sq ft",
    weeks: "9 weeks",
    summary:
      "An unusable slope rebuilt as three stone terraces linked by steps, with a vegetable garden on the top level and a fire pit on the lowest.",
    features: ["Three stacked-stone terraces", "Stone steps between levels", "Raised vegetable beds", "Fire-pit seating"],
    plan: {
      house: [40, 30, 240, 100],
      patio: [330, 290, 200, 100],
      lawn: "M280 180 L 560 180 L 560 230 L 280 230 Z",
      path: "M300 80 L 300 160 L 380 160 L 380 240 L 430 240 L 430 290",
      beds: [
        "M40 150 L 560 150 L 560 170 L 40 170 Z",
        "M40 240 L 560 240 L 560 260 L 40 260 Z",
        "M60 180 L 260 180 L 260 230 L 60 230 Z",
      ],
      trees: [[500, 80, 44], [150, 330, 50]],
      shrubs: [[90, 205], [140, 205], [190, 205], [235, 205], [80, 290], [250, 300], [270, 370], [560, 330]],
      firepit: [430, 340, 24],
      labels: [[160, 205, "A"], [340, 200, "B"], [430, 340, "C"]],
    },
  },
  {
    slug: "tarzana-pool-garden",
    photo: PHOTOS.pool,
    title: "A planted frame for an old pool",
    place: "Tarzana",
    scope: "Design · Hardscape · Planting",
    size: "2,200 sq ft",
    weeks: "7 weeks",
    summary:
      "Cracked concrete around a 1970s pool replaced with large-format pavers, softened by grasses and citrus in a planted border.",
    features: ["Large-format paver deck", "Citrus & grasses border", "New pool-edge lighting", "Outdoor shower"],
    plan: {
      house: [40, 30, 300, 100],
      patio: [150, 160, 360, 190],
      beds: ["M40 160 L 130 160 L 130 400 L 40 400 Z", "M530 160 L 560 160 L 560 400 L 300 400 L 300 370 L 530 370 Z"],
      trees: [[85, 220, 34], [85, 330, 34], [470, 90, 50]],
      shrubs: [[545, 200], [545, 250], [545, 300], [350, 385], [420, 385], [490, 385]],
      pool: [220, 200, 220, 105],
      labels: [[330, 255, "A"], [85, 275, "B"], [470, 90, "C"]],
    },
  },
];

export const STEPS = [
  { title: "Walkthrough", body: "We visit, measure and listen to how you want to use the space. Free, about 30 minutes." },
  { title: "Plan & price", body: "Within a week you get a scaled drawing and a fixed price. No surprises later." },
  { title: "Build", body: "One crew from start to finish, with the site cleaned up every evening." },
  { title: "Care", body: "Optional weekly or monthly care keeps it looking the way we built it." },
];

export const AREAS = [
  "Sherman Oaks",
  "Studio City",
  "Encino",
  "Tarzana",
  "Woodland Hills",
  "Van Nuys",
  "North Hollywood",
  "Burbank",
];
