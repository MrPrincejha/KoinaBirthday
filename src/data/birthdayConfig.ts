// Centralized configuration for Koina's birthday storybook website
import koina1 from '../../photos/koina/WhatsApp Image 2026-11-30 at 3.42.52 AM.jpeg';
import koina2 from '../../photos/koina/WhatsApp Image 2026-11-30 at 3.42.53 AM (1).jpeg';
import koina3 from '../../photos/koina/WhatsApp Image 2026-11-30 at 3.42.53 AM.jpeg';
import koina4 from '../../photos/koina/WhatsApp Image 2026-11-30 at 3.42.54 AM.jpeg';
import koina5 from '../../photos/koina/WhatsApp Image 2026-11-30 at 3.42.55 AM.jpeg';
import koina6 from '../../photos/koina/WhatsApp Image 2026-11-30 at 3.42.56 AM (1).jpeg';
import koina7 from '../../photos/koina/WhatsApp Image 2026-11-30 at 3.42.57 AM (1).jpeg';
import koina8 from '../../photos/koina/WhatsApp Image 2026-11-30 at 3.42.58 AM (1).jpeg';
import koina9 from '../../photos/koina/WhatsApp Image 2026-11-30 at 3.42.58 AM.jpeg';

import us1 from '../../photos/us/WhatsApp Image 2026-11-30 at 3.42.55 AM (1).jpeg';
import us2 from '../../photos/us/WhatsApp Image 2026-11-30 at 3.42.55 AM (2).jpeg';
import us3 from '../../photos/us/WhatsApp Image 2026-11-30 at 3.42.56 AM.jpeg';
import us4 from '../../photos/us/WhatsApp Image 2026-11-30 at 3.42.57 AM.jpeg';

import special1 from '../../photos/special/WhatsApp Image 2026-11-30 at 3.42.59 AM.jpeg';
import special2 from '../../photos/special/WhatsApp Image 2026-11-30 at 3.42.59 AM (1).jpeg';

export interface PhotoItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  aspectClass: string;
  objectPosition: string;
  tilt?: string;
  badge?: string;
  isSpecial?: boolean;
}

export interface TenorGifConfig {
  id: string;
  postId: string;
  url: string;
  title: string;
  caption: string;
  aspectRatio: string;
  fallbackScene: 'shoulder' | 'kiss' | 'jump-hug' | 'cuddle-hug';
}

export interface ReasonItem {
  number: number;
  title: string;
  emoji: string;
  description: string;
  sticker: string;
  accentBg: string;
  accentBorder: string;
}

export interface ChapterMeta {
  id: string;
  number: number;
  shortTitle: string;
  label: string;
}

export const CHAPTERS: ChapterMeta[] = [
  { id: 'chapter-1', number: 1, shortTitle: 'Invitation', label: 'Chapter 1: Invitation' },
  { id: 'chapter-2', number: 2, shortTitle: 'My World', label: 'Chapter 2: My Koina' },
  { id: 'chapter-3', number: 3, shortTitle: 'Our Story', label: 'Chapter 3: Little Moments' },
  { id: 'chapter-4', number: 4, shortTitle: 'Gallery', label: 'Chapter 4: Scrapbook' },
  { id: 'chapter-5', number: 5, shortTitle: '5 Reasons', label: 'Chapter 5: Why I Love You' },
  { id: 'chapter-6', number: 6, shortTitle: 'Surprise', label: 'Chapter 6: Your Gift' },
  { id: 'chapter-7', number: 7, shortTitle: 'Birthday', label: 'Chapter 7: Make a Wish' },
  { id: 'chapter-8', number: 8, shortTitle: 'Love Letter', label: 'Chapter 8: One Last Thing' },
];

export const KOINA_SOLO_PHOTOS: PhotoItem[] = [
  {
    id: 'koina-1',
    src: koina1,
    alt: 'Koina smiling sweetly in a floral dress',
    caption: 'My favourite smile ❤️',
    aspectClass: 'aspect-square',
    objectPosition: '50% 25%',
    tilt: '-rotate-2',
    badge: 'Sweetest smile',
  },
  {
    id: 'koina-2',
    src: koina2,
    alt: 'Koina glowing in yellow ethnic wear',
    caption: 'My little sunshine ✨',
    aspectClass: 'aspect-[3/4]',
    objectPosition: '50% 18%',
    tilt: 'rotate-2',
    badge: 'Pure sunshine',
  },
  {
    id: 'koina-3',
    src: koina3,
    alt: 'Koina twirling in a flowing crimson dress',
    caption: 'So dreamy, always 🌷',
    aspectClass: 'aspect-square',
    objectPosition: '50% 14%',
    tilt: '-rotate-1',
  },
  {
    id: 'koina-4',
    src: koina4,
    alt: 'Koina making a cute playful pout',
    caption: 'My cutest distraction 😘',
    aspectClass: 'aspect-[3/4]',
    objectPosition: '50% 18%',
    tilt: 'rotate-2',
    badge: 'Cutie pie',
  },
  {
    id: 'koina-5',
    src: koina5,
    alt: 'Koina smiling outdoors with jhumkas',
    caption: 'My prettiest distraction 🌸',
    aspectClass: 'aspect-[16/10]',
    objectPosition: '55% 22%',
    tilt: '-rotate-1',
  },
  {
    id: 'koina-6',
    src: koina6,
    alt: 'Koina smiling casually in denim shorts',
    caption: 'Effortlessly adorable 💕',
    aspectClass: 'aspect-[3/4]',
    objectPosition: '55% 20%',
    tilt: 'rotate-1',
  },
  {
    id: 'koina-7',
    src: koina7,
    alt: 'Koina smiling in a red kurta on a garden path',
    caption: 'My favourite human 🥹',
    aspectClass: 'aspect-[3/4]',
    objectPosition: '55% 20%',
    tilt: '-rotate-2',
    badge: 'Always glowing',
  },
  {
    id: 'koina-8',
    src: koina8,
    alt: 'Koina beaming happily in yellow under evening lights',
    caption: 'Instant happiness ☀️',
    aspectClass: 'aspect-[3/4]',
    objectPosition: '55% 20%',
    tilt: 'rotate-2',
  },
  {
    id: 'koina-9',
    src: koina9,
    alt: 'Koina smiling softly in red during an evening walk',
    caption: 'Pure magic, Baby ✨',
    aspectClass: 'aspect-[3/4]',
    objectPosition: '48% 22%',
    tilt: '-rotate-1',
  },
];

export const COUPLE_PHOTOS: PhotoItem[] = [
  {
    id: 'us-1',
    src: us1,
    alt: 'Both of us smiling brightly together',
    caption: 'Every little moment with you is special.',
    aspectClass: 'aspect-[4/3]',
    objectPosition: '50% 25%',
    tilt: '-rotate-2',
    badge: 'Memory #1',
  },
  {
    id: 'us-2',
    src: us2,
    alt: 'Mirror selfie of us holding the phone together',
    caption: 'My favourite place is beside you.',
    aspectClass: 'aspect-[3/4]',
    objectPosition: '50% 22%',
    tilt: 'rotate-2',
    badge: 'Memory #2',
  },
  {
    id: 'us-3',
    src: us3,
    alt: 'Sweet close selfie of the two of us smiling',
    caption: 'I wish I could pause some moments forever.',
    aspectClass: 'aspect-[4/3]',
    objectPosition: '50% 20%',
    tilt: '-rotate-1',
    badge: 'Memory #3',
  },
  {
    id: 'us-4',
    src: us4,
    alt: 'Our hands held tightly together while walking',
    caption: 'Always holding onto your hand, Baby.',
    aspectClass: 'aspect-[3/4]',
    objectPosition: '50% 50%',
    tilt: 'rotate-1',
    badge: 'Memory #4',
  },
];

export const SPECIAL_PHOTOS: PhotoItem[] = [
  {
    id: 'special-1',
    src: special1,
    alt: 'A sweet cheek kiss under the evening sky',
    caption: 'One of my absolute favourites ❤️',
    aspectClass: 'aspect-[3/4]',
    objectPosition: '48% 30%',
    tilt: '-rotate-1',
    badge: 'One of my favourites',
    isSpecial: true,
  },
  {
    id: 'special-2',
    src: special2,
    alt: 'Holding hands while Koina playfully blushes',
    caption: 'This cute moment is forever special to me 🥹',
    aspectClass: 'aspect-[3/4]',
    objectPosition: '50% 35%',
    tilt: 'rotate-1',
    badge: 'Special to me',
    isSpecial: true,
  },
];

export const TEDDY_GIFS: Record<'memories' | 'reasons' | 'gift' | 'letter', TenorGifConfig> = {
  memories: {
    id: 'gif-1',
    postId: '2394594908726438550',
    url: 'https://tenor.com/view/aw-its-so-cute-gif-2394594908726438550',
    title: 'Cute teddy resting her head on his shoulder',
    caption: 'Just like us — safe, cosy & close ❤️',
    aspectRatio: '1.0',
    fallbackScene: 'shoulder',
  },
  reasons: {
    id: 'gif-2',
    postId: '9000675734587134458',
    url: 'https://tenor.com/view/peach-goma-gif-9000675734587134458',
    title: 'Cute teddy bear kiss',
    caption: 'Sending you a thousand sweet kisses, Cutie 😚',
    aspectRatio: '1.0',
    fallbackScene: 'kiss',
  },
  gift: {
    id: 'gif-3',
    postId: '15689483814935894323',
    url: 'https://tenor.com/view/bear-hug-bear-hug-cute-bear-love-gif-15689483814935894323',
    title: 'Jumping teddy bear hug with hearts',
    caption: 'Running straight into your arms like this! 🤗',
    aspectRatio: '1.0',
    fallbackScene: 'jump-hug',
  },
  letter: {
    id: 'gif-4',
    postId: '20084217',
    url: 'https://tenor.com/view/hug-gif-20084217',
    title: 'Soft adorable teddy hug',
    caption: 'The warmest birthday hug for my Sona Babu 🧸💕',
    aspectRatio: '1.0',
    fallbackScene: 'cuddle-hug',
  },
};

export const LOVE_REASONS: ReasonItem[] = [
  {
    number: 1,
    title: 'Your Beautiful Heart',
    emoji: '🌷',
    description:
      "You're genuinely one of the kindest and most caring people I've ever known. The way you care about little things and the people you love makes you so special to me.",
    sticker: 'Purest soul',
    accentBg: 'from-rose-50 to-pink-50',
    accentBorder: 'border-rose-200',
  },
  {
    number: 2,
    title: 'Your Magical Voice',
    emoji: '🥹',
    description:
      'You always care about my emotions, and your gentle voice is something I could listen to for hours. Even a simple conversation with you feels special.',
    sticker: 'My calm place',
    accentBg: 'from-lavender-50 to-pink-50',
    accentBorder: 'border-lavender-200',
  },
  {
    number: 3,
    title: 'My Adorable Little Baby',
    emoji: '🎀',
    description:
      "You're so cute and innocent that sometimes I just feel like pampering you endlessly. You're my little Baby, and I absolutely adore that side of you.",
    sticker: 'Pamper mode: ON',
    accentBg: 'from-pink-50 to-peach-50',
    accentBorder: 'border-blush-300',
  },
  {
    number: 4,
    title: 'My Instant Happiness',
    emoji: '☀️',
    description:
      "No matter how my day is going, talking to you automatically makes me smile. You're my little happiness booster.",
    sticker: 'Daily sunshine',
    accentBg: 'from-peach-50 to-cream-100',
    accentBorder: 'border-peach-200',
  },
  {
    number: 5,
    title: "And Yes, You're HOT!",
    emoji: '🔥',
    description:
      "You're gorgeous, beautiful, and honestly irresistible. What else am I supposed to do when my girlfriend is this pretty?",
    sticker: 'Head over heels',
    accentBg: 'from-rose-50 to-blush-100',
    accentBorder: 'border-rose-300',
  },
];

export const SURPRISE_MESSAGE = [
  'Surpriseeee, Baby! 🎁',
  "If I could, I'd wrap all the happiness in the world and give it to you.",
  'You deserve endless smiles, love, hugs, and everything beautiful.',
];

export const BIRTHDAY_LETTER_PARAGRAPHS = [
  'Koiiiinaaaa, meri sona babu! ❤️',
  'I love you soooo sooo sooooo much, Baby!',
  'You are my cutie, my little happiness, and my favourite person.',
  "You know what? I automatically start smiling whenever I see you. I don't even have to try. Your face is enough to make me smile.",
  'You are so sweet (more than sugar... I hope you got it 😉), so caring, and so adorable.',
  "I genuinely love spending time with you. Even the simplest moments become special when I'm with you.",
  'And you know one of my favourite little moments? The way you hold my biceps. 🥹',
  "I don't know why, but that moment feels so sweet to me. I wish I could pause time sometimes and just stay in those little moments with you.",
  'I hope you always keep smiling, stay happy, and get everything your beautiful heart wishes for.',
  'You deserve all the love, happiness, and beautiful things in this world.',
  'And finally...',
  'Ab meri English khatam ho gayi, Baby! 😂',
  'Ab ek kissi dedo naaaaa! 😚💋',
  'Happy Birthday, meri sona babu!',
  'I love you infinityyyyy! ❤️',
  'Forever your favourite person.',
];
