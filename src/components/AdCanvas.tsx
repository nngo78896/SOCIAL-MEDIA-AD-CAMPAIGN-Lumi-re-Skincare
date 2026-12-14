import { ArrowUpRight } from 'lucide-react';
import {
  CAMPAIGN_IMAGES,
  type BannerComposition,
  type BannerHeadlineStyle,
  type FeedAdConcept,
  type StoryAdConcept,
} from '../data/campaignData';
import { EditorialImage } from './EditorialImage';
import { LumiereCrest } from './LumiereMark';

interface FeedAdCanvasProps {
  concept: FeedAdConcept;
  showGrid?: boolean;
  compact?: boolean;
}

export function FeedAdCanvas({ concept, showGrid = false, compact = false }: FeedAdCanvasProps) {
  return (
    <div className="relative aspect-square w-full overflow-hidden bg-[#1A1614] select-none">
      <EditorialImage
        src={concept.image}
        alt={concept.imageAlt}
        fallbackTitle={concept.title}
        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
      />

      {/* Concept 01: Product Focus — Architectural Editorial Frame */}
      {concept.id === 'product' && (
        <>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#1A1614]/55 via-transparent to-[#1A1614]/88" />
          <div
            className={`pointer-events-none absolute border border-[#FAF7F2]/30 ${
              compact ? 'inset-2.5' : 'inset-4'
            }`}
          />

          <div
            className={`absolute inset-x-0 top-0 flex items-center justify-between text-[#FAF7F2] ${
              compact ? 'p-4' : 'p-7'
            }`}
          >
            <div className="flex items-center gap-2">
              <LumiereCrest className={compact ? 'h-4 w-4' : 'h-5 w-5'} />
              <span className="font-serif text-xs tracking-[0.26em] uppercase sm:text-sm">
                Lumière
              </span>
            </div>
            <span className="text-[9px] font-medium tracking-[0.18em] text-[#E8DDD0] uppercase sm:text-[10px]">
              Serum No. 01 · 30 ml
            </span>
          </div>

          <div
            className={`absolute inset-x-0 bottom-0 flex flex-col items-start text-[#FAF7F2] ${
              compact ? 'p-4' : 'p-7'
            }`}
          >
            <p className="text-[9px] font-medium tracking-[0.2em] text-[#D8C3B3] uppercase sm:text-[10px]">
              Botanical Moisture Complex
            </p>
            <h4
              className={`mt-1.5 font-serif leading-[1.02] font-normal tracking-tight text-balance ${
                compact ? 'text-[19px]' : 'text-[26px] sm:text-[34px]'
              }`}
            >
              Hydration That <span className="italic text-[#E8DDD0]">Feels Like Luxury</span>
            </h4>
            <div className="mt-3 flex w-full items-center justify-between gap-3 border-t border-[#FAF7F2]/25 pt-3">
              <p
                className={`max-w-[24ch] text-[#FAF7F2]/85 ${
                  compact ? 'text-[10px]' : 'text-xs'
                }`}
              >
                {concept.supportingCopy}
              </p>
              <span
                className={`inline-flex shrink-0 items-center gap-1.5 bg-[#FAF7F2] font-medium text-[#1A1614] ${
                  compact ? 'px-2.5 py-1.5 text-[9px]' : 'px-4 py-2 text-[11px]'
                }`}
              >
                {concept.cta}
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </span>
            </div>
          </div>
        </>
      )}

      {/* Concept 02: Lifestyle Focus — Vogue Beauty Editorial Spread */}
      {concept.id === 'lifestyle' && (
        <>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1A1614]/90 via-[#1A1614]/25 to-[#1A1614]/35" />

          <div
            className={`absolute inset-x-0 top-0 flex items-center justify-between text-[#FAF7F2] ${
              compact ? 'p-4' : 'p-7'
            }`}
          >
            <span className="font-serif text-xs tracking-[0.26em] uppercase drop-shadow-xs sm:text-sm">
              Lumière
            </span>
            <span className="border border-[#FAF7F2]/40 bg-[#1A1614]/35 px-2.5 py-1 text-[9px] font-medium tracking-[0.16em] uppercase backdrop-blur-xs">
              Morning Ritual
            </span>
          </div>

          <div
            className={`absolute inset-x-0 bottom-0 text-[#FAF7F2] ${
              compact ? 'p-4' : 'p-7'
            }`}
          >
            <h4
              className={`font-serif leading-[1.03] font-normal text-balance ${
                compact ? 'text-[19px]' : 'text-[26px] sm:text-[32px]'
              }`}
            >
              Give Your Skin the <span className="italic text-[#E8DDD0]">Daily Moisture</span> It
              Deserves.
            </h4>
            <p className={`mt-1.5 text-[#FAF7F2]/80 ${compact ? 'text-[10px]' : 'text-xs'}`}>
              Weightless dewy comfort · Hyaluronic + Cold-Pressed Squalane
            </p>
            <div className="mt-3.5 flex items-center justify-between gap-2 border-t border-[#FAF7F2]/25 pt-3">
              <span className="text-[10px] tracking-[0.14em] text-[#D8C3B3] uppercase">
                US · UK · AU Edition
              </span>
              <span
                className={`inline-flex items-center gap-1.5 bg-[#7D8B78] font-medium text-[#FAF7F2] ${
                  compact ? 'px-2.5 py-1.5 text-[9px]' : 'px-4 py-2 text-[11px]'
                }`}
              >
                {concept.cta}
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </span>
            </div>
          </div>
        </>
      )}

      {/* Concept 03: Benefit Focus — Split Sensorial Editorial Card */}
      {concept.id === 'benefit' && (
        <>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#1A1614]/88 via-[#1A1614]/45 to-transparent" />
          <div
            className={`absolute inset-y-0 left-0 flex w-[80%] flex-col justify-between text-[#FAF7F2] ${
              compact ? 'p-4' : 'p-7'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <LumiereCrest className={compact ? 'h-4 w-4 text-[#D8C3B3]' : 'h-5 w-5 text-[#D8C3B3]'} />
              <div>
                <span className="block font-serif text-xs tracking-[0.24em] uppercase sm:text-sm">
                  Lumière
                </span>
                <span className="block text-[9px] tracking-[0.16em] text-[#D8C3B3] uppercase">
                  Triple-Weight Veil
                </span>
              </div>
            </div>

            <div>
              <div className="mb-2.5 h-px w-10 bg-[#D8C3B3]" />
              <h4
                className={`font-serif leading-[1.03] font-normal text-balance ${
                  compact ? 'text-[19px]' : 'text-[26px] sm:text-[33px]'
                }`}
              >
                Hydration That <span className="italic text-[#E8DDD0]">Feels Like Luxury</span>
              </h4>
              <p
                className={`mt-2 max-w-[26ch] text-[#FAF7F2]/85 ${
                  compact ? 'text-[10px]' : 'text-xs leading-relaxed'
                }`}
              >
                {concept.supportingCopy}
              </p>

              <div className="mt-4 flex items-center gap-3">
                <span
                  className={`inline-flex items-center gap-1.5 bg-[#FAF7F2] font-medium text-[#1A1614] ${
                    compact ? 'px-2.5 py-1.5 text-[9px]' : 'px-4 py-2 text-[11px]'
                  }`}
                >
                  {concept.cta}
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </span>
              </div>
            </div>
          </div>
        </>
      )}

      {showGrid && (
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-6 border border-dashed border-[#FAF7F2]/75" />
          <div className="absolute inset-y-0 left-1/3 w-px bg-[#FAF7F2]/35" />
          <div className="absolute inset-y-0 left-2/3 w-px bg-[#FAF7F2]/35" />
          <div className="absolute inset-x-0 top-1/3 h-px bg-[#FAF7F2]/35" />
          <div className="absolute inset-x-0 top-2/3 h-px bg-[#FAF7F2]/35" />
        </div>
      )}
    </div>
  );
}

interface StoryAdCanvasProps {
  story: StoryAdConcept;
  showGrid?: boolean;
  compact?: boolean;
}

export function StoryAdCanvas({ story, showGrid = false, compact = false }: StoryAdCanvasProps) {
  return (
    <div className="relative aspect-[9/16] w-full overflow-hidden bg-[#1A1614] select-none">
      {story.id === 'story-reveal' ? (
        <>
          <EditorialImage
            src={story.image}
            alt={story.imageAlt}
            fallbackTitle={story.title}
            className="h-full w-full object-cover"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#1A1614]/75 via-transparent to-[#1A1614]/90" />
          <div
            className={`pointer-events-none absolute border border-[#FAF7F2]/25 ${
              compact ? 'inset-2.5' : 'inset-4'
            }`}
          />

          <div
            className={`absolute inset-x-0 top-0 flex flex-col text-[#FAF7F2] ${
              compact ? 'p-4 pt-9' : 'p-6 pt-10'
            }`}
          >
            <div className="flex items-center justify-between text-[9px] tracking-[0.22em] uppercase">
              <span className="font-serif text-sm tracking-[0.24em]">Lumière</span>
              <span className="text-[#D8C3B3]">Serum No. 01</span>
            </div>
            <div className="mt-4 h-px w-8 bg-[#D8C3B3]" />
            <h4
              className={`mt-3 font-serif leading-[1.03] text-balance ${
                compact ? 'text-[22px]' : 'text-[30px] sm:text-[34px]'
              }`}
            >
              Hydration That <span className="italic text-[#E8DDD0]">Feels Like Luxury</span>
            </h4>
          </div>

          <div
            className={`absolute inset-x-0 bottom-0 flex flex-col items-center text-center text-[#FAF7F2] ${
              compact ? 'p-4 pb-6' : 'p-6 pb-8'
            }`}
          >
            <p className="text-[10px] font-medium tracking-[0.14em] text-[#D8C3B3] uppercase">
              {story.benefitLine}
            </p>
            <p className="mt-1.5 max-w-[26ch] text-xs text-[#FAF7F2]/85">
              {story.supportingCopy}
            </p>
            <span className="mt-4 inline-flex w-full max-w-[220px] items-center justify-center gap-1.5 bg-[#FAF7F2] px-4 py-2.5 text-xs font-medium text-[#1A1614] shadow-md">
              {story.cta}
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </div>
        </>
      ) : (
        <div className="flex h-full w-full flex-col bg-[#FAF7F2]">
          <div className="relative h-[56%] w-full overflow-hidden">
            <EditorialImage
              src={CAMPAIGN_IMAGES.feedLifestyle}
              alt={story.imageAlt}
              fallbackTitle={story.title}
              className="h-full w-full object-cover object-top"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#1A1614]/55 via-transparent to-[#1A1614]/35" />
            <div
              className={`absolute inset-x-0 top-0 flex items-center justify-between text-[#FAF7F2] ${
                compact ? 'p-4 pt-9' : 'p-5 pt-9'
              }`}
            >
              <span className="font-serif text-sm tracking-[0.24em] uppercase">Lumière</span>
              <span className="text-[9px] tracking-[0.18em] text-[#E8DDD0] uppercase">
                Daily Ritual
              </span>
            </div>
          </div>

          <div className="relative flex flex-1 flex-col justify-between bg-[#1A1614] p-5 pb-7 text-[#FAF7F2]">
            <div className="flex items-start gap-3.5">
              <div className="h-16 w-16 shrink-0 overflow-hidden border border-[#D8C3B3]/40">
                <EditorialImage
                  src={CAMPAIGN_IMAGES.feedBenefit}
                  alt="Macro silky serum droplets"
                  className="h-full w-full object-cover"
                />
              </div>
              <div>
                <p className="text-[9px] font-medium tracking-[0.16em] text-[#D8C3B3] uppercase">
                  Moisture Barrier Support
                </p>
                <h4
                  className={`mt-1 font-serif leading-[1.06] text-balance ${
                    compact ? 'text-[17px]' : 'text-[22px]'
                  }`}
                >
                  {story.headline}
                </h4>
              </div>
            </div>

            <div className="space-y-3 border-t border-[#FAF7F2]/15 pt-3">
              <p className="text-[11px] leading-relaxed text-[#E8DDD0]">{story.benefitLine}</p>
              <span className="flex w-full items-center justify-center gap-1.5 bg-[#7D8B78] px-4 py-2.5 text-xs font-medium text-[#FAF7F2]">
                {story.cta}
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </div>
          </div>
        </div>
      )}

      {showGrid && (
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-x-0 top-0 h-[13%] border-b border-dashed border-[#FAF7F2]/85 bg-[#1A1614]/35" />
          <div className="absolute inset-x-0 bottom-0 h-[18%] border-t border-dashed border-[#FAF7F2]/85 bg-[#1A1614]/35" />
          <div className="absolute inset-x-5 top-[13%] bottom-[18%] border border-dashed border-[#FAF7F2]/60" />
        </div>
      )}
    </div>
  );
}

interface BannerAdCanvasProps {
  headlineStyle: BannerHeadlineStyle;
  composition: BannerComposition;
  headline: string;
  supportingCopy: string;
  promoMessage: string;
  cta: string;
  showGrid?: boolean;
}

export function BannerAdCanvas({
  headlineStyle,
  composition,
  headline,
  supportingCopy,
  promoMessage,
  cta,
  showGrid = false,
}: BannerAdCanvasProps) {
  const imageSrc =
    composition === 'centered-plinth'
      ? CAMPAIGN_IMAGES.heroProduct
      : composition === 'lifestyle-right'
        ? CAMPAIGN_IMAGES.feedLifestyle
        : CAMPAIGN_IMAGES.feedBenefit;

  const isSplit = headlineStyle === 'split-minimal';
  const isSageFramed = headlineStyle === 'sage-framed';

  return (
    <div
      className={`relative aspect-[1200/628] w-full overflow-hidden select-none ${
        isSageFramed ? 'bg-[#1A1614] p-3 sm:p-5' : 'bg-[#FAF7F2]'
      }`}
    >
      <div className="relative flex h-full w-full overflow-hidden bg-[#FAF7F2]">
        {isSplit ? (
          <>
            <div className="flex w-[55%] flex-col justify-between bg-[#1A1614] p-5 text-[#FAF7F2] sm:p-8 lg:p-10">
              <div className="flex items-center justify-between text-[10px] tracking-[0.2em] text-[#D8C3B3] uppercase">
                <div className="flex items-center gap-2">
                  <LumiereCrest className="h-4 w-4 text-[#D8C3B3]" />
                  <span className="font-serif text-sm font-medium tracking-[0.22em] text-[#FAF7F2]">
                    Lumière
                  </span>
                </div>
                <span className="hidden sm:inline">30 ml Elixir</span>
              </div>

              <div>
                <p className="text-[10px] font-medium tracking-[0.14em] text-[#8FA089] uppercase sm:text-xs">
                  {promoMessage}
                </p>
                <h4 className="mt-2 font-serif text-xl leading-[1.04] text-[#FAF7F2] text-balance sm:text-3xl lg:text-[40px]">
                  {headline}
                </h4>
                <p className="mt-2.5 max-w-[38ch] text-xs leading-relaxed text-[#E8DDD0]/85 sm:text-sm">
                  {supportingCopy}
                </p>
              </div>

              <div>
                <span className="inline-flex items-center gap-2 bg-[#FAF7F2] px-4 py-2 text-xs font-medium text-[#1A1614] sm:px-5 sm:py-2.5">
                  {cta}
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>
            </div>

            <div className="relative h-full w-[45%] overflow-hidden bg-[#E8DDD0]">
              <EditorialImage
                src={imageSrc}
                alt="Lumière Skincare Hydrating Serum Campaign Composition"
                className="h-full w-full object-cover object-center"
              />
            </div>
          </>
        ) : (
          <div className="relative h-full w-full">
            <EditorialImage
              src={imageSrc}
              alt="Lumière Skincare Promotional Banner Visual"
              className={`h-full w-full object-cover ${
                composition === 'centered-plinth' ? 'object-center' : 'object-right'
              }`}
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#FAF7F2]/95 via-[#FAF7F2]/80 to-transparent sm:via-[#FAF7F2]/65" />

            <div className="absolute inset-y-0 left-0 flex w-[74%] flex-col justify-between p-5 sm:w-[60%] sm:p-8 lg:p-10">
              <div className="flex items-center gap-3 text-[10px] tracking-[0.2em] text-[#231F1D]/80 uppercase sm:text-xs">
                <LumiereCrest className="h-4 w-4 text-[#231F1D]" />
                <span className="font-serif text-sm font-semibold tracking-[0.24em] text-[#231F1D]">
                  Lumière
                </span>
                <span aria-hidden="true">·</span>
                <span className="hidden sm:inline">Botanical Hydrating Serum</span>
              </div>

              <div>
                <h4
                  className={`font-serif leading-[1.03] text-[#231F1D] text-balance ${
                    isSageFramed
                      ? 'text-xl italic sm:text-3xl lg:text-[42px]'
                      : 'text-xl sm:text-3xl lg:text-[42px]'
                  }`}
                >
                  {headline}
                </h4>
                <p className="mt-2 max-w-[36ch] text-xs leading-relaxed text-[#231F1D]/80 sm:text-sm">
                  {supportingCopy}
                </p>
                <p className="mt-2 text-[10px] font-medium tracking-[0.08em] text-[#5B6956] uppercase sm:text-xs">
                  {promoMessage}
                </p>
              </div>

              <div>
                <span
                  className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-[#FAF7F2] sm:px-5 sm:py-2.5 ${
                    isSageFramed ? 'bg-[#7D8B78]' : 'bg-[#1A1614]'
                  }`}
                >
                  {cta}
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>
            </div>
          </div>
        )}

        {showGrid && (
          <div className="pointer-events-none absolute inset-0 border-8 border-[#7D8B78]/30">
            <div className="h-full w-full border border-dashed border-[#FAF7F2]/60" />
          </div>
        )}
      </div>
    </div>
  );
}
