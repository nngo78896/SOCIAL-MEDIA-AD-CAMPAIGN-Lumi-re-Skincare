import { useEffect, useState } from 'react';
import {
  Bookmark,
  ChevronLeft,
  ChevronRight,
  Heart,
  MessageCircle,
  MoreHorizontal,
  Pause,
  Play,
  Send,
  Volume2,
  X,
} from 'lucide-react';
import {
  BANNER_VARIATIONS,
  CAMPAIGN_IMAGES,
  FEED_AD_CONCEPTS,
  STORY_AD_CONCEPTS,
} from '../data/campaignData';
import { BannerAdCanvas, FeedAdCanvas, StoryAdCanvas } from './AdCanvas';
import { EditorialImage } from './EditorialImage';

export function DeviceMockups() {
  const [mobileMode, setMobileMode] = useState<'feed' | 'story'>('feed');
  const [activeFeedIndex, setActiveFeedIndex] = useState(0);
  const [activeStoryIndex, setActiveStoryIndex] = useState(0);
  const [storyPlaying, setStoryPlaying] = useState(true);
  const [storyProgress, setStoryProgress] = useState(0);
  const [showInPhoneLanding, setShowInPhoneLanding] = useState(false);
  const [likedIds, setLikedIds] = useState<Record<string, boolean>>({});
  const [savedIds, setSavedIds] = useState<Record<string, boolean>>({});
  const [desktopBannerIndex, setDesktopBannerIndex] = useState(0);

  const activeFeed = FEED_AD_CONCEPTS[activeFeedIndex];
  const activeStory = STORY_AD_CONCEPTS[activeStoryIndex];
  const activeBanner = BANNER_VARIATIONS[desktopBannerIndex];

  const isLiked = Boolean(likedIds[activeFeed.id]);
  const isSaved = Boolean(savedIds[activeFeed.id]);

  useEffect(() => {
    if (mobileMode !== 'story' || !storyPlaying || showInPhoneLanding) {
      return;
    }
    const timer = window.setInterval(() => {
      setStoryProgress((prev) => {
        if (prev >= 100) {
          setActiveStoryIndex((idx) => (idx + 1) % STORY_AD_CONCEPTS.length);
          return 0;
        }
        return prev + 2.5;
      });
    }, 100);
    return () => window.clearInterval(timer);
  }, [mobileMode, storyPlaying, showInPhoneLanding]);

  const selectStory = (index: number) => {
    setActiveStoryIndex(index);
    setStoryProgress(0);
  };

  const toggleLike = () => {
    setLikedIds((prev) => ({ ...prev, [activeFeed.id]: !prev[activeFeed.id] }));
  };

  const toggleSave = () => {
    setSavedIds((prev) => ({ ...prev, [activeFeed.id]: !prev[activeFeed.id] }));
  };

  return (
    <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
      {/* Mobile Device Mockup */}
      <div className="flex flex-col items-center lg:col-span-5">
        <div className="mb-6 flex w-full max-w-[360px] items-center justify-between gap-3">
          <div className="flex items-center gap-1 bg-[#E8DDD0] p-1">
            <button
              type="button"
              onClick={() => {
                setMobileMode('feed');
                setShowInPhoneLanding(false);
              }}
              className={`px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#7D8B78] ${
                mobileMode === 'feed'
                  ? 'bg-[#1A1614] text-[#FAF7F2]'
                  : 'text-[#231F1D]/75 hover:text-[#231F1D]'
              }`}
            >
              Instagram Feed
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMode('story');
                setShowInPhoneLanding(false);
                setStoryProgress(0);
              }}
              className={`px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#7D8B78] ${
                mobileMode === 'story'
                  ? 'bg-[#1A1614] text-[#FAF7F2]'
                  : 'text-[#231F1D]/75 hover:text-[#231F1D]'
              }`}
            >
              Instagram Stories
            </button>
          </div>

          {mobileMode === 'feed' ? (
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() =>
                  setActiveFeedIndex((prev) =>
                    prev === 0 ? FEED_AD_CONCEPTS.length - 1 : prev - 1
                  )
                }
                aria-label="Previous feed concept"
                className="flex h-9 w-9 items-center justify-center border border-[#D8C3B3] text-[#231F1D] transition-colors hover:bg-[#E8DDD0] focus-visible:outline-2 focus-visible:outline-[#7D8B78]"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveFeedIndex((prev) => (prev + 1) % FEED_AD_CONCEPTS.length)
                }
                aria-label="Next feed concept"
                className="flex h-9 w-9 items-center justify-center border border-[#D8C3B3] text-[#231F1D] transition-colors hover:bg-[#E8DDD0] focus-visible:outline-2 focus-visible:outline-[#7D8B78]"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setStoryPlaying((p) => !p)}
                aria-label={storyPlaying ? 'Pause story playback' : 'Play story playback'}
                className="flex h-9 w-9 items-center justify-center border border-[#D8C3B3] text-[#231F1D] transition-colors hover:bg-[#E8DDD0] focus-visible:outline-2 focus-visible:outline-[#7D8B78]"
              >
                {storyPlaying ? (
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </button>
              <button
                type="button"
                onClick={() => selectStory(0)}
                className={`px-2.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  activeStoryIndex === 0
                    ? 'bg-[#1A1614] text-[#FAF7F2]'
                    : 'border border-[#D8C3B3] text-[#231F1D]'
                }`}
              >
                01
              </button>
              <button
                type="button"
                onClick={() => selectStory(1)}
                className={`px-2.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  activeStoryIndex === 1
                    ? 'bg-[#1A1614] text-[#FAF7F2]'
                    : 'border border-[#D8C3B3] text-[#231F1D]'
                }`}
              >
                02
              </button>
            </div>
          )}
        </div>

        {/* Studio-lit iPhone Frame */}
        <div className="relative w-full max-w-[344px] rounded-[46px] bg-gradient-to-b from-[#3A3532] via-[#1A1614] to-[#2C2724] p-[11px] shadow-[0_32px_70px_-15px_rgba(26,22,20,0.45)]">
          <div className="relative overflow-hidden rounded-[36px] bg-[#FAF7F2]">
            {/* Dynamic Island Top Notch */}
            <div className="flex items-center justify-between bg-[#FAF7F2] px-6 pt-3 pb-2 text-[11px] font-semibold text-[#1A1614] tabular-nums">
              <span>9:41</span>
              <div className="h-5 w-20 rounded-full bg-[#1A1614]" aria-hidden="true" />
              <span>5G</span>
            </div>

            {mobileMode === 'feed' ? (
              <div className="bg-[#FAF7F2]">
                <div className="flex items-center justify-between border-y border-[#E5DDD3] px-3.5 py-2.5">
                  <div className="flex items-center gap-2.5">
                    <div className="h-8 w-8 overflow-hidden rounded-full border border-[#D8C3B3]">
                      <EditorialImage
                        src={CAMPAIGN_IMAGES.feedProduct}
                        alt="Lumière Skincare avatar"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[#1A1614]">lumiereskin</p>
                      <p className="text-[10px] text-[#1A1614]/60">Sponsored</p>
                    </div>
                  </div>
                  <MoreHorizontal className="h-4 w-4 text-[#1A1614]/70" aria-hidden="true" />
                </div>

                <FeedAdCanvas concept={activeFeed} compact />

                <button
                  type="button"
                  onClick={() => setShowInPhoneLanding(true)}
                  className="flex w-full items-center justify-between bg-[#7D8B78] px-3.5 py-2.5 text-left text-[#FAF7F2] transition-colors hover:bg-[#1A1614]"
                >
                  <span className="text-xs font-medium">{activeFeed.cta}</span>
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <div className="px-3.5 py-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3.5">
                      <button
                        type="button"
                        onClick={toggleLike}
                        aria-label={isLiked ? 'Unlike post' : 'Like post'}
                        className="text-[#1A1614] transition-transform active:scale-95"
                      >
                        <Heart
                          className={`h-5 w-5 ${isLiked ? 'fill-[#7D8B78] text-[#7D8B78]' : ''}`}
                        />
                      </button>
                      <MessageCircle className="h-5 w-5 text-[#1A1614]" aria-hidden="true" />
                      <Send className="h-5 w-5 text-[#1A1614]" aria-hidden="true" />
                    </div>
                    <button
                      type="button"
                      onClick={toggleSave}
                      aria-label={isSaved ? 'Remove bookmark' : 'Bookmark post'}
                      className="text-[#1A1614]"
                    >
                      <Bookmark
                        className={`h-5 w-5 ${isSaved ? 'fill-[#1A1614] text-[#1A1614]' : ''}`}
                      />
                    </button>
                  </div>

                  <p className="mt-2 text-xs font-semibold text-[#1A1614] tabular-nums">
                    {isLiked ? '2,419 likes' : '2,418 likes'}
                  </p>
                  <p className="mt-1 line-clamp-3 text-[11px] leading-relaxed text-[#1A1614]/85">
                    <span className="font-semibold text-[#1A1614]">lumiereskin</span>{' '}
                    {activeFeed.caption}
                  </p>
                  <p className="mt-1.5 text-[10px] text-[#1A1614]/50">
                    Concept {activeFeedIndex + 1} of {FEED_AD_CONCEPTS.length} · Tap “Discover Your
                    Glow” bar to preview landing sheet
                  </p>
                </div>
              </div>
            ) : (
              <div className="relative bg-[#1A1614]">
                <div className="absolute inset-x-0 top-0 z-10 p-3">
                  <div className="grid grid-cols-2 gap-1">
                    {STORY_AD_CONCEPTS.map((s, idx) => (
                      <div key={s.id} className="h-0.5 overflow-hidden bg-[#FAF7F2]/35">
                        <div
                          className="h-full bg-[#FAF7F2] transition-all duration-100"
                          style={{
                            width:
                              idx < activeStoryIndex
                                ? '100%'
                                : idx === activeStoryIndex
                                  ? `${storyProgress}%`
                                  : '0%',
                          }}
                        />
                      </div>
                    ))}
                  </div>
                  <div className="mt-2.5 flex items-center justify-between text-[#FAF7F2]">
                    <div className="flex items-center gap-2">
                      <div className="h-7 w-7 overflow-hidden rounded-full border border-[#FAF7F2]/60">
                        <EditorialImage
                          src={CAMPAIGN_IMAGES.feedProduct}
                          alt="Lumière Skincare avatar"
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <span className="text-xs font-semibold drop-shadow-xs">lumiereskin</span>
                      <span className="text-[10px] text-[#FAF7F2]/80">Sponsored</span>
                    </div>
                    <Volume2 className="h-4 w-4 text-[#FAF7F2]/85" aria-hidden="true" />
                  </div>
                </div>

                <StoryAdCanvas story={activeStory} compact />

                {/* Interactive Story Tap Zones */}
                <button
                  type="button"
                  aria-label="Previous story"
                  onClick={() => selectStory(0)}
                  className="absolute inset-y-16 left-0 z-10 w-1/3 cursor-pointer bg-transparent"
                />
                <button
                  type="button"
                  aria-label="Next story"
                  onClick={() => selectStory(1)}
                  className="absolute top-16 right-0 bottom-20 z-10 w-2/3 cursor-pointer bg-transparent"
                />
                <button
                  type="button"
                  aria-label="Preview landing sheet from story CTA"
                  onClick={() => setShowInPhoneLanding(true)}
                  className="absolute inset-x-6 bottom-5 z-20 h-11 cursor-pointer bg-transparent"
                />
              </div>
            )}

            {/* In-Phone Funnel Landing Preview Drawer */}
            {showInPhoneLanding && (
              <div className="absolute inset-x-0 bottom-0 z-30 flex h-[78%] flex-col justify-between border-t border-[#D8C3B3] bg-[#FAF7F2] p-5 text-[#1A1614] shadow-2xl">
                <div>
                  <div className="flex items-center justify-between border-b border-[#E5DDD3] pb-3">
                    <span className="font-serif text-sm tracking-[0.18em] uppercase">
                      lumiereskin.com
                    </span>
                    <button
                      type="button"
                      onClick={() => setShowInPhoneLanding(false)}
                      aria-label="Close product landing preview"
                      className="flex h-7 w-7 items-center justify-center border border-[#D8C3B3]"
                    >
                      <X className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>

                  <div className="mt-4 flex gap-3.5">
                    <div className="h-20 w-20 shrink-0 overflow-hidden border border-[#E5DDD3]">
                      <EditorialImage
                        src={CAMPAIGN_IMAGES.feedProduct}
                        alt="Lumière Serum No. 01"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div>
                      <p className="text-[10px] font-medium tracking-[0.14em] text-[#7D8B78] uppercase">
                        Serum No. 01 · 30 ml
                      </p>
                      <h5 className="mt-0.5 font-serif text-xl leading-tight">
                        Lumière Hydrating Elixir
                      </h5>
                      <p className="mt-1 text-xs font-semibold tabular-nums">$68 USD · In Stock</p>
                    </div>
                  </div>

                  <p className="mt-4 text-xs leading-relaxed text-[#1A1614]/80">
                    Hydration That Feels Like Luxury. Give your skin the daily moisture it deserves
                    with triple-weight hyaluronic complex and plant squalane.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setShowInPhoneLanding(false)}
                  className="w-full bg-[#1A1614] py-2.5 text-xs font-medium text-[#FAF7F2]"
                >
                  Return to {mobileMode === 'feed' ? 'Instagram Feed' : 'Story'}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Desktop Browser / Editorial Placement Mockup */}
      <div className="lg:col-span-7">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-[#7D8B78]">
              Desktop Web &amp; Paid Display Placement · 1200 × 628 px
            </p>
            <h4 className="mt-1 font-serif text-2xl text-[#231F1D]">
              Editorial Magazine &amp; Meta Desktop Feed Context
            </h4>
          </div>

          <div className="flex items-center gap-1 bg-[#E8DDD0] p-1">
            {BANNER_VARIATIONS.map((variant, idx) => (
              <button
                key={variant.id}
                type="button"
                onClick={() => setDesktopBannerIndex(idx)}
                className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  desktopBannerIndex === idx
                    ? 'bg-[#1A1614] text-[#FAF7F2]'
                    : 'text-[#231F1D]/75 hover:text-[#231F1D]'
                }`}
              >
                {variant.label}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-hidden border border-[#D8C3B3] bg-white shadow-[0_24px_60px_-15px_rgba(35,31,29,0.18)]">
          {/* Minimal Browser Bar */}
          <div className="flex items-center justify-between border-b border-[#E5DDD3] bg-[#FAF7F2] px-4 py-3">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[#D8C3B3]" aria-hidden="true" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#E8DDD0]" aria-hidden="true" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#7D8B78]" aria-hidden="true" />
            </div>
            <div className="w-2/3 max-w-xs border border-[#E5DDD3] bg-white px-3 py-1 text-center text-[11px] text-[#231F1D]/65">
              atelierbeautyjournal.com/morning-skincare-edit
            </div>
            <span className="text-[10px] text-[#231F1D]/55 tabular-nums">1440px</span>
          </div>

          {/* Editorial Web Article Frame Containing the 1200x628 Ad Banner */}
          <div className="p-6 sm:p-8">
            <div className="flex items-center justify-between border-b border-[#E5DDD3] pb-4">
              <span className="font-serif text-lg tracking-wide text-[#231F1D]">
                The Morning Edit
              </span>
              <span className="text-[11px] text-[#231F1D]/60">
                Beauty · Skincare · New York / London / Sydney
              </span>
            </div>

            <div className="my-6 max-w-xl">
              <p className="font-serif text-2xl leading-snug text-[#231F1D]">
                Why Weightless Botanical Serums Are Replacing Heavy Winter Creams
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#231F1D]/65">
                Editors across London, New York, and Melbourne are simplifying morning routines
                to multi-molecular hydration layers that leave skin dewy beneath mineral SPF.
              </p>
            </div>

            {/* Live 1200 x 628 Sponsored Banner Placement */}
            <div className="border border-[#E5DDD3]">
              <BannerAdCanvas
                headlineStyle={activeBanner.headlineStyle}
                composition={activeBanner.composition}
                headline={activeBanner.headline}
                supportingCopy={activeBanner.supportingCopy}
                promoMessage={activeBanner.promoMessage}
                cta={activeBanner.cta}
              />
            </div>

            <div className="mt-3 flex items-center justify-between text-[11px] text-[#231F1D]/55">
              <span>Sponsored Placement · Lumière Skincare</span>
              <span>lumiereskin.com</span>
            </div>
          </div>
        </div>

        {/* Multi-Market Adaptation Summary */}
        <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[#D8C3B3] pt-6 sm:grid-cols-3">
          <div>
            <p className="text-xs font-medium text-[#7D8B78]">United States</p>
            <p className="mt-1 text-sm font-medium text-[#231F1D]">Clean Luxury Editorial</p>
            <p className="mt-1 text-xs leading-relaxed text-[#231F1D]/70">
              Emphasis on daily comfort and translucent glow for Meta &amp; Instagram Reels placements.
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-[#7D8B78]">United Kingdom</p>
            <p className="mt-1 text-sm font-medium text-[#231F1D]">Understated Rituals</p>
            <p className="mt-1 text-xs leading-relaxed text-[#231F1D]/70">
              Refined serif tone and travertine restraint aligned with boutique department store aesthetics.
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-[#7D8B78]">Australia</p>
            <p className="mt-1 text-sm font-medium text-[#231F1D]">Sunlit Dew &amp; Botanicals</p>
            <p className="mt-1 text-xs leading-relaxed text-[#231F1D]/70">
              Morning light and weightless moisture appeal to coastal climates and minimal routines.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
