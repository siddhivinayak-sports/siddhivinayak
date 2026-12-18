import { SPORTS, SPORT_CATEGORIES, SPORT_DESCRIPTIONS, sportSlug } from '@sv/types';
import type { ProductSport } from '@sv/types';

export interface SportFaq {
  question: string;
  answer: string;
}

export interface SportPageData {
  slug: string;
  href: string;
  name: string;
  shortLabel: string;
  cardTheme: 'ice' | 'orange' | 'electric' | 'navy';
  cardImage: string;
  cardImageAlt: string;
  ctaLabel: string;
  seoTitle: string;
  seoDescription: string;
  primaryKeyword: string;
  keywords: string[];
  heroEyebrow: string;
  heroHeading: string[];
  heroDescription: string;
  heroImage: string;
  heroImageAlt: string;
  introHeading: string;
  introParagraphs: string[];
  guidanceHeading: string;
  guidanceParagraphs: string[];
  guidancePoints: { title: string; detail: string }[];
  localSeoHeading: string;
  localSeoParagraphs: string[];
  faqs: SportFaq[];
}

const SPORTS_DATA: SportPageData[] = [
  {
    slug: 'cricket-equipment-velachery-chennai',
    href: '/cricket-equipment-velachery-chennai/',
    name: 'Cricket',
    shortLabel: 'CRICKET',
    cardTheme: 'ice',
    cardImage: '/images/card-cricket.jpg',
    cardImageAlt: 'Cricket bat, red leather ball, and wooden stumps at Siddhivinayak Sports Velachery',
    ctaLabel: 'EXPLORE CRICKET',
    seoTitle: 'Cricket Equipment Shop in Velachery, Chennai | Siddhivinayak Sports',
    seoDescription:
      'Visit Siddhivinayak Sports in Velachery, Chennai for cricket bats, leather & tennis balls, stumps, cricket shoes, kit bags, batting pads, gloves, helmets, and accessories.',
    primaryKeyword: 'Cricket equipment shop in Velachery Chennai',
    keywords: [
      'Cricket equipment shop in Velachery Chennai',
      'Cricket shop in Velachery',
      'Cricket bats in Chennai',
      'Cricket accessories in Chennai',
      'Cricket kit bags in Chennai',
      'Cricket balls in Velachery',
      'Cricket shoes in Chennai',
    ],
    heroEyebrow: 'CRICKET EQUIPMENT · VELACHERY, CHENNAI',
    heroHeading: ['CRICKET STARTS WITH', 'THE RIGHT GEAR.'],
    heroDescription:
      'Explore cricket equipment and accessories at Siddhivinayak Sports, Velachery, Chennai. Discover essential cricket gear for batting, bowling, wicketkeeping, and training.',
    heroImage: '/images/cricket-collection.jpg',
    heroImageAlt: 'Cricket bat, leather ball, helmet, batting gloves, and stumps displayed at Siddhivinayak Sports',
    introHeading: 'COMPLETE CRICKET GEAR FOR PRACTICE & MATCH PLAY',
    introParagraphs: [
      'Whether you are stepping into net practice for the first time or preparing for weekend league matches across Chennai, having dependable cricket equipment helps you focus on your technique, timing, and confidence at the crease.',
      'At Siddhivinayak Sports on Velachery Bypass Road, we showcase a comprehensive range of cricket categories covering batting, bowling, fielding, wicketkeeping, and kit organization—allowing players and parents to inspect gear in person before making a choice.',
    ],
    guidanceHeading: 'CHOOSING SUITABLE CRICKET EQUIPMENT FOR YOUR ROLE',
    guidanceParagraphs: [
      'Every role on a cricket field places different demands on your gear. Selecting equipment that matches your playing format, age group, and comfort helps prevent fatigue and improves consistency.',
    ],
    guidancePoints: [
      {
        title: 'Batting Balance & Pickup',
        detail:
          'A cricket bat should feel comfortable when lifted into your backlift. Checking handle thickness, toe balance, and pad weight in person ensures your footwork stays quick.',
      },
      {
        title: 'Protective Fit Without Restriction',
        detail:
          'Helmets, batting pads, thigh guards, and elbow guards should sit snugly without shifting during sprints between wickets.',
      },
      {
        title: 'Bowling & Fielding Traction',
        detail:
          'Proper cricket shoes support the front-foot landing during bowling and quick directional turns in the outfield.',
      },
      {
        title: 'Wicketkeeping Responsiveness',
        detail:
          'Well-fitted keeping gloves and inner liners help absorb repeated impact while maintaining clean finger articulation.',
      },
    ],
    localSeoHeading: 'YOUR CRICKET EQUIPMENT DESTINATION IN VELACHERY, CHENNAI',
    localSeoParagraphs: [
      'Located on Velachery Bypass Road above Punjab Handloom, Siddhivinayak Sports is easily accessible for cricketers, school teams, and academy players from Velachery, Guindy, Adyar, Pallikaranai, and nearby Chennai neighborhoods.',
      'Visit our store in person to explore cricket bats, protective gear, balls, shoes, and kit bags, or call +91 99623 76547 to enquire before dropping by.',
    ],
    faqs: [
      {
        question: 'Where can I find a cricket equipment shop in Velachery, Chennai?',
        answer:
          'Siddhivinayak Sports is located at Door No. 109, 1st Floor, Velachery Bypass Road, Above Punjab Handloom, Velachery, Chennai – 600042. You can visit the store directly or call +91 99623 76547.',
      },
      {
        question: 'What cricket categories are showcased at Siddhivinayak Sports?',
        answer:
          'Our store showcases cricket bats, leather and tennis cricket balls, stumps, cricket shoes, kit bags, batting pads, batting gloves, wicketkeeping gloves, helmets, thigh guards, elbow guards, and everyday cricket accessories.',
      },
      {
        question: 'Can I visit the store to check bat weight and protective gear sizing?',
        answer:
          'Yes, visiting our Velachery retail store allows you to inspect bat pickup, glove sizing, and protective gear comfort in person with assistance from our team.',
      },
    ],
  },
  {
    slug: 'football-equipment-velachery-chennai',
    href: '/football-equipment-velachery-chennai/',
    name: 'Football',
    shortLabel: 'FOOTBALL',
    cardTheme: 'orange',
    cardImage: '/images/card-football.jpg',
    cardImageAlt: 'Football boots and match football at Siddhivinayak Sports Velachery',
    ctaLabel: 'EXPLORE FOOTBALL',
    seoTitle: 'Football Equipment Shop in Velachery, Chennai | Siddhivinayak Sports',
    seoDescription:
      'Discover football boots, match & training footballs, shin guards, football socks, goalkeeper gloves, and accessories at Siddhivinayak Sports in Velachery, Chennai.',
    primaryKeyword: 'Football equipment shop in Velachery Chennai',
    keywords: [
      'Football equipment shop in Velachery Chennai',
      'Football boots in Chennai',
      'Footballs in Velachery',
      'Goalkeeper gloves in Chennai',
      'Football accessories in Chennai',
    ],
    heroEyebrow: 'FOOTBALL GEAR · VELACHERY, CHENNAI',
    heroHeading: ['PLAY BOLD.', 'PLAY FOOTBALL.'],
    heroDescription:
      'Explore football boots, match footballs, goalkeeper gloves, and protective gear at Siddhivinayak Sports in Velachery, Chennai.',
    heroImage: '/images/card-football.jpg',
    heroImageAlt: 'Match football and athletic football boots for turf and ground play',
    introHeading: 'BUILT FOR PITCH CONTROL, SPEED & PROTECTION',
    introParagraphs: [
      'From early-morning turf 5s to full-pitch weekend fixtures across Chennai, football demands reliable traction, responsive ball flight, and proper lower-leg protection.',
      'Siddhivinayak Sports brings together essential football categories in Velachery so players, goalkeepers, and youth trainees can find gear suited to artificial turf, grass grounds, and daily training.',
    ],
    guidanceHeading: 'MATCHING FOOTBALL GEAR TO YOUR SURFACE & POSITION',
    guidanceParagraphs: [
      'Playing on artificial turf versus natural grass changes what your footwear and protection need to handle.',
    ],
    guidancePoints: [
      {
        title: 'Studs vs. Turf Outsoles',
        detail:
          'Choosing the right outsole pattern for Chennai turf arenas or open grounds helps reduce ankle strain and improves turning grip.',
      },
      {
        title: 'Shin Protection & Sock Fit',
        detail:
          'Pair contoured shin guards with snug football socks so guards stay centered throughout 90 minutes.',
      },
      {
        title: 'Goalkeeper Palm & Wrist Support',
        detail:
          'Trying on goalkeeper gloves in person ensures comfortable finger room and secure wrist strapping.',
      },
    ],
    localSeoHeading: 'FOOTBALL EQUIPMENT IN VELACHERY, CHENNAI',
    localSeoParagraphs: [
      'Conveniently located on Velachery Bypass Road, Siddhivinayak Sports serves football players, turf regulars, and school teams across Velachery and South Chennai.',
      'Drop into our store to check football boots, balls, shin guards, and goalkeeper gloves, or call +91 99623 76547 for enquiries.',
    ],
    faqs: [
      {
        question: 'Where can I buy football equipment in Velachery, Chennai?',
        answer:
          'You can visit Siddhivinayak Sports at Door No. 109, 1st Floor, Velachery Bypass Road, Above Punjab Handloom, Velachery, Chennai – 600042.',
      },
      {
        question: 'What football items can I explore at the store?',
        answer:
          'We showcase football boots, footballs, shin guards, football socks, goalkeeper gloves, and everyday football training accessories.',
      },
      {
        question: 'Can I compare turf vs. grass football boots in person?',
        answer:
          'Yes, visiting our Velachery Bypass Road store lets you check boot sizing, stud or turf outsole grip, and shin guard fit directly.',
      },
    ],
  },
  {
    slug: 'badminton-equipment-velachery-chennai',
    href: '/badminton-equipment-velachery-chennai/',
    name: 'Badminton',
    shortLabel: 'BADMINTON',
    cardTheme: 'electric',
    cardImage: '/images/card-badminton.jpg',
    cardImageAlt: 'Badminton rackets and shuttlecocks at Siddhivinayak Sports Velachery',
    ctaLabel: 'EXPLORE BADMINTON',
    seoTitle: 'Badminton Shop in Velachery, Chennai | Siddhivinayak Sports',
    seoDescription:
      'Explore badminton rackets, feather & nylon shuttlecocks, badminton shoes, racket grips, and accessories at Siddhivinayak Sports in Velachery, Chennai.',
    primaryKeyword: 'Badminton shop in Velachery Chennai',
    keywords: [
      'Badminton shop in Velachery Chennai',
      'Badminton shop in Chennai',
      'Badminton rackets in Velachery',
      'Shuttlecocks in Chennai',
      'Badminton shoes in Chennai',
    ],
    heroEyebrow: 'BADMINTON GEAR · VELACHERY, CHENNAI',
    heroHeading: ['OWN EVERY', 'RALLY.'],
    heroDescription:
      'Explore badminton rackets, shuttlecocks, court shoes, and grips at Siddhivinayak Sports in Velachery, Chennai.',
    heroImage: '/images/card-badminton.jpg',
    heroImageAlt: 'Badminton rackets and shuttlecocks for indoor court play',
    introHeading: 'PRECISION RACKETS, SHUTTLECOCKS & COURT FOOTWEAR',
    introParagraphs: [
      'Badminton is one of Chennai’s fastest-growing indoor court sports, requiring quick wrist speed, crisp string response, and non-marking court grip.',
      'At Siddhivinayak Sports in Velachery, players of all levels—from morning recreational groups to academy competitors—can explore badminton rackets, shuttlecocks, shoes, and grips tailored to indoor and outdoor play.',
    ],
    guidanceHeading: 'SELECTING BADMINTON GEAR FOR YOUR COURT STYLE',
    guidanceParagraphs: [
      'Holding a racket in your hand makes all the difference when deciding between maneuverability and smash power.',
    ],
    guidancePoints: [
      {
        title: 'Racket Weight & Balance',
        detail:
          'Head-light frames favor fast net exchanges and defense, while balanced or slightly head-heavy frames add depth to clears and smashes.',
      },
      {
        title: 'Non-Marking Court Shoes',
        detail:
          'Indoor badminton courts require non-marking rubber outsoles with strong side-to-side support to protect knees and ankles.',
      },
      {
        title: 'Fresh Grips for Better Feel',
        detail:
          'Replacing worn grips regularly improves racket control and reduces hand fatigue during long sessions.',
      },
    ],
    localSeoHeading: 'BADMINTON EQUIPMENT IN VELACHERY, CHENNAI',
    localSeoParagraphs: [
      'Visit Siddhivinayak Sports on Velachery Bypass Road to explore badminton rackets, shuttlecocks, court shoes, and grips in person.',
      'Call +91 99623 76547 if you have questions about badminton categories before visiting our Velachery store.',
    ],
    faqs: [
      {
        question: 'Is there a badminton shop in Velachery, Chennai?',
        answer:
          'Yes, Siddhivinayak Sports on Velachery Bypass Road (above Punjab Handloom) offers badminton rackets, shuttlecocks, non-marking shoes, grips, and accessories.',
      },
      {
        question: 'Can I check racket balance and grip size at the store?',
        answer:
          'Yes, visiting our store in Velachery lets you hold and compare racket weights, grips, and footwear sizing directly.',
      },
      {
        question: 'Do you showcase both feather and nylon shuttlecocks?',
        answer:
          'Our badminton category covers both nylon and feather shuttlecock types along with court shoes and replacement grips for indoor and outdoor play.',
      },
    ],
  },
  {
    slug: 'tennis-equipment-velachery-chennai',
    href: '/tennis-equipment-velachery-chennai/',
    name: 'Tennis',
    shortLabel: 'TENNIS',
    cardTheme: 'navy',
    cardImage: '/images/card-tennis.jpg',
    cardImageAlt: 'Tennis racket and optic yellow tennis balls at Siddhivinayak Sports Velachery',
    ctaLabel: 'EXPLORE TENNIS',
    seoTitle: 'Tennis Equipment Shop in Velachery, Chennai | Siddhivinayak Sports',
    seoDescription:
      'Visit Siddhivinayak Sports in Velachery, Chennai for tennis rackets, pressurized tennis balls, overgrips, and essential court accessories.',
    primaryKeyword: 'Tennis equipment shop in Velachery Chennai',
    keywords: [
      'Tennis equipment shop in Velachery Chennai',
      'Tennis equipment in Chennai',
      'Tennis rackets in Velachery',
      'Tennis balls in Chennai',
    ],
    heroEyebrow: 'TENNIS GEAR · VELACHERY, CHENNAI',
    heroHeading: ['SERVE WITH', 'CONFIDENCE.'],
    heroDescription:
      'Discover tennis rackets, pressurized tennis balls, grips, and court accessories at Siddhivinayak Sports in Velachery, Chennai.',
    heroImage: '/images/card-tennis.jpg',
    heroImageAlt: 'Tennis racket and yellow tennis balls on clean studio backdrop',
    introHeading: 'RELIABLE LAWN TENNIS GEAR FOR COURT SESSIONS',
    introParagraphs: [
      'Clean groundstrokes and consistent serves start with a tennis racket that suits your swing speed and grip size, paired with lively tennis balls built for hard and clay courts.',
      'At Siddhivinayak Sports in Velachery, Chennai, players can explore tennis rackets, balls, grips, and essential accessories for coaching drills, fitness rallies, and competitive play.',
    ],
    guidanceHeading: 'FINDING THE RIGHT TENNIS RACKET & GRIP',
    guidanceParagraphs: [
      'Testing grip circumference and frame weight in person helps prevent wrist strain and makes every forehand feel natural.',
    ],
    guidancePoints: [
      {
        title: 'Grip Size & Comfort',
        detail:
          'A properly sized handle with a fresh overgrip keeps the racket from twisting on off-center hits.',
      },
      {
        title: 'Head Size & Forgiveness',
        detail:
          'Larger head sizes offer a generous sweet spot for developing players, while mid-plus frames support controlled placement.',
      },
    ],
    localSeoHeading: 'TENNIS EQUIPMENT IN VELACHERY, CHENNAI',
    localSeoParagraphs: [
      'Siddhivinayak Sports on Velachery Bypass Road makes it easy for tennis players across Velachery and South Chennai to explore rackets, balls, and grips locally.',
      'Visit our store or call +91 99623 76547 to speak with our team.',
    ],
    faqs: [
      {
        question: 'Where can I buy tennis equipment in Velachery, Chennai?',
        answer:
          'Visit Siddhivinayak Sports at Door No. 109, 1st Floor, Velachery Bypass Road, Above Punjab Handloom, Velachery, Chennai – 600042.',
      },
      {
        question: 'What tennis categories are available to explore?',
        answer:
          'We showcase tennis rackets, tennis balls, tennis grips, and essential tennis court accessories.',
      },
      {
        question: 'Can beginners and junior players explore tennis rackets in person?',
        answer:
          'Yes, you can visit our Velachery store to check grip circumference, racket weight, and head size with assistance from our team.',
      },
    ],
  },
  {
    slug: 'table-tennis-equipment-velachery-chennai',
    href: '/table-tennis-equipment-velachery-chennai/',
    name: 'Table Tennis',
    shortLabel: 'TABLE TENNIS',
    cardTheme: 'ice',
    cardImage: '/images/card-table-tennis.jpg',
    cardImageAlt: 'Table tennis bats and ping pong balls at Siddhivinayak Sports Velachery',
    ctaLabel: 'EXPLORE TABLE TENNIS',
    seoTitle: 'Table Tennis Shop in Velachery, Chennai | Siddhivinayak Sports',
    seoDescription:
      'Explore table tennis bats, 3-star ping pong balls, and table tennis accessories at Siddhivinayak Sports on Velachery Bypass Road, Chennai.',
    primaryKeyword: 'Table tennis equipment shop in Velachery Chennai',
    keywords: [
      'Table tennis equipment shop in Velachery Chennai',
      'Table tennis equipment in Chennai',
      'Table tennis bats in Velachery',
      'Table tennis balls in Chennai',
    ],
    heroEyebrow: 'TABLE TENNIS GEAR · VELACHERY, CHENNAI',
    heroHeading: ['FAST HANDS.', 'SHARP GAME.'],
    heroDescription:
      'Explore table tennis bats, balls, and accessories for home, club, and academy play at Siddhivinayak Sports, Velachery, Chennai.',
    heroImage: '/images/card-table-tennis.jpg',
    heroImageAlt: 'Table tennis paddles and 3-star balls for indoor rallies',
    introHeading: 'SPIN, SPEED & CONTROL AT THE TABLE',
    introParagraphs: [
      'Table tennis rewards quick reflexes, clean topspin, and delicate touch near the net. Whether you play at a community club, office recreation room, or home table, the right bat and ball quality elevate every rally.',
      'Siddhivinayak Sports in Velachery showcases table tennis bats, balls, and accessories suited for recreational fun as well as structured skill development.',
    ],
    guidanceHeading: 'CHOOSING A TABLE TENNIS BAT',
    guidanceParagraphs: [
      'Handle shape and rubber tackiness affect how naturally you transition between forehand and backhand strokes.',
    ],
    guidancePoints: [
      {
        title: 'Control vs. Speed',
        detail:
          'Developing players benefit from high-control paddles that keep rallies on the table, while attacking players prefer livelier sponge response.',
      },
      {
        title: 'Protecting Rubber Surfaces',
        detail:
          'Storing your bat inside a protective case prevents dust buildup and preserves spin grip.',
      },
    ],
    localSeoHeading: 'TABLE TENNIS EQUIPMENT IN VELACHERY, CHENNAI',
    localSeoParagraphs: [
      'Located on Velachery Bypass Road above Punjab Handloom, Siddhivinayak Sports is your local stop in Velachery, Chennai for table tennis bats, balls, and accessories.',
    ],
    faqs: [
      {
        question: 'Where can I find table tennis bats and balls in Velachery?',
        answer:
          'Siddhivinayak Sports at Door No. 109, 1st Floor, Velachery Bypass Road, Velachery, Chennai showcases table tennis bats, balls, and accessories.',
      },
      {
        question: 'What table tennis accessories can I enquire about at the store?',
        answer:
          'You can explore bat cases, net sets, edge tape, and table tennis balls suited for home tables, clubs, and academy practice.',
      },
      {
        question: 'How can I check if a specific table tennis bat is available?',
        answer:
          'Call us on +91 99623 76547 or visit our Velachery Bypass Road store to speak with our team directly.',
      },
    ],
  },
  {
    slug: 'volleyball-equipment-velachery-chennai',
    href: '/volleyball-equipment-velachery-chennai/',
    name: 'Volleyball',
    shortLabel: 'VOLLEYBALL',
    cardTheme: 'orange',
    cardImage: '/images/card-volleyball.jpg',
    cardImageAlt: 'Volleyballs, nets, and court essentials at Siddhivinayak Sports Velachery',
    ctaLabel: 'EXPLORE VOLLEYBALL',
    seoTitle: 'Volleyball Equipment Shop in Velachery, Chennai | Siddhivinayak Sports',
    seoDescription:
      'Shop volleyballs, volleyball nets, knee pads, and court accessories at Siddhivinayak Sports on Velachery Bypass Road, Chennai.',
    primaryKeyword: 'Volleyball equipment shop in Velachery Chennai',
    keywords: [
      'Volleyball equipment shop in Velachery Chennai',
      'Volleyballs in Chennai',
      'Volleyball net and knee pads Velachery',
      'Volleyball gear in Chennai',
    ],
    heroEyebrow: 'VOLLEYBALL GEAR · VELACHERY, CHENNAI',
    heroHeading: ['SERVE, SPIKE', 'AND DEFEND.'],
    heroDescription:
      'Explore indoor and outdoor volleyballs, durable volleyball nets, protective knee pads, and court essentials at Siddhivinayak Sports in Velachery, Chennai.',
    heroImage: '/images/card-volleyball.jpg',
    heroImageAlt: 'Volleyball equipment and sporting goods display at Siddhivinayak Sports',
    introHeading: 'RELIABLE VOLLEYBALL GEAR FOR INDOOR & OUTDOOR COURTS',
    introParagraphs: [
      'Whether playing recreational outdoor matches or competitive indoor court sets, volleyball players depend on consistent ball grip, balanced flight, and joint protection.',
      'At Siddhivinayak Sports in Velachery, Chennai, school teams, college squads, and club players can browse volleyballs, nets, knee pads, and court accessories.',
    ],
    guidanceHeading: 'CHOOSING THE RIGHT VOLLEYBALL & COURT GEAR',
    guidanceParagraphs: [
      'Selecting a ball matched to your playing surface preserves panel grip and improves passing control.',
    ],
    guidancePoints: [
      {
        title: 'Indoor vs Outdoor Surfaces',
        detail:
          'Composite indoor balls prioritize soft touch on wooden or synthetic courts, while tougher stitched/rubber covers handle concrete and sand.',
      },
      {
        title: 'Court Protection & Setup',
        detail:
          'Pair your volleyball with cushioned knee pads and an inflation pump so your squad stays ready for every set.',
      },
    ],
    localSeoHeading: 'VOLLEYBALL EQUIPMENT IN VELACHERY, CHENNAI',
    localSeoParagraphs: [
      'Visit Siddhivinayak Sports on Velachery Bypass Road, Velachery, Chennai to explore volleyballs, nets, and knee pads, or call +91 99623 76547 for enquiries.',
    ],
    faqs: [
      {
        question: 'Where can I buy volleyballs and nets in Velachery, Chennai?',
        answer:
          'Siddhivinayak Sports at Door No. 109, 1st Floor, Velachery Bypass Road, Above Punjab Handloom, Velachery, Chennai – 600042 offers volleyballs, nets, knee pads, and accessories.',
      },
      {
        question: 'Do you carry volleyballs for both indoor and outdoor play?',
        answer:
          'Yes, our catalogue includes match and training volleyballs suited for indoor courts as well as outdoor practice grounds.',
      },
      {
        question: 'How do I check volleyball stock before visiting?',
        answer:
          'Call +91 99623 76547 or place an order on our website or @siddhivinayak__sports on Instagram.',
      },
    ],
  },
  {
    slug: 'basketball-equipment-velachery-chennai',
    href: '/basketball-equipment-velachery-chennai/',
    name: 'Basketball',
    shortLabel: 'BASKETBALL',
    cardTheme: 'navy',
    cardImage: '/images/card-basketball.jpg',
    cardImageAlt: 'Basketballs, nets, and court accessories at Siddhivinayak Sports Velachery',
    ctaLabel: 'EXPLORE BASKETBALL',
    seoTitle: 'Basketball Equipment Shop in Velachery, Chennai | Siddhivinayak Sports',
    seoDescription:
      'Explore indoor and outdoor basketballs, basketball nets, air pumps, and court accessories at Siddhivinayak Sports on Velachery Bypass Road, Chennai.',
    primaryKeyword: 'Basketball equipment shop in Velachery Chennai',
    keywords: [
      'Basketball equipment shop in Velachery Chennai',
      'Basketballs in Chennai',
      'Basketball net and pump Velachery',
      'Basketball gear in Chennai',
    ],
    heroEyebrow: 'BASKETBALL GEAR · VELACHERY, CHENNAI',
    heroHeading: ['DRIBBLE, SHOOT', 'OWN THE COURT.'],
    heroDescription:
      'Find grip-focused indoor and outdoor basketballs, heavy-duty hoop nets, and court pumps at Siddhivinayak Sports in Velachery, Chennai.',
    heroImage: '/images/card-basketball.jpg',
    heroImageAlt: 'Sports retail store display at Siddhivinayak Sports Velachery',
    introHeading: 'COURT-READY BASKETBALLS & ACCESSORIES IN CHENNAI',
    introParagraphs: [
      'Consistent bounce, deep channel grip, and durable outer covers make all the difference across outdoor concrete courts and indoor hardwood.',
      'At Siddhivinayak Sports in Velachery, Chennai, players, academies, and school teams can explore basketballs, hoop nets, and inflation accessories.',
    ],
    guidanceHeading: 'PICKING THE RIGHT BASKETBALL FOR YOUR COURT',
    guidanceParagraphs: [
      'Matching the outer cover material to your court surface ensures better grip and longer tread life.',
    ],
    guidancePoints: [
      {
        title: 'Outdoor vs Indoor Grip',
        detail:
          'Durable rubber covers stand up to rough asphalt and concrete, while composite leather offers softer feel on indoor courts.',
      },
      {
        title: 'Pressure & Maintenance',
        detail:
          'Keeping a compact air pump with inflation needles in your kit bag maintains true bounce and shooting consistency.',
      },
    ],
    localSeoHeading: 'BASKETBALL EQUIPMENT IN VELACHERY, CHENNAI',
    localSeoParagraphs: [
      'Visit Siddhivinayak Sports on Velachery Bypass Road, Velachery, Chennai to compare basketballs, nets, and pumps in person, or call +91 99623 76547.',
    ],
    faqs: [
      {
        question: 'Where can I find basketballs in Velachery, Chennai?',
        answer:
          'Siddhivinayak Sports at Door No. 109, 1st Floor, Velachery Bypass Road, Above Punjab Handloom, Velachery, Chennai – 600042 carries basketballs, hoop nets, and pumps.',
      },
      {
        question: 'Do you stock basketball nets and air pumps?',
        answer:
          'Yes, along with basketballs from leading brands, we list replacement basketball nets and inflation pumps in our catalogue.',
      },
      {
        question: 'Can I enquire about basketball gear online?',
        answer:
          'Yes, add items to your cart on the Products page and place an order, or call +91 99623 76547.',
      },
    ],
  },
  {
    slug: 'carrom-equipment-velachery-chennai',
    href: '/carrom-equipment-velachery-chennai/',
    name: 'Carrom',
    shortLabel: 'CARROM',
    cardTheme: 'orange',
    cardImage: '/images/card-carrom.jpg',
    cardImageAlt: 'Carrom boards, strikers, coins, and powder at Siddhivinayak Sports Velachery',
    ctaLabel: 'EXPLORE CARROM',
    seoTitle: 'Carrom Boards & Accessories in Velachery, Chennai | Siddhivinayak Sports',
    seoDescription:
      'Shop tournament and family carrom boards, acrylic strikers, wooden carrom coins, and smooth boric powder at Siddhivinayak Sports in Velachery, Chennai.',
    primaryKeyword: 'Carrom board shop in Velachery Chennai',
    keywords: [
      'Carrom board shop in Velachery Chennai',
      'Carrom boards in Chennai',
      'Carrom striker and coins Velachery',
      'Tournament carrom board Chennai',
    ],
    heroEyebrow: 'CARROM GEAR · VELACHERY, CHENNAI',
    heroHeading: ['PRECISION', 'AT EVERY', 'STRIKE.'],
    heroDescription:
      'Explore smooth-surface carrom boards, tournament strikers, wooden coin sets, and boric carrom powder at Siddhivinayak Sports in Velachery, Chennai.',
    heroImage: '/images/card-carrom.jpg',
    heroImageAlt: 'Carrom boards and indoor sports gear at Siddhivinayak Sports',
    introHeading: 'TOURNAMENT & FAMILY CARROM BOARDS FOR SMOOTH PLAY',
    introParagraphs: [
      'A flat, even playing surface with crisp rebound frames makes carrom rewarding for both casual family games and competitive club play.',
      'At Siddhivinayak Sports in Velachery, Chennai, players can browse full-size carrom boards, balanced strikers, wooden coins, and sliding powder.',
    ],
    guidanceHeading: 'SELECTING A CARROM BOARD & STRIKER',
    guidanceParagraphs: [
      'Frame rigidity and ply thickness directly shape rebound speed and long-term flatness.',
    ],
    guidancePoints: [
      {
        title: 'Surface Smoothness & Frame',
        detail:
          'Thicker ply surfaces and reinforced borders deliver more consistent rebounds and resist warping over time.',
      },
      {
        title: 'Coins, Striker & Powder',
        detail:
          'Pair your board with a balanced striker, regulation coin set, and fine boric powder for clean shots.',
      },
    ],
    localSeoHeading: 'CARROM BOARDS & COINS IN VELACHERY, CHENNAI',
    localSeoParagraphs: [
      'Visit Siddhivinayak Sports on Velachery Bypass Road, Velachery, Chennai to inspect carrom boards, strikers, and coins, or call +91 99623 76547.',
    ],
    faqs: [
      {
        question: 'Where can I buy carrom boards in Velachery, Chennai?',
        answer:
          'Siddhivinayak Sports at Door No. 109, 1st Floor, Velachery Bypass Road, Above Punjab Handloom, Velachery, Chennai – 600042 offers carrom boards, strikers, coins, and powder.',
      },
      {
        question: 'Do you have carrom coins, strikers, and powder separately?',
        answer:
          'Yes, our catalogue includes standalone wooden carrom coin sets, acrylic strikers, and carrom powder alongside full boards.',
      },
      {
        question: 'How can I enquire about carrom board availability?',
        answer:
          'Call +91 99623 76547 or place an order for your selected items on our Products page.',
      },
    ],
  },
  {
    slug: 'chess-equipment-velachery-chennai',
    href: '/chess-equipment-velachery-chennai/',
    name: 'Chess',
    shortLabel: 'CHESS',
    cardTheme: 'ice',
    cardImage: '/images/card-chess.jpg',
    cardImageAlt: 'Chess boards, Staunton pieces, travel sets, and clocks at Siddhivinayak Sports Velachery',
    ctaLabel: 'EXPLORE CHESS',
    seoTitle: 'Chess Boards, Sets & Clocks in Velachery, Chennai | Siddhivinayak Sports',
    seoDescription:
      'Shop tournament chess boards, weighted Staunton chess pieces, magnetic travel sets, and digital chess clocks at Siddhivinayak Sports in Velachery, Chennai.',
    primaryKeyword: 'Chess board shop in Velachery Chennai',
    keywords: [
      'Chess board shop in Velachery Chennai',
      'Tournament chess set Chennai',
      'Chess clock and pieces Velachery',
      'Magnetic travel chess set Chennai',
    ],
    heroEyebrow: 'CHESS GEAR · VELACHERY, CHENNAI',
    heroHeading: ['THINK AHEAD.', 'PLAY SHARP.'],
    heroDescription:
      'Browse tournament chess sets, magnetic travel boards, folding wooden boards, weighted pieces, and digital chess clocks at Siddhivinayak Sports in Velachery, Chennai.',
    heroImage: '/images/card-chess.jpg',
    heroImageAlt: 'Chess boards and indoor sports gear at Siddhivinayak Sports',
    introHeading: 'TOURNAMENT & PRACTICE CHESS SETS FOR EVERY PLAYER',
    introParagraphs: [
      'From school chess clubs to weekend tournament rounds, clear board contrast, well-balanced Staunton pieces, and reliable timing help players stay focused.',
      'At Siddhivinayak Sports in Velachery, Chennai, learners, parents, and club players can explore tournament sets, folding boards, magnetic travel sets, and chess clocks.',
    ],
    guidanceHeading: 'CHOOSING A CHESS SET FOR PRACTICE OR TOURNAMENTS',
    guidanceParagraphs: [
      'Matching square size to king base diameter keeps every position easy to read under time pressure.',
    ],
    guidancePoints: [
      {
        title: 'Tournament vs Travel Sets',
        detail:
          'Roll-up tournament boards with weighted pieces suit club play, while magnetic folding sets keep pieces secure on the move.',
      },
      {
        title: 'Timed Practice with Clocks',
        detail:
          'Practicing with a digital chess clock builds time management habits for rapid and classical events.',
      },
    ],
    localSeoHeading: 'CHESS SETS & CLOCKS IN VELACHERY, CHENNAI',
    localSeoParagraphs: [
      'Visit Siddhivinayak Sports on Velachery Bypass Road, Velachery, Chennai to check out chess boards, pieces, and clocks, or call +91 99623 76547.',
    ],
    faqs: [
      {
        question: 'Where can I buy chess sets and clocks in Velachery, Chennai?',
        answer:
          'Siddhivinayak Sports at Door No. 109, 1st Floor, Velachery Bypass Road, Above Punjab Handloom, Velachery, Chennai – 600042 carries tournament chess sets, travel boards, pieces, and digital clocks.',
      },
      {
        question: 'Do you carry magnetic travel chess sets and folding boards?',
        answer:
          'Yes, our chess catalogue includes magnetic travel sets, folding boards, standalone piece sets, and digital chess clocks.',
      },
      {
        question: 'How can I enquire before visiting the store?',
        answer:
          'Call +91 99623 76547 or place an order directly on our Products page.',
      },
    ],
  },
];

export interface SportCardData {
  slug: string;
  name: ProductSport;
  shortLabel: string;
  cardTheme: SportPageData['cardTheme'];
  cardImage: string;
  cardImageAlt: string;
  ctaLabel: string;
  description: string;
  categoryCount: number;
}

const CARD_THEMES: SportPageData['cardTheme'][] = ['ice', 'orange', 'electric', 'navy'];
const DEFAULT_CARD_IMAGE = '/images/products-hero.jpg';

/** Every sport in canonical order: rich authored content where present, generated defaults otherwise. */
export const SPORT_CARDS: SportCardData[] = SPORTS.map((sport, index) => {
  const override = SPORTS_DATA.find((entry) => entry.name === sport);
  return {
    slug: sportSlug(sport),
    name: sport,
    shortLabel: (override?.shortLabel ?? sport).toUpperCase(),
    cardTheme: override?.cardTheme ?? CARD_THEMES[index % CARD_THEMES.length],
    cardImage: override?.cardImage ?? DEFAULT_CARD_IMAGE,
    cardImageAlt: override?.cardImageAlt ?? `${sport} equipment at Siddhivinayak Sports, Velachery, Chennai`,
    ctaLabel: override?.ctaLabel ?? `EXPLORE ${sport.toUpperCase()}`,
    description: override?.heroDescription ?? SPORT_DESCRIPTIONS[sport],
    categoryCount: SPORT_CATEGORIES[sport].length,
  };
});

export function getSportBySlug(slug: string): SportPageData | undefined {
  return SPORTS_DATA.find((sport) => sport.slug === slug);
}
