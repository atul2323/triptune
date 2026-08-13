import { JourneyCategory } from '../types';

export const JOURNEY_CATEGORIES: JourneyCategory[] = [
  {
    id: 'bus-ride',
    name: 'Bus Ride',
    icon: '🚌',
    lucideIconName: 'Bus',
    tagline: 'Window seats & nostalgic miles',
    description: 'Songs for long bus journeys and window-seat moments.',
    heroImage: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=1200&auto=format&fit=crop',
    accentGradient: 'from-amber-500 to-orange-600',
    moods: ['90s Classics', 'Old Bollywood', 'Nostalgic', 'Relaxing', 'Sing Along', 'Long Journey']
  },
  {
    id: 'car-drive',
    name: 'Car Drive',
    icon: '🚗',
    lucideIconName: 'Car',
    tagline: 'Turn up the volume and hit the open road',
    description: 'Turn up the volume and enjoy the road.',
    heroImage: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=1200&auto=format&fit=crop',
    accentGradient: 'from-emerald-500 to-teal-600',
    moods: ['Bollywood Hits', 'Punjabi', 'English Pop', 'High Energy', 'Night Drive', 'Party']
  },
  {
    id: 'travel',
    name: 'Travel',
    icon: '🏔️',
    lucideIconName: 'Mountain',
    tagline: 'Soundtracks for mountain peaks & scenic valleys',
    description: 'The perfect soundtrack for your next adventure.',
    heroImage: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?q=80&w=1200&auto=format&fit=crop',
    accentGradient: 'from-sky-500 to-indigo-600',
    moods: ['Road Trip', 'Indie', 'Chill', 'Adventure', 'Scenic', 'Feel Good']
  },
  {
    id: 'family-trip',
    name: 'Family Trip',
    icon: '👨‍👩‍👧‍👦',
    lucideIconName: 'Users',
    tagline: 'Timeless tunes that bring all generations together',
    description: 'Music everyone can enjoy.',
    heroImage: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?q=80&w=1200&auto=format&fit=crop',
    accentGradient: 'from-pink-500 to-rose-600',
    moods: ['Family Friendly', 'Bollywood Classics', 'Feel Good', 'Old Songs', 'Sing Along']
  },
  {
    id: 'night-drive',
    name: 'Night Drive',
    icon: '🌙',
    lucideIconName: 'Moon',
    tagline: 'Atmospheric rhythms for quiet midnight highways',
    description: 'Relaxing sounds for late-night roads.',
    heroImage: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=1200&auto=format&fit=crop',
    accentGradient: 'from-purple-600 to-indigo-800',
    moods: ['Lo-Fi & Synth', 'Chill Vibe', 'Deep Bass', 'Ambient', 'Midnight Jazz', 'Nostalgic']
  },
  {
    id: 'friends-trip',
    name: 'Friends Trip',
    icon: '🥳',
    lucideIconName: 'PartyPopper',
    tagline: 'High-energy anthems for core memories',
    description: 'Energetic music for unforgettable trips.',
    heroImage: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=1200&auto=format&fit=crop',
    accentGradient: 'from-yellow-500 to-red-500',
    moods: ['Dance Beats', 'Festival Hits', 'Upbeat Pop', 'Road Trip Bangers', 'Sing Along', 'Hype']
  }
];
