export interface ImageAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
  orientation: 'landscape' | 'portrait' | 'square';
}

export interface Room {
  slug: string;
  name: string;
  bedConfig: string;
  maxGuests: number;
  sizeSqm: number | null;
  hasAC: true | null;
  acLabel: string;
  samplePriceUsd2Nights: number;
  samplePricePerNightUsd: number;
  googleMapsNote?: string;
  features: string[];
  hasBalcony: boolean;
  hasCityView: boolean;
  featured: boolean;
  image: ImageAsset;
  summary: string;
}

export interface DistanceItem {
  name: string;
  distance: string;
  category: 'transport' | 'landmark' | 'dining' | 'airport';
  note?: string;
}

export interface RatingBreakdownItem {
  label: string;
  scoreRange: string;
  count: number;
}

export interface SubRating {
  label: string;
  score: number;
}

export interface ReviewItem {
  id: string;
  author: string;
  source: 'Booking.com' | 'Google';
  dateLabel: string;
  country?: string;
  ratingLabel?: string;
  quote: string;
  candidNote?: boolean;
  featured: boolean;
}

export interface HouseRule {
  label: string;
  value: string;
  note?: string;
}

export interface FacilityGroup {
  category: string;
  items: string[];
}

export interface GalleryPhoto extends ImageAsset {
  id: string;
  title: string;
  caption: string;
  category: 'rooms' | 'property';
}

export const PROPERTY = {
  name: 'Mount View Inn',
  cityLabel: 'Kandy',
  category: '3-star hotel / Inn',
  address: 'No. 163/1, William Gopallawa Mawatha, Deiyannewela, Kandy 20000, Sri Lanka',
  streetAddress: 'No. 163/1, William Gopallawa Mawatha',
  districtAddress: 'Deiyannewela, Kandy 20000, Sri Lanka',
  plusCode: '7JPH+68 Kandy, Sri Lanka',
  phoneDisplay: '+94 812 228 995',
  phoneHref: 'tel:+94812228995',
  whatsapp: null as string | null,
  email: null as string | null,
  officialWebsite: null as string | null,
  languages: ['English'],
} as const;

export const EXTERNAL_LINKS = {
  googleMaps: 'https://maps.app.goo.gl/zUocUCKjQzTuB9SW8',
  bookingCom: 'https://www.booking.com/hotel/lk/mount-view-inn.en-gb.html',
  agoda: 'https://www.agoda.com/en-gb/mount-view-inn/hotel/kandy-lk.html',
  googleMapsEmbedSrc:
    'https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d5214.970649281168!2d80.6283015323041!3d7.285568664188175!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae3689c98dcc9bb%3A0xafaafff5c72b6255!2sMount%20View%20Inn!5e1!3m2!1sen!2sin!4v1798464628939!5m2!1sen!2sin',
} as const;

export const SAMPLE_RATE_WINDOW = {
  checkInIso: '2026-12-30',
  checkOutIso: '2027-01-01',
  checkInLabel: 'Wed 30 Dec 2026',
  checkOutLabel: 'Fri 1 Jan 2027',
  shortRangeLabel: '30 Dec 2026 – 1 Jan 2027',
  nights: 2,
  approxFxNote: 'Approx. ~LKR 333/USD (late Dec 2026)',
  disclaimer:
    'Sample 2-night rates for 30 Dec 2026 – 1 Jan 2027, taxes and charges included. Rates vary by dates and availability.',
} as const;

export function buildBookingUrl(params?: {
  checkIn?: string;
  checkOut?: string;
  adults?: number;
}): string {
  const url = new URL(EXTERNAL_LINKS.bookingCom);
  if (params?.checkIn) url.searchParams.set('checkin', params.checkIn);
  if (params?.checkOut) url.searchParams.set('checkout', params.checkOut);
  if (params?.adults && params.adults >= 1 && params.adults <= 4) {
    url.searchParams.set('group_adults', String(params.adults));
  }
  return url.toString();
}

export const IMAGES = {
  heroMain: {
    src: '/images/hero-main.jpg',
    alt: 'Mount View Inn red-tiled balconies framed by coconut palms and green Kandy hillside',
    width: 620,
    height: 787,
    orientation: 'portrait',
  },
  exteriorFront: {
    src: '/images/exterior-front.jpg',
    alt: 'Mount View Inn street gate, signboard, and on-site parking driveway on William Gopallawa Mawatha',
    width: 612,
    height: 785,
    orientation: 'portrait',
  },
  terraceView: {
    src: '/images/terrace-view.jpg',
    alt: 'View across surrounding Deiyannewela rooftops toward the wooded hills of central Kandy',
    width: 897,
    height: 643,
    orientation: 'landscape',
  },
  lounge: {
    src: '/images/lounge.jpg',
    alt: 'Reception counter and shared seating lounge inside Mount View Inn',
    width: 1024,
    height: 768,
    orientation: 'landscape',
  },
  kitchen: {
    src: '/images/kitchen.jpg',
    alt: 'Kitchen area with refrigerator, stove counter, wooden cabinetry, and dining tables',
    width: 1024,
    height: 768,
    orientation: 'landscape',
  },
  bathroom: {
    src: '/images/bathroom.jpg',
    alt: 'Ensuite guest bathroom at Mount View Inn',
    width: 1024,
    height: 768,
    orientation: 'landscape',
  },
} as const satisfies Record<string, ImageAsset>;

export const RATINGS = {
  googleMaps: {
    score: 3.8,
    outOf: 5,
    reviewCount: 207,
    neighborhoodLocationScore: 4.7,
    neighborhoodLabel: 'Excellent for visitors',
  },
  bookingCom: {
    score: 7.9,
    outOf: 10,
    label: 'Good',
    reviewCount: 291,
    couplesLocationRating: 9.0,
    breakdown: [
      { label: 'Superb', scoreRange: '9+', count: 128 },
      { label: 'Good', scoreRange: '7–9', count: 117 },
      { label: 'Passable', scoreRange: '5–7', count: 29 },
      { label: 'Poor', scoreRange: '3–5', count: 10 },
      { label: 'Very poor', scoreRange: '1–3', count: 7 },
    ] satisfies RatingBreakdownItem[],
    subRatings: [
      { label: 'Staff', score: 9.1 },
      { label: 'Value for money', score: 8.5 },
      { label: 'Location', score: 8.4 },
      { label: 'Comfort', score: 8.2 },
      { label: 'Cleanliness', score: 8.1 },
      { label: 'Facilities', score: 7.6 },
      { label: 'Free WiFi', score: 7.5 },
    ] satisfies SubRating[],
  },
} as const;

export const HOUSE_RULES: HouseRule[] = [
  {
    label: 'Check-in',
    value: 'From 11:30 AM (Booking.com)',
    note: 'Google Maps lists 3:00 PM — please confirm your arrival time directly with the owner.',
  },
  {
    label: 'Check-out',
    value: 'Until 10:30 AM (Booking.com)',
    note: 'Google Maps lists 11:00 AM — confirm directly with the property before departure.',
  },
  {
    label: 'Payment',
    value: 'Cash only at the property',
    note: 'No prepayment or credit card required on listed Booking.com rates.',
  },
  {
    label: 'Cancellation',
    value: 'Free cancellation before 29 Dec 2026',
    note: 'Applies to the sample 30 Dec 2026 – 1 Jan 2027 Booking.com rates; varies by room and dates.',
  },
  {
    label: 'Children',
    value: 'Children of any age are welcome',
  },
  {
    label: 'Cots & Extra Beds',
    value: 'Not available',
  },
  {
    label: 'Age Restriction',
    value: 'None',
  },
  {
    label: 'Pets',
    value: 'Allowed on request',
    note: 'Additional charges may apply.',
  },
  {
    label: 'Breakfast',
    value: 'On request — confirm with owner',
    note: 'Google Maps lists free breakfast, while Booking.com sample room rates do not show it included.',
  },
];

export const ROOMS: Room[] = [
  {
    slug: 'budget-single-room',
    name: 'Budget Single Room',
    bedConfig: '1 single bed',
    maxGuests: 1,
    sizeSqm: null,
    hasAC: null,
    acLabel: 'Not listed — confirm before booking',
    samplePriceUsd2Nights: 20,
    samplePricePerNightUsd: 10,
    features: [
      'Private kitchen',
      'Ensuite bathroom',
      'Garden view',
      'Mountain view',
      'Free WiFi',
    ],
    hasBalcony: false,
    hasCityView: false,
    featured: false,
    image: {
      src: '/images/room-single.jpg',
      alt: 'Budget Single Room at Mount View Inn with one single bed and window light',
      width: 980,
      height: 524,
      orientation: 'landscape',
    },
    summary:
      'Straightforward single-occupancy room for solo rail travelers, equipped with a private kitchenette, ensuite bathroom, and free WiFi.',
  },
  {
    slug: 'double-room-mountain-view',
    name: 'Double Room with Mountain View',
    bedConfig: '1 large double bed',
    maxGuests: 2,
    sizeSqm: null,
    hasAC: null,
    acLabel: 'Not listed — confirm before booking',
    samplePriceUsd2Nights: 30,
    samplePricePerNightUsd: 15,
    googleMapsNote: '~LKR 4,999/night listed on Google Maps',
    features: [
      'Private kitchen',
      'Ensuite bathroom',
      'Garden view',
      'Mountain view',
      'City view',
      'Free WiFi',
    ],
    hasBalcony: false,
    hasCityView: true,
    featured: false,
    image: {
      src: '/images/room-mountain-double.jpg',
      alt: 'Double Room with Mountain View featuring a large double bed',
      width: 576,
      height: 768,
      orientation: 'portrait',
    },
    summary:
      'Compact double room suited to couples or solo guests wanting extra floor space, a private kitchen, and ensuite facilities.',
  },
  {
    slug: 'double-room-balcony',
    name: 'Double Room with Balcony',
    bedConfig: '1 large double bed',
    maxGuests: 2,
    sizeSqm: 21,
    hasAC: null,
    acLabel: 'Not listed — confirm before booking',
    samplePriceUsd2Nights: 30,
    samplePricePerNightUsd: 15,
    features: [
      'Private kitchen',
      'Ensuite bathroom',
      'Balcony',
      'Garden view',
      'Mountain view',
      'City view',
      'Free WiFi',
    ],
    hasBalcony: true,
    hasCityView: true,
    featured: true,
    image: {
      src: '/images/room-balcony.jpg',
      alt: 'Double Room with Balcony opening out toward palm foliage and daylight',
      width: 1024,
      height: 768,
      orientation: 'landscape',
    },
    summary:
      'A 21 m² double room opening onto a private balcony overlooking the garden palms, paired with a private kitchen and ensuite bathroom.',
  },
  {
    slug: 'triple-room-mountain-view',
    name: 'Triple Room with Mountain View',
    bedConfig: '1 single bed + 1 large double bed',
    maxGuests: 3,
    sizeSqm: 30,
    hasAC: null,
    acLabel: 'Not listed — confirm before booking',
    samplePriceUsd2Nights: 36,
    samplePricePerNightUsd: 18,
    features: [
      'Private kitchen',
      'Ensuite bathroom',
      'Garden view',
      'Mountain view',
      'City view',
      'Free WiFi',
    ],
    hasBalcony: false,
    hasCityView: true,
    featured: false,
    image: {
      src: '/images/room-triple.jpg',
      alt: 'Triple Room with Mountain View offering a double bed and a single bed',
      width: 1024,
      height: 768,
      orientation: 'landscape',
    },
    summary:
      'Sized at 30 m² for three guests, combining one large double bed and one single bed alongside a private kitchen and ensuite bathroom.',
  },
  {
    slug: 'double-room-air-conditioned',
    name: 'Double Room (Air-Conditioned)',
    bedConfig: '1 large double bed',
    maxGuests: 2,
    sizeSqm: null,
    hasAC: true,
    acLabel: 'Air-conditioned',
    samplePriceUsd2Nights: 40,
    samplePricePerNightUsd: 20,
    features: [
      'Air conditioning',
      'Private kitchen',
      'Ensuite bathroom',
      'Balcony',
      'Garden view',
      'Mountain view',
      'Free WiFi',
    ],
    hasBalcony: true,
    hasCityView: false,
    featured: true,
    image: {
      src: '/images/room-double-ac.jpg',
      alt: 'Air-conditioned Double Room with large double bed and patterned curtains',
      width: 1024,
      height: 768,
      orientation: 'landscape',
    },
    summary:
      'One of only two room categories explicitly listed with air conditioning. Includes a balcony, private kitchen, ensuite bathroom, and free WiFi.',
  },
  {
    slug: 'family-room',
    name: 'Family Room',
    bedConfig: '2 large double beds',
    maxGuests: 4,
    sizeSqm: 33,
    hasAC: true,
    acLabel: 'Air-conditioned',
    samplePriceUsd2Nights: 44,
    samplePricePerNightUsd: 22,
    features: [
      'Air conditioning',
      'Private kitchen',
      'Ensuite bathroom',
      'Balcony',
      'Garden view',
      'Mountain view',
      'City view',
      'Free WiFi',
    ],
    hasBalcony: true,
    hasCityView: true,
    featured: true,
    image: {
      src: '/images/room-family.jpg',
      alt: 'Family Room with beds, writing desk, fan, and open floor space',
      width: 1024,
      height: 576,
      orientation: 'landscape',
    },
    summary:
      'Our largest layout at 33 m² for up to four guests, with two large double beds, confirmed air conditioning, a balcony, and a private kitchen.',
  },
];

export const FEATURED_ROOMS = ROOMS.filter((room) => room.featured);

export const FACILITIES_AVAILABLE: FacilityGroup[] = [
  {
    category: 'Kitchen & Connectivity',
    items: [
      'Private kitchen (electric kettle, refrigerator, kitchen, dining area)',
      'Free WiFi in rooms (7.5/10 guest score)',
    ],
  },
  {
    category: 'Arrival, Parking & Services',
    items: [
      'Free private parking on site (reservation needed)',
      '24-hour front desk with private & express check-in/out',
      'Daily housekeeping and ironing service/facilities',
      'Airport shuttle & car hire',
      'Tour desk & local culture tour/class (additional charge)',
      'Non-smoking rooms, family rooms, room service',
    ],
  },
  {
    category: 'Shared Spaces',
    items: [
      'Terrace and outdoor furniture',
      'Shared lounge / TV area',
      'Private entrance',
    ],
  },
  {
    category: 'Bathroom',
    items: [
      'Private bathroom with bidet',
      'Bath or shower',
      'Free toiletries, towels, and toilet paper',
    ],
  },
  {
    category: 'Room Comfort & Safety',
    items: [
      'Fan, mosquito net, desk, sofa, seating area',
      'Tile/marble floor, clothes rack, socket near bed, wake-up service',
      '24-hour security, CCTV outside property, fire extinguishers, key access',
    ],
  },
];

export const FACILITIES_NOT_AVAILABLE = [
  'Swimming pool',
  'On-site restaurant',
  'Fitness centre / Gym',
  'Spa',
  'Cots / extra beds',
] as const;

export const DETAILED_FACILITIES: FacilityGroup[] = [
  {
    category: 'Highlights',
    items: [
      'Private kitchen in listed rooms',
      'Free WiFi in rooms (7.5/10 guest score)',
      'Free private parking on site (reservation needed)',
      '24-hour front desk',
      'Non-smoking rooms & family rooms',
    ],
  },
  {
    category: 'Kitchen & Dining Area',
    items: [
      'Private kitchen setup',
      'Electric kettle',
      'Refrigerator',
      'Dining area',
    ],
  },
  {
    category: 'Bathroom',
    items: [
      'Private ensuite bathroom',
      'Bidet',
      'Bath or shower',
      'Free toiletries',
      'Towels & toilet paper',
    ],
  },
  {
    category: 'Bedroom & Room Amenities',
    items: [
      'Fan',
      'Mosquito net',
      'Clothes rack',
      'Socket near bed',
      'Tile / marble floor',
      'Air conditioning (confirmed in Double Room AC and Family Room only)',
    ],
  },
  {
    category: 'Living Area',
    items: [
      'Desk',
      'Sofa',
      'Seating area',
      'Shared lounge / TV area',
    ],
  },
  {
    category: 'Outdoors',
    items: [
      'Terrace',
      'Outdoor furniture',
      'Balcony (selected room types)',
      'Garden, mountain, and city views (listed per room)',
    ],
  },
  {
    category: 'Internet',
    items: [
      'Free WiFi available in rooms',
      'Guest WiFi score: 7.5 / 10 on Booking.com',
    ],
  },
  {
    category: 'Parking',
    items: [
      'Free private parking on site',
      'Reservation needed in advance',
    ],
  },
  {
    category: 'Reception & Cleaning Services',
    items: [
      '24-hour front desk',
      'Private & express check-in/out',
      'Daily housekeeping',
      'Ironing service & facilities',
      'Room service',
      'Wake-up service',
      'Tour desk & local culture tour / class (additional charge)',
      'Airport shuttle & car hire',
    ],
  },
  {
    category: 'Safety & Security',
    items: [
      '24-hour security',
      'CCTV outside property',
      'Fire extinguishers',
      'Key access',
    ],
  },
  {
    category: 'General',
    items: [
      'Private entrance',
      'Non-smoking rooms',
      'Family rooms',
      'Cash-only payment at property',
      'Pets allowed on request (charges may apply)',
    ],
  },
  {
    category: 'Languages',
    items: ['English'],
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'hero-main',
    ...IMAGES.heroMain,
    title: 'Property Exterior & Balconies',
    caption: 'Main facade framed by coconut palms and Kandy hills.',
    category: 'property',
  },
  {
    id: 'exterior-front',
    ...IMAGES.exteriorFront,
    title: 'Street Entrance & Parking',
    caption: 'Front gate, signboard, and on-site driveway at No. 163/1, William Gopallawa Mawatha.',
    category: 'property',
  },
  {
    id: 'terrace-view',
    ...IMAGES.terraceView,
    title: 'Terrace & Surrounding Hills',
    caption: 'View across Deiyannewela rooftops toward Kandy’s wooded ridge.',
    category: 'property',
  },
  {
    id: 'lounge',
    ...IMAGES.lounge,
    title: 'Reception & Seating Lounge',
    caption: 'Shared indoor lounge and front desk check-in area.',
    category: 'property',
  },
  {
    id: 'kitchen',
    ...IMAGES.kitchen,
    title: 'Kitchen & Dining Area',
    caption: 'Kitchenette counter, refrigerator, cabinetry, and dining tables.',
    category: 'property',
  },
  {
    id: 'bathroom',
    ...IMAGES.bathroom,
    title: 'Ensuite Bathroom',
    caption: 'Tiled bathroom with bidet spray, toilet, and shower fixtures.',
    category: 'property',
  },
  {
    id: 'room-single',
    src: '/images/room-single.jpg',
    alt: 'Budget Single Room at Mount View Inn with bed and window light',
    width: 980,
    height: 524,
    orientation: 'landscape',
    title: 'Budget Single Room',
    caption: 'Entry-level single room (sample US$20 / 2 nights). Size not specified; confirm A/C.',
    category: 'rooms',
  },
  {
    id: 'room-mountain-double',
    src: '/images/room-mountain-double.jpg',
    alt: 'Double Room with Mountain View featuring beds, wooden ceiling, and wall fan',
    width: 576,
    height: 768,
    orientation: 'portrait',
    title: 'Double Room with Mountain View',
    caption: 'Portrait view of listed double room category (sample US$30 / 2 nights). Size not specified; confirm A/C.',
    category: 'rooms',
  },
  {
    id: 'room-balcony',
    src: '/images/room-balcony.jpg',
    alt: 'Double Room with Balcony opening out toward palm foliage and daylight',
    width: 1024,
    height: 768,
    orientation: 'landscape',
    title: 'Double Room with Balcony',
    caption: '21 m² double room with balcony access (sample US$30 / 2 nights). Confirm A/C before booking.',
    category: 'rooms',
  },
  {
    id: 'room-triple',
    src: '/images/room-triple.jpg',
    alt: 'Triple Room with Mountain View offering bed with mosquito net and wall artwork',
    width: 1024,
    height: 768,
    orientation: 'landscape',
    title: 'Triple Room with Mountain View',
    caption: '30 m² room for up to 3 guests (sample US$36 / 2 nights). Confirm A/C before booking.',
    category: 'rooms',
  },
  {
    id: 'room-double-ac',
    src: '/images/room-double-ac.jpg',
    alt: 'Air-conditioned Double Room with large double bed and patterned curtains',
    width: 1024,
    height: 768,
    orientation: 'landscape',
    title: 'Double Room (Air-Conditioned)',
    caption: 'Confirmed air-conditioned double room with balcony (sample US$40 / 2 nights).',
    category: 'rooms',
  },
  {
    id: 'room-family',
    src: '/images/room-family.jpg',
    alt: 'Family Room with beds, writing desk, fan, and open floor space',
    width: 1024,
    height: 576,
    orientation: 'landscape',
    title: 'Family Room',
    caption: '33 m² air-conditioned room for up to 4 guests (sample US$44 / 2 nights).',
    category: 'rooms',
  },
  {
    id: 'reception-lobby-day',
    src: '/images/reception-lobby-day.jpg',
    alt: 'Reception counter, wall mural, brass standing lamp, armchairs, and red sofa in daylight',
    width: 432,
    height: 768,
    orientation: 'portrait',
    title: 'Reception Lobby',
    caption: 'Front desk, wall mural, brass lamp, and indoor lounge seating.',
    category: 'property',
  },
  {
    id: 'bathroom-marble-wall',
    src: '/images/bathroom-marble-wall.jpg',
    alt: 'Ensuite bathroom with marble-effect wall panels, white pedestal sink, and toilet',
    width: 576,
    height: 768,
    orientation: 'portrait',
    title: 'Marble-Panel Bathroom',
    caption: 'Bathroom featuring marble-effect wall cladding, pedestal basin, and bidet spray.',
    category: 'property',
  },
  {
    id: 'lounge-tv-seating',
    src: '/images/lounge-tv-seating.jpg',
    alt: 'Shared lounge with wall-mounted TV, bookshelf, mural, sofa, and leather armchairs',
    width: 1024,
    height: 768,
    orientation: 'landscape',
    title: 'Shared TV & Reading Lounge',
    caption: 'Common seating room with wall-mounted TV, bookshelf, and reception counter.',
    category: 'property',
  },
  {
    id: 'balcony-door-evening',
    src: '/images/balcony-door-evening.jpg',
    alt: 'Open white bedroom door showing a wooden balcony bench and illuminated hillside at night',
    width: 1024,
    height: 768,
    orientation: 'landscape',
    title: 'Evening Balcony Doorway',
    caption: 'Room doorway opening to a small balcony bench overlooking evening hillside lights.',
    category: 'rooms',
  },
  {
    id: 'terrace-seating-evening',
    src: '/images/terrace-seating-evening.jpg',
    alt: 'Outdoor terrace seating area with wooden benches, low table, and potted greenery at night',
    width: 1024,
    height: 768,
    orientation: 'landscape',
    title: 'Evening Terrace Seating',
    caption: 'Shared outdoor wooden seating set framed by potted plants.',
    category: 'property',
  },
  {
    id: 'hallway-landing',
    src: '/images/hallway-landing.jpg',
    alt: 'Upper floor landing with carved wooden vessels, framed print, and open room doorways',
    width: 1024,
    height: 768,
    orientation: 'landscape',
    title: 'Upper Floor Landing',
    caption: 'Interior hallway leading to guest rooms with carved wooden accents.',
    category: 'property',
  },
  {
    id: 'lounge-sofa-staircase',
    src: '/images/lounge-sofa-staircase.jpg',
    alt: 'Indoor lounge with black leather sofas, glass coffee table, staircase, and palm view window',
    width: 1024,
    height: 768,
    orientation: 'landscape',
    title: 'Lounge & Staircase',
    caption: 'Common seating area beside the main staircase with natural light from the window.',
    category: 'property',
  },
  {
    id: 'balcony-roofline-view',
    src: '/images/balcony-roofline-view.jpg',
    alt: 'Yellow balcony corner looking out across tiled rooftops and green Kandy hills',
    width: 1024,
    height: 768,
    orientation: 'landscape',
    title: 'Balcony Roofline Outlook',
    caption: 'Upper balcony perspective over neighboring roofs toward Kandy’s wooded ridge.',
    category: 'property',
  },
  {
    id: 'bathroom-tiled-window',
    src: '/images/bathroom-tiled-window.jpg',
    alt: 'Tiled bathroom with frosted window, toilet, bidet sprayer, and patterned wall tiles',
    width: 1024,
    height: 768,
    orientation: 'landscape',
    title: 'Patterned-Tile Bathroom',
    caption: 'Private bathroom with patterned wall tiles, bidet spray, and daylight window.',
    category: 'property',
  },
  {
    id: 'balcony-hillside-morning',
    src: '/images/balcony-hillside-morning.jpg',
    alt: 'Morning view from yellow balcony corner across rooftops toward wooded Kandy hillside',
    width: 1024,
    height: 768,
    orientation: 'landscape',
    title: 'Morning Balcony View',
    caption: 'Daylight balcony view looking out toward the green hills above Deiyannewela.',
    category: 'property',
  },
  {
    id: 'room-ensuite-mirror',
    src: '/images/room-ensuite-mirror.jpg',
    alt: 'Guest bedroom showing white linens, framed mirror, bench, and open doorway to ensuite bathroom',
    width: 1024,
    height: 768,
    orientation: 'landscape',
    title: 'Guest Room & Ensuite Access',
    caption: 'Bright bedroom interior with framed wall mirror, bench, and attached bathroom doorway.',
    category: 'rooms',
  },
  {
    id: 'lounge-garden-window',
    src: '/images/lounge-garden-window.jpg',
    alt: 'Ground-floor seating lounge with wooden chairs, large garden-facing window, and indoor pond beneath stairs',
    width: 1024,
    height: 768,
    orientation: 'landscape',
    title: 'Garden Window Lounge',
    caption: 'Wooden seating lounge beside a palm-facing window and under-stair indoor pond.',
    category: 'property',
  },
  {
    id: 'bathroom-shower-partition',
    src: '/images/bathroom-shower-partition.jpg',
    alt: 'Clean bathroom with frosted glass shower partition, sink, mirror, and toilet with bidet sprayer',
    width: 1024,
    height: 576,
    orientation: 'landscape',
    title: 'Shower Partition Bathroom',
    caption: 'Ensuite bathroom featuring a frosted sliding shower enclosure, basin, and bidet spray.',
    category: 'property',
  },
  {
    id: 'room-single-wall-fan',
    src: '/images/room-single-wall-fan.jpg',
    alt: 'Single bed with wooden headboard, white pillows, wall sconce, wall-mounted fan, and luggage rack',
    width: 917,
    height: 768,
    orientation: 'landscape',
    title: 'Single Bed Room View',
    caption: 'Clean single bed setup with wooden headboard, wall fan, reading light, and luggage rack.',
    category: 'rooms',
  },
  {
    id: 'entrance-gate-night',
    src: '/images/entrance-gate-night.jpg',
    alt: 'Illuminated black metal street gate and Mount View Inn sign at night',
    width: 520,
    height: 768,
    orientation: 'portrait',
    title: 'Entrance Gate at Night',
    caption: 'Gated front entrance with illuminated Mount View Inn signboard on William Gopallawa Mawatha.',
    category: 'property',
  },
];

export const HOME_DISTANCES: DistanceItem[] = [
  {
    name: 'Kandy Railway Station',
    distance: '850 m',
    category: 'transport',
    note: 'Booking.com estimate (Agoda est. ~500 m)',
  },
  {
    name: 'Kandy Clock Tower',
    distance: '1.1 km',
    category: 'landmark',
  },
  {
    name: 'Royal Palace Park',
    distance: '1.4 km',
    category: 'landmark',
  },
  {
    name: 'Temple of the Sacred Tooth Relic',
    distance: '~1.7 km*',
    category: 'landmark',
    note: 'Agoda estimate — verify exact walking route',
  },
  {
    name: 'Bahirawakanda Vihara Buddha Statue',
    distance: '2.1 km',
    category: 'landmark',
  },
  {
    name: 'Kandy Lake',
    distance: '2.6 km',
    category: 'landmark',
  },
  {
    name: 'Royal Botanic Gardens',
    distance: '4.7 km',
    category: 'landmark',
  },
];

export const ALL_DISTANCES: DistanceItem[] = [
  {
    name: 'Kandy Railway Station',
    distance: '850 m',
    category: 'transport',
    note: 'Booking.com (Agoda est. ~500 m)',
  },
  {
    name: 'Kandy Colombo Intercity Bus Station',
    distance: '~890 m',
    category: 'transport',
    note: 'Agoda estimate',
  },
  {
    name: "Randal's Hill",
    distance: '1.4 km',
    category: 'transport',
  },
  {
    name: 'Kandy Clock Tower',
    distance: '1.1 km',
    category: 'landmark',
  },
  {
    name: 'George E de Silva Park',
    distance: '1.2 km',
    category: 'landmark',
  },
  {
    name: 'Royal Palace Park',
    distance: '1.4 km',
    category: 'landmark',
  },
  {
    name: 'Wales Park',
    distance: '1.5 km',
    category: 'landmark',
  },
  {
    name: 'Asgiriya Police Ground',
    distance: '1.5 km',
    category: 'landmark',
  },
  {
    name: 'Temple of the Sacred Tooth Relic (Sri Dalada Maligawa)',
    distance: '~1.7 km',
    category: 'landmark',
    note: 'Agoda estimate — verify exact route',
  },
  {
    name: 'Bahirawakanda Vihara Buddha Statue',
    distance: '2.1 km',
    category: 'landmark',
  },
  {
    name: 'Royal Palace of Kandy',
    distance: '2.1 km',
    category: 'landmark',
  },
  {
    name: 'Ground-Trinity College Primary',
    distance: '2.3 km',
    category: 'landmark',
  },
  {
    name: 'Udawattekelle',
    distance: '2.3 km',
    category: 'landmark',
  },
  {
    name: 'Kandy Museum / National Museum',
    distance: '2.4 km',
    category: 'landmark',
  },
  {
    name: 'Kandyan Art Association & Cultural Centre',
    distance: '2.5 km',
    category: 'landmark',
  },
  {
    name: 'Kandy Lake',
    distance: '2.6 km',
    category: 'landmark',
  },
  {
    name: 'Udawatta Kele Sanctuary',
    distance: '2.7 km',
    category: 'landmark',
  },
  {
    name: 'Ceylon Tea Museum',
    distance: '4.5 km',
    category: 'landmark',
  },
  {
    name: 'Kandy Royal Botanic Gardens',
    distance: '4.7 km',
    category: 'landmark',
  },
  {
    name: 'Kadugannawa Railway Museum',
    distance: '13 km',
    category: 'landmark',
  },
  {
    name: 'The Whizz (Restaurant)',
    distance: '500 m',
    category: 'dining',
  },
  {
    name: 'New Orchid Coffee (Cafe/bar)',
    distance: '550 m',
    category: 'dining',
  },
  {
    name: 'Oak-Ray Rest (Cafe/bar)',
    distance: '750 m',
    category: 'dining',
  },
  {
    name: 'Victoria Reservoir Kandy Seaplane Base',
    distance: '23 km',
    category: 'airport',
    note: 'Property description lists 24 km',
  },
  {
    name: 'Castlereigh Reservoir Seaplane Base',
    distance: '72 km',
    category: 'airport',
  },
  {
    name: 'Bandaranaike International Airport (CMB)',
    distance: '~83 km',
    category: 'airport',
    note: 'Agoda estimate',
  },
  {
    name: 'Sigiriya Airport',
    distance: '87 km',
    category: 'airport',
  },
];

export const REVIEWS: ReviewItem[] = [
  {
    id: 'rajpal',
    author: 'Rajpal',
    source: 'Booking.com',
    dateLabel: 'June 2026',
    country: 'Sri Lanka',
    quote:
      'It is situated in a very convenient location. A clean nice place and the value for money is great. Recommended.',
    featured: true,
  },
  {
    id: 'lars',
    author: 'Lars',
    source: 'Booking.com',
    dateLabel: 'Jan 2026',
    country: 'Sweden',
    quote:
      'I wish I had found this place right away when i got to Kandy. I would have preferred to stay there the entire time. Nice family running it, good room and very good location.',
    featured: true,
  },
  {
    id: 'sophie-duclos',
    author: 'Sophie Duclos',
    source: 'Google',
    dateLabel: '2 years ago',
    ratingLabel: '5/5',
    quote:
      'Stayed only 1 night and very close to train station by walk (10minutes). Hosts very helpful & super kind ! Really clean , good wifi connexion. You can use the kitchen as well. Bathroom clean & warm water.',
    featured: true,
  },
  {
    id: 'm',
    author: 'M',
    source: 'Booking.com',
    dateLabel: 'Jan 2026',
    country: 'Sri Lanka',
    quote: 'Location is easily accessible and closely plenty of shops to buy stuff',
    featured: false,
  },
  {
    id: 'zach',
    author: 'Zach',
    source: 'Booking.com',
    dateLabel: 'Dec 2025',
    country: 'Sri Lanka',
    quote:
      'I stayed here right after the Kandy floods, when most places still had no water or power... this was the only place that had both.',
    featured: false,
  },
  {
    id: 'dsouza',
    author: 'Dsouza',
    source: 'Booking.com',
    dateLabel: 'Nov 2025',
    country: 'India',
    quote: 'The property is close by to the Kandy station which makes it easier to travel.',
    featured: false,
  },
  {
    id: 'samuel',
    author: 'Samuel',
    source: 'Booking.com',
    dateLabel: 'Nov 2025',
    country: 'Australia',
    quote:
      'We had a great stay here and the family who own it are lovely and willing to help with anything we needed. Rooms were clean and comfortable beds. Would definitely stay again',
    featured: false,
  },
  {
    id: 'janaka',
    author: 'Janaka',
    source: 'Booking.com',
    dateLabel: 'Aug 2025',
    country: 'Sri Lanka',
    quote:
      'Room comfortable and very clean . Easy to access everywher ,kandy railway station, bahirawa kanda temper, dalada maligawa, Kandy lake,sadagiri seaya.',
    featured: false,
  },
  {
    id: 'senuka',
    author: 'Senuka',
    source: 'Booking.com',
    dateLabel: 'Aug 2026',
    country: 'Sri Lanka',
    candidNote: true,
    quote:
      "Mount view has no view. It's literally located in the city centre. Apart from that the stay staff and service is good. Mrs. Vijitha provided me a very good service and gave me goods to make my dinner .",
    featured: false,
  },
  {
    id: 'jathushan-jeyarajah',
    author: 'Jathushan Jeyarajah',
    source: 'Google',
    dateLabel: '1 month ago',
    ratingLabel: '5/5',
    quote:
      'Absolutely loved my stay! Excellent hospitality, comfortable rooms, outstanding service, and a fantastic location with easy access to nearby attractions.',
    featured: false,
  },
  {
    id: 'bryony-wood',
    author: 'Bryony Wood',
    source: 'Google',
    dateLabel: '10 months ago',
    ratingLabel: '5/5',
    quote:
      "Couldn't ask for much more for the price. No frills but friendly hosts, a clean room and fine bed. The fan was powerful enough to feel cool in the night even without a/c... close to the train station and a short walk from everything else.",
    featured: false,
  },
  {
    id: 'issy-xu',
    author: 'Issy Xu',
    source: 'Google',
    dateLabel: '1 year ago',
    ratingLabel: '4/5',
    quote:
      'Friendly host, provided valued information to me. The location is great, not too far from railway station, walk 10 minutes to arrive. No mosquito when I was there, also offering the mosquito net, clean bathroom.',
    featured: false,
  },
  {
    id: 'jacob-lovell',
    author: 'Jacob Lovell',
    source: 'Google',
    dateLabel: '1 year ago',
    ratingLabel: '5/5',
    quote:
      'Very helpful and friendly owners with beautiful suggestions and tips for around town. The rooms are what we expected, clean sheets and comfy beds. A nice outfitted kitchen and a fish pond inside!',
    featured: false,
  },
  {
    id: 'donna-weera',
    author: 'Donna Weera',
    source: 'Google',
    dateLabel: '8 months ago',
    ratingLabel: '4/5',
    quote:
      "Good location. You can walk to the temple of the tooth relic... small food shop next to it and a P&S opposite it. Rooms are very basic. Make sure you confirm whether it's an A/C room before you book it.",
    featured: false,
  },
];
