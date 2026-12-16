import avanaCourtyardImg from '../assets/images/venue_avana_courtyard_1795445477732.jpg';
import royalPalaceImg from '../assets/images/venue_royal_palace_1795445476687.jpg';
import glasshouseImg from '../assets/images/venue_glasshouse_1795445477278.jpg';
import vedicMantapaImg from '../assets/images/venue_vedic_mantapa_1795445478675.jpg';

import aiDecorTempleImg from '../assets/images/ai_decor_temple_marigold_1797225972132.jpg';
import aiDecorPlumImg from '../assets/images/ai_decor_royal_plum_1797225972491.jpg';
import aiDecorIvoryImg from '../assets/images/ai_decor_ivory_botanical_1797225973007.jpg';

export const WEB_APP_URL = 'https://app.alayamweddings.in/';

export interface WalkthroughVenue {
  id: string;
  name: string;
  area: string;
  style: string;
  capacityRange: string;
  rackRate: number;
  alayamRate: number;
  image: string;
}

export const WALKTHROUGH_VENUES: WalkthroughVenue[] = [
  {
    id: 'avana',
    name: 'Avana Heritage Courtyard',
    area: 'Kanakapura Road, Bengaluru',
    style: 'Stone Courtyard & Orchards',
    capacityRange: '250 – 450 Guests',
    rackRate: 440000,
    alayamRate: 350000,
    image: avanaCourtyardImg
  },
  {
    id: 'royal-pavilion',
    name: 'The Royal Pavilion',
    area: 'Palace Grounds, Bengaluru',
    style: 'Heritage Palace & Lawns',
    capacityRange: '350 – 800 Guests',
    rackRate: 725000,
    alayamRate: 590000,
    image: royalPalaceImg
  },
  {
    id: 'glasshouse',
    name: 'The Glasshouse Conservatory',
    area: 'Hebbal, Bengaluru North',
    style: 'Botanical Atrium & Water Gardens',
    capacityRange: '200 – 350 Guests',
    rackRate: 510000,
    alayamRate: 420000,
    image: glasshouseImg
  },
  {
    id: 'suryodayam',
    name: 'Suryodayam Vedic Mantapa',
    area: 'Malleswaram, Bengaluru',
    style: 'Dravidian Stone Sanctuary',
    capacityRange: '250 – 400 Guests',
    rackRate: 340000,
    alayamRate: 280000,
    image: vedicMantapaImg
  }
];

export interface AiDecorTheme {
  id: string;
  name: string;
  paletteLabel: string;
  summary: string;
  decorCost: number;
  image: string;
  elements: string[];
}

export const AI_DECOR_THEMES: AiDecorTheme[] = [
  {
    id: 'temple-marigold',
    name: 'Temple Malli & Marigold',
    paletteLabel: 'Saffron · Ivory · Antique Brass',
    summary:
      'Hand-strung Madurai jasmine and marigold canopies paired with sculpted teakwood mandaps and kuthu vilakku oil lamps.',
    decorCost: 340000,
    image: aiDecorTempleImg,
    elements: [
      'Carved teak mandap floral layering',
      '18-ft hanging malli & marigold garlands',
      '24 traditional brass oil lamp pedestals'
    ]
  },
  {
    id: 'ivory-botanical',
    name: 'Ivory Botanical & Brass Bells',
    paletteLabel: 'Warm Ivory · Sage · Brushed Gold',
    summary:
      'Refined contemporary floral arches in ivory garden roses and eucalyptus, framed by suspended temple bells and linen seating.',
    decorCost: 420000,
    image: aiDecorIvoryImg,
    elements: [
      'Asymmetric ivory rose & eucalyptus arch',
      'Suspended brass bell ceiling installation',
      'Soft ivory upholstered ceremony chairs'
    ]
  },
  {
    id: 'royal-plum',
    name: 'Royal Plum & Candlelight',
    paletteLabel: 'Deep Plum · Terracotta · Amber Glow',
    summary:
      'Opulent evening reception draping in deep plum and terracotta silk, antique chandeliers, and candlelit stone walkways.',
    decorCost: 510000,
    image: aiDecorPlumImg,
    elements: [
      'Double-height plum & terracotta silk drapes',
      'Warm antique crystal & brass chandeliers',
      'Hurricane glass candlelight reception aisles'
    ]
  }
];

export interface HowItWorksStep {
  number: string;
  id: string;
  title: string;
  shortTitle: string;
  summary: string;
  detailPoints: string[];
  appCue: string;
}

export const HOW_IT_WORKS_STEPS: HowItWorksStep[] = [
  {
    number: '01',
    id: 'discover',
    title: 'Discover & Shortlist',
    shortTitle: 'Discover & Shortlist',
    summary:
      'Browse curated Bengaluru wedding venues and complete event packages in one place with transparent, itemised pricing and negotiated venue savings.',
    detailPoints: [
      'Real-time muhurtham & seasonal date checks across 85+ Bengaluru spaces',
      'Compare venue hire, guest capacity, room inventory, and catering scopes side by side',
      'Pre-negotiated Alayam partner tariffs saving families ₹90,000 to ₹3,50,000 upfront'
    ],
    appCue: 'Shortlist venues & compare itemised rates'
  },
  {
    number: '02',
    id: 'ai-decor',
    title: 'Preview Decor with AI',
    shortTitle: 'Preview Decor with AI',
    summary:
      'Visualize custom decor styles and themes directly on real venues before booking so families can align on the look with confidence.',
    detailPoints: [
      'Switch between Temple Malli, Ivory Botanical, or Royal Plum themes on the actual venue photo',
      'See exact floral, lighting, and draping line-item costs update alongside each visual render',
      'Share rendered previews on WhatsApp so parents and partners align before paying a rupee'
    ],
    appCue: 'Render themes on real venues instantly'
  },
  {
    number: '03',
    id: 'book-all',
    title: 'Book Everything in One App',
    shortTitle: 'Book in One App',
    summary:
      'Lock in your venue, decor, photography, videography, and event essentials seamlessly on app.alayamweddings.in without juggling dozens of disconnected vendors.',
    detailPoints: [
      'Bundle Venue, Decor, Photography & Cinema, Catering, DJ, Makeup, and RSVP in one workspace',
      'Zero hidden vendor commissions—every rupee is broken down transparently in one unified contract',
      'Clean milestone payment schedule managed securely inside the web app'
    ],
    appCue: 'Lock venue + services in one contract'
  },
  {
    number: '04',
    id: 'execution',
    title: 'Dedicated Relationship Manager & In-House Execution',
    shortTitle: 'RM & In-House Execution',
    summary:
      'A single point of contact coordinates timelines and details while our in-house team delivers decor, photography, videography, and end-to-end event execution on the ground.',
    detailPoints: [
      'One dedicated Relationship Manager from site visit to post-wedding gallery delivery',
      'In-house decor architects, candid photographers, 4K filmmakers, and hospitality directors',
      'Minute-by-minute muhurtham and reception run-sheets executed cleanly on the ground'
    ],
    appCue: 'Single RM & accountable in-house crew'
  }
];

export interface ComparisonRow {
  dimension: string;
  alayam: string;
  traditional: string;
}

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    dimension: 'Planning & Point of Contact',
    alayam: 'One single platform (app.alayamweddings.in) & one dedicated Relationship Manager overseeing everything.',
    traditional: 'Juggling 12+ disconnected WhatsApp groups, brokers, and uncoordinated vendor phone calls.'
  },
  {
    dimension: 'Pricing & Venue Rates',
    alayam: 'Upfront itemised pricing with negotiated Bengaluru venue savings and zero hidden markups.',
    traditional: 'Opaque lump-sum quotes, undisclosed vendor commissions, and last-minute surcharge surprises.'
  },
  {
    dimension: 'Decor Visualization',
    alayam: 'AI decor previews rendered directly on your chosen real venue before you book or pay.',
    traditional: 'Guessing how generic Pinterest boards might look inside your actual wedding hall.'
  },
  {
    dimension: 'On-Ground Execution',
    alayam: 'End-to-end in-house execution covering decor, photography, videography, and guest hospitality.',
    traditional: 'Unvetted third-party subcontractors and day-of finger-pointing when timelines slip.'
  }
];

export const BENGALURU_NEIGHBORHOODS = [
  'Palace Grounds & Jayamahal',
  'Kanakapura Road Heritage Estates',
  'Hebbal & Airport Corridor',
  'Malleswaram & Central Bengaluru',
  'Whitefield & Sarjapur Lawns'
];

export const SOUTH_INDIA_EXPANSION = [
  { city: 'Bengaluru', status: 'Live Launch Hub · 85+ Venues' },
  { city: 'Mysuru', status: 'Heritage Palaces & Resorts' },
  { city: 'Chennai', status: 'Coastal & Courtyard Venues' },
  { city: 'Hyderabad', status: 'Jubilee & Heritage Estates' },
  { city: 'Kochi', status: 'Backwater & Boutique Retreats' },
  { city: 'Coimbatore', status: 'Kongu Heritage & Garden Venues' }
];
