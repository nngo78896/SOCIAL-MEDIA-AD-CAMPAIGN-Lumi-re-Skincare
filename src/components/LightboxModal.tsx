import { useEffect, useState } from 'react';
import { Download, Grid3X3, X } from 'lucide-react';
import {
  CAMPAIGN_IMAGES,
  type BannerVariationPreset,
  type FeedAdConcept,
  type StoryAdConcept,
} from '../data/campaignData';
import { BannerAdCanvas, FeedAdCanvas, StoryAdCanvas } from './AdCanvas';

export type InspectTarget =
  | { type: 'feed'; item: FeedAdConcept }
  | { type: 'story'; item: StoryAdConcept }
  | { type: 'banner'; item: BannerVariationPreset }
  | null;

interface LightboxModalProps {
  target: InspectTarget;
  onClose: () => void;
}

export function LightboxModal({ target, onClose }: LightboxModalProps) {
  const [showGrid, setShowGrid] = useState(false);
  const [isExporting, setIsExporting] = useState(false);

  useEffect(() => {
    if (!target) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [target, onClose]);

  if (!target) return null;

  const isStory = target.type === 'story';
  const title =
    target.type === 'feed'
      ? target.item.title
      : target.type === 'story'
        ? target.item.title
        : target.item.label;
  const specs =
    target.type === 'feed'
      ? `${target.item.dimensions} · ${target.item.focusType}`
      : target.type === 'story'
        ? `${target.item.dimensions} · Instagram Story`
        : '1200 × 628 px · Promotional Banner';
  const rationale =
    target.type === 'feed'
      ? target.item.rationale
      : target.type === 'story'
        ? target.item.rationale
        : target.item.notes;

  const handleDownloadPreview = async () => {
    setIsExporting(true);
    try {
      const width = target.type === 'banner' ? 1200 : 1080;
      const height = target.type === 'story' ? 1920 : target.type === 'banner' ? 628 : 1080;
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const src =
        target.type === 'feed'
          ? target.item.image
          : target.type === 'story'
            ? target.item.image
            : target.item.composition === 'centered-plinth'
              ? CAMPAIGN_IMAGES.heroProduct
              : target.item.composition === 'lifestyle-right'
                ? CAMPAIGN_IMAGES.feedLifestyle
                : CAMPAIGN_IMAGES.feedBenefit;

      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.src = src;
      await new Promise<void>((resolve, reject) => {
        img.onload = () => resolve();
        img.onerror = () => reject(new Error('Failed to load image'));
      });

      // Cover crop
      const imgRatio = img.width / img.height;
      const canvasRatio = width / height;
      let drawW = width;
      let drawH = height;
      let offsetX = 0;
      let offsetY = 0;
      if (imgRatio > canvasRatio) {
        drawW = height * imgRatio;
        offsetX = (width - drawW) / 2;
      } else {
        drawH = width / imgRatio;
        offsetY = (height - drawH) / 2;
      }
      ctx.drawImage(img, offsetX, offsetY, drawW, drawH);

      // Editorial contrast gradient
      const grad = ctx.createLinearGradient(0, height * 0.35, 0, height);
      grad.addColorStop(0, 'rgba(26, 22, 20, 0)');
      grad.addColorStop(1, 'rgba(26, 22, 20, 0.85)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // Brand header
      ctx.fillStyle = '#FAF7F2';
      ctx.font = '500 28px Georgia, serif';
      ctx.fillText('LUMIÈRE', 64, 88);

      // Headline & Supporting Copy
      const headlineY = height - 180;
      ctx.font = '400 58px Georgia, serif';
      ctx.fillText(target.item.headline, 64, headlineY, width - 128);

      ctx.font = '400 24px sans-serif';
      ctx.fillStyle = '#E8DDD0';
      ctx.fillText(target.item.supportingCopy, 64, headlineY + 48, width - 128);

      // CTA block
      ctx.fillStyle = '#7D8B78';
      ctx.fillRect(64, headlineY + 78, 250, 52);
      ctx.fillStyle = '#FAF7F2';
      ctx.font = '500 20px sans-serif';
      ctx.fillText(target.item.cta, 96, headlineY + 111);

      const url = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.href = url;
      link.download = `lumiere-${target.type}-${width}x${height}.png`;
      link.click();
    } catch {
      // Silently ignore canvas failure
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A1614]/88 p-4 backdrop-blur-xs sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={`Inspect ${title}`}
      onClick={onClose}
    >
      <div
        className="relative grid max-h-[92vh] w-full max-w-5xl grid-cols-1 overflow-y-auto bg-[#FAF7F2] text-[#231F1D] shadow-2xl lg:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-center bg-[#1A1614] p-6 sm:p-10 lg:col-span-7">
          <div className={isStory ? 'w-full max-w-[300px] shadow-2xl' : 'w-full shadow-2xl'}>
            {target.type === 'feed' && (
              <FeedAdCanvas concept={target.item} showGrid={showGrid} />
            )}
            {target.type === 'story' && (
              <StoryAdCanvas story={target.item} showGrid={showGrid} />
            )}
            {target.type === 'banner' && (
              <BannerAdCanvas
                headlineStyle={target.item.headlineStyle}
                composition={target.item.composition}
                headline={target.item.headline}
                supportingCopy={target.item.supportingCopy}
                promoMessage={target.item.promoMessage}
                cta={target.item.cta}
                showGrid={showGrid}
              />
            )}
          </div>
        </div>

        <div className="flex flex-col justify-between border-t border-[#E5DDD3] p-6 sm:p-8 lg:col-span-5 lg:border-t-0 lg:border-l">
          <div>
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[#7D8B78]">{specs}</p>
                <h3 className="mt-1 font-serif text-3xl font-normal text-[#231F1D]">{title}</h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close inspector"
                className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#D8C3B3] text-[#231F1D] transition-colors hover:bg-[#E8DDD0] focus-visible:outline-2 focus-visible:outline-[#7D8B78]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-6 border-t border-[#E5DDD3] pt-5">
              <p className="text-xs font-semibold tracking-[0.08em] text-[#231F1D]/60 uppercase">
                Art Direction Rationale
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#231F1D]/85">{rationale}</p>
            </div>

            <div className="mt-6 space-y-3 border-t border-[#E5DDD3] pt-5 text-sm">
              <div>
                <span className="text-xs font-semibold tracking-[0.08em] text-[#231F1D]/60 uppercase">
                  Primary Headline
                </span>
                <p className="mt-0.5 font-serif text-xl text-[#231F1D]">{target.item.headline}</p>
              </div>
              <div>
                <span className="text-xs font-semibold tracking-[0.08em] text-[#231F1D]/60 uppercase">
                  Supporting Copy
                </span>
                <p className="mt-0.5 text-[#231F1D]/80">{target.item.supportingCopy}</p>
              </div>
              <div>
                <span className="text-xs font-semibold tracking-[0.08em] text-[#231F1D]/60 uppercase">
                  Action Callout
                </span>
                <p className="mt-0.5 font-medium text-[#7D8B78]">{target.item.cta}</p>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-2.5 border-t border-[#E5DDD3] pt-5">
            <button
              type="button"
              onClick={() => setShowGrid((prev) => !prev)}
              className={`inline-flex items-center gap-2 border px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#7D8B78] ${
                showGrid
                  ? 'border-[#7D8B78] bg-[#7D8B78] text-[#FAF7F2]'
                  : 'border-[#D8C3B3] bg-transparent text-[#231F1D] hover:bg-[#E8DDD0]/60'
              }`}
            >
              <Grid3X3 className="h-3.5 w-3.5" aria-hidden="true" />
              {showGrid ? 'Hide Grid' : 'Safe Zones'}
            </button>

            <button
              type="button"
              onClick={handleDownloadPreview}
              disabled={isExporting}
              className="inline-flex items-center gap-2 border border-[#1A1614] bg-[#1A1614] px-3.5 py-2 text-xs font-medium text-[#FAF7F2] transition-colors hover:bg-[#7D8B78] hover:border-[#7D8B78] disabled:opacity-60 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#7D8B78]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              {isExporting ? 'Exporting...' : 'Download PNG'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
