export const NAV_LINKS = [
  { id: 'hero', label: 'Discover' },
  { id: 'suite', label: 'How It Works' },
  { id: 'gallery', label: 'Date Vibes' },
  { id: 'community', label: 'Love Stories' },
];

export const SUITE_STAGES = [
  {
    id: 'rhythm',
    eyebrow: '01 / COMPATIBILITY PULSE',
    title: 'Vibe-First Matching',
    subtitle: 'Beyond surface swipes — built around real Malayali warmth.',
    description:
      'HeartSync pairs your communication pace, weekend plans, and shared tastes — from monsoon drives to late-night Malayalam cinema — so every match feels effortless.',
    prompt:
      '96% HeartSync Match · Both love Fort Kochi sunset walks, filter coffee & rainy evening drives',
    model: 'Sync Pulse · 96%',
    preset: 'Slow Burn',
    resolution: 'Kochi · 3.4 km',
    renderTime: 'Verified',
    accent: '#6bb1ad',
    image: '/art/hs-hero.jpg',
    fallbackGradient:
      'linear-gradient(135deg, #6bb1ad 0%, #edecdb 55%, #e5a9a9 100%)',
  },
  {
    id: 'voice',
    eyebrow: '02 / VOICE & PROMPTS',
    title: 'Warm Icebreakers',
    subtitle: 'Skip the awkward small talk with guided audio sparks.',
    description:
      'Share 20-second voice notes, your favorite Kochi cafe order, and playful prompts that turn a quick match into a genuine conversation.',
    prompt:
      'Voice Note · "Best sulaimani spot in Fort Kochi — tell me yours and I’ll plan Saturday evening"',
    model: 'Voice Spark',
    preset: 'Audio Intro',
    resolution: '22 sec clip',
    renderTime: 'Live Reply',
    accent: '#e6748e',
    image: '/art/hs-coffee.jpg',
    fallbackGradient:
      'linear-gradient(135deg, #a7bcbd 0%, #edecdb 50%, #e6748e 100%)',
  },
  {
    id: 'date-ideas',
    eyebrow: '03 / CURATED MEETUPS',
    title: 'Effortless First Dates',
    subtitle: 'Turn a great chat into a real Kerala memory in one tap.',
    description:
      'Pick a shared mood — golden-hour walk by the Chinese fishing nets, Panampilly Nagar courtyard coffee, or a breezy Marine Drive evening.',
    prompt:
      'Date Plan Locked · Courtyard coffee at Fort Kochi & waterfront walk · Saturday 5:30 PM',
    model: 'Date Sync',
    preset: 'Golden Hour',
    resolution: 'Fort Kochi',
    renderTime: 'Confirmed',
    accent: '#e5a9a9',
    image: '/art/hs-boardwalk.jpg',
    fallbackGradient:
      'linear-gradient(135deg, #e5a9a9 0%, #edecdb 55%, #6bb1ad 100%)',
  },
  {
    id: 'safety',
    eyebrow: '04 / TRUSTED CIRCLE',
    title: 'Verified & Safe',
    subtitle: 'Real people, real intentions, zero ghosting fatigue.',
    description:
      'Selfie-verified profiles, respectful conversation pacing, and live check-in sharing with a trusted friend keep every meetup comfortable and safe.',
    prompt:
      'Trust Check-In Active · Selfie verified · Mutual intentions: Meaningful Relationship',
    model: 'Safe Date',
    preset: 'ID Verified',
    resolution: '100% Real',
    renderTime: '24/7 Care',
    accent: '#6bb1ad',
    image: '/art/hs-rooftop.jpg',
    fallbackGradient:
      'linear-gradient(135deg, #6bb1ad 0%, #a7bcbd 45%, #e6748e 100%)',
  },
];

export const BENTO_COLUMNS = [
  {
    speed: -36,
    items: [
      {
        title: 'Fort Kochi Sunsets',
        tag: 'Kochi Classics',
        model: '98% Sync',
        image: '/art/hs-hero.jpg',
        aspect: 'aspect-tall',
        prompt: 'Sea breeze by the Chinese fishing nets and golden dusk skies',
      },
      {
        title: 'Panampilly Cafe Dates',
        tag: 'Coffee Lovers',
        model: '95% Sync',
        image: '/art/hs-coffee.jpg',
        aspect: 'aspect-square',
        prompt: 'Sunlit courtyard tables, iced coffee, and two hours flying by',
      },
    ],
  },
  {
    speed: 44,
    items: [
      {
        title: 'Princess Street Strolls',
        tag: 'Heritage Vibes',
        model: '96% Sync',
        image: '/art/hs-boardwalk.jpg',
        aspect: 'aspect-square',
        prompt: 'Pastel heritage lanes, bougainvillea shade, and candid laughs',
      },
      {
        title: 'Alleppey Backwaters',
        tag: 'Slow Evenings',
        model: '99% Sync',
        image: '/art/hs-rooftop.jpg',
        aspect: 'aspect-tall',
        prompt: 'Quiet palm-lined waters glowing under cotton-candy twilight',
      },
    ],
  },
  {
    speed: -28,
    items: [
      {
        title: 'Varkala Cliff Sunsets',
        tag: 'Coastal Escapes',
        model: '97% Sync',
        image: '/art/hs-varkala.jpg',
        aspect: 'aspect-tall',
        prompt: 'Red cliff views, ocean breeze, and golden-hour conversations',
      },
      {
        title: 'Munnar Misty Mornings',
        tag: 'Hill Drives',
        model: '94% Sync',
        image: '/art/hs-munnar.jpg',
        aspect: 'aspect-square',
        prompt: 'Steaming tea cups above misty green hills at sunrise',
      },
    ],
  },
];

export const MARQUEE_ROW_TOP = [
  {
    title: 'Aiswarya & Nikhil',
    creator: 'Varkala cliff sunset · 2 years',
    model: '98% Sync',
    image: '/art/hs-varkala.jpg',
  },
  {
    title: 'Ananya & Karthik',
    creator: 'Panampilly Nagar cafe · 1 year',
    model: '96% Sync',
    image: '/art/hs-coffee.jpg',
  },
  {
    title: 'Sneha & Rahul',
    creator: 'Kochi Biennale stroll · 11 months',
    model: '97% Sync',
    image: '/art/hs-biennale.jpg',
  },
  {
    title: 'Neha & Rohith',
    creator: 'Alleppey twilight boat · 10 months',
    model: '95% Sync',
    image: '/art/hs-rooftop.jpg',
  },
];

export const MARQUEE_ROW_BOTTOM = [
  {
    title: 'Gopika & Amal',
    creator: 'Munnar misty morning · Engaged',
    model: '99% Sync',
    image: '/art/hs-munnar.jpg',
  },
  {
    title: 'Devika & Pranav',
    creator: 'Princess Street walk · Engaged',
    model: '98% Sync',
    image: '/art/hs-boardwalk.jpg',
  },
  {
    title: 'Meera & Arjun',
    creator: 'Fort Kochi sunset · 14 months',
    model: '97% Sync',
    image: '/art/hs-hero.jpg',
  },
];
