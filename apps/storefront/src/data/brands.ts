export type SportSlug =
  | 'cricket-equipment-velachery-chennai'
  | 'football-equipment-velachery-chennai'
  | 'badminton-equipment-velachery-chennai'
  | 'tennis-equipment-velachery-chennai'
  | 'table-tennis-equipment-velachery-chennai'
  | 'volleyball-equipment-velachery-chennai'
  | 'basketball-equipment-velachery-chennai'
  | 'carrom-equipment-velachery-chennai'
  | 'chess-equipment-velachery-chennai';

export interface SportsBrand {
  id: string;
  name: string;
  sportCategories: SportSlug[];
  logoPath?: string;
  websiteUrl: string;
  verificationStatus: 'verified-wikimedia-svg' | 'text-label';
  storeAvailability: 'unconfirmed';
}

export const BRANDS_DIRECTORY: SportsBrand[] = [
  // Cricket
  {
    id: 'sg',
    name: 'SG',
    sportCategories: ['cricket-equipment-velachery-chennai'],
    logoPath: 'https://res.cloudinary.com/h57wviyx/image/upload/v1797529775/siddhivinayak/brands/cricket/sg.png',
    websiteUrl: 'https://shop.teamsg.in/',
    verificationStatus: 'verified-wikimedia-svg',
    storeAvailability: 'unconfirmed',
  },
  {
    id: 'ss',
    name: 'SS',
    sportCategories: ['cricket-equipment-velachery-chennai'],
    logoPath: 'https://res.cloudinary.com/h57wviyx/image/upload/v1797529775/siddhivinayak/brands/cricket/ss.png',
    websiteUrl: 'https://www.sstoncricket.com/',
    verificationStatus: 'verified-wikimedia-svg',
    storeAvailability: 'unconfirmed',
  },
  {
    id: 'ton',
    name: 'TON (SS)',
    sportCategories: ['cricket-equipment-velachery-chennai'],
    logoPath: 'https://res.cloudinary.com/h57wviyx/image/upload/v1797529775/siddhivinayak/brands/cricket/ton.png',
    websiteUrl: 'https://www.sstoncricket.com/',
    verificationStatus: 'verified-wikimedia-svg',
    storeAvailability: 'unconfirmed',
  },
  {
    id: 'gray-nicolls',
    name: 'Gray-Nicolls',
    sportCategories: ['cricket-equipment-velachery-chennai'],
    logoPath: 'https://res.cloudinary.com/h57wviyx/image/upload/v1797529773/siddhivinayak/brands/cricket/gray-nicolls.png',
    websiteUrl: 'https://www.gray-nicolls.co.uk/',
    verificationStatus: 'verified-wikimedia-svg',
    storeAvailability: 'unconfirmed',
  },
  {
    id: 'dsc',
    name: 'DSC',
    sportCategories: ['cricket-equipment-velachery-chennai'],
    logoPath: 'https://res.cloudinary.com/h57wviyx/image/upload/v1797529773/siddhivinayak/brands/cricket/dsc.svg',
    websiteUrl: 'https://www.dsc-cricket.com/',
    verificationStatus: 'verified-wikimedia-svg',
    storeAvailability: 'unconfirmed',
  },
  {
    id: 'mrf',
    name: 'MRF',
    sportCategories: ['cricket-equipment-velachery-chennai'],
    logoPath: 'https://res.cloudinary.com/h57wviyx/image/upload/v1797529773/siddhivinayak/brands/cricket/mrf.svg',
    websiteUrl: 'https://www.mrftyres.com/',
    verificationStatus: 'verified-wikimedia-svg',
    storeAvailability: 'unconfirmed',
  },
  {
    id: 'ceat',
    name: 'CEAT',
    sportCategories: ['cricket-equipment-velachery-chennai'],
    logoPath: 'https://res.cloudinary.com/h57wviyx/image/upload/v1797529773/siddhivinayak/brands/cricket/ceat.svg',
    websiteUrl: 'https://www.ceat.com/',
    verificationStatus: 'verified-wikimedia-svg',
    storeAvailability: 'unconfirmed',
  },
  {
    id: 'new-balance',
    name: 'New Balance',
    sportCategories: ['cricket-equipment-velachery-chennai'],
    logoPath: 'https://res.cloudinary.com/h57wviyx/image/upload/v1797529774/siddhivinayak/brands/cricket/new-balance.svg',
    websiteUrl: 'https://www.newbalance.com/',
    verificationStatus: 'verified-wikimedia-svg',
    storeAvailability: 'unconfirmed',
  },

  // Football + Multi-Sport
  {
    id: 'adidas',
    name: 'Adidas',
    sportCategories: [
      'football-equipment-velachery-chennai',
      'cricket-equipment-velachery-chennai',
    ],
    logoPath: 'https://res.cloudinary.com/h57wviyx/image/upload/v1797529775/siddhivinayak/brands/football/adidas.svg',
    websiteUrl: 'https://www.adidas.com/',
    verificationStatus: 'verified-wikimedia-svg',
    storeAvailability: 'unconfirmed',
  },
  {
    id: 'nike',
    name: 'Nike',
    sportCategories: [
      'football-equipment-velachery-chennai',
      'basketball-equipment-velachery-chennai',
    ],
    logoPath: 'https://res.cloudinary.com/h57wviyx/image/upload/v1797529775/siddhivinayak/brands/football/nike.svg',
    websiteUrl: 'https://www.nike.com/',
    verificationStatus: 'verified-wikimedia-svg',
    storeAvailability: 'unconfirmed',
  },
  {
    id: 'puma',
    name: 'Puma',
    sportCategories: [
      'football-equipment-velachery-chennai',
      'cricket-equipment-velachery-chennai',
      'basketball-equipment-velachery-chennai',
    ],
    logoPath: 'https://res.cloudinary.com/h57wviyx/image/upload/v1797529776/siddhivinayak/brands/football/puma.svg',
    websiteUrl: 'https://www.puma.com/',
    verificationStatus: 'verified-wikimedia-svg',
    storeAvailability: 'unconfirmed',
  },
  {
    id: 'nivia',
    name: 'Nivia',
    sportCategories: [
      'football-equipment-velachery-chennai',
      'volleyball-equipment-velachery-chennai',
      'basketball-equipment-velachery-chennai',
    ],
    logoPath: 'https://res.cloudinary.com/h57wviyx/image/upload/v1797529776/siddhivinayak/brands/football/nivia.svg',
    websiteUrl: 'https://www.niviasports.com/',
    verificationStatus: 'verified-wikimedia-svg',
    storeAvailability: 'unconfirmed',
  },
  {
    id: 'umbro',
    name: 'Umbro',
    sportCategories: ['football-equipment-velachery-chennai'],
    logoPath: 'https://res.cloudinary.com/h57wviyx/image/upload/v1797529777/siddhivinayak/brands/football/umbro.svg',
    websiteUrl: 'https://www.umbro.com/',
    verificationStatus: 'verified-wikimedia-svg',
    storeAvailability: 'unconfirmed',
  },
  {
    id: 'joma',
    name: 'Joma',
    sportCategories: ['football-equipment-velachery-chennai'],
    logoPath: 'https://res.cloudinary.com/h57wviyx/image/upload/v1797529775/siddhivinayak/brands/football/joma.svg',
    websiteUrl: 'https://www.joma-sport.com/',
    verificationStatus: 'verified-wikimedia-svg',
    storeAvailability: 'unconfirmed',
  },
  {
    id: 'select-sport',
    name: 'Select Sport',
    sportCategories: ['football-equipment-velachery-chennai'],
    logoPath: 'https://res.cloudinary.com/h57wviyx/image/upload/v1797529776/siddhivinayak/brands/football/select-sport.svg',
    websiteUrl: 'https://www.select-sport.com/',
    verificationStatus: 'verified-wikimedia-svg',
    storeAvailability: 'unconfirmed',
  },
  {
    id: 'vinex',
    name: 'Vinex',
    sportCategories: [
      'football-equipment-velachery-chennai',
      'carrom-equipment-velachery-chennai',
    ],
    logoPath: 'https://res.cloudinary.com/h57wviyx/image/upload/v1797529777/siddhivinayak/brands/football/vinex.png',
    websiteUrl: 'https://www.vinex.com/',
    verificationStatus: 'verified-wikimedia-svg',
    storeAvailability: 'unconfirmed',
  },

  // Badminton + Tennis
  {
    id: 'yonex',
    name: 'Yonex',
    sportCategories: [
      'badminton-equipment-velachery-chennai',
      'tennis-equipment-velachery-chennai',
    ],
    logoPath: 'https://res.cloudinary.com/h57wviyx/image/upload/v1797529769/siddhivinayak/brands/badminton/yonex.svg',
    websiteUrl: 'https://www.yonex.com/',
    verificationStatus: 'verified-wikimedia-svg',
    storeAvailability: 'unconfirmed',
  },
  {
    id: 'li-ning',
    name: 'Li-Ning',
    sportCategories: ['badminton-equipment-velachery-chennai'],
    logoPath: 'https://res.cloudinary.com/h57wviyx/image/upload/v1797529769/siddhivinayak/brands/badminton/li-ning.svg',
    websiteUrl: 'https://www.lining.com/',
    verificationStatus: 'verified-wikimedia-svg',
    storeAvailability: 'unconfirmed',
  },
  {
    id: 'victor',
    name: 'Victor',
    sportCategories: ['badminton-equipment-velachery-chennai'],
    logoPath: 'https://res.cloudinary.com/h57wviyx/image/upload/v1797529769/siddhivinayak/brands/badminton/victor.svg',
    websiteUrl: 'https://www.victorsport.com/',
    verificationStatus: 'verified-wikimedia-svg',
    storeAvailability: 'unconfirmed',
  },
  {
    id: 'hundred',
    name: 'Hundred',
    sportCategories: ['badminton-equipment-velachery-chennai'],
    logoPath: 'https://res.cloudinary.com/h57wviyx/image/upload/v1797529770/siddhivinayak/brands/badminton/hundred.png',
    websiteUrl: 'https://hndrd.co/',
    verificationStatus: 'verified-wikimedia-svg',
    storeAvailability: 'unconfirmed',
  },
  {
    id: 'apacs',
    name: 'Apacs',
    sportCategories: ['badminton-equipment-velachery-chennai'],
    logoPath: 'https://res.cloudinary.com/h57wviyx/image/upload/v1797529769/siddhivinayak/brands/badminton/apacs.png',
    websiteUrl: 'https://apacs-badminton.co.uk/',
    verificationStatus: 'verified-wikimedia-svg',
    storeAvailability: 'unconfirmed',
  },
  {
    id: 'asics',
    name: 'Asics',
    sportCategories: ['badminton-equipment-velachery-chennai'],
    logoPath: 'https://res.cloudinary.com/h57wviyx/image/upload/v1797529769/siddhivinayak/brands/badminton/asics.svg',
    websiteUrl: 'https://www.asics.com/',
    verificationStatus: 'verified-wikimedia-svg',
    storeAvailability: 'unconfirmed',
  },

  // Tennis
  {
    id: 'wilson',
    name: 'Wilson',
    sportCategories: [
      'tennis-equipment-velachery-chennai',
      'basketball-equipment-velachery-chennai',
    ],
    logoPath: 'https://res.cloudinary.com/h57wviyx/image/upload/v1797529780/siddhivinayak/brands/tennis/wilson.svg',
    websiteUrl: 'https://www.wilson.com/',
    verificationStatus: 'verified-wikimedia-svg',
    storeAvailability: 'unconfirmed',
  },
  {
    id: 'babolat',
    name: 'Babolat',
    sportCategories: ['tennis-equipment-velachery-chennai'],
    logoPath: 'https://res.cloudinary.com/h57wviyx/image/upload/v1797529779/siddhivinayak/brands/tennis/babolat.svg',
    websiteUrl: 'https://www.babolat.com/',
    verificationStatus: 'verified-wikimedia-svg',
    storeAvailability: 'unconfirmed',
  },
  {
    id: 'head',
    name: 'Head',
    sportCategories: ['tennis-equipment-velachery-chennai'],
    logoPath: 'https://res.cloudinary.com/h57wviyx/image/upload/v1797529779/siddhivinayak/brands/tennis/head.svg',
    websiteUrl: 'https://www.head.com/',
    verificationStatus: 'verified-wikimedia-svg',
    storeAvailability: 'unconfirmed',
  },
  {
    id: 'tecnifibre',
    name: 'Tecnifibre',
    sportCategories: ['tennis-equipment-velachery-chennai'],
    logoPath: 'https://res.cloudinary.com/h57wviyx/image/upload/v1797529779/siddhivinayak/brands/tennis/tecnifibre.svg',
    websiteUrl: 'https://www.tecnifibre.com/',
    verificationStatus: 'verified-wikimedia-svg',
    storeAvailability: 'unconfirmed',
  },

  // Table Tennis
  {
    id: 'butterfly',
    name: 'Butterfly',
    sportCategories: ['table-tennis-equipment-velachery-chennai'],
    logoPath: 'https://res.cloudinary.com/h57wviyx/image/upload/v1797529778/siddhivinayak/brands/table-tennis/butterfly.svg',
    websiteUrl: 'https://www.butterflyonline.com/',
    verificationStatus: 'verified-wikimedia-svg',
    storeAvailability: 'unconfirmed',
  },
  {
    id: 'donic',
    name: 'Donic',
    sportCategories: ['table-tennis-equipment-velachery-chennai'],
    logoPath: 'https://res.cloudinary.com/h57wviyx/image/upload/v1797529778/siddhivinayak/brands/table-tennis/donic.svg',
    websiteUrl: 'https://www.donic.com/',
    verificationStatus: 'verified-wikimedia-svg',
    storeAvailability: 'unconfirmed',
  },
  {
    id: 'joola',
    name: 'Joola',
    sportCategories: ['table-tennis-equipment-velachery-chennai'],
    logoPath: 'https://res.cloudinary.com/h57wviyx/image/upload/v1797529778/siddhivinayak/brands/table-tennis/joola.svg',
    websiteUrl: 'https://www.joola.com/',
    verificationStatus: 'verified-wikimedia-svg',
    storeAvailability: 'unconfirmed',
  },
  {
    id: 'stag',
    name: 'Stag',
    sportCategories: [
      'table-tennis-equipment-velachery-chennai',
      'carrom-equipment-velachery-chennai',
    ],
    logoPath: 'https://res.cloudinary.com/h57wviyx/image/upload/v1797529778/siddhivinayak/brands/table-tennis/stag.png',
    websiteUrl: 'https://stag.global/',
    verificationStatus: 'verified-wikimedia-svg',
    storeAvailability: 'unconfirmed',
  },
  {
    id: 'nittaku',
    name: 'Nittaku',
    sportCategories: ['table-tennis-equipment-velachery-chennai'],
    logoPath: 'https://res.cloudinary.com/h57wviyx/image/upload/v1797529778/siddhivinayak/brands/table-tennis/nittaku.svg',
    websiteUrl: 'https://www.nittaku.com/',
    verificationStatus: 'verified-wikimedia-svg',
    storeAvailability: 'unconfirmed',
  },

  // Volleyball & Basketball
  {
    id: 'mikasa',
    name: 'Mikasa',
    sportCategories: ['volleyball-equipment-velachery-chennai'],
    logoPath: 'https://res.cloudinary.com/h57wviyx/image/upload/v1797529780/siddhivinayak/brands/volleyball/mikasa.svg',
    websiteUrl: 'https://mikasasports.co.jp/e/',
    verificationStatus: 'verified-wikimedia-svg',
    storeAvailability: 'unconfirmed',
  },
  {
    id: 'molten',
    name: 'Molten',
    sportCategories: [
      'volleyball-equipment-velachery-chennai',
      'basketball-equipment-velachery-chennai',
    ],
    logoPath: 'https://res.cloudinary.com/h57wviyx/image/upload/v1797529781/siddhivinayak/brands/volleyball/molten.svg',
    websiteUrl: 'https://www.molten.co.jp/sports/en/',
    verificationStatus: 'verified-wikimedia-svg',
    storeAvailability: 'unconfirmed',
  },
  {
    id: 'cosco',
    name: 'Cosco',
    sportCategories: [
      'volleyball-equipment-velachery-chennai',
      'basketball-equipment-velachery-chennai',
    ],
    logoPath: 'https://res.cloudinary.com/h57wviyx/image/upload/v1797529780/siddhivinayak/brands/volleyball/cosco.png',
    websiteUrl: 'https://www.cosco.in/',
    verificationStatus: 'verified-wikimedia-svg',
    storeAvailability: 'unconfirmed',
  },
  {
    id: 'tachikara',
    name: 'Tachikara',
    sportCategories: ['volleyball-equipment-velachery-chennai'],
    logoPath: 'https://res.cloudinary.com/h57wviyx/image/upload/v1797529781/siddhivinayak/brands/volleyball/tachikara.png',
    websiteUrl: 'https://www.tachikara.com/',
    verificationStatus: 'verified-wikimedia-svg',
    storeAvailability: 'unconfirmed',
  },
  {
    id: 'spartan',
    name: 'Spartan',
    sportCategories: ['volleyball-equipment-velachery-chennai'],
    logoPath: 'https://res.cloudinary.com/h57wviyx/image/upload/v1797529781/siddhivinayak/brands/volleyball/spartan.png',
    websiteUrl: 'https://www.spartansports.com/',
    verificationStatus: 'verified-wikimedia-svg',
    storeAvailability: 'unconfirmed',
  },
  {
    id: 'vector-x',
    name: 'Vector X',
    sportCategories: [
      'volleyball-equipment-velachery-chennai',
      'basketball-equipment-velachery-chennai',
    ],
    logoPath: 'https://res.cloudinary.com/h57wviyx/image/upload/v1797529782/siddhivinayak/brands/volleyball/vector-x.png',
    websiteUrl: 'https://www.vector-x.com/',
    verificationStatus: 'verified-wikimedia-svg',
    storeAvailability: 'unconfirmed',
  },
  {
    id: 'spalding',
    name: 'Spalding',
    sportCategories: ['basketball-equipment-velachery-chennai'],
    logoPath: 'https://res.cloudinary.com/h57wviyx/image/upload/v1797529771/siddhivinayak/brands/basketball/spalding.svg',
    websiteUrl: 'https://www.spalding.com/',
    verificationStatus: 'verified-wikimedia-svg',
    storeAvailability: 'unconfirmed',
  },

  // Carrom
  {
    id: 'synco',
    name: 'Synco',
    sportCategories: ['carrom-equipment-velachery-chennai'],
    logoPath: 'https://res.cloudinary.com/h57wviyx/image/upload/v1797529772/siddhivinayak/brands/carrom/synco.png',
    websiteUrl: 'https://syncoshop.com/',
    verificationStatus: 'verified-wikimedia-svg',
    storeAvailability: 'unconfirmed',
  },
  {
    id: 'precise',
    name: 'Precise',
    sportCategories: ['carrom-equipment-velachery-chennai'],
    logoPath: 'https://res.cloudinary.com/h57wviyx/image/upload/v1797529771/siddhivinayak/brands/carrom/precise.png',
    websiteUrl: 'https://precisesports.com/',
    verificationStatus: 'verified-wikimedia-svg',
    storeAvailability: 'unconfirmed',
  },
  {
    id: 'siscaa',
    name: 'Siscaa',
    sportCategories: ['carrom-equipment-velachery-chennai'],
    logoPath: 'https://res.cloudinary.com/h57wviyx/image/upload/v1797529771/siddhivinayak/brands/carrom/siscaa.webp',
    websiteUrl: 'https://siscaasports.com/',
    verificationStatus: 'verified-wikimedia-svg',
    storeAvailability: 'unconfirmed',
  },
  {
    id: 'surco',
    name: 'Surco',
    sportCategories: ['carrom-equipment-velachery-chennai'],
    logoPath: 'https://res.cloudinary.com/h57wviyx/image/upload/v1797529771/siddhivinayak/brands/carrom/surco.png',
    websiteUrl: 'https://carrom.in/',
    verificationStatus: 'verified-wikimedia-svg',
    storeAvailability: 'unconfirmed',
  },
  {
    id: 'decathlon-geologic',
    name: 'Decathlon (Geologic)',
    sportCategories: ['carrom-equipment-velachery-chennai'],
    logoPath: 'https://res.cloudinary.com/h57wviyx/image/upload/v1797529771/siddhivinayak/brands/carrom/decathlon.svg',
    websiteUrl: 'https://www.decathlon.in/',
    verificationStatus: 'verified-wikimedia-svg',
    storeAvailability: 'unconfirmed',
  },
  {
    id: 'gls-sports',
    name: 'GLS Sports',
    sportCategories: ['carrom-equipment-velachery-chennai'],
    logoPath: 'https://res.cloudinary.com/h57wviyx/image/upload/v1797529771/siddhivinayak/brands/carrom/gls-sports.png',
    websiteUrl: 'https://www.gls-sports.com/',
    verificationStatus: 'verified-wikimedia-svg',
    storeAvailability: 'unconfirmed',
  },

  // Chess
  {
    id: 'paramount-chess',
    name: 'Paramount Chess',
    sportCategories: ['chess-equipment-velachery-chennai'],
    logoPath: 'https://res.cloudinary.com/h57wviyx/image/upload/v1797529772/siddhivinayak/brands/chess/paramount-chess.jpg',
    websiteUrl: 'https://www.paramountchess.com/',
    verificationStatus: 'verified-wikimedia-svg',
    storeAvailability: 'unconfirmed',
  },
  {
    id: 'royal-chess-mall',
    name: 'Royal Chess Mall',
    sportCategories: ['chess-equipment-velachery-chennai'],
    logoPath: 'https://res.cloudinary.com/h57wviyx/image/upload/v1797529772/siddhivinayak/brands/chess/royal-chess-mall.svg',
    websiteUrl: 'https://royalchessmall.in/collections/chess-sets',
    verificationStatus: 'verified-wikimedia-svg',
    storeAvailability: 'unconfirmed',
  },
  {
    id: 'house-of-staunton',
    name: 'House of Staunton',
    sportCategories: ['chess-equipment-velachery-chennai'],
    logoPath: 'https://res.cloudinary.com/h57wviyx/image/upload/v1797529772/siddhivinayak/brands/chess/house-of-staunton.png',
    websiteUrl: 'https://www.houseofstaunton.com/',
    verificationStatus: 'verified-wikimedia-svg',
    storeAvailability: 'unconfirmed',
  },
  {
    id: 'indian-chess-company',
    name: 'Indian Chess Company',
    sportCategories: ['chess-equipment-velachery-chennai'],
    logoPath: 'https://res.cloudinary.com/h57wviyx/image/upload/v1797529772/siddhivinayak/brands/chess/indian-chess-company.png',
    websiteUrl: 'https://www.indianchesscompany.com/',
    verificationStatus: 'verified-wikimedia-svg',
    storeAvailability: 'unconfirmed',
  },
];

/**
 * Product-category to verified brand associations.
 * Only associates brands whose official logo is verified in BRANDS_DIRECTORY.
 */
export const CATEGORY_BRAND_ASSOCIATIONS: Record<string, string[]> = {
  'Cricket Bats': ['sg', 'ss', 'ton', 'gray-nicolls', 'dsc', 'mrf', 'ceat'],
  'Cricket Shoes': ['dsc', 'adidas', 'puma', 'new-balance'],
  'Football Boots': ['nike', 'adidas', 'puma', 'umbro', 'joma'],
  Footballs: ['nike', 'adidas', 'puma', 'nivia', 'select-sport', 'vinex'],
  'Badminton Rackets': ['yonex', 'li-ning', 'victor', 'hundred', 'apacs'],
  'Badminton Shoes': ['yonex', 'li-ning', 'asics'],
  Shuttlecocks: ['yonex', 'li-ning', 'victor', 'hundred'],
  'Tennis Rackets': ['wilson', 'babolat', 'head', 'yonex', 'tecnifibre'],
  'Tennis Balls': ['wilson', 'babolat', 'head', 'tecnifibre'],
  'Table Tennis Bats': ['butterfly', 'donic', 'joola', 'stag', 'nittaku'],
  'Table Tennis Balls': ['butterfly', 'donic', 'joola', 'stag', 'nittaku'],
  Volleyballs: ['mikasa', 'molten', 'nivia', 'cosco', 'tachikara', 'spartan', 'vector-x'],
  'Volleyball Nets & Accessories': ['nivia', 'cosco', 'vector-x'],
  Basketballs: ['wilson', 'spalding', 'nike', 'nivia', 'cosco', 'vector-x', 'molten', 'puma'],
  'Basketball Hoops & Accessories': ['spalding', 'nivia', 'cosco'],
  'Carrom Boards': ['synco', 'precise', 'siscaa', 'surco', 'decathlon-geologic', 'gls-sports', 'stag', 'vinex'],
  'Carrom Strikers & Coins': ['synco', 'precise', 'siscaa', 'surco'],
  'Chess Boards & Sets': ['paramount-chess', 'royal-chess-mall', 'house-of-staunton', 'indian-chess-company'],
  'Chess Clocks & Accessories': ['paramount-chess', 'indian-chess-company'],
};

export function getBrandsBySport(slug: SportSlug): SportsBrand[] {
  return BRANDS_DIRECTORY.filter((brand) => brand.sportCategories.includes(slug));
}

export function getBrandsForProductCategory(categoryName: string): SportsBrand[] {
  const ids = CATEGORY_BRAND_ASSOCIATIONS[categoryName];
  if (!ids || ids.length === 0) return [];
  return ids
    .map((id) => BRANDS_DIRECTORY.find((b) => b.id === id))
    .filter((b): b is SportsBrand => Boolean(b));
}

export function getFeaturedHomepageBrands(): SportsBrand[] {
  const order = [
    'sg',
    'ss',
    'ton',
    'gray-nicolls',
    'dsc',
    'mrf',
    'ceat',
    'adidas',
    'nike',
    'puma',
    'new-balance',
    'nivia',
    'umbro',
    'joma',
    'select-sport',
    'vinex',
    'yonex',
    'li-ning',
    'victor',
    'hundred',
    'apacs',
    'asics',
    'wilson',
    'babolat',
    'head',
    'butterfly',
    'donic',
    'joola',
    'stag',
    'nittaku',
    'mikasa',
    'molten',
    'spalding',
    'decathlon-geologic',
    'cosco',
    'tachikara',
    'spartan',
    'vector-x',
    'synco',
    'precise',
    'siscaa',
    'surco',
    'gls-sports',
    'paramount-chess',
    'royal-chess-mall',
    'house-of-staunton',
    'indian-chess-company',
  ];
  return order
    .map((id) => BRANDS_DIRECTORY.find((b) => b.id === id))
    .filter((b): b is SportsBrand => Boolean(b));
}

const DARK_CONTAINER_BRANDS = new Set([
  'siscaa',
  'vector-x',
  'vector x',
  'house-of-staunton',
  'house of staunton',
]);

const WHITE_CONTAINER_BRANDS = new Set([
  'paramount-chess',
  'paramount chess',
]);

/**
 * Returns contrast-preserving container classes for logos whose official artwork
 * uses light/white ink on transparent backgrounds or opaque white backdrops.
 */
export function getBrandLogoContainerClass(brandIdOrName: string): string {
  const key = brandIdOrName.trim().toLowerCase();
  if (DARK_CONTAINER_BRANDS.has(key)) {
    return 'bg-teal-deep border border-teal-deep/15 shadow-sm';
  }
  if (WHITE_CONTAINER_BRANDS.has(key)) {
    return 'bg-white border border-teal-deep/10 shadow-sm';
  }
  return '';
}
