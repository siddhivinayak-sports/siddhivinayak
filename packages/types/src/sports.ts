/**
 * Sports taxonomy — the single source of truth for every sport/category value
 * in the apps. Adding a sport here flows to admin dropdowns, storefront filters,
 * home/about cards and server validation without touching any page.
 */

export const SPORTS = [
  'Cricket',
  'Football',
  'Badminton',
  'Tennis',
  'Table Tennis',
  'Volleyball',
  'Basketball',
  'Swimming',
  'Athletics',
  'Skating',
  'Squash',
  'Gym & Fitness',
  'Boxing',
  'Martial Arts',
  'Billiards & Pool',
  'Carrom',
  'Chess',
] as const;

export type ProductSport = (typeof SPORTS)[number];

export const SPORT_CATEGORIES: Record<ProductSport, readonly string[]> = {
  Cricket: [
    'Cricket Bats',
    'Tennis Cricket Bats',
    'Cricket Balls',
    'Tennis Cricket Balls',
    'Leather Balls',
    'Cricket Stumps',
    'Batting Pads',
    'Batting Gloves',
    'Wicket Keeping Gloves',
    'Wicket Keeping Pads',
    'Cricket Shoes',
    'Batting Helmets',
    'Cricket Kit Bags',
    'Thigh Guards',
    'Arm Guards',
    'Elbow Guards',
    'Abdominal Guards',
    'Cricket Accessories',
  ],
  Football: [
    'Footballs',
    'Football Boots',
    'Turf Shoes',
    'Shin Guards',
    'Goalkeeper Gloves',
    'Football Socks',
    'Training Bibs',
    'Football Accessories',
  ],
  Badminton: [
    'Badminton Rackets',
    'Shuttlecocks',
    'Badminton Shoes',
    'Racket Grips',
    'Badminton Nets',
    'Racket Strings',
    'Badminton Bags',
    'Badminton Accessories',
  ],
  Tennis: [
    'Tennis Rackets',
    'Tennis Balls',
    'Tennis Shoes',
    'Tennis Strings',
    'Overgrips',
    'Tennis Bags',
    'Tennis Accessories',
  ],
  'Table Tennis': [
    'Table Tennis Bats',
    'Table Tennis Balls',
    'Table Tennis Nets',
    'Table Tennis Shoes',
    'Table Tennis Rubbers',
    'Table Tennis Accessories',
  ],
  Volleyball: [
    'Volleyballs',
    'Volleyball Nets & Accessories',
    'Protective Knee Pads',
  ],
  Basketball: ['Basketballs', 'Basketball Hoops & Accessories'],
  Swimming: [
    'Swimwear',
    'Goggles',
    'Swim Caps',
    'Kickboards & Pull Buoys',
    'Swim Fins & Paddles',
    'Swim Training Aids',
    'Swim Bags',
  ],
  Athletics: [
    'Running Shoes',
    'Track & Field Spikes',
    'Shot Put & Discus',
    'Javelin & Relay Batons',
    'Cones & Whistles',
    'Stopwatches & Measuring Tapes',
  ],
  Skating: [
    'Roller Skates',
    'Inline Skates',
    'Skateboards',
    'Helmets & Protective Pads',
    'Skating Accessories',
  ],
  Squash: [
    'Squash Rackets',
    'Squash Balls',
    'Squash Grips & Strings',
    'Squash Shoes',
    'Squash Bags',
  ],
  'Gym & Fitness': [
    'Dumbbells & Kettlebells',
    'Resistance Bands',
    'Yoga Mats',
    'Skipping Ropes',
    'Ab Rollers & Core Trainers',
    'Fitness Gloves',
    'Gym Bags',
  ],
  Boxing: [
    'Boxing Gloves',
    'Punching Bags',
    'Hand Wraps & Inner Gloves',
    'Focus Pads & Mitts',
    'Headgear & Mouthguards',
    'Boxing Boots',
    'Skipping Ropes',
  ],
  'Martial Arts': [
    'Karate & Taekwondo Gi',
    'Belts',
    'Sparring Gloves & Boots',
    'Shin & Instep Guards',
    'Body Protectors',
    'MMA Gloves & Rash Guards',
  ],
  'Billiards & Pool': [
    'Cues',
    'Billiard Balls',
    'Chalk & Triangle Accessories',
    'Cue Cases',
  ],
  Carrom: ['Carrom Boards', 'Carrom Strikers & Coins'],
  Chess: ['Chess Boards & Sets', 'Chess Clocks & Accessories'],
};

export const SPORT_DESCRIPTIONS: Record<ProductSport, string> = {
  Cricket:
    'English & Kashmir willow bats, leather & tennis balls, protective pads, gloves, shoes, and kit bags.',
  Football:
    'Match & training footballs, boots, turf shoes, shin guards, and goalkeeper essentials.',
  Badminton:
    'Graphite rackets, feather & nylon shuttlecocks, court shoes, grips, and strings.',
  Tennis: 'Performance rackets, pressurized tennis balls, court shoes, strings, and overgrips.',
  'Table Tennis':
    'Competition rackets, 3-star balls, nets, rubbers, and table tennis footwear.',
  Volleyball: 'Indoor & outdoor volleyballs, court nets, and protective knee pads.',
  Basketball: 'Indoor & outdoor basketballs, replacement hoop nets, and inflation pumps.',
  Swimming:
    'Goggles, caps, swimwear, kickboards, fins, and training aids for learn-to-swim and lap training.',
  Athletics:
    'Running shoes, track spikes, throws gear, cones, whistles, and timing essentials for school & club meets.',
  Skating:
    'Roller skates, inline skates, skateboards, helmets, and protective pads for beginners and regulars.',
  Squash: 'Rackets, squash balls, grips, strings, court shoes, and kit bags.',
  'Gym & Fitness':
    'Dumbbells, kettlebells, resistance bands, yoga mats, skipping ropes, and home-workout gear.',
  Boxing:
    'Boxing gloves, punching bags, hand wraps, focus pads, headgear, and boots for training.',
  'Martial Arts':
    'Karate & Taekwondo uniforms, belts, sparring gear, guards, body protectors, and MMA essentials.',
  'Billiards & Pool':
    'Cues, billiard balls, chalk, triangles, and cue cases for home and club tables.',
  Carrom:
    'Tournament & family carrom boards, acrylic strikers, wooden coins, and boric powder.',
  Chess:
    'Tournament sets, wooden Staunton pieces, travel magnetic boards, and digital clocks.',
};

export function isProductSport(value: string): value is ProductSport {
  return (SPORTS as readonly string[]).includes(value);
}

export function sportSlug(sport: ProductSport): string {
  return sport
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function sportHref(sport: ProductSport): string {
  return `/products/?sport=${encodeURIComponent(sport)}`;
}
