export const BRAND = {
  name: 'Tharwani Parkglen',
  fullTitle: 'Tharwani Parkglen Kalyan West',
  tagline: 'Supreme Class 1, 2 & 3 BHK Villa Homes',
  developer: 'Tharwani Realtors',
  developerAlt: 'Tharwani Realty',
  locationShort: 'Near Khadakpada, Kalyan West',
  address: 'Near Khadakpada, Kalyan West, Thane, Maharashtra – 421301',
  phoneDisplay: '+91 7888179243',
  phoneTel: 'tel:+917888179243',
  email: 'info@parkglenkalyan.com',
  reraNumber: 'PM1331012601760',
  reraPortalUrl: 'https://maharera.maharashtra.gov.in/',
  partnerName: 'The Big Carpet',
  partnerRep: 'Mr. Vinay Machha',
  partnerRera: 'A51700021052',
  partnerPhone: '+91 9156242628',
  partnerEmail: 'vinaymachha@gmail.com',
  mapsUrl: 'https://maps.app.goo.gl/mPWYp8c4ycPGPvQv6',
  liveLocationUrl: 'https://maps.app.goo.gl/zBWZbgnv46kwWNGo6',
  mapsEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d3766.8781928360877!2d73.12133621140083!3d19.244139646596178!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sin!4v1782220361469!5m2!1sen!2sin',
  metroLine5Url:
    'https://mmrda.maharashtra.gov.in/en/projects/transport/metro-line-5/overview#gsc.tab=0',
  youtubeUrl: 'https://www.youtube.com/@salesteam',
  whatsappUrl:
    'https://wa.me/917888179243?text=Hello..!!%20I%27m%20Interested.%20I%20Would%20Like%20To%20Know%20More%20About%20Tharwani%20Parkglen%20Kalyan%20West.',
  logo: '/images/brand/logo.webp',
  reraQr: '/images/brand/rera-qr.webp',
};

export const NAV_LINKS = [
  { label: 'About Us', href: '#about' },
  { label: 'Highlights', href: '#highlights' },
  { label: 'Master Plan', href: '#master-layout' },
  { label: 'Amenities', href: '#amenities' },
  { label: 'Floor Plans', href: '#floor-plans' },
  { label: 'Location', href: '#location' },
  { label: 'Blogs', href: '#blogs' },
  { label: 'FAQs', href: '#faqs' },
  { label: 'Contact', href: '#contact' },
];

export const HERO_STATS = [
  { value: 5.19, decimals: 2, suffix: ' Acres', label: 'Lush Land Parcel' },
  { value: 425, decimals: 0, suffix: '', label: 'Total Units' },
  { value: 35, decimals: 0, suffix: '+', label: 'Curated Amenities' },
  { value: 2031, decimals: 0, suffix: '', label: 'Possession · June', noComma: true },
];

export const OVERVIEW_PARAGRAPHS = [
  'Tharwani Parkglen Kalyan is an upcoming premium residential project by Tharwani Realty, offering thoughtfully designed 1, 2 & 3 BHK villa apartments in Khadakpada, Kalyan West. It is crafted to deliver modern urban living with comfort, convenience, and long-term value. The development features well-planned residences designed to support contemporary lifestyles, with a focus on functional spaces, everyday convenience, and a comfortable living environment.',
  'Parkglen Kalyan is strategically located in one of the fastest-growing residential corridors of Kalyan West, offering excellent connectivity, lifestyle infrastructure, and promising long-term growth opportunities. Also known as Tharwani Parkglen, the project benefits from its well-connected location in a rapidly developing residential destination.',
  'Currently under construction, Parkglen Kalyan West offers future-ready homes for end-users and investors seeking a well-planned residential option in Kalyan. The project\'s location also benefits from proximity to developing residential areas such as Kolivali, further strengthening its appeal among homebuyers seeking a well-connected address in Kalyan West.',
];

export const CONTACT_CALLOUT =
  'Contact Tharwani Parkglen Kalyan West on +91 7888179243 for a site visit, appointment, floor plan, brochure, sample flat video, sales office address, virtual tour, cost sheet, payment plan, construction updates, latest project details, and complete property information.';

export interface HighlightItem {
  label: string;
  value: string;
  icon:
    | 'building'
    | 'user'
    | 'pin'
    | 'shield'
    | 'calendar'
    | 'activity'
    | 'key'
    | 'home'
    | 'layers'
    | 'arrowUp'
    | 'grid'
    | 'trees';
}

export const PROJECT_HIGHLIGHTS: HighlightItem[] = [
  { label: 'Project', value: 'Tharwani Parkglen', icon: 'building' },
  { label: 'Developer', value: 'Tharwani Realtors', icon: 'user' },
  { label: 'Location', value: 'Kalyan West', icon: 'pin' },
  { label: 'RERA', value: 'PM1331012601760', icon: 'shield' },
  { label: 'Launch Date', value: 'September 2026', icon: 'calendar' },
  { label: 'Current Status', value: 'Under Construction', icon: 'activity' },
  { label: 'Possession', value: 'June 2031', icon: 'key' },
  { label: 'Typology', value: '1, 2 & 3 BHK Villas', icon: 'home' },
  { label: 'Towers', value: '9 (Phase Layout: A–D)', icon: 'layers' },
  { label: 'Floors', value: 'Up to 45 Storeys*', icon: 'arrowUp' },
  { label: 'Total Units', value: '425', icon: 'grid' },
  { label: 'Land Parcel', value: '5.19 Acres', icon: 'trees' },
];

export interface Hotspot {
  id: string;
  label: string;
  tag: string;
  x: number; // % from left
  y: number; // % from top
  description: string;
}

export const MASTER_LAYOUT_HOTSPOTS: Hotspot[] = [
  {
    id: 'tower-a',
    label: 'Tower A — Fern',
    tag: 'Residence',
    x: 16.0,
    y: 76.5,
    description:
      'Fronting the 45.0 m wide D.P. Road with immediate proximity to the kids’ play zone and lush peripheral avenue planting.',
  },
  {
    id: 'tower-b',
    label: 'Tower B — Flora',
    tag: 'Residence',
    x: 38.6,
    y: 76.5,
    description:
      'Positioned beside the central landscaped lawns and sculpted courtyard, crafted for breezy cross-ventilation and sunlit living.',
  },
  {
    id: 'tower-c',
    label: 'Tower C — Willow',
    tag: 'Residence',
    x: 58.6,
    y: 76.5,
    description:
      'Overlooking the elevated podium court, half basketball arena, and shaded seating coves right outside the entrance foyer.',
  },
  {
    id: 'tower-d',
    label: 'Tower D — Fauna',
    tag: 'Residence',
    x: 79.4,
    y: 76.5,
    description:
      'Framed by the resort swimming pool deck on the west and the full-length cricket turf along the eastern green edge.',
  },
  {
    id: 'pool',
    label: 'Swimming Pool & Deck',
    tag: 'Aquatic Zone',
    x: 72,
    y: 44,
    description:
      'Signature podium aquatic sanctuary with lap pool, sun-lounger deck, kids’ pool, and cascading water feature.',
  },
  {
    id: 'pickleball',
    label: 'Pickleball Court',
    tag: 'Ground Floor',
    x: 12,
    y: 20,
    description:
      'Dedicated regulation pickleball court nestled beside the landscaped ground-floor lawn and OWC green enclave.',
  },
  {
    id: 'mounds',
    label: 'Mounds & Waterbody',
    tag: 'Ground Floor',
    x: 59,
    y: 22,
    description:
      'Rolling manicured green mounds, serene drop-off waterbody, pause decks, and shaded walking trails along the northern drive.',
  },
  {
    id: 'basketball',
    label: 'Half Basketball Court',
    tag: 'Legend Podium',
    x: 49,
    y: 45,
    description:
      'Multi-sport podium zone paired with outdoor fitness stations, amphitheatre seating, and lush courtyard seating coves.',
  },
  {
    id: 'cricket',
    label: 'Cricket Turf',
    tag: 'Legend Podium',
    x: 92,
    y: 45,
    description:
      'Enclosed pitch-perfect practice cricket turf positioned along the sunlit eastern promenade.',
  },
];

export type AmenityCategory = 'all' | 'legend-23-35' | 'legend-podium' | 'ground-floor';

export interface AmenityItem {
  id: string;
  number?: string;
  name: string;
  category: Exclude<AmenityCategory, 'all'>;
  categoryLabel: string;
  image: string;
  description: string;
}

export const AMENITIES_LIST: AmenityItem[] = [
  // Ground Floor Amenities (8)
  {
    id: 'gf-1',
    name: 'Pet Park',
    category: 'ground-floor',
    categoryLabel: 'Ground Floor',
    image: '/images/amenities/gf-pet-park.jpg',
    description: 'Enclosed agility lawn crafted for four-legged family companions.',
  },
  {
    id: 'gf-2',
    name: 'Swing Deck',
    category: 'ground-floor',
    categoryLabel: 'Ground Floor',
    image: '/images/amenities/gf-swing-deck.jpg',
    description: 'Timber-pergola deck with woven cocoon swings under warm lanterns.',
  },
  {
    id: 'gf-3',
    name: 'Pause Decks',
    category: 'ground-floor',
    categoryLabel: 'Ground Floor',
    image: '/images/amenities/gf-pause-decks.jpg',
    description: 'Quiet sunset-facing lounge decks wrapped in mature tree canopy.',
  },
  {
    id: 'gf-4',
    name: 'Hammock Play',
    category: 'ground-floor',
    categoryLabel: 'Ground Floor',
    image: '/images/amenities/gf-hammock-play.jpg',
    description: 'Shaded garden hammocks for unhurried weekend afternoons.',
  },
  {
    id: 'gf-5',
    name: 'Pathway',
    category: 'ground-floor',
    categoryLabel: 'Ground Floor',
    image: '/images/amenities/gf-pathway.jpg',
    description: 'Stone-paved, bollard-lit botanical walkway winding through lush flora.',
  },
  {
    id: 'gf-6',
    name: 'Drop-Off Waterbody',
    category: 'ground-floor',
    categoryLabel: 'Ground Floor',
    image: '/images/amenities/gf-dropoff-waterbody.jpg',
    description: 'Welcoming illuminated water curtain creating a calm arrival ritual.',
  },
  {
    id: 'gf-7',
    name: 'Mounds',
    category: 'ground-floor',
    categoryLabel: 'Ground Floor',
    image: '/images/amenities/gf-mounds.jpg',
    description: 'Sculpted emerald lawn mounds evoking serene hillside contours.',
  },
  {
    id: 'gf-8',
    name: 'Pickle Ball Court',
    category: 'ground-floor',
    categoryLabel: 'Ground Floor',
    image: '/images/amenities/gf-pickleball.jpg',
    description: 'All-weather fenced pickleball arena for spirited friendly matches.',
  },

  // Legend Podium Amenities (17)
  {
    id: 'lp-1',
    name: 'Podium',
    category: 'legend-podium',
    categoryLabel: 'Legend Podium',
    image: '/images/amenities/lp-podium.jpg',
    description: 'Architectural stepped podium with warm recessed LED risers.',
  },
  {
    id: 'lp-2',
    name: 'Seating Coves',
    category: 'legend-podium',
    categoryLabel: 'Legend Podium',
    image: '/images/amenities/lp-seating-coves.jpg',
    description: 'Intimate pergola-sheltered coves designed for evening conversations.',
  },
  {
    id: 'lp-3',
    name: 'Kids + Toddlers Play',
    category: 'legend-podium',
    categoryLabel: 'Legend Podium',
    image: '/images/amenities/lp-kids-play.jpg',
    description: 'Vibrant rubberized play park with slides and climbing frames.',
  },
  {
    id: 'lp-4',
    name: 'Floor Games',
    category: 'legend-podium',
    categoryLabel: 'Legend Podium',
    image: '/images/amenities/lp-floor-games.jpg',
    description: 'Life-size garden chessboard and classic outdoor family games.',
  },
  {
    id: 'lp-5',
    name: 'Sculpture Garden',
    category: 'legend-podium',
    categoryLabel: 'Legend Podium',
    image: '/images/amenities/lp-sculpture-garden.jpg',
    description: 'Contemporary stone art installation set amid tranquil shrubs.',
  },
  {
    id: 'lp-6',
    name: 'Walking / Pathway',
    category: 'legend-podium',
    categoryLabel: 'Legend Podium',
    image: '/images/amenities/lp-walking-pathway.jpg',
    description: 'Dedicated wellness loop lined with ambient garden lighting.',
  },
  {
    id: 'lp-7',
    name: 'Outdoor Fitness + Crossfit',
    category: 'legend-podium',
    categoryLabel: 'Legend Podium',
    image: '/images/amenities/lp-outdoor-fitness.jpg',
    description: 'Open-air functional training rigs and strength workout court.',
  },
  {
    id: 'lp-8',
    name: 'Yoga & Meditation Deck',
    category: 'legend-podium',
    categoryLabel: 'Legend Podium',
    image: '/images/amenities/lp-yoga-deck.jpg',
    description: 'Serene shaded pavilion for morning pranayama and mindfulness.',
  },
  {
    id: 'lp-9',
    name: 'Temple',
    category: 'legend-podium',
    categoryLabel: 'Legend Podium',
    image: '/images/amenities/lp-temple.jpg',
    description: 'Carved stone sanctuary offering peaceful spiritual retreat within.',
  },
  {
    id: 'lp-10',
    name: 'Party Lawn',
    category: 'legend-podium',
    categoryLabel: 'Legend Podium',
    image: '/images/amenities/lp-party-lawn.jpg',
    description: 'Festive string-lit manicured lawn for celebrations under the stars.',
  },
  {
    id: 'lp-11',
    name: 'Amphi Seating',
    category: 'legend-podium',
    categoryLabel: 'Legend Podium',
    image: '/images/amenities/lp-amphi-seating.jpg',
    description: 'Curved stone amphitheatre with warm golden riser illumination.',
  },
  {
    id: 'lp-12',
    name: 'Serving Counter',
    category: 'legend-podium',
    categoryLabel: 'Legend Podium',
    image: '/images/amenities/lp-serving-counter.jpg',
    description: 'Open-air hospitality bar counter beside the celebration lawn.',
  },
  {
    id: 'lp-13',
    name: 'Barbeque Deck',
    category: 'legend-podium',
    categoryLabel: 'Legend Podium',
    image: '/images/amenities/lp-barbeque-deck.jpg',
    description: 'Al-fresco grill pergola with family dining table for weekend feasts.',
  },
  {
    id: 'lp-14',
    name: 'Half Basketball Court',
    category: 'legend-podium',
    categoryLabel: 'Legend Podium',
    image: '/images/amenities/lp-basketball.jpg',
    description: 'Cushioned half-court arena surrounded by lush perimeter greenery.',
  },
  {
    id: 'lp-15',
    name: 'Swing Deck',
    category: 'legend-podium',
    categoryLabel: 'Legend Podium',
    image: '/images/amenities/lp-swing-deck.jpg',
    description: 'Elevated pergola swings overlooking the landscaped podium vista.',
  },
  {
    id: 'lp-16',
    name: 'Lounge Deck',
    category: 'legend-podium',
    categoryLabel: 'Legend Podium',
    image: '/images/amenities/lp-deck-1.jpg',
    description: 'Wicker lounge seating framed by ambient brass lanterns.',
  },
  {
    id: 'lp-17',
    name: 'Canopy Deck',
    category: 'legend-podium',
    categoryLabel: 'Legend Podium',
    image: '/images/amenities/lp-deck-2.jpg',
    description: 'Intimate wooden gathering deck tucked inside dense tropical foliage.',
  },

  // Legend Amenities 23–35 (13)
  {
    id: 'l23',
    number: '23',
    name: 'Herbal Garden',
    category: 'legend-23-35',
    categoryLabel: 'Legend Signature',
    image: '/images/amenities/l23-herbal-garden.jpg',
    description: 'Raised aromatic beds curated with medicinal herbs and botanical flora.',
  },
  {
    id: 'l24',
    number: '24',
    name: 'Mini Golf',
    category: 'legend-23-35',
    categoryLabel: 'Legend Signature',
    image: '/images/amenities/l24-mini-golf.jpg',
    description: 'Contoured putting green nestled amidst quiet garden greenery.',
  },
  {
    id: 'l25',
    number: '25',
    name: 'Swimming Pool',
    category: 'legend-23-35',
    categoryLabel: 'Legend Signature',
    image: '/images/amenities/l25-swimming-pool.jpg',
    description: 'Resort-style azure lap pool with shaded poolside pavilion.',
  },
  {
    id: 'l26',
    number: '26',
    name: "Kids' Pool",
    category: 'legend-23-35',
    categoryLabel: 'Legend Signature',
    image: '/images/amenities/l26-kids-pool.jpg',
    description: 'Playful shallow splash pool with mushroom water fountain.',
  },
  {
    id: 'l27',
    number: '27',
    name: 'Jacuzzi',
    category: 'legend-23-35',
    categoryLabel: 'Legend Signature',
    image: '/images/amenities/l27-jacuzzi.jpg',
    description: 'Warm circular hydrotherapy spa deck glowing beneath lantern light.',
  },
  {
    id: 'l28',
    number: '28',
    name: 'Cascading Water Feature',
    category: 'legend-23-35',
    categoryLabel: 'Legend Signature',
    image: '/images/amenities/l28-water-feature.jpg',
    description: 'Dramatic black-slate cascade bringing soothing acoustic serenity.',
  },
  {
    id: 'l29',
    number: '29',
    name: 'Sunken Bonfire',
    category: 'legend-23-35',
    categoryLabel: 'Legend Signature',
    image: '/images/amenities/l29-sunken-bonfire.jpg',
    description: 'Curved amphitheatre lounge encircling a glowing evening firepit.',
  },
  {
    id: 'l30',
    number: '30',
    name: 'Cricket Turf',
    category: 'legend-23-35',
    categoryLabel: 'Legend Signature',
    image: '/images/amenities/l30-cricket-turf.jpg',
    description: 'Floodlit netted practice pitch designed for passionate players.',
  },
  {
    id: 'l31',
    number: '31',
    name: 'Seating Deck',
    category: 'legend-23-35',
    categoryLabel: 'Legend Signature',
    image: '/images/amenities/l31-seating-deck.jpg',
    description: 'Architectural timber pergola cabana with plush outdoor sofas.',
  },
  {
    id: 'l32',
    number: '32',
    name: 'Star Gazing Deck',
    category: 'legend-23-35',
    categoryLabel: 'Legend Signature',
    image: '/images/amenities/l32-star-gazing.jpg',
    description: 'Elevated quiet terrace with telescope view of the night sky.',
  },
  {
    id: 'l33',
    number: '33',
    name: 'Movie Lounge',
    category: 'legend-23-35',
    categoryLabel: 'Legend Signature',
    image: '/images/amenities/l33-movie-lounge.jpg',
    description: 'Open-air garden cinema with lounge beanbags under the canopy.',
  },
  {
    id: 'l34',
    number: '34',
    name: 'Family Lounge',
    category: 'legend-23-35',
    categoryLabel: 'Legend Signature',
    image: '/images/amenities/l34-family-lounge.jpg',
    description: 'Generous teak-and-rattan living terrace for multi-generational evenings.',
  },
  {
    id: 'l35',
    number: '35',
    name: 'Pool Deck',
    category: 'legend-23-35',
    categoryLabel: 'Legend Signature',
    image: '/images/amenities/l35-pool-deck.jpg',
    description: 'Timber sun-lounger deck with cream parasols bordering the pool.',
  },
];

// 12 Core Lifestyle Features from parkglenkalyan.com & /amenities subpage
export const CORE_FEATURES = [
  {
    title: 'Landscaped Garden',
    desc: 'For outdoor relaxation and green surroundings.',
  },
  {
    title: 'Fitness Center',
    desc: 'Providing space for a daily exercise routine.',
  },
  {
    title: 'Multipurpose Hall',
    desc: 'Designed for community events and social gatherings.',
  },
  {
    title: 'Indoor Games',
    desc: 'Area for recreational activities and family entertainment.',
  },
  {
    title: "Children's Play Area",
    desc: 'Offering a dedicated space for active play.',
  },
  {
    title: 'Security System',
    desc: 'Ensuring a safe environment for all residents.',
  },
  {
    title: 'Entrance Lobby',
    desc: 'Featuring a welcoming design for residents and guests.',
  },
  {
    title: 'Parking Facility',
    desc: 'Providing convenient space for vehicle accommodation.',
  },
  {
    title: 'Power Backup',
    desc: 'To ensure continuous operation of essential home services.',
  },
  {
    title: 'High-Speed Elevators',
    desc: 'For efficient movement within the 45-storey tower.',
  },
  {
    title: 'Walking Track',
    desc: 'Promoting health and wellness within the premises.',
  },
  {
    title: 'Open Recreation Space',
    desc: 'Additional areas for leisure and relaxation within the premises.',
  },
];

export interface FloorPlan {
  id: string;
  config: string;
  group: '1 BHK' | '2 BHK' | '3 BHK';
  carpet: string;
  price: string;
  image: string;
  badge: string;
  summary: string;
}

export const FLOOR_PLANS: FloorPlan[] = [
  {
    id: '1bhk-villa',
    config: '1 BHK Villa',
    group: '1 BHK',
    carpet: 'On Request',
    price: '₹ Price on Request',
    image: '/images/plans/1bhk-394.webp',
    badge: 'Smart Residence',
    summary:
      'Thoughtfully planned one-bedroom villa home maximizing natural ventilation, daylight, and smart functional space for modern urban living.',
  },
  {
    id: '2bhk-villa',
    config: '2 BHK Villa',
    group: '2 BHK',
    carpet: 'On Request',
    price: '₹ Price on Request',
    image: '/images/plans/2bhk-590.webp',
    badge: 'Popular Choice',
    summary:
      'Well-proportioned two-bedroom sanctuary with distinct living-dining zones, airy layout, minimal corridor waste, and enhanced family privacy.',
  },
  {
    id: '3bhk-villa',
    config: '3 BHK Villa',
    group: '3 BHK',
    carpet: 'On Request',
    price: '₹ Price on Request',
    image: '/images/plans/3bhk-865.webp',
    badge: 'Grand Family Home',
    summary:
      'Expansive three-bedroom residence tailored for multi-generational comfort, grand entertaining, and serene green views.',
  },
];

export const LAYOUT_HIGHLIGHTS = [
  {
    title: 'Efficient Floor Plates',
    desc: 'Designed for optimal space management in every unit.',
  },
  {
    title: 'Modern Elevation',
    desc: 'Contemporary high-rise architecture rising up to 45 storeys.',
  },
  {
    title: 'Spacious Living Areas',
    desc: 'Well-proportioned rooms ensure comfort for all family members.',
  },
  {
    title: 'Natural Ventilation',
    desc: 'Layouts are oriented to promote airflow and natural lighting.',
  },
  {
    title: 'Privacy-Focused Design',
    desc: 'Units are arranged to maximize personal space and seclusion.',
  },
  {
    title: 'Quality Finishes',
    desc: 'Interior planning emphasizes high-quality materials and structural durability.',
  },
];

export interface ConnectivityCategory {
  id: string;
  label: string;
  items: { name: string; distance: string; time: string; minutes: number; href?: string }[];
}

export const CONNECTIVITY_CATEGORIES: ConnectivityCategory[] = [
  {
    id: 'rail-metro',
    label: 'Rail & Metro',
    items: [
      { name: 'Kalyan Junction', distance: '6 Km', time: '15 Mins', minutes: 15 },
      {
        name: 'Metro Line 5 (Proposed)',
        distance: '4 Km',
        time: '10 Mins',
        minutes: 10,
        href: BRAND.metroLine5Url,
      },
      { name: 'Shahad Station', distance: '5 Km', time: '12 Mins', minutes: 12 },
      { name: 'Ambivli Station', distance: '7 Km', time: '18 Mins', minutes: 18 },
    ],
  },
  {
    id: 'malls',
    label: 'Malls & Entertainment',
    items: [
      { name: 'Metro Junction Mall', distance: '5 Km', time: '12 Mins', minutes: 12 },
      { name: 'Multiplexes', distance: '3 Km', time: '8 Mins', minutes: 8 },
      { name: 'Khadakpada Market', distance: '2 Km', time: '5 Mins', minutes: 5 },
      { name: 'Godrej Hills Retail Zone', distance: '4 Km', time: '10 Mins', minutes: 10 },
    ],
  },
  {
    id: 'education-health',
    label: 'Education & Healthcare',
    items: [
      { name: 'International Schools', distance: '2 Km', time: '5 Mins', minutes: 5 },
      { name: 'Degree Colleges', distance: '5 Km', time: '12 Mins', minutes: 12 },
      { name: 'Multi-Speciality Hospitals', distance: '3 Km', time: '8 Mins', minutes: 8 },
      { name: 'Diagnostic Centres', distance: '2 Km', time: '5 Mins', minutes: 5 },
    ],
  },
  {
    id: 'airport-highway',
    label: 'Airport, Highway & Business',
    items: [
      { name: 'Navi Mumbai Airport', distance: '38 Km', time: '45 Mins*', minutes: 45 },
      { name: 'Thane Business District', distance: '22 Km', time: '30 Mins', minutes: 30 },
      { name: 'Mumbai-Nashik Highway', distance: '4 Km', time: '10 Mins', minutes: 10 },
      { name: 'Commercial Markets', distance: '2 Km', time: '5 Mins', minutes: 5 },
    ],
  },
];

export const DEVELOPER_PHILOSOPHY = [
  {
    title: 'Quality Construction',
    desc: 'The firm utilizes modern building technologies and construction materials to ensure that residential assets remain durable and well-maintained.',
  },
  {
    title: 'Strategic Site Selection',
    desc: 'Developments are focused on growing micro-markets, such as the areas near Khadakpada and other developing corridors in Kalyan West, where social infrastructure and connectivity are prioritized.',
  },
  {
    title: 'Customer-Oriented Planning',
    desc: 'The development process involves a focus on transparency and clear communication, providing potential investors and homebuyers with relevant project information throughout the development lifecycle.',
  },
];

export const WHY_CHOOSE_POINTS = [
  {
    num: '01',
    title: 'Prime Kalyan West Address',
    desc: 'Located near Khadakpada in Kalyan West, offering excellent connectivity, social infrastructure, and everyday convenience.',
  },
  {
    num: '02',
    title: 'Trusted Tharwani Realty',
    desc: 'Developed by Tharwani Realty with a focus on quality construction, planned development, and customer-centric residential communities.',
  },
  {
    num: '03',
    title: 'Future Growth Potential',
    desc: 'Rapid infrastructure development and increasing housing demand continue to strengthen long-term investment prospects in Kalyan West.',
  },
  {
    num: '04',
    title: 'Spacious 1, 2 & 3 BHK Villa Homes',
    desc: 'Efficiently designed apartments offering comfortable living spaces, practical layouts, and enhanced residential functionality.',
  },
  {
    num: '05',
    title: 'Strong Connectivity Network',
    desc: 'Easy access to Kalyan Junction, major road corridors, commercial hubs, and key destinations across the Mumbai Metropolitan Region.',
  },
];

export const GALLERY_ITEMS = [
  {
    id: 'gal-1',
    title: 'Twilight Architectural Sanctuary',
    category: 'Architecture',
    src: '/images/editorial/hero-estate.jpg',
  },
  {
    id: 'gal-2',
    title: 'Aerial Estate Masterview',
    category: 'Masterview',
    src: '/images/editorial/aerial-twilight.jpg',
  },
  {
    id: 'gal-3',
    title: 'Grand Double-Height Entrance Lobby',
    category: 'Interiors',
    src: '/images/editorial/about-sanctuary.jpg',
  },
  {
    id: 'gal-4',
    title: 'Villa Living & Sundeck Vista',
    category: 'Interiors',
    src: '/images/editorial/interior-villa.jpg',
  },
  {
    id: 'gal-5',
    title: 'Sunken Bonfire Courtyard',
    category: 'Amenities',
    src: '/images/amenities/l29-sunken-bonfire.jpg',
  },
  {
    id: 'gal-6',
    title: 'Resort Swimming Pool & Pavilion',
    category: 'Amenities',
    src: '/images/amenities/l25-swimming-pool.jpg',
  },
  {
    id: 'gal-7',
    title: 'Cascading Slate Water Feature',
    category: 'Amenities',
    src: '/images/amenities/l28-water-feature.jpg',
  },
  {
    id: 'gal-8',
    title: 'Star Gazing Terrace Deck',
    category: 'Amenities',
    src: '/images/amenities/l32-star-gazing.jpg',
  },
];

export const FAQ_ITEMS = [
  {
    q: 'Is Tharwani Parkglen RERA registered?',
    a: 'The project is RERA registered under registration number PM1331012601760, with official project details available through the MahaRERA portal.',
  },
  {
    q: 'What configurations are available at this residential project?',
    a: 'The development gives 1, 2 and 3 BHK villa residences designed for modern families.',
  },
  {
    q: 'Is the project well-connected?',
    a: 'Yes, it enjoys connectivity to Khadakpada, Ring Road, railway networks, and major destinations across Kalyan West.',
  },
  {
    q: 'When is the possession date of Tharwani Parkglen Kalyan West?',
    a: 'Tharwani Parkglen in Kalyan West is expected to offer possession by June 2031, providing homebuyers with a clear estimated timeline for project completion and handover.',
  },
  {
    q: 'Who is the developer of this project?',
    a: 'Tharwani Realty is developing this residential project with a focus on quality construction and planned communities.',
  },
  {
    q: 'Is Parkglen Kalyan West a good investment option?',
    a: 'It offers potential advantages through location growth, improving infrastructure, and increasing residential demand in Kalyan West.',
  },
  {
    q: 'How can I schedule a site visit?',
    a: 'Contact +91 7888179243 to book a site visit, request a brochure, or receive complete project details.',
  },
];

export const LEGAL_DOCUMENTS = {
  disclaimer: {
    title: 'Disclaimer',
    paragraphs: [
      'The information provided on this website is for general informational purposes only and is subject to change without notice. This is not the official website of the builder or developer or realty group and belongs to an authorised marketing partner Mr. Vinay Machha (The Big Carpet) with RERA registration #A51700021052. Contact +91 9156242628 or mail us on vinaymachha@gmail.com. While we strive to ensure the accuracy and reliability of the information presented, we make no representations or warranties of any kind, express or implied, about the completeness, accuracy, reliability, suitability, or availability with respect to the website or the information, products, services, or related graphics contained on the website for any purpose. Any reliance you place on such information is strictly at your own risk.',
      'The images, floor plans, and other visuals used on this website are for representational purposes only and may not accurately reflect the final product. The actual dimensions, design, and specifications of the properties may vary. All layouts, plans, dimensions, design, and other content are subject to statutory approvals and may change at the discretion of the developer.',
      'This website does not constitute an offer or contract, and the developers or agents are not liable for any direct or indirect loss or damages arising from the use of this information. It is advisable to consult with legal or other professional advisors before making any decision or entering into any contract related to the properties featured on this website.',
      'By accessing and using this website, you agree to the terms of this disclaimer and acknowledge that any decisions made based on the content of this website are your sole responsibility.',
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    paragraphs: [
      'Your privacy is important to us. This Privacy Policy outlines how we collect, use, and protect your personal information when you visit and interact with our website. By accessing or using our website, you agree to the terms of this Privacy Policy.',
      'Information We Collect: Personal Information includes your name, email address, phone number, and any other information you provide when filling out forms on our website, such as inquiry forms or contact forms. Non-Personal Information includes your IP address, browser type, operating system, and browsing behaviour collected automatically through cookies and similar technologies.',
      'How We Use Your Information: We use your personal information to respond to inquiries, process requests, improve website functionality, and—with your consent—send promotional materials and updates related to our services. We also use non-personal information to analyse website traffic and comply with applicable laws and legal obligations.',
      'Sharing Your Information: We do not sell, trade, or rent your personal information to third parties. We may share information only with trusted service providers assisting in website operations or when required by law.',
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    paragraphs: [
      'This website does not constitute an offer or contract, and the developers or agents are not liable for any direct or indirect loss or damages arising from the use of this information. It is advisable to consult with professional advisors before making any decision or entering into any contract related to the properties featured on this website.',
      'Eligibility & Permitted Use: By using our website, you represent that you are at least 18 years old and agree to use this website for lawful purposes only. Prohibited conduct includes fraudulent activity, transmitting malware, violating intellectual property rights, automated scraping, or unauthorized system access.',
      'Intellectual Property Rights: You are granted a limited, non-exclusive, non-transferable license to access and use the website for personal, non-commercial purposes. You may not copy, reproduce, distribute, modify, or create derivative works of any content without prior written consent.',
      'Disclaimer of Warranties: The information and services provided on this website are for general informational purposes only and are provided "as is" and "as available" without any warranties, express or implied.',
    ],
  },
};
