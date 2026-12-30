import heroWeddingImg from '../assets/images/hero_luxury_wedding_1798610485570.jpg';
import avanaCourtyardImg from '../assets/images/venue_avana_courtyard_1795445477732.jpg';
import royalPalaceImg from '../assets/images/venue_royal_palace_1795445476687.jpg';
import glasshouseImg from '../assets/images/venue_glasshouse_1795445477278.jpg';
import vedicMantapaImg from '../assets/images/venue_vedic_mantapa_1795445478675.jpg';

import aiDecorTempleImg from '../assets/images/ai_decor_temple_marigold_1797225972132.jpg';
import aiDecorPlumImg from '../assets/images/ai_decor_royal_plum_1797225972491.jpg';
import aiDecorIvoryImg from '../assets/images/ai_decor_ivory_botanical_1797225973007.jpg';

import servicePhotographyImg from '../assets/images/service_photography_1798610488077.jpg';
import serviceCinematographyImg from '../assets/images/service_cinematography_1798610485690.jpg';
import serviceCateringImg from '../assets/images/service_catering_1798610486826.jpg';
import serviceInvitationsImg from '../assets/images/service_invitations_1798610486723.jpg';
import serviceTransportImg from '../assets/images/service_transport_1798610487286.jpg';

export const PLAY_STORE_URL =
  'https://play.google.com/store/apps/details?id=in.alayamweddings.app';

export const HERO_IMAGE = heroWeddingImg;

export interface WeddingServiceItem {
  id: string;
  title: string;
  description: string;
  image: string;
  category: string;
}

export const WEDDING_SERVICES: WeddingServiceItem[] = [
  {
    id: 'venues',
    title: 'Venues',
    description:
      'Discover heritage palaces, stone courtyards, and Vedic mantapas curated across Bengaluru with clear pricing and capacity.',
    image: royalPalaceImg,
    category: 'Venues'
  },
  {
    id: 'assisted-visits',
    title: 'Assisted Venue Visits',
    description:
      'Schedule private guided walkthroughs with an Alayam curator so your family evaluates acoustics, rooms, and rituals effortlessly.',
    image: avanaCourtyardImg,
    category: 'Venues'
  },
  {
    id: 'venue-booking',
    title: 'Venue Booking',
    description:
      'Lock auspicious muhurtham dates at pre-negotiated partner rates with transparent contracts and zero hidden commissions.',
    image: glasshouseImg,
    category: 'Venues'
  },
  {
    id: 'decoration',
    title: 'Decoration',
    description:
      'Preview floral mandaps, brass lighting, and custom silk themes directly on real venues with AI before confirming.',
    image: aiDecorTempleImg,
    category: 'Design'
  },
  {
    id: 'photography',
    title: 'Photography',
    description:
      'Timeless candid portraits and traditional ceremony coverage led by editorial photographers aligned with your run-sheet.',
    image: servicePhotographyImg,
    category: 'Media'
  },
  {
    id: 'cinematography',
    title: 'Cinematography',
    description:
      'Warm, cinematic 4K wedding films capturing every blessing, sangeet laugh, and golden-hour ritual in archival quality.',
    image: serviceCinematographyImg,
    category: 'Media'
  },
  {
    id: 'catering',
    title: 'Catering',
    description:
      'Authentic South Indian Kalyana Sadhya on banana leaf alongside curated multi-cuisine reception feasts priced per guest.',
    image: serviceCateringImg,
    category: 'Hospitality'
  },
  {
    id: 'invitations',
    title: 'Invitations',
    description:
      'Create elegant digital wedding invitations and event schedules to share instantly with family and friends from the app.',
    image: serviceInvitationsImg,
    category: 'Guests'
  },
  {
    id: 'guest-management',
    title: 'Guest Management',
    description:
      'Organize family lists, room allotments, meal preferences, and function invites cleanly without messy spreadsheets.',
    image: vedicMantapaImg,
    category: 'Guests'
  },
  {
    id: 'rsvp',
    title: 'RSVP Tracking',
    description:
      'Receive real-time attendance confirmations by function so catering counts and seating stay accurate to the final day.',
    image: aiDecorPlumImg,
    category: 'Guests'
  },
  {
    id: 'guest-transportation',
    title: 'Guest Transportation',
    description:
      'Coordinate bridal cars, airport pickups, and punctual shuttle fleets for out-of-town guests and elders seamlessly.',
    image: serviceTransportImg,
    category: 'Hospitality'
  }
];

export interface WeddingJourneyStep {
  number: string;
  id: string;
  title: string;
  shortDesc: string;
}

export const WEDDING_JOURNEY_STEPS: WeddingJourneyStep[] = [
  { number: '01', id: 'discover', title: 'Discover Venue', shortDesc: 'Browse curated venues' },
  { number: '02', id: 'shortlist', title: 'Shortlist', shortDesc: 'Compare dates & rates' },
  { number: '03', id: 'site-visit', title: 'Site Visit', shortDesc: 'Guided family tour' },
  { number: '04', id: 'booking', title: 'Venue Booking', shortDesc: 'Lock preferred tariffs' },
  { number: '05', id: 'decoration', title: 'Decoration', shortDesc: 'AI decor on real spaces' },
  { number: '06', id: 'photo-catering', title: 'Photography & Catering', shortDesc: 'Lock creative & feast' },
  { number: '07', id: 'invitations', title: 'Invitations', shortDesc: 'Send digital suites' },
  { number: '08', id: 'guest-mgmt', title: 'Guest Management', shortDesc: 'Rooms & event lists' },
  { number: '09', id: 'rsvp', title: 'RSVP', shortDesc: 'Track confirmations' },
  { number: '10', id: 'celebration', title: 'Wedding Celebration', shortDesc: 'Seamless ground flow' }
];

export interface AiDecorTheme {
  id: string;
  name: string;
  palette: string;
  cost: string;
  image: string;
}

export const AI_DECOR_THEMES: AiDecorTheme[] = [
  {
    id: 'temple-marigold',
    name: 'Temple Malli & Marigold',
    palette: 'Marigold · Ivory Jasmine · Brass',
    cost: '₹3,40,000',
    image: aiDecorTempleImg
  },
  {
    id: 'ivory-botanical',
    name: 'Ivory Botanical',
    palette: 'Warm Ivory · Sage · Gold Bells',
    cost: '₹4,20,000',
    image: aiDecorIvoryImg
  },
  {
    id: 'royal-plum',
    name: 'Royal Plum Silk',
    palette: 'Deep Maroon · Champagne · Candlelight',
    cost: '₹5,10,000',
    image: aiDecorPlumImg
  }
];

export interface AppShowcaseScreen {
  id: string;
  label: string;
  title: string;
  description: string;
  image: string;
  highlights: string[];
}

export const APP_SHOWCASE_SCREENS: AppShowcaseScreen[] = [
  {
    id: 'home-dashboard',
    label: 'Home Dashboard',
    title: 'Your entire wedding at one calm glance',
    description:
      'Countdown to muhurtham, shortlisted venues, upcoming site visits, and pending RSVPs organized elegantly on the home screen.',
    image: heroWeddingImg,
    highlights: ['Event countdown & milestone list', 'Quick shortcuts to every service', 'Single Relationship Manager access']
  },
  {
    id: 'venue-discovery',
    label: 'Venue Discovery',
    title: 'Curated Bengaluru venues filtered effortlessly',
    description:
      'Filter audited heritage palaces, courtyards, and mantapas by guest capacity, neighbourhood, wedding style, and date availability.',
    image: royalPalaceImg,
    highlights: ['85+ audited Bengaluru spaces', 'Transparent starting tariffs', 'Instant shortlist saving']
  },
  {
    id: 'venue-details',
    label: 'Venue Details',
    title: 'Every floor detail, room count, and tariff upfront',
    description:
      'Review real venue photography, guest capacities, parking, bridal suites, and ritual compliance before you even step outside.',
    image: avanaCourtyardImg,
    highlights: ['Verified capacity & suite inventory', 'Mandap & homam guidelines', 'Side-by-side comparison notes']
  },
  {
    id: 'site-visit',
    label: 'Site Visit Scheduling',
    title: 'Book assisted venue visits with one tap',
    description:
      'Pick a preferred time slot directly inside the app and meet an Alayam curator on site for an unhurried family walkthrough.',
    image: glasshouseImg,
    highlights: ['Flexible family tour slots', 'Curator-guided walkthroughs', 'Visit reminders & directions']
  },
  {
    id: 'venue-booking',
    label: 'Venue Booking',
    title: 'Lock dates with clear itemised contracts',
    description:
      'Confirm your wedding venue at pre-negotiated partner rates with every inclusion and milestone clearly documented in the app.',
    image: vedicMantapaImg,
    highlights: ['Pre-negotiated venue savings', 'Clear milestone schedules', 'Zero hidden broker fees']
  },
  {
    id: 'decoration',
    label: 'Decoration',
    title: 'Visualize custom AI decor on real venues',
    description:
      'Switch between traditional marigold, botanical ivory, or royal maroon silk themes directly on venue photography so families agree easily.',
    image: aiDecorTempleImg,
    highlights: ['Real-venue AI decor previews', 'Itemised floral & lighting costs', 'Shareable previews for family']
  },
  {
    id: 'photography',
    label: 'Photography',
    title: 'Book editorial photographers & filmmakers',
    description:
      'Select curated photography and 4K cinematography packages matched to your ceremonies, lighting style, and delivery timeline.',
    image: servicePhotographyImg,
    highlights: ['Candid & ritual coverage teams', 'Pre-wedding & sangeet reels', 'Aligned to ceremony timeline']
  },
  {
    id: 'invitations',
    label: 'Invitations',
    title: 'Design & share graceful digital invitations',
    description:
      'Send tailored event cards with venue directions, dress notes, and function timings directly to every family group from your phone.',
    image: serviceInvitationsImg,
    highlights: ['Multi-function digital cards', 'Embedded map & schedule details', 'One-tap WhatsApp sharing']
  },
  {
    id: 'guest-management',
    label: 'Guest Management',
    title: 'Organize family lists, rooms, and transport',
    description:
      'Keep bride and groom guest lists tidy with room allocations, airport pickup notes, and event-level access in one place.',
    image: serviceTransportImg,
    highlights: ['Function-wise guest grouping', 'Room & shuttle assignment notes', 'Family coordinator visibility']
  },
  {
    id: 'rsvp-tracking',
    label: 'RSVP Tracking',
    title: 'See live confirmations for every ceremony',
    description:
      'Track who is attending Muhurtham, Reception, or Sangeet in real time so your catering and seating numbers stay exact.',
    image: serviceCateringImg,
    highlights: ['Attendance counts by function', 'Pending guest follow-ups', 'Live meal headcount clarity']
  },
  {
    id: 'planning-dashboard',
    label: 'Planning Dashboard',
    title: 'Every booking, budget line, and timeline united',
    description:
      'Monitor your venue, vendors, payments, and day-of ceremony run-sheet calmly inside one dedicated wedding planning dashboard.',
    image: aiDecorPlumImg,
    highlights: ['Unified itemised budget view', 'Vendor contract archive', 'Run-sheet synced with your RM']
  }
];

export interface CoupleStory {
  quote: string;
  couple: string;
  venue: string;
  area: string;
  guests: string;
  date: string;
  image: string;
}

export const COUPLE_STORIES: CoupleStory[] = [
  {
    quote:
      'We shortlisted four Bengaluru venues on the Alayam Weddings app over a single Sunday, previewed marigold decor on Avana Courtyard with our parents, and locked the date with zero broker calls. On the wedding morning, everything moved with total calm.',
    couple: 'Pooja & Harish Raman',
    venue: 'Avana Heritage Courtyard',
    area: 'Kanakapura Road, Bengaluru',
    guests: '320 Guests',
    date: 'February 2026',
    image: avanaCourtyardImg
  },
  {
    quote:
      'Having venues, catering, photography, digital invitations, and RSVP tracking in one single app saved our families months of WhatsApp chaos. Our grandparents praised the banana leaf Sadhya and the entire execution felt deeply personal.',
    couple: 'Aishwarya & Karthik Menon',
    venue: 'The Royal Pavilion',
    area: 'Palace Grounds, Bengaluru',
    guests: '500 Guests',
    date: 'January 2026',
    image: serviceCateringImg
  },
  {
    quote:
      'Planning from London felt overwhelming until we downloaded the Alayam Weddings app. Guided visits, transparent pricing, guest transport notes, and RSVP counts stayed updated in one place so we arrived in Bengaluru simply ready to celebrate.',
    couple: 'Meera & Siddharth Swamy',
    venue: 'The Glasshouse Conservatory',
    area: 'Hebbal, Bengaluru',
    guests: '250 Guests',
    date: 'December 2025',
    image: servicePhotographyImg
  }
];

export const ABOUT_HIGHLIGHTS = [
  {
    value: '85+',
    label: 'Audited Bengaluru Venues'
  },
  {
    value: '11',
    label: 'Integrated Wedding Services'
  },
  {
    value: '1 App',
    label: 'From Shortlist to RSVP'
  },
  {
    value: '1 RM',
    label: 'Dedicated Relationship Manager'
  }
];
