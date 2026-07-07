/**
 * Retreats data
 * Each entry maps to a generated page at /retreats/[slug]
 * Add a new retreat by appending to the array; Astro's getStaticPaths
 * will pick it up at build time.
 */

// Photos kept in public/ulamas; referenced as absolute URLs.
// Centralised here so retreats can reuse the same shots without copy-pasting paths.
const PHOTO = {
  ecoRetreat: '/ulamas/ZjHaf0MTzAJOCdga_ulaman-eco-retreat.avif',
  spa: '/ulamas/ZjNFm0MTzAJOCfDW_best-spa-bali.avif',
  resortWide: '/ulamas/ZjNQMkMTzAJOCfIQ_best-resort-ulaman.avif',
  hotel: '/ulamas/ZjeookMTzAJOCiqx_hotel-indonesia.avif',
  resort: '/ulamas/ZjeopEMTzAJOCiqz_resorts-bali.avif',
  lakeVilla: '/ulamas/Zlbe8aWtHYXtT4Qk_lakevillabali.avif',
  ulaman: '/ulamas/ZotMNx5LeNNTw4r1_ulaman.avif',
  skyVilla: '/ulamas/Zpct2h5LeNNTxOAy_skyvilla.avif',
  honeymoon: '/ulamas/aaE6k8FoBIGEg502_honeymoon-package-bali.avif',
} as const;

const RETURN_PHOTO = {
  main: '/return/akasha-main.jpeg',
  room: '/return/akasha-room.jpeg',
  sanctuary: '/return/akasha-sanctuary.jpeg',
  detail: '/return/akasha-detail.jpeg',
} as const;

export type RetreatCategory = 'Immersive Retreat' | 'Exclusive Immersion' | 'Private Offering';

export interface Pillar {
  label: string;
  description: string;
}

export interface ScheduleDay {
  day: string;
  title: string;
  description: string;
}

export interface Testimonial {
  quote: string;
  attribution: string;
  context?: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface RetreatImage {
  label: string;
  src?: string;
  alt?: string;
  aspectRatio?: string;
}

export interface Retreat {
  slug: string;
  category: RetreatCategory;
  title: string;
  subtitle: string;
  shortDescription: string;
  description: string;

  duration: string;
  location: string;
  groupSize: string;
  nextSession: string;

  price: {
    from: string;
    unit?: string;
    note?: string;
  };

  overview: string[];
  pillars: Pillar[];
  schedule: ScheduleDay[];

  includes: string[];
  notIncluded: string[];

  whoFor: string[];
  whoNotFor: string[];

  testimonials?: Testimonial[];
  faqs?: FaqItem[];
  images?: RetreatImage[];

  ctaLabel?: string;
  ctaHref?: string;
}

export const retreats: Retreat[] = [
  // ─────────────────────────────────────────────────────────
  {
    slug: 'empire-within-bali',
    category: 'Immersive Retreat',
    title: 'The Empire Within',
    subtitle: 'A Seven-day, high-end Immersive Sanctuary for Emotional and Somatic Mastery.',
    shortDescription:
      'An invitation-only reset for leaders and creators who hold the great worlds in their hands but have no place to set it down.',
    description:
      'A restoration chamber of silence and somatic depth where you can finally stop holding up the sky and remember who you are when no one is watching.',

    duration: '7 days, 6 nights',
    location: 'Secluded sanctuary, Bali',
    groupSize: 'Invitation-only',
    nextSession: 'By invitation',

    price: {
      from: 'By invitation',
    },

    overview: [
      'The Empire Within is a Seven-day, high-end Immersive Sanctuary for Emotional and Somatic Mastery.',
      'This is an invitation-only reset for leaders and creators who hold the great worlds in their hands but have no place to set it down.',
      'A restoration chamber of silence and somatic depth where you can finally stop holding up the sky and remember who you are when no one is watching.',
      'Somatic rewiring, breath technologies, wealth frequency realignment and a raw space to rebuild the internal code that sustains the external power.',
      'The silent restoration for the human behind the power, in the most secluded sanctuary in Bali.',
      'When the mind rests, the empire rises.',
    ],

    pillars: [
      { label: 'Somatic rewiring', description: '' },
      { label: 'Breath technologies', description: '' },
      { label: 'Wealth frequency realignment', description: '' },
      { label: 'A raw space to rebuild the internal code that sustains the external power', description: '' },
    ],

    schedule: [
      { day: 'Daily Practice', title: 'Morning Breath & Somatic Flow', description: 'Daily Morning Breath & Somatic Flow Sessions to reset circadian rhythm & regulate nervous system.' },
      { day: 'Deep Dialogue', title: 'Patterns, Identity, Power', description: 'Deep Dialogue Modules: patterns, identity, power, emotional mastery.' },
      { day: 'Water Presence', title: 'WPA Meditations', description: 'WPA (Water Presence Awareness) meditations.' },
      { day: 'Consciousness', title: 'Tantra-based Techniques', description: 'Tantra-based Consciousness Techniques for dissolving mental noise.' },
      { day: 'Integration', title: 'Mystic Silence & Ceremony', description: 'Mystic Silence & Integration Ceremonies.' },
    ],

    includes: [
      'Daily Morning Breath & Somatic Flow Sessions.',
      'Deep Dialogue Modules for patterns, identity, power, and emotional mastery.',
      'WPA meditations, Tantra-based Consciousness Techniques, and Mystic Silence & Integration Ceremonies.',
    ],

    notIncluded: [],

    whoFor: [
      'Leaders and creators who hold great worlds in their hands.',
      'Those who need a place to set it down without performance.',
      'Those ready for emotional and somatic mastery in a secluded Bali sanctuary.',
      'Anyone who can give seven days to silence, somatic depth, and integration.',
    ],
    whoNotFor: [],

    images: [
      { label: 'Sanctuary', src: PHOTO.ecoRetreat, alt: 'Secluded sanctuary in Bali', aspectRatio: '4 / 5' },
      { label: 'Silence', src: PHOTO.ulaman, alt: 'Sanctuary space in Bali', aspectRatio: '4 / 5' },
      { label: 'Bali', src: PHOTO.lakeVilla, alt: 'Secluded Bali sanctuary', aspectRatio: '4 / 5' },
      { label: 'Restoration', src: PHOTO.spa, alt: 'Restoration space', aspectRatio: '1 / 1' },
      { label: 'Somatic Depth', src: PHOTO.skyVilla, alt: 'Somatic depth space', aspectRatio: '1 / 1' },
      { label: 'Integration', src: PHOTO.hotel, alt: 'Integration space', aspectRatio: '4 / 5' },
    ],
  },
  // ─────────────────────────────────────────────────────────
  {
    slug: 'the-return',
    category: 'Exclusive Immersion',
    title: 'The Return',
    subtitle: 'Seven Days to Come Home to Yourself™',
    shortDescription:
      'A seven-day intimate immersion in Bali for only four women, curated for depth, presence, and real rest in a quietly luxurious, feminine sanctuary away from the crowd.',
    description:
      'There comes a moment when a woman no longer seeks more. She seeks what is true. Not another role, not another achievement, not another version of herself. Simply herself.',

    duration: '7 days',
    location: 'Bali',
    groupSize: 'Only four women',
    nextSession: 'By invitation',

    price: {
      from: 'By invitation',
    },

    overview: [
      'There comes a moment when a woman no longer seeks more. She seeks what is true. Not another role, not another achievement, not another version of herself. Simply herself.',
      'Beneath the woman the world knows, there is you. Whether you arrive as a mother, a daughter, a partner, a leader, an entrepreneur, a creator, or still discovering who you are, none of these identities truly matters here. For seven days, titles and expectations stay outside.',
      'The Return welcomes only four women: for presence and depth. Here is space to be known, space to be quiet, space to laugh, to cry, to rest, to receive, to simply be. There is nothing to prove, nothing required, nothing to perform, nothing to become. Everything is offered.',
      'Our days unfold gently, with silence, movement, nature, intimacy, softness, honesty, wild feminine, deep rest and beauty in every detail.',
      'The Return is not another retreat and it is not for everyone. This invitation is for the woman who already knows. We simply created a place for her to arrive.',
    ],

    pillars: [
      {
        label: 'Thempire Within™ Process',
        description:
          'An integrative journey weaving ancient Eastern wisdom, somatic release, trauma sensitive modalities, meditative therapies, and subtle energy work.',
      },
      {
        label: 'Guided inner reset',
        description:
          'Energy clearing rituals, somatic release, Yoga, breathwork, healing touch, and time in nature that gently allow your nervous system to reset.',
      },
      {
        label: 'Optional expanded inner states',
        description:
          'A quiet, individually assessed path through selected practices and plant based ritual work, always approached with reverence, preparation, and guided integration.',
      },
      {
        label: 'Integration support',
        description:
          'One dedicated 1:1 counselling session, holistic nutrition guidance, and a gentle integration protocol for before, during, and after the retreat.',
      },
    ],

    schedule: [
      {
        day: 'Journey One',
        title: 'Soft Landing: The Art of Arriving',
        description:
          'A gentle entry into the retreat and into yourself. Through grounding practices, restorative movement, breath, and healing touch, your system begins to soften.',
      },
      {
        day: 'Journey Two',
        title: 'Unmasking: Meeting the Woman Beneath It All',
        description:
          'Guided contemplative sessions and deep somatic processes explore the stories and roles that have shaped your life, allowing the woman beneath them to emerge.',
      },
      {
        day: 'Journey Three',
        title: 'Exploring the Depth: Entering Expanded Inner States',
        description:
          'Breathwork, meditative journeys, energy based practices, and optional purification ceremonies create space to inhabit more of yourself with clarity and acceptance.',
      },
      {
        day: 'Journey Four',
        title: 'Creating an Embodied Homecoming',
        description:
          'You discover simple rituals and practices to carry home, clarifying what being at home in yourself looks and feels like in ordinary life.',
      },
      {
        day: 'Journey Five',
        title: 'Honouring Your Journey and Your Future',
        description:
          'A closing arc of reflection, gratitude, integration guidance, and gentle commitments written from love, so you return with something real to lean into.',
      },
    ],

    includes: [
      'Seven days in an exclusive, quietly luxurious and intimate sanctuary curated for stillness, beauty, and feminine presence.',
      'Thempire Within™ Process as the backbone of the immersion.',
      'Guided energy reset practices, Somatic Release Yoga, breathwork, chakra oriented healing practices, and meditative therapies.',
      'Sacred ceremonies for purification, with optional expanded inner state exploration for women who feel genuinely called.',
      'One dedicated 1:1 counselling session, holistic nutrition guidance, and a gentle integration protocol.',
      'Transfers to and from the retreat location.',
    ],

    notIncluded: [
      'Flights to Bali.',
      'Special dietary needs and individual ceremonial considerations are discussed in advance.',
    ],

    whoFor: [
      'The woman whose life looks fine or successful from the outside, yet something inside is quietly tired or trapped in a never ending search for something more.',
      'The woman carrying many roles and responsibilities who longs for a place where none of them are required.',
      'The woman who craves deep rest for her heart, her nervous system, and her story.',
      'The woman who knows how to hold others and keep going, yet is asking where and when she gets to stop, soften, and breathe.',
      'The woman drawn to safely explore inner states in depth, whether through subtle practices or more expanded explorations.',
    ],
    whoNotFor: [
      'This retreat is not about fixing you or turning you into someone different.',
      'It is not an experience to escape yourself.',
    ],

    images: [
      { label: 'The Return', src: RETURN_PHOTO.main, alt: 'Akasha NewEarth Haven Villa in Bali', aspectRatio: '4 / 5' },
      { label: 'Sanctuary', src: RETURN_PHOTO.room, alt: 'Quiet sanctuary room in Bali', aspectRatio: '4 / 5' },
      { label: 'Stillness', src: RETURN_PHOTO.sanctuary, alt: 'Bali sanctuary setting', aspectRatio: '4 / 3' },
      { label: 'Beauty', src: RETURN_PHOTO.detail, alt: 'Quietly luxurious sanctuary detail', aspectRatio: '4 / 3' },
    ],
  },
];

export function getRetreatBySlug(slug: string): Retreat | undefined {
  return retreats.find((r) => r.slug === slug);
}

export function getRetreatSlugs(): string[] {
  return retreats.map((r) => r.slug);
}
