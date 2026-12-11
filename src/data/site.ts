export const SITE_CONFIG = {
  name: 'Siddhivinayak Sports',
  shortName: 'SIDDHIVINAYAK.',
  tagline: 'Sports Equipment & Accessories in Velachery, Chennai',
  description:
    'Siddhivinayak Sports is a sports retail store in Velachery, Chennai, offering sporting goods, equipment, accessories, and essential sporting products across multiple sports.',
  url: 'https://siddhivinayaksports.in',
  phoneDisplay: '+91 99623 76547',
  phoneHref: 'tel:+919962376547',
  instagramUrl: 'https://www.instagram.com/siddhivinayak__sports/?hl=en',
  instagramHandle: '@siddhivinayak__sports',
  mapsUrl: 'https://www.google.com/search?q=siddhivinayak+sports+velachery+address',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Siddhivinayak%20Sports%2C%20Door%20No.%20109%2C%201st%20Floor%2C%20Velachery%20Bypass%20Road%2C%20Velachery%2C%20Chennai%20600042&t=&z=16&ie=UTF8&iwloc=&output=embed',
  address: {
    line1: 'Door No. 109, 1st Floor,',
    line2: 'Velachery Bypass Road, Above Punjab Handloom,',
    line3: 'Velachery, Chennai, Tamil Nadu – 600042, India.',
    full: 'Door No. 109, 1st Floor, Velachery Bypass Road, Above Punjab Handloom, Velachery, Chennai, Tamil Nadu – 600042, India.',
    streetAddress: 'Door No. 109, 1st Floor, Velachery Bypass Road, Above Punjab Handloom, Velachery',
    locality: 'Chennai',
    region: 'Tamil Nadu',
    postalCode: '600042',
    country: 'IN',
  },
} as const;

export const NAV_SPORTS = [
  { name: 'Cricket', slug: 'cricket-equipment-velachery-chennai', href: '/products/?sport=Cricket' },
  { name: 'Football', slug: 'football-equipment-velachery-chennai', href: '/products/?sport=Football' },
  { name: 'Badminton', slug: 'badminton-equipment-velachery-chennai', href: '/products/?sport=Badminton' },
  { name: 'Tennis', slug: 'tennis-equipment-velachery-chennai', href: '/products/?sport=Tennis' },
  { name: 'Table Tennis', slug: 'table-tennis-equipment-velachery-chennai', href: '/products/?sport=Table%20Tennis' },
  { name: 'Volleyball', slug: 'volleyball-equipment-velachery-chennai', href: '/products/?sport=Volleyball' },
  { name: 'Basketball', slug: 'basketball-equipment-velachery-chennai', href: '/products/?sport=Basketball' },
  { name: 'Carrom', slug: 'carrom-equipment-velachery-chennai', href: '/products/?sport=Carrom' },
  { name: 'Chess', slug: 'chess-equipment-velachery-chennai', href: '/products/?sport=Chess' },
] as const;
