export const NAV_LINKS = [
  { id: 'hero', label: 'Discover' },
  { id: 'suite', label: 'How It Works' },
  { id: 'gallery', label: 'Date Vibes' },
  { id: 'community', label: 'Love Stories' },
];

export const HERO_MEDIA = {
  main: '/art/hs-hero.jpg',
  leftFloat: '/art/couple-waves-sunset.jpg',
  rightFloat: '/art/couple-ridge-sunset.jpg',
};

export const SUITE_STAGES = [
  {
    id: 'rhythm',
    eyebrow: '01 / COMPATIBILITY PULSE',
    calendarDate: 'DAY 01 · FIRST SPARK',
    title: 'Vibe-First Matching',
    subtitle: 'Beyond surface swipes — built around real Malayali warmth.',
    description:
      'HeartSync pairs your communication pace, weekend plans, and shared tastes — from monsoon drives to late-night Malayalam cinema — so every match feels effortless.',
    prompt:
      '96% HeartSync Match · Both love Fort Kochi art walks, filter coffee & rainy evening drives',
    model: 'Sync Pulse · 96%',
    preset: 'Slow Burn',
    resolution: 'Kochi · 3.4 km',
    renderTime: 'Verified',
    accent: '#6bb1ad',
    image: '/art/hs-biennale.jpg',
    fallbackGradient:
      'linear-gradient(135deg, #6bb1ad 0%, #edecdb 55%, #e5a9a9 100%)',
  },
  {
    id: 'voice',
    eyebrow: '02 / VOICE & PROMPTS',
    calendarDate: 'DAY 02 · VOICE NOTE',
    title: 'Warm Icebreakers',
    subtitle: 'Skip the awkward small talk with guided audio sparks.',
    description:
      'Share 20-second voice notes, your favorite Kochi coffee order, and playful prompts that turn a match into genuine conversation.',
    prompt:
      'Voice Note · "Tell me your go-to rainy evening coffee spot and I’ll plan Saturday"',
    model: 'Voice Spark',
    preset: 'Audio Intro',
    resolution: '22 sec clip',
    renderTime: 'Live Reply',
    accent: '#e6748e',
    image: '/art/couple-coffee-close.jpg',
    fallbackGradient:
      'linear-gradient(135deg, #a7bcbd 0%, #edecdb 50%, #e6748e 100%)',
  },
  {
    id: 'date-ideas',
    eyebrow: '03 / CURATED MEETUPS',
    calendarDate: 'DAY 05 · FIRST DATE',
    title: 'Effortless First Dates',
    subtitle: 'Turn a great chat into a real memory in one tap.',
    description:
      'Pick a shared mood — golden-hour sunset talks, Panampilly Nagar courtyard coffee, or a breezy waterfront evening.',
    prompt:
      'Date Plan Locked · Golden-hour sunset meetup & evening walk · Saturday 5:30 PM',
    model: 'Date Sync',
    preset: 'Golden Hour',
    resolution: 'Kochi · Kerala',
    renderTime: 'Confirmed',
    accent: '#e5a9a9',
    image: '/art/couple-pink-tree.jpg',
    fallbackGradient:
      'linear-gradient(135deg, #e5a9a9 0%, #edecdb 55%, #6bb1ad 100%)',
  },
  {
    id: 'safety',
    eyebrow: '04 / TRUSTED CIRCLE',
    calendarDate: 'ALWAYS · TRUSTED CIRCLE',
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
    image: '/art/couple-warm-embrace.jpg',
    fallbackGradient:
      'linear-gradient(135deg, #6bb1ad 0%, #a7bcbd 45%, #e6748e 100%)',
  },
];

export const BENTO_COLUMNS = [
  {
    speed: -22,
    items: [
      {
        title: 'Sunset Shore Walks',
        tag: 'Coastal Chemistry',
        model: '98% Sync',
        image: '/art/couple-mirror-shore.jpg',
        aspect: 'aspect-tall',
        prompt: 'Unhurried footsteps along mirror-calm waters as the sky turns gold',
      },
      {
        title: 'Courtyard Coffee Dates',
        tag: 'Coffee Lovers',
        model: '96% Sync',
        image: '/art/hs-coffee.jpg',
        aspect: 'aspect-square',
        prompt: 'Sunlit Panampilly cafe tables and two hours that feel like ten minutes',
      },
    ],
  },
  {
    speed: 26,
    items: [
      {
        title: 'Waterfront Evenings',
        tag: 'Twilight Talks',
        model: '97% Sync',
        image: '/art/couple-marine-twilight.jpg',
        aspect: 'aspect-square',
        prompt: 'Breezy Marine Drive dusk views and conversations that linger past sunset',
      },
      {
        title: 'Backwater Boat Rides',
        tag: 'Slow Evenings',
        model: '99% Sync',
        image: '/art/hs-rooftop.jpg',
        aspect: 'aspect-tall',
        prompt: 'Lantern light, calm Alleppey waters, and cotton-candy twilight skies',
      },
    ],
  },
  {
    speed: -18,
    items: [
      {
        title: 'Cliffside Golden Hour',
        tag: 'Weekend Escapes',
        model: '97% Sync',
        image: '/art/couple-hilltop-kiss.jpg',
        aspect: 'aspect-tall',
        prompt: 'Spontaneous drives to breezy viewpoints overlooking the horizon',
      },
      {
        title: 'Sunrise Hilltop Dates',
        tag: 'Early Risers',
        model: '95% Sync',
        image: '/art/couple-dawn-rocks.jpg',
        aspect: 'aspect-square',
        prompt: 'Quiet morning air, warm chaya, and watching first light together',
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
    title: 'Devika & Pranav',
    creator: 'Sunset park bench talk · Engaged',
    model: '99% Sync',
    image: '/art/couple-bench-sunset.jpg',
  },
  {
    title: 'Ananya & Karthik',
    creator: 'Starlit beach walk · 1 year',
    model: '96% Sync',
    image: '/art/couple-starlight-beach.jpg',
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
    title: 'Parvathy & Vivek',
    creator: 'Matched in Thrissur · 1.5 years',
    model: '97% Sync',
    image: '/art/couple-kerala-garden.jpg',
  },
  {
    title: 'Diya & Sidharth',
    creator: 'Twilight viewpoint date · 11 months',
    model: '96% Sync',
    image: '/art/couple-city-dusk.jpg',
  },
];
