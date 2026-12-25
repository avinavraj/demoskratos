import heroIcedCoffee from '../assets/hero-iced-coffee.png';
import drinkEspressoTonic from '../assets/drink-espresso-tonic.jpg';
import drinkVelvetCortado from '../assets/drink-velvet-cortado.jpg';
import drinkOrangeColdbrew from '../assets/drink-orange-coldbrew.jpg';
import drinkShakerato from '../assets/drink-shakerato.jpg';
import drinkPourover from '../assets/drink-pourover.jpg';
import storyRoastery from '../assets/story-roastery.jpg';
import experienceBarista from '../assets/experience-barista.jpg';
import experienceInterior from '../assets/experience-interior.jpg';
import galleryBeans from '../assets/gallery-beans.jpg';
import galleryPour from '../assets/gallery-pour.jpg';
import galleryCorner from '../assets/gallery-corner.jpg';

/**
 * Fictional cafe brand & catalog data (swap directly for real business details).
 */
export const BRAND = {
  name: 'SOLEN',
  fullName: 'Solen Coffee Co.',
  city: 'Portland, OR',
  neighborhood: 'Pearl District',
  descriptor: 'Specialty Roaster & Cafe',
  tagline: 'Seasonal single-origin espresso and slow pours, roasted weekly on Flanders Street.',
  announcement: 'New Autumn Lot — Washed Ethiopia Gedeb now pouring on espresso & filter',
  announcementCta: 'View Menu',
  founded: '2019',
  year: '2026',
  handle: '@solencoffee',
};

export const HERO_MEDIA = {
  image: heroIcedCoffee,
  alt: 'Ribbed glass of iced oat milk latte with cascading espresso swirls and a suspended amber splash',
};

export const STORY_MEDIA = {
  image: storyRoastery,
  alt: 'Head roaster inspecting freshly roasted single-origin coffee beans inside a brass cooling tray',
};

export interface NavItem {
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Story', href: '#story' },
  { label: 'Menu', href: '#menu' },
  { label: 'Roastery', href: '#experience' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Visit', href: '#visit' },
];

export interface SignatureDrink {
  id: string;
  number: string;
  name: string;
  subtitle: string;
  description: string;
  priceCents: number;
  price: string;
  size: string;
  serving: 'Cold' | 'Hot';
  origin: string;
  notes: string[];
  image: string;
  alt: string;
  featured?: boolean;
}

export const SIGNATURE_DRINKS: SignatureDrink[] = [
  {
    id: 'espresso-tonic',
    number: '01',
    name: 'Blood Orange Espresso Tonic',
    subtitle: 'Double Ristretto · Sparkling Citrus',
    description:
      'Washed Ethiopian double shot floated over chilled botanical tonic and clear ice, finished with dehydrated blood orange.',
    priceCents: 650,
    price: '$6.50',
    size: '12 oz',
    serving: 'Cold',
    origin: 'Gedeb, Ethiopia',
    notes: ['Blood Orange', 'Dark Cocoa'],
    image: drinkEspressoTonic,
    alt: 'Crystal rocks tumbler holding layered blood orange espresso tonic with floating dark crema',
    featured: true,
  },
  {
    id: 'velvet-cortado',
    number: '02',
    name: 'House Velvet Cortado',
    subtitle: 'Equal Parts Espresso & Steamed Milk',
    description:
      'Our flagship two-bean house blend pulled syrupy and sweet, tempered with lightly textured local whole or oat milk.',
    priceCents: 525,
    price: '$5.25',
    size: '4.5 oz',
    serving: 'Hot',
    origin: 'Huila & Antigua Blend',
    notes: ['Hazelnut', 'Brown Sugar'],
    image: drinkVelvetCortado,
    alt: 'Handmade matte cream stoneware cup with a velvet cortado and tulip latte art',
  },
  {
    id: 'orange-coldbrew',
    number: '03',
    name: 'Burnt Peel Cold Brew',
    subtitle: '18-Hour Slow Immersion',
    description:
      'Coarsely ground Colombian cold brew steeped overnight, topped with salted sweet cream foam and expressed navel peel.',
    priceCents: 625,
    price: '$6.25',
    size: '14 oz',
    serving: 'Cold',
    origin: 'San Agustín, Colombia',
    notes: ['Orange Zest', 'Cacao Nib'],
    image: drinkOrangeColdbrew,
    alt: 'Tapered glass of cold brew topped with silky foam and a spiral of burnt orange peel',
  },
  {
    id: 'shakerato',
    number: '04',
    name: 'Muscovado Shakerato',
    subtitle: 'Chilled & Hard-Shaken Coupe',
    description:
      'Freshly pulled espresso shaken vigorously over cracked ice with raw muscovado syrup until thick with amber crema.',
    priceCents: 600,
    price: '$6.00',
    size: '6 oz',
    serving: 'Cold',
    origin: 'Tarrazú, Costa Rica',
    notes: ['Muscovado', 'Toasted Almond'],
    image: drinkShakerato,
    alt: 'Chilled wide-rimmed crystal coupe filled with frothy brown sugar shakerato and roasted coffee bean',
    featured: true,
  },
  {
    id: 'single-origin-pour',
    number: '05',
    name: 'Single-Origin V60 Carafe',
    subtitle: 'Hand-Poured to Order',
    description:
      'Brewed cleanly through unbleached paper for clarity and aroma, served in a borosilicate carafe with a warmed tasting cup.',
    priceCents: 700,
    price: '$7.00',
    size: '10 oz',
    serving: 'Hot',
    origin: 'Yirgacheffe, Ethiopia',
    notes: ['White Peach', 'Bergamot'],
    image: drinkPourover,
    alt: 'Hand-blown glass carafe filled with translucent amber filter coffee beside a cream tasting cup',
  },
];

export interface ExperiencePillar {
  index: string;
  title: string;
  detail: string;
}

export const EXPERIENCE_PILLARS: ExperiencePillar[] = [
  {
    index: '01',
    title: 'Direct-Trade Lots',
    detail:
      'Partnering year-over-year with small estates in Huila, Gedeb, and Tarrazú at transparent farm-gate prices.',
  },
  {
    index: '02',
    title: 'Roasted Every Tuesday',
    detail:
      'Small 12 kg batches profile-roasted in house for sweetness and origin clarity, then rested seven days before service.',
  },
  {
    index: '03',
    title: 'Precision Water & Extraction',
    detail:
      'Remineralized brew water, morning refractometer checks, and weighed doses keep every shot consistent cup to cup.',
  },
  {
    index: '04',
    title: 'Built to Linger',
    detail:
      'Limewashed walls, warm walnut seating, natural window light, and zero outlet-hogging rush at the bar.',
  },
];

export const EXPERIENCE_MEDIA = {
  barista: {
    image: experienceBarista,
    alt: 'Barista in a dark charcoal linen apron pulling a golden double espresso shot on a walnut and stainless machine',
  },
  interior: {
    image: experienceInterior,
    alt: 'Minimalist specialty cafe interior with limewashed warm cream walls and curved travertine and walnut coffee bar',
  },
};

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  image: string;
  alt: string;
  span: string;
  aspect: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-pour',
    title: 'Morning Bloom',
    category: 'Filter Bar',
    image: galleryPour,
    alt: 'Matte charcoal gooseneck kettle pouring hot water in a delicate stream into a ceramic dripper',
    span: 'sm:col-span-1 md:col-span-4',
    aspect: 'aspect-[4/3] md:aspect-auto md:h-[340px] lg:h-[400px]',
  },
  {
    id: 'gal-corner',
    title: 'Window Bench',
    category: 'Cafe Space',
    image: galleryCorner,
    alt: 'Sunlit cafe corner with dark walnut bench, travertine table, iced coffee, and terracotta vessel',
    span: 'sm:col-span-1 md:col-span-8',
    aspect: 'aspect-[4/3] md:aspect-auto md:h-[340px] lg:h-[400px]',
  },
  {
    id: 'gal-roastery',
    title: 'Tuesday Roast Check',
    category: 'Roastery',
    image: storyRoastery,
    alt: 'Roaster hand inspecting freshly roasted chestnut-brown coffee beans in a brass cooling tray',
    span: 'sm:col-span-1 md:col-span-5',
    aspect: 'aspect-[4/3] md:aspect-auto md:h-[300px] lg:h-[360px]',
  },
  {
    id: 'gal-beans',
    title: 'Gedeb Washed Lot',
    category: 'Green & Roasted',
    image: galleryBeans,
    alt: 'Macro view of glossy roasted single-origin coffee beans scattered across warm cream linen',
    span: 'sm:col-span-1 md:col-span-3',
    aspect: 'aspect-[4/3] md:aspect-auto md:h-[300px] lg:h-[360px]',
  },
  {
    id: 'gal-barista',
    title: 'Morning Dial-In',
    category: 'Espresso Bar',
    image: experienceBarista,
    alt: 'Barista in calm focus pulling an espresso shot in warm morning light',
    span: 'sm:col-span-2 md:col-span-4',
    aspect: 'aspect-[16/10] md:aspect-auto md:h-[300px] lg:h-[360px]',
  },
];

export const ROAST_ORIGINS = [
  { name: 'Finca La Palma', region: 'Huila, Colombia', process: 'Washed' },
  { name: 'Gedeb Station', region: 'Yirgacheffe, Ethiopia', process: 'Washed' },
  { name: 'La Minita Micro-Lot', region: 'Tarrazú, Costa Rica', process: 'Honey' },
];

export const VISIT_INFO = {
  heading: 'Visit Flanders Street',
  addressLines: ['248 NW Flanders St', 'Pearl District, Portland', 'OR 97209'],
  fullAddress: '248 NW Flanders St, Portland, OR 97209',
  hours: [
    { days: 'Mon – Fri', time: '7:00 AM – 6:00 PM' },
    { days: 'Sat – Sun', time: '8:00 AM – 7:00 PM' },
  ],
  contact: {
    phone: '+1 (503) 555-0194',
    email: 'hello@solencoffee.com',
  },
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=248+NW+Flanders+St+Portland+OR+97209',
  socials: [
    { label: 'Instagram', href: 'https://instagram.com' },
    { label: 'Journal', href: '#story' },
    { label: 'Playlists', href: '#experience' },
  ],
};
