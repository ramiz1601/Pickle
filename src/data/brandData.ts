export type PickleVariant = 'garlic' | 'carrot' | 'cucumber' | 'lemon' | 'mixveg';

export type PageRoute = 'home' | 'products' | 'about' | 'reviews' | 'contact';

export interface PickleProduct {
  id: PickleVariant;
  name: string;
  urduName: string;
  shortDescription: string;
  originNote: string;
  pricePlaceholder: string;
  sizePlaceholder: string;
  jarImage: string;
  ingredientImage: string;
  ingredientAlt: string;
}

export const BRAND_IMAGES = {
  chitralHero: '/src/assets/images/chitral_mountain_hero_1796304379756.jpg',
  garlic: '/src/assets/images/ingredient_garlic_1796304379336.jpg',
  carrots: '/src/assets/images/ingredient_carrots_1796304379750.jpg',
  cucumbers: '/src/assets/images/ingredient_cucumbers_1796304381077.jpg',
  lemons: '/src/assets/images/ingredient_lemons_1796304381338.jpg',
  spices: '/src/assets/images/ingredient_spices_1796304381988.jpg',
  handHoldingJar: '/assets/aistudio/de422de4-7514-4517-856e-8b993ed20199_7d2f18fe.png',
} as const;

export const GARDEN_INGREDIENTS = [
  {
    id: 'garlic',
    label: 'Garlic',
    urduLabel: 'لہسن',
    image: BRAND_IMAGES.garlic,
    alt: 'Fresh heirloom garlic bulbs and peeled cloves on warm cream stone',
  },
  {
    id: 'carrot',
    label: 'Carrots',
    urduLabel: 'گاجر',
    image: BRAND_IMAGES.carrots,
    alt: 'Fresh crisp garden carrots with leafy green tops',
  },
  {
    id: 'cucumber',
    label: 'Cucumbers',
    urduLabel: 'کھیرا',
    image: BRAND_IMAGES.cucumbers,
    alt: 'Fresh garden cucumbers whole and sliced',
  },
  {
    id: 'lemon',
    label: 'Lemons',
    urduLabel: 'لیموں',
    image: BRAND_IMAGES.lemons,
    alt: 'Sun-ripened yellow garden lemons whole and halved',
  },
  {
    id: 'spices',
    label: 'Spices',
    urduLabel: 'مصالحہ',
    image: BRAND_IMAGES.spices,
    alt: 'Traditional whole pickling spices on stone surface',
  },
];

export const PRODUCTS: PickleProduct[] = [
  {
    id: 'garlic',
    name: 'Garlic Pickle',
    urduName: 'لہسن کا اچار',
    shortDescription:
      'Prepared personally in our Chitral kitchen using garlic grown in our home garden.',
    originNote: 'Homemade batch from our Chitral garden',
    pricePlaceholder: 'Price placeholder — To be confirmed',
    sizePlaceholder: 'Available jar size placeholder — To be confirmed',
    jarImage: '/assets/cutouts/garlic_fe3a6b39.png',
    ingredientImage: BRAND_IMAGES.garlic,
    ingredientAlt: 'Fresh garden garlic prepared for New Noghor Garlic Pickle',
  },
  {
    id: 'carrot',
    name: 'Carrot Pickle',
    urduName: 'گاجر کا اچار',
    shortDescription:
      'Crisp garden-grown carrots prepared with care in small homemade batches.',
    originNote: 'Homemade batch from our Chitral garden',
    pricePlaceholder: 'Price placeholder — To be confirmed',
    sizePlaceholder: 'Available jar size placeholder — To be confirmed',
    jarImage: '/assets/cutouts/d2b9d85b-d14b-4933-94bd-25182e1a4708_3bb12e8e.png',
    ingredientImage: BRAND_IMAGES.carrots,
    ingredientAlt: 'Fresh garden carrots prepared for New Noghor Carrot Pickle',
  },
  {
    id: 'cucumber',
    name: 'Cucumber Pickle',
    urduName: 'کھیرے کا اچار',
    shortDescription:
      'Garden-harvested cucumbers hand-prepared at home for a bright, traditional finish.',
    originNote: 'Homemade batch from our Chitral garden',
    pricePlaceholder: 'Price placeholder — To be confirmed',
    sizePlaceholder: 'Available jar size placeholder — To be confirmed',
    jarImage: '/assets/cutouts/cucumber_e3dc0da4.png',
    ingredientImage: BRAND_IMAGES.cucumbers,
    ingredientAlt: 'Fresh garden cucumbers prepared for New Noghor Cucumber Pickle',
  },
  {
    id: 'lemon',
    name: 'Lemon Pickle',
    urduName: 'لیموں کا اچار',
    shortDescription:
      'Whole garden lemons cured patiently at home following a family Chitrali tradition.',
    originNote: 'Homemade batch from our Chitral garden',
    pricePlaceholder: 'Price placeholder — To be confirmed',
    sizePlaceholder: 'Available jar size placeholder — To be confirmed',
    jarImage: '/assets/cutouts/lemon_6866a81e.png',
    ingredientImage: BRAND_IMAGES.lemons,
    ingredientAlt: 'Fresh garden lemons prepared for New Noghor Lemon Pickle',
  },
  {
    id: 'mixveg',
    name: 'Mix Vegetable Pickle',
    urduName: 'مکس سبزی کا اچار',
    shortDescription:
      'A colourful homemade blend of seasonal garden vegetables prepared personally in our Chitral kitchen.',
    originNote: 'Homemade batch from our Chitral garden',
    pricePlaceholder: 'Price placeholder — To be confirmed',
    sizePlaceholder: 'Available jar size placeholder — To be confirmed',
    jarImage: '/assets/cutouts/mix_veg_aca39fc3.png',
    ingredientImage: BRAND_IMAGES.spices,
    ingredientAlt: 'Traditional whole spices and vegetables prepared for New Noghor Mix Vegetable Pickle',
  },
];

export interface ReviewPlaceholder {
  id: string;
  slotTitle: string;
  placeholderLabel: string;
  sampleBody: string;
  productTag: string;
}

export const REVIEW_PLACEHOLDERS: ReviewPlaceholder[] = [
  {
    id: 'review-slot-1',
    slotTitle: 'Customer Review Slot 01',
    placeholderLabel: 'Sample Placeholder · Awaiting Real Customer Feedback',
    sampleBody:
      'This reserved review space will feature verified feedback from a New Noghor customer once real testimonials are provided.',
    productTag: 'Garlic Pickle',
  },
  {
    id: 'review-slot-2',
    slotTitle: 'Customer Review Slot 02',
    placeholderLabel: 'Sample Placeholder · Awaiting Real Customer Feedback',
    sampleBody:
      'Reserved for authentic customer impressions on homemade flavour, freshness, and traditional Chitrali preparation.',
    productTag: 'Lemon Pickle',
  },
  {
    id: 'review-slot-3',
    slotTitle: 'Customer Review Slot 03',
    placeholderLabel: 'Sample Placeholder · Awaiting Real Customer Feedback',
    sampleBody:
      'Reserved for verified family and household dining stories shared after enjoying New Noghor pickles.',
    productTag: 'Carrot Pickle',
  },
  {
    id: 'review-slot-4',
    slotTitle: 'Customer Review Slot 04',
    placeholderLabel: 'Sample Placeholder · Awaiting Real Customer Feedback',
    sampleBody:
      'Reserved for verified feedback on jar delivery, packaging care, and spice balance once supplied.',
    productTag: 'Mix Vegetable Pickle',
  },
];

export const CONTACT_DETAILS = {
  location: 'Chitral, Pakistan',
  whatsappPlaceholder: '+92 3XX XXXXXXX (WhatsApp Placeholder)',
  whatsappNote: 'Replace with official New Noghor WhatsApp business number before launch.',
  phonePlaceholder: '+92 3XX XXXXXXX (Phone Placeholder)',
  instagramPlaceholder: '@newnoghor.chitral (Placeholder)',
  facebookPlaceholder: 'New Noghor Homemade Pickles (Placeholder)',
} as const;
