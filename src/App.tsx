import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Check, Copy, Expand, Grid3X3 } from 'lucide-react';
import { BannerAdCanvas, FeedAdCanvas, StoryAdCanvas } from './components/AdCanvas';
import { DeviceMockups } from './components/DeviceMockups';
import { EditorialImage } from './components/EditorialImage';
import { LightboxModal, type InspectTarget } from './components/LightboxModal';
import { BotanicalBottleDiagram, LumiereCrest } from './components/LumiereMark';
import {
  BANNER_VARIATIONS,
  BRAND_PALETTE,
  CAMPAIGN_IMAGES,
  CREATIVE_DIRECTION_PILLARS,
  FEED_AD_CONCEPTS,
  STORY_AD_CONCEPTS,
  type BannerComposition,
  type BannerHeadlineStyle,
} from './data/campaignData';

export default function App() {
  const [inspectTarget, setInspectTarget] = useState<InspectTarget>(null);
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [showFeedGrid, setShowFeedGrid] = useState(false);
  const [showStoryGrid, setShowStoryGrid] = useState(false);
  const [typeScaleMode, setTypeScaleMode] = useState<'campaign' | 'mobile'>('campaign');

  const [selectedPresetId, setSelectedPresetId] = useState<string>(BANNER_VARIATIONS[0].id);
  const [headlineStyle, setHeadlineStyle] = useState<BannerHeadlineStyle>(
    BANNER_VARIATIONS[0].headlineStyle
  );
  const [composition, setComposition] = useState<BannerComposition>(
    BANNER_VARIATIONS[0].composition
  );

  const activePreset =
    BANNER_VARIATIONS.find((v) => v.id === selectedPresetId) ?? BANNER_VARIATIONS[0];

  const handleSelectPreset = (presetId: string) => {
    const found = BANNER_VARIATIONS.find((v) => v.id === presetId);
    if (!found) return;
    setSelectedPresetId(found.id);
    setHeadlineStyle(found.headlineStyle);
    setComposition(found.composition);
  };

  const handleCopyHex = (hex: string) => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(hex).catch(() => {});
    }
    setCopiedHex(hex);
    window.setTimeout(() => {
      setCopiedHex((current) => (current === hex ? null : current));
    }, 1800);
  };

  return (
    <div id="top" className="min-h-screen bg-[#FAF7F2] text-[#231F1D]">
      {/* Top Bar: Strict 3-Zone Contract */}
      <header className="sticky top-0 z-40 border-b border-[#FAF7F2]/10 bg-[#1A1614]/95 text-[#FAF7F2] backdrop-blur-xs">
        <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-8 px-6 py-4 lg:px-12">
          <a
            href="#top"
            className="font-serif text-xl font-medium tracking-[0.16em] text-[#FAF7F2] uppercase whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#D8C3B3]"
          >
            Lumière Skincare
          </a>

          <nav
            aria-label="Case study sections"
            className="hidden items-center gap-7 text-sm font-medium text-[#E8DDD0]/80 md:flex"
          >
            <a
              href="#overview"
              className="transition-colors hover:text-[#FAF7F2] hover:underline hover:underline-offset-4 whitespace-nowrap shrink-0"
            >
              Overview
            </a>
            <a
              href="#identity"
              className="transition-colors hover:text-[#FAF7F2] hover:underline hover:underline-offset-4 whitespace-nowrap shrink-0"
            >
              Identity
            </a>
            <a
              href="#deliverables"
              className="transition-colors hover:text-[#FAF7F2] hover:underline hover:underline-offset-4 whitespace-nowrap shrink-0"
            >
              Feed &amp; Stories
            </a>
            <a
              href="#variations"
              className="transition-colors hover:text-[#FAF7F2] hover:underline hover:underline-offset-4 whitespace-nowrap shrink-0"
            >
              Banner Studio
            </a>
            <a
              href="#mockups"
              className="transition-colors hover:text-[#FAF7F2] hover:underline hover:underline-offset-4 whitespace-nowrap shrink-0"
            >
              Mockups
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setInspectTarget({ type: 'feed', item: FEED_AD_CONCEPTS[0] })}
            className="bg-[#FAF7F2] px-4 py-2 text-xs font-medium text-[#1A1614] transition-colors hover:bg-[#D8C3B3] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#D8C3B3]"
          >
            Inspect Lead Ad
          </button>
        </div>
      </header>

      <main>
        {/* 01. CAMPAIGN OVERVIEW — DRAMATIC DARK ATELIER COVER SPREAD */}
        <section
          id="overview"
          className="bg-[#1A1614] pt-12 pb-16 text-[#FAF7F2] lg:pt-20 lg:pb-24"
        >
          <div className="mx-auto max-w-[1360px] px-6 lg:px-12">
            <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col justify-between lg:col-span-5"
              >
                <div>
                  <div className="flex items-center gap-3 text-[#D8C3B3]">
                    <LumiereCrest className="h-8 w-8 shrink-0" />
                    <p className="text-xs font-medium tracking-[0.14em] uppercase">
                      01. Campaign Overview · Advertising Case Study
                    </p>
                  </div>

                  <h1 className="mt-6 font-serif text-[clamp(2.65rem,4.7vw,4.35rem)] leading-[0.98] font-normal tracking-tight text-[#FAF7F2]">
                    Hydration That <span className="italic text-[#E8DDD0]">Feels Like Luxury</span>
                  </h1>

                  <p className="mt-6 max-w-[46ch] text-base leading-relaxed text-[#E8DDD0]/85">
                    Give your skin the daily moisture it deserves. An international social media
                    launch campaign introducing Lumière Botanical Hydrating Serum to women aged
                    22–35 across the United States, United Kingdom, and Australia.
                  </p>
                </div>

                <div className="mt-10 flex flex-wrap items-center gap-4 pt-2">
                  <a
                    href="#deliverables"
                    className="inline-flex items-center gap-2 bg-[#7D8B78] px-6 py-3.5 text-sm font-medium text-[#FAF7F2] transition-colors hover:bg-[#FAF7F2] hover:text-[#1A1614] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#D8C3B3]"
                  >
                    Discover Your Glow
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href="#mockups"
                    className="border border-[#E8DDD0]/30 px-6 py-3.5 text-sm font-medium text-[#FAF7F2] transition-colors hover:border-[#FAF7F2] hover:bg-[#FAF7F2]/10 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#D8C3B3]"
                  >
                    View Device Mockups
                  </a>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.985 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                className="lg:col-span-7"
              >
                <div className="relative h-full min-h-[340px] overflow-hidden border border-[#E8DDD0]/20 bg-[#231F1D]">
                  <EditorialImage
                    src={CAMPAIGN_IMAGES.heroProduct}
                    alt="Lumière Botanical Hydrating Serum frosted bottle on travertine stone beside muted sage leaves in morning sunlight"
                    fallbackTitle="Lumière Hydrating Serum — Hero Campaign Photography"
                    className="h-full w-full object-cover"
                  />
                  <div className="pointer-events-none absolute inset-4 border border-[#FAF7F2]/20" />
                  <div className="absolute right-7 bottom-6 bg-[#1A1614]/75 px-4 py-2 text-[11px] tracking-[0.14em] text-[#E8DDD0] uppercase backdrop-blur-xs">
                    Serum No. 01 · Launch Key Visual
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Full-width Campaign Brief & Specs Strip */}
            <div className="mt-14 grid grid-cols-1 gap-6 border-y border-[#E8DDD0]/15 py-7 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <p className="text-xs text-[#D8C3B3]/75">Target Audience</p>
                <p className="mt-1.5 text-base font-medium text-[#FAF7F2] tabular-nums">
                  Women 22–35 · US, UK &amp; AU
                </p>
              </div>
              <div>
                <p className="text-xs text-[#D8C3B3]/75">Hero Product</p>
                <p className="mt-1.5 text-base font-medium text-[#FAF7F2]">
                  Lumière Hydrating Serum · 30 ml
                </p>
              </div>
              <div>
                <p className="text-xs text-[#D8C3B3]/75">Campaign Deliverables</p>
                <p className="mt-1.5 text-base font-medium text-[#FAF7F2] tabular-nums">
                  3 Feed · 2 Stories · 1200×628 Banner
                </p>
              </div>
              <div>
                <p className="text-xs text-[#D8C3B3]/75">Brand Personality</p>
                <p className="mt-1.5 text-base font-medium text-[#FAF7F2]">
                  Elegant · Clean · Trustworthy
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 02. BRAND MOODBOARD & VESSEL ARCHITECTURE */}
        <section className="bg-[#FAF7F2] py-16 lg:py-24">
          <div className="mx-auto max-w-[1360px] px-6 lg:px-12">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="text-xs font-medium tracking-[0.12em] text-[#7D8B78] uppercase">
                  02. Brand Moodboard &amp; Formulation World
                </p>
                <h2 className="mt-2 font-serif text-3xl font-normal text-[#231F1D] sm:text-5xl">
                  Tactile Warmth, Botanical Calm &amp; Sunlit Travertine
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-[#231F1D]/75">
                Porous limestone plinths, raw Belgian linen, muted sage botanicals, and diffused
                4200K morning light anchor an editorial world that feels restorative and refined.
              </p>
            </div>

            {/* Asymmetric Bento Moodboard + Architectural Vessel Diagram */}
            <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="overflow-hidden border border-[#E5DDD3] bg-[#E8DDD0] lg:col-span-5">
                <EditorialImage
                  src={CAMPAIGN_IMAGES.moodboardAtelier}
                  alt="Moodboard flat-lay of raw cream linen, muted sage leaves, ceramic dish, and water droplets on travertine stone"
                  className="aspect-[4/3] h-full w-full object-cover"
                />
              </div>

              <div className="grid grid-cols-2 gap-6 lg:col-span-4">
                <div className="col-span-2 overflow-hidden border border-[#E5DDD3] bg-[#E8DDD0]">
                  <EditorialImage
                    src={CAMPAIGN_IMAGES.feedLifestyle}
                    alt="Warm morning light portrait of natural glowing skin"
                    className="aspect-[16/10] w-full object-cover object-top"
                  />
                </div>
                <div className="overflow-hidden border border-[#E5DDD3] bg-[#E8DDD0]">
                  <EditorialImage
                    src={CAMPAIGN_IMAGES.feedBenefit}
                    alt="Macro serum droplets and translucent gel swirl"
                    className="aspect-square w-full object-cover"
                  />
                </div>
                <div className="flex flex-col justify-between border border-[#E5DDD3] bg-[#EFE7DC] p-5">
                  <span className="text-xs font-medium text-[#7D8B78]">Lighting &amp; Texture</span>
                  <div>
                    <p className="font-serif text-xl leading-snug text-[#231F1D]">
                      4200K Morning Diffusion
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#231F1D]/75">
                      Soft directional window highlights preserve natural skin sheen and frosted
                      glass depth.
                    </p>
                  </div>
                </div>
              </div>

              {/* Architectural Product Blueprint Panel */}
              <div className="flex flex-col justify-between border border-[#E5DDD3] bg-[#EFE7DC]/60 p-6 lg:col-span-3">
                <div>
                  <p className="text-xs font-medium tracking-[0.1em] text-[#7D8B78] uppercase">
                    Packaging Study
                  </p>
                  <h3 className="mt-1 font-serif text-2xl text-[#231F1D]">Serum No. 01 Vessel</h3>
                </div>
                <BotanicalBottleDiagram className="mx-auto my-4 h-60 w-full" />
                <p className="border-t border-[#D8C3B3] pt-3 text-xs leading-relaxed text-[#231F1D]/75">
                  Triple-Weight Hyaluronic Complex, Cold-Pressed Olive Squalane &amp; Alpine Sage
                  Hydrosol for lasting daily comfort.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 03. COLOR PALETTE & TYPOGRAPHY */}
        <section id="identity" className="border-t border-[#E5DDD3] bg-[#FAF7F2] py-16 lg:py-24">
          <div className="mx-auto max-w-[1360px] px-6 lg:px-12">
            <p className="text-xs font-medium tracking-[0.12em] text-[#7D8B78] uppercase">
              03. Color Palette &amp; Typography
            </p>
            <h2 className="mt-2 font-serif text-3xl font-normal text-[#231F1D] sm:text-5xl">
              Visual Identity System
            </h2>

            {/* Color Swatches */}
            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
              {BRAND_PALETTE.map((swatch) => {
                const isCopied = copiedHex === swatch.hex;
                return (
                  <button
                    key={swatch.id}
                    type="button"
                    onClick={() => handleCopyHex(swatch.hex)}
                    className="group flex flex-col text-left transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-[#7D8B78]"
                  >
                    <div
                      className={`flex h-40 w-full items-end justify-between p-4 ${swatch.surfaceClass}`}
                    >
                      <span
                        className={`text-xs font-medium tabular-nums ${
                          swatch.isDarkText ? 'text-[#231F1D]' : 'text-[#FAF7F2]'
                        }`}
                      >
                        {swatch.hex}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 text-[11px] font-medium opacity-80 transition-opacity group-hover:opacity-100 ${
                          swatch.isDarkText ? 'text-[#231F1D]' : 'text-[#FAF7F2]'
                        }`}
                      >
                        {isCopied ? (
                          <>
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            Copy
                          </>
                        )}
                      </span>
                    </div>
                    <div className="border-x border-b border-[#E5DDD3] bg-white/70 p-4">
                      <p className="font-serif text-xl font-medium text-[#231F1D]">{swatch.name}</p>
                      <p className="mt-0.5 text-xs text-[#231F1D]/60 tabular-nums">
                        RGB {swatch.rgb}
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-[#231F1D]/75">{swatch.role}</p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Typography System Specimen */}
            <div className="mt-14 grid grid-cols-1 gap-10 border-t border-[#E5DDD3] pt-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <div className="flex items-center justify-between gap-4">
                  <h3 className="font-serif text-2xl text-[#231F1D]">Typographic Pairing</h3>
                  <div className="flex items-center gap-1 bg-[#E8DDD0] p-1">
                    <button
                      type="button"
                      onClick={() => setTypeScaleMode('campaign')}
                      className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        typeScaleMode === 'campaign'
                          ? 'bg-[#1A1614] text-[#FAF7F2]'
                          : 'text-[#231F1D]/70 hover:text-[#231F1D]'
                      }`}
                    >
                      Editorial Scale
                    </button>
                    <button
                      type="button"
                      onClick={() => setTypeScaleMode('mobile')}
                      className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        typeScaleMode === 'mobile'
                          ? 'bg-[#1A1614] text-[#FAF7F2]'
                          : 'text-[#231F1D]/70 hover:text-[#231F1D]'
                      }`}
                    >
                      Story Scale
                    </button>
                  </div>
                </div>

                <div className="mt-6 space-y-6">
                  <div className="border-b border-[#E5DDD3] pb-5">
                    <p className="text-xs font-medium text-[#7D8B78]">
                      Display Serif · Cormorant Garamond (Regular &amp; Italic)
                    </p>
                    <p className="mt-2 font-serif text-4xl text-[#231F1D]">
                      Aa Bb Cc · <span className="italic">Editorial Grace</span>
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-[#231F1D]/70">
                      Pairs upright apothecary capitals with expressive italics on key emotional
                      phrases such as “Feels Like Luxury”.
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-medium text-[#7D8B78]">
                      Body &amp; UI Sans · Plus Jakarta Sans (400 / 500 / 600)
                    </p>
                    <p className="mt-2 text-lg font-normal text-[#231F1D]">
                      Aa Bb Cc · Crisp, breathable modern legibility
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-[#231F1D]/70">
                      Reserved for ingredient descriptors, volume marks, and high-contrast CTA
                      buttons across mobile viewports.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col justify-center border border-[#E5DDD3] bg-[#1A1614] p-8 text-[#FAF7F2] sm:p-10 lg:col-span-7">
                <p className="text-xs font-medium tracking-[0.14em] text-[#D8C3B3] uppercase">
                  Live Hierarchy Preview ·{' '}
                  {typeScaleMode === 'campaign'
                    ? 'Desktop & 1080×1080 Feed'
                    : '1080×1920 Mobile Story'}
                </p>
                <p
                  className={`mt-4 font-serif leading-[1.02] text-[#FAF7F2] transition-all ${
                    typeScaleMode === 'campaign' ? 'text-4xl sm:text-5xl' : 'text-3xl'
                  }`}
                >
                  Hydration That <span className="italic text-[#E8DDD0]">Feels Like Luxury</span>
                </p>
                <p
                  className={`mt-3 text-[#E8DDD0]/85 ${
                    typeScaleMode === 'campaign' ? 'text-base' : 'text-sm'
                  }`}
                >
                  Give your skin the daily moisture it deserves. Formulated with triple-weight
                  hyaluronic acid and botanical squalane for soft, dewy comfort.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-6 border-t border-[#FAF7F2]/15 pt-5 text-xs text-[#D8C3B3] tabular-nums">
                  <span>
                    Headline: {typeScaleMode === 'campaign' ? '56–64px / 1.02' : '42–48px / 1.04'}
                  </span>
                  <span>
                    Body: {typeScaleMode === 'campaign' ? '16px / 1.55' : '14px / 1.5'}
                  </span>
                  <span>CTA: Discover Your Glow</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 04. CREATIVE DIRECTION & 3-SECOND CLARITY */}
        <section className="border-t border-[#E5DDD3] bg-[#EFE7DC] py-16 lg:py-24">
          <div className="mx-auto max-w-[1360px] px-6 lg:px-12">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="text-xs font-medium tracking-[0.12em] text-[#5B6956] uppercase">
                  04. Creative Direction
                </p>
                <h2 className="mt-2 font-serif text-3xl font-normal text-[#231F1D] sm:text-4xl">
                  Three-Second Clarity Without Visual Clutter
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#231F1D]/80">
                  Every frame is engineered so a mobile user scrolling at speed grasps the luxury
                  vessel, emotional hydration promise, and next step within 3 seconds.
                </p>

                {/* 3-Second Attention Sequence */}
                <div className="mt-8 space-y-3 border-t border-[#D8C3B3] pt-5 text-xs">
                  <p className="font-semibold tracking-[0.08em] text-[#231F1D]/70 uppercase">
                    3-Second Visual Hierarchy
                  </p>
                  <div className="flex items-baseline justify-between border-b border-[#D8C3B3]/60 pb-2">
                    <span className="font-medium text-[#231F1D]">0.0 – 0.8s · Visual Anchor</span>
                    <span className="text-[#5B6956]">Bottle / Dewy Skin</span>
                  </div>
                  <div className="flex items-baseline justify-between border-b border-[#D8C3B3]/60 pb-2">
                    <span className="font-medium text-[#231F1D]">0.8 – 2.0s · Core Promise</span>
                    <span className="text-[#5B6956]">Editorial Serif Hook</span>
                  </div>
                  <div className="flex items-baseline justify-between pb-1">
                    <span className="font-medium text-[#231F1D]">2.0 – 3.0s · Conversion</span>
                    <span className="text-[#5B6956]">Discover Your Glow</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2 lg:col-span-8">
                {CREATIVE_DIRECTION_PILLARS.map((pillar) => (
                  <div key={pillar.number} className="border-t border-[#231F1D]/20 pt-5">
                    <span className="font-serif text-2xl text-[#5B6956] tabular-nums">
                      {pillar.number}.
                    </span>
                    <h3 className="mt-2 font-serif text-2xl font-normal text-[#231F1D]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#231F1D]/80">
                      {pillar.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 05. FINAL INSTAGRAM FEED ADS (1080 x 1080 px) — DARK GALLERY STAGE */}
        <section
          id="deliverables"
          className="bg-[#1A1614] py-16 text-[#FAF7F2] lg:py-24"
        >
          <div className="mx-auto max-w-[1360px] px-6 lg:px-12">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-medium tracking-[0.12em] text-[#D8C3B3] uppercase">
                  05. Instagram Feed Ads · 1080 × 1080 px
                </p>
                <h2 className="mt-2 font-serif text-3xl font-normal text-[#FAF7F2] sm:text-5xl">
                  Three Distinct Creative Concepts
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setShowFeedGrid((prev) => !prev)}
                className={`inline-flex items-center gap-2 border px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#D8C3B3] ${
                  showFeedGrid
                    ? 'border-[#7D8B78] bg-[#7D8B78] text-[#FAF7F2]'
                    : 'border-[#E8DDD0]/30 text-[#FAF7F2] hover:bg-[#FAF7F2]/10'
                }`}
              >
                <Grid3X3 className="h-3.5 w-3.5" aria-hidden="true" />
                {showFeedGrid ? 'Hide Composition Grids' : 'Show Composition Grids'}
              </button>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
              {FEED_AD_CONCEPTS.map((concept) => (
                <article key={concept.id} className="flex flex-col">
                  <button
                    type="button"
                    onClick={() => setInspectTarget({ type: 'feed', item: concept })}
                    aria-label={`Inspect ${concept.title} in fullscreen lightbox`}
                    className="group relative block w-full overflow-hidden border border-[#E8DDD0]/20 bg-[#231F1D] text-left shadow-2xl focus-visible:outline-2 focus-visible:outline-[#D8C3B3]"
                  >
                    <FeedAdCanvas concept={concept} showGrid={showFeedGrid} />
                  </button>

                  <div className="mt-5 flex items-baseline justify-between gap-3">
                    <p className="text-xs text-[#D8C3B3]">
                      {concept.indexLabel} · {concept.focusType}
                    </p>
                    <span className="text-xs text-[#E8DDD0]/60 tabular-nums">
                      {concept.dimensions}
                    </span>
                  </div>

                  <h3 className="mt-1 font-serif text-2xl font-normal text-[#FAF7F2]">
                    {concept.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#E8DDD0]/80">
                    {concept.rationale}
                  </p>

                  <div className="mt-4 flex items-center justify-between border-t border-[#FAF7F2]/15 pt-3">
                    <span className="text-xs text-[#E8DDD0]/65">
                      3s Goal: {concept.threeSecondGoal}
                    </span>
                    <button
                      type="button"
                      onClick={() => setInspectTarget({ type: 'feed', item: concept })}
                      className="text-xs font-medium text-[#FAF7F2] underline underline-offset-4 hover:text-[#D8C3B3] whitespace-nowrap shrink-0"
                    >
                      Inspect &amp; Export
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 06. STORY ADVERTISEMENTS (1080 x 1920 px) */}
        <section className="border-t border-[#E5DDD3] bg-[#FAF7F2] py-16 lg:py-24">
          <div className="mx-auto max-w-[1360px] px-6 lg:px-12">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-medium tracking-[0.12em] text-[#7D8B78] uppercase">
                  06. Instagram Stories · 1080 × 1920 px
                </p>
                <h2 className="mt-2 font-serif text-3xl font-normal text-[#231F1D] sm:text-5xl">
                  Vertical Full-Screen Conversions
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setShowStoryGrid((prev) => !prev)}
                className={`inline-flex items-center gap-2 border px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#7D8B78] ${
                  showStoryGrid
                    ? 'border-[#7D8B78] bg-[#7D8B78] text-[#FAF7F2]'
                    : 'border-[#D8C3B3] text-[#231F1D] hover:bg-[#E8DDD0]/60'
                }`}
              >
                <Grid3X3 className="h-3.5 w-3.5" aria-hidden="true" />
                {showStoryGrid ? 'Hide UI Safe Zones' : 'Show IG Story Safe Zones'}
              </button>
            </div>

            <div className="mt-12 grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
              <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:col-span-8">
                {STORY_AD_CONCEPTS.map((story) => (
                  <article key={story.id} className="flex flex-col">
                    <button
                      type="button"
                      onClick={() => setInspectTarget({ type: 'story', item: story })}
                      aria-label={`Inspect ${story.title} in fullscreen lightbox`}
                      className="group relative mx-auto block w-full max-w-[330px] overflow-hidden border border-[#D8C3B3] bg-[#1A1614] text-left shadow-[0_24px_50px_-15px_rgba(26,22,20,0.35)] focus-visible:outline-2 focus-visible:outline-[#7D8B78]"
                    >
                      <StoryAdCanvas story={story} showGrid={showStoryGrid} />
                    </button>

                    <div className="mx-auto mt-5 w-full max-w-[330px]">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="text-xs text-[#7D8B78]">{story.indexLabel}</span>
                        <span className="text-xs text-[#231F1D]/60 tabular-nums">
                          {story.dimensions}
                        </span>
                      </div>
                      <h3 className="mt-1 font-serif text-2xl font-normal text-[#231F1D]">
                        {story.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#231F1D]/75">
                        {story.rationale}
                      </p>
                      <button
                        type="button"
                        onClick={() => setInspectTarget({ type: 'story', item: story })}
                        className="mt-3 text-xs font-medium text-[#231F1D] underline underline-offset-4 hover:text-[#7D8B78]"
                      >
                        Inspect &amp; Export Story
                      </button>
                    </div>
                  </article>
                ))}
              </div>

              <aside className="border border-[#E5DDD3] bg-[#EFE7DC]/70 p-7 lg:col-span-4">
                <p className="text-xs font-medium tracking-[0.1em] text-[#5B6956] uppercase">
                  Vertical Ergonomics
                </p>
                <h3 className="mt-2 font-serif text-2xl text-[#231F1D]">
                  Designed Around Thumb &amp; UI Safe Margins
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#231F1D]/80">
                  Toggle the IG Story Safe Zones button to inspect how every headline and CTA stays
                  clear of Instagram’s top profile bar (250px) and bottom swipe-up/link drawer
                  (340px).
                </p>

                <dl className="mt-6 space-y-4 border-t border-[#D8C3B3] pt-5 text-sm">
                  <div className="flex items-baseline justify-between">
                    <dt className="text-[#231F1D]/65">Canvas Dimensions</dt>
                    <dd className="font-medium text-[#231F1D] tabular-nums">1080 × 1920 px</dd>
                  </div>
                  <div className="flex items-baseline justify-between">
                    <dt className="text-[#231F1D]/65">Aspect Ratio</dt>
                    <dd className="font-medium text-[#231F1D] tabular-nums">9 : 16 Vertical</dd>
                  </div>
                  <div className="flex items-baseline justify-between">
                    <dt className="text-[#231F1D]/65">Top / Bottom Margins</dt>
                    <dd className="font-medium text-[#231F1D] tabular-nums">250 px / 340 px</dd>
                  </div>
                  <div className="flex items-baseline justify-between">
                    <dt className="text-[#231F1D]/65">Primary Action</dt>
                    <dd className="font-medium text-[#5B6956]">Discover Your Glow</dd>
                  </div>
                </dl>
              </aside>
            </div>
          </div>
        </section>

        {/* 07. PROMOTIONAL BANNER (1200 x 628 px) & CREATIVE VARIATIONS */}
        <section id="variations" className="border-t border-[#E5DDD3] bg-[#EFE7DC] py-16 lg:py-24">
          <div className="mx-auto max-w-[1360px] px-6 lg:px-12">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="text-xs font-medium tracking-[0.12em] text-[#5B6956] uppercase">
                  07. Promotional Banner (1200 × 628 px) &amp; Creative Variations
                </p>
                <h2 className="mt-2 font-serif text-3xl font-normal text-[#231F1D] sm:text-5xl">
                  Modular Headline &amp; Composition System
                </h2>
              </div>

              <button
                type="button"
                onClick={() =>
                  setInspectTarget({
                    type: 'banner',
                    item: {
                      ...activePreset,
                      headlineStyle,
                      composition,
                    },
                  })
                }
                className="inline-flex items-center gap-2 bg-[#1A1614] px-4 py-2.5 text-xs font-medium text-[#FAF7F2] transition-colors hover:bg-[#7D8B78] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#7D8B78]"
              >
                <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                Inspect &amp; Export Banner
              </button>
            </div>

            {/* Interactive Controls */}
            <div className="mt-8 grid grid-cols-1 gap-6 border border-[#D8C3B3] bg-[#FAF7F2] p-5 sm:p-6 lg:grid-cols-3">
              <div>
                <p className="text-xs font-semibold tracking-[0.08em] text-[#231F1D]/65 uppercase">
                  Campaign Preset
                </p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {BANNER_VARIATIONS.map((preset) => (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => handleSelectPreset(preset.id)}
                      className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        selectedPresetId === preset.id
                          ? 'bg-[#1A1614] text-[#FAF7F2]'
                          : 'border border-[#D8C3B3] bg-white text-[#231F1D] hover:bg-[#E8DDD0]'
                      }`}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold tracking-[0.08em] text-[#231F1D]/65 uppercase">
                  Headline Treatment
                </p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {(
                    [
                      { id: 'editorial-serif', label: 'Classic Editorial' },
                      { id: 'split-minimal', label: 'Dark Split Editorial' },
                      { id: 'sage-framed', label: 'Atelier Framed' },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setHeadlineStyle(opt.id)}
                      className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        headlineStyle === opt.id
                          ? 'bg-[#7D8B78] text-[#FAF7F2]'
                          : 'border border-[#D8C3B3] bg-white text-[#231F1D] hover:bg-[#E8DDD0]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold tracking-[0.08em] text-[#231F1D]/65 uppercase">
                  Product Composition
                </p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {(
                    [
                      { id: 'centered-plinth', label: 'Studio Plinth' },
                      { id: 'lifestyle-right', label: 'Morning Portrait' },
                      { id: 'macro-pan', label: 'Macro Droplets' },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setComposition(opt.id)}
                      className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        composition === opt.id
                          ? 'bg-[#7D8B78] text-[#FAF7F2]'
                          : 'border border-[#D8C3B3] bg-white text-[#231F1D] hover:bg-[#E8DDD0]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Live Rendered 1200 x 628 Banner */}
            <div className="mt-6 overflow-hidden border border-[#D8C3B3] shadow-[0_24px_60px_-15px_rgba(26,22,20,0.25)]">
              <BannerAdCanvas
                headlineStyle={headlineStyle}
                composition={composition}
                headline={activePreset.headline}
                supportingCopy={activePreset.supportingCopy}
                promoMessage={activePreset.promoMessage}
                cta={activePreset.cta}
              />
            </div>

            {/* 3 Variation Thumbnails */}
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {BANNER_VARIATIONS.map((preset) => {
                const isActive =
                  selectedPresetId === preset.id &&
                  headlineStyle === preset.headlineStyle &&
                  composition === preset.composition;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => handleSelectPreset(preset.id)}
                    className={`flex flex-col border p-3.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-[#7D8B78] ${
                      isActive
                        ? 'border-[#1A1614] bg-[#FAF7F2] shadow-md'
                        : 'border-[#D8C3B3] bg-[#FAF7F2]/60 hover:bg-[#FAF7F2]'
                    }`}
                  >
                    <div className="w-full overflow-hidden border border-[#E5DDD3]">
                      <BannerAdCanvas
                        headlineStyle={preset.headlineStyle}
                        composition={preset.composition}
                        headline={preset.headline}
                        supportingCopy={preset.supportingCopy}
                        promoMessage={preset.promoMessage}
                        cta={preset.cta}
                      />
                    </div>
                    <div className="mt-3 flex items-baseline justify-between gap-2">
                      <span className="font-serif text-xl text-[#231F1D]">{preset.label}</span>
                      <span className="text-[11px] text-[#5B6956] tabular-nums">1200 × 628</span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#231F1D]/75">
                      {preset.notes}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* 08. REALISTIC DEVICE MOCKUPS */}
        <section id="mockups" className="border-t border-[#E5DDD3] bg-[#FAF7F2] py-16 lg:py-24">
          <div className="mx-auto max-w-[1360px] px-6 lg:px-12">
            <div className="mb-12 max-w-2xl">
              <p className="text-xs font-medium tracking-[0.12em] text-[#7D8B78] uppercase">
                08. Realistic Device Mockups
              </p>
              <h2 className="mt-2 font-serif text-3xl font-normal text-[#231F1D] sm:text-5xl">
                In-Situ Social &amp; Editorial Placement Preview
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#231F1D]/75">
                Interact directly with the mobile viewport below to cycle Feed concepts, tap through
                animated Stories, preview the click-through product sheet, or switch Banner presets
                in the Desktop publication mockup.
              </p>
            </div>

            <DeviceMockups />
          </div>
        </section>
      </main>

      {/* Clean Editorial Footer */}
      <footer className="border-t border-[#E8DDD0]/15 bg-[#1A1614] py-10 text-[#E8DDD0]">
        <div className="mx-auto flex max-w-[1360px] flex-col items-start justify-between gap-4 px-6 text-xs sm:flex-row sm:items-center lg:px-12">
          <div className="flex flex-wrap items-center gap-3">
            <LumiereCrest className="h-5 w-5 text-[#D8C3B3]" />
            <span className="font-serif text-base font-medium tracking-[0.12em] text-[#FAF7F2] uppercase">
              Lumière Skincare
            </span>
            <span aria-hidden="true">·</span>
            <span className="text-[#E8DDD0]/70">
              Hydrating Serum Launch Campaign · US, UK &amp; Australia
            </span>
          </div>
          <a
            href="#top"
            className="font-medium text-[#FAF7F2] underline underline-offset-4 hover:text-[#D8C3B3]"
          >
            Back to Top
          </a>
        </div>
      </footer>

      <LightboxModal target={inspectTarget} onClose={() => setInspectTarget(null)} />
    </div>
  );
}
