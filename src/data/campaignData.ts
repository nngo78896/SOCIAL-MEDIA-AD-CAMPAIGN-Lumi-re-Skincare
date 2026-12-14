export const CAMPAIGN_IMAGES = {
  heroProduct: '/src/assets/images/lumiere_hero_v2_1797222992669.jpg',
  feedProduct: '/src/assets/images/lumiere_product_v2_1797222992541.jpg',
  feedLifestyle: '/src/assets/images/lumiere_lifestyle_v2_1797222993805.jpg',
  feedBenefit: '/src/assets/images/lumiere_benefit_v2_1797222993258.jpg',
  storyEditorial: '/src/assets/images/lumiere_story_v2_1797222993970.jpg',
  moodboardAtelier: '/src/assets/images/lumiere_moodboard_v2_1797222994437.jpg',
} as const;

export interface ColorSwatch {
  id: string;
  name: string;
  hex: string;
  rgb: string;
  role: string;
  surfaceClass: string;
  isDarkText: boolean;
}

export const BRAND_PALETTE: ColorSwatch[] = [
  {
    id: 'warm-ivory',
    name: 'Warm Ivory',
    hex: '#FAF7F2',
    rgb: '250, 247, 242',
    role: 'Primary Canvas · 60% Spatial Breathing Room',
    surfaceClass: 'bg-[#FAF7F2] border border-[#E5DDD3]',
    isDarkText: true,
  },
  {
    id: 'champagne-beige',
    name: 'Champagne Beige',
    hex: '#E8DDD0',
    rgb: '232, 221, 208',
    role: 'Secondary Surface · Packaging & Studio Plinths',
    surfaceClass: 'bg-[#E8DDD0]',
    isDarkText: true,
  },
  {
    id: 'soft-nude',
    name: 'Soft Nude',
    hex: '#D8C3B3',
    rgb: '216, 195, 179',
    role: 'Warm Skin Accent · Tactile Cream Tones',
    surfaceClass: 'bg-[#D8C3B3]',
    isDarkText: true,
  },
  {
    id: 'muted-sage',
    name: 'Muted Sage',
    hex: '#7D8B78',
    rgb: '125, 139, 120',
    role: 'Botanical Accent · 10% High-Intent CTAs',
    surfaceClass: 'bg-[#7D8B78]',
    isDarkText: false,
  },
  {
    id: 'deep-umber',
    name: 'Deep Umber',
    hex: '#231F1D',
    rgb: '35, 31, 29',
    role: 'Editorial Ink · Headlines & High-Contrast Copy',
    surfaceClass: 'bg-[#231F1D]',
    isDarkText: false,
  },
];

export interface FeedAdConcept {
  id: 'product' | 'lifestyle' | 'benefit';
  indexLabel: string;
  title: string;
  focusType: string;
  dimensions: string;
  image: string;
  imageAlt: string;
  kicker: string;
  headline: string;
  supportingCopy: string;
  cta: string;
  productNote: string;
  rationale: string;
  caption: string;
  threeSecondGoal: string;
}

export const FEED_AD_CONCEPTS: FeedAdConcept[] = [
  {
    id: 'product',
    indexLabel: 'Concept 01',
    title: 'The Sculptural Plinth',
    focusType: 'Product-Focused Visual',
    dimensions: '1080 × 1080 px',
    image: CAMPAIGN_IMAGES.feedProduct,
    imageAlt:
      'Frosted champagne glass Lumière Hydrating Serum dropper bottle on a warm beige limestone pedestal in soft studio sunlight',
    kicker: 'Lumière Skincare · Serum No. 01',
    headline: 'Hydration That Feels Like Luxury',
    supportingCopy: 'Give your skin the daily moisture it deserves.',
    cta: 'Discover Your Glow',
    productNote: 'Botanical Multi-Molecular Serum · 30 ml',
    rationale:
      'Isolates the frosted glass vessel on raw limestone to establish immediate luxury credibility and packaging recognition within the first 1.2 seconds of scrolling.',
    caption:
      'Morning light meets weightless botanical moisture. Formulated with triple-weight hyaluronic acid and cold-pressed plant squalane to leave skin feeling supple, calm, and luminous. Discover Your Glow via the link in bio.',
    threeSecondGoal: 'Hero bottle silhouette + core luxury promise',
  },
  {
    id: 'lifestyle',
    indexLabel: 'Concept 02',
    title: 'Morning Sunlit Ritual',
    focusType: 'Lifestyle-Focused Visual',
    dimensions: '1080 × 1080 px',
    image: CAMPAIGN_IMAGES.feedLifestyle,
    imageAlt:
      'Woman in an ivory silk robe gently applying a drop of clear Lumière hydrating serum to her dewy cheekbone in morning window light',
    kicker: 'Daily Moisture Ritual',
    headline: 'Give Your Skin the Daily Moisture It Deserves.',
    supportingCopy: 'Weightless botanical hydration crafted for effortless morning radiance.',
    cta: 'Discover Your Glow',
    productNote: 'Dewy Finish · Non-Sticky Comfort',
    rationale:
      'Speaks directly to women aged 22–35 across the US, UK, and Australia through relatable aspirational intimacy—natural morning light, unretouched skin luminosity, and a calm daily ritual.',
    caption:
      'Three drops before your morning coffee. Hydration That Feels Like Luxury — designed to cushion dry skin in silky moisture without heaviness.',
    threeSecondGoal: 'Emotional skin-feel aspiration + human connection',
  },
  {
    id: 'benefit',
    indexLabel: 'Concept 03',
    title: 'Dewy Macro Infusion',
    focusType: 'Benefit-Focused Visual',
    dimensions: '1080 × 1080 px',
    image: CAMPAIGN_IMAGES.feedBenefit,
    imageAlt:
      'Macro studio shot of clear silky hydrating serum droplets and smooth translucent gel texture on warm champagne glass and stone with sage leaves',
    kicker: 'Triple-Weight Hyaluronic + Squalane',
    headline: 'Hydration That Feels Like Luxury',
    supportingCopy: 'Silky botanical moisture that absorbs cleanly for soft, dewy comfort.',
    cta: 'Discover Your Glow',
    productNote: 'Fragrance-Free · Dermatologist Tested Formula',
    rationale:
      'Sensorial texture proof triggers tactile desire. Macro droplet clarity communicates clean absorption and immediate skin comfort without making unsupported clinical claims.',
    caption:
      'Pure, cushiony hydration that melts into the skin on contact. Give your skin the daily moisture it deserves with Lumière Hydrating Serum.',
    threeSecondGoal: 'Immediate sensorial texture & absorption proof',
  },
];

export interface StoryAdConcept {
  id: 'story-reveal' | 'story-ritual';
  indexLabel: string;
  title: string;
  dimensions: string;
  image: string;
  imageAlt: string;
  kicker: string;
  headline: string;
  benefitLine: string;
  supportingCopy: string;
  cta: string;
  rationale: string;
}

export const STORY_AD_CONCEPTS: StoryAdConcept[] = [
  {
    id: 'story-reveal',
    indexLabel: 'Story 01',
    title: 'Editorial Hand-Held Reveal',
    dimensions: '1080 × 1920 px',
    image: CAMPAIGN_IMAGES.storyEditorial,
    imageAlt:
      'Woman hand holding frosted ivory Lumière serum dropper bottle over sunlit linen and travertine with muted sage leaf shadows',
    kicker: 'New Arrival · 30 ml',
    headline: 'Hydration That Feels Like Luxury',
    benefitLine: 'Silky Triple-Weight Moisture · Soft Luminous Finish',
    supportingCopy: 'Give your skin the daily moisture it deserves.',
    cta: 'Discover Your Glow',
    rationale:
      'Respects Instagram Stories top and bottom UI safe zones (250px top / 340px bottom) while anchoring the eye directly on the bottle and elevated serif headline.',
  },
  {
    id: 'story-ritual',
    indexLabel: 'Story 02',
    title: 'Split-Frame Texture & Ritual',
    dimensions: '1080 × 1920 px',
    image: CAMPAIGN_IMAGES.feedLifestyle,
    imageAlt:
      'Editorial morning skincare portrait paired with macro serum droplet texture and muted sage palette framing',
    kicker: 'Morning Skincare Edit',
    headline: 'Give Your Skin the Daily Moisture It Deserves.',
    benefitLine: 'Fast-Absorbing Botanical Squalane · Cushion-Soft Comfort',
    supportingCopy: 'Hydration That Feels Like Luxury.',
    cta: 'Discover Your Glow',
    rationale:
      'Dual-panel editorial rhythm pairs aspirational portrait imagery above with tactile droplet texture and high-contrast sage CTA button below for high tap-through intent.',
  },
];

export type BannerHeadlineStyle = 'editorial-serif' | 'split-minimal' | 'sage-framed';
export type BannerComposition = 'centered-plinth' | 'lifestyle-right' | 'macro-pan';

export interface BannerVariationPreset {
  id: string;
  label: string;
  headlineStyle: BannerHeadlineStyle;
  composition: BannerComposition;
  headline: string;
  supportingCopy: string;
  promoMessage: string;
  cta: string;
  notes: string;
}

export const BANNER_VARIATIONS: BannerVariationPreset[] = [
  {
    id: 'signature-launch',
    label: 'Signature Launch',
    headlineStyle: 'editorial-serif',
    composition: 'centered-plinth',
    headline: 'Hydration That Feels Like Luxury',
    supportingCopy: 'Give your skin the daily moisture it deserves.',
    promoMessage: 'Complimentary Velvet Travel Pouch on Launch Orders · US, UK & AU',
    cta: 'Discover Your Glow',
    notes: 'Primary Meta & editorial web banner balancing wide travertine photography with crisp ivory typographic space.',
  },
  {
    id: 'ritual-editorial',
    label: 'Lifestyle Editorial',
    headlineStyle: 'split-minimal',
    composition: 'lifestyle-right',
    headline: 'Give Your Skin the Daily Moisture It Deserves.',
    supportingCopy: 'Hydration That Feels Like Luxury — formulated with triple-weight hyaluronic complex.',
    promoMessage: 'New Launch · Complimentary Express Shipping Over $75',
    cta: 'Discover Your Glow',
    notes: 'Asymmetric 50/50 split tailored for retargeting campaigns and beauty publication sponsorships.',
  },
  {
    id: 'botanical-atelier',
    label: 'Botanical Atelier',
    headlineStyle: 'sage-framed',
    composition: 'macro-pan',
    headline: 'Hydration That Feels Like Luxury',
    supportingCopy: 'Weightless dewy comfort crafted for radiant everyday skin.',
    promoMessage: 'Limited First Edition · Includes 5 ml Travel Dropper',
    cta: 'Discover Your Glow',
    notes: 'Muted sage editorial frame emphasizing clean botanical texture for high-intent beauty shoppers.',
  },
];

export const CREATIVE_DIRECTION_PILLARS = [
  {
    number: '01',
    title: 'Soft Studio & Morning Light',
    detail:
      'Natural directional window highlights at 3800K–4400K cast soft organic sage leaf shadows across porous travertine, avoiding harsh clinical flash.',
  },
  {
    number: '02',
    title: 'Three-Second Message Clarity',
    detail:
      'Every frame carries exactly three levels of hierarchy: primary serif promise, one-line daily moisture cue, and a high-contrast Discover Your Glow action.',
  },
  {
    number: '03',
    title: 'Uncluttered Negative Space',
    detail:
      'Minimum 35% quiet ivory or champagne surface area around focal subjects lets the frosted bottle and dewy skin breathe across crowded social feeds.',
  },
  {
    number: '04',
    title: 'Authentic Cosmetic Promises',
    detail:
      'Copy focuses strictly on sensorial feel, supple softness, and daily moisture comfort—building long-term trust with discerning 22–35 shoppers.',
  },
];
