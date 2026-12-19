import { useEffect } from 'react';
import { X } from 'lucide-react';
import {
  GALLERY_INSTRUMENTS,
  GalleryInstrument,
  STUDIO_SHOWCASE_PHOTOS,
  StudioPhotoItem,
} from '../data/slidesData';
import type { InstrumentId } from '../utils/instrumentAudio';
import { InstrumentVibeButton } from './InstrumentVibeButton';
import type { RevealState } from './SlideCanvas';

export interface PreviewMediaItem {
  title: string;
  subtitle: string;
  detail: string;
  image: string;
  alt: string;
  objectPosition?: string;
  useStudioBlend?: boolean;
  instrumentId?: InstrumentId;
}

interface InstrumentGalleryProps {
  revealState: RevealState;
  activeInstrumentId: InstrumentId | null;
  loadingInstrumentId: InstrumentId | null;
  onToggleInstrument: (id: InstrumentId) => void;
  onSelectPreview: (item: PreviewMediaItem) => void;
}

/**
 * Balanced 5x2 showcase section presenting 10 pro-level studio musical instruments
 * with smooth scroll-down / scroll-up reveal animations, unified studio color mixing,
 * and live real-sampled playback per card.
 */
export function InstrumentGallerySection({
  revealState,
  activeInstrumentId,
  loadingInstrumentId,
  onToggleInstrument,
  onSelectPreview,
}: InstrumentGalleryProps) {
  const openInstrument = (instrument: GalleryInstrument) => {
    onSelectPreview({
      title: instrument.name,
      subtitle: instrument.family,
      detail: instrument.detail,
      image: instrument.image,
      alt: instrument.alt,
      objectPosition: '50% 50%',
      useStudioBlend: false,
      instrumentId: instrument.id as InstrumentId,
    });
  };

  return (
    <div
      data-reveal={revealState}
      className="relative w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 pt-20 pb-16 lg:pt-[88px] lg:pb-24"
    >
      <div
        className="ambient-color-mix-studio absolute rounded-full -z-0"
        style={{ left: '10%', top: '18%', width: '80%', height: '64%' }}
        aria-hidden="true"
      />

      <div className="relative z-10 flex flex-col gap-7 lg:gap-8">
        <div
          data-reveal={revealState}
          className="scroll-reveal flex flex-col lg:flex-row lg:items-end justify-between gap-4"
        >
          <h2 className="m-0 text-white tracking-[-0.02em] leading-[1.03]">
            <span className="block text-[28px] sm:text-[36px] lg:text-[40px] font-light">
              Studio
            </span>
            <span className="block text-[36px] sm:text-[46px] lg:text-[54px] font-bold mt-1">
              Instrument Collection
            </span>
          </h2>
          <p className="m-0 text-[#f0f0f0]/80 text-[15px] sm:text-[16px] leading-[1.55] max-w-[420px]">
            Ten signature instruments graded in cohesive studio light. Select any card to preview full resolution and sound role.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {GALLERY_INSTRUMENTS.map((instrument, idx) => {
            const instrumentId = instrument.id as InstrumentId;
            const isPlaying = activeInstrumentId === instrumentId;
            return (
              <div
                key={instrument.id}
                role="button"
                tabIndex={0}
                onClick={() => openInstrument(instrument)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openInstrument(instrument);
                  }
                }}
                data-reveal={revealState}
                className={`scroll-reveal group text-left rounded-[24px] bg-[#070914] p-3 flex flex-col gap-3 cursor-pointer border border-white/10 hover:border-[#0019ff]/80 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0019ff] ${isPlaying ? 'vibe-card-active' : ''}`}
                style={{ transitionDelay: `${(idx % 5) * 60}ms` }}
              >
                <div className="relative w-full aspect-4/3 rounded-[16px] overflow-hidden bg-black">
                  <img
                    src={instrument.image}
                    alt={instrument.alt}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    draggable={false}
                    className="w-full h-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.05]"
                  />
                  <div
                    className="photo-edge-blend-studio absolute inset-0 opacity-85"
                    aria-hidden="true"
                  />
                  <div className="absolute right-2 bottom-2 z-10">
                    <InstrumentVibeButton
                      instrumentId={instrumentId}
                      isPlaying={isPlaying}
                      isLoading={loadingInstrumentId === instrumentId}
                      onToggle={onToggleInstrument}
                      size="sm"
                    />
                  </div>
                </div>

                <div className="px-1 pb-1 flex flex-col gap-1 min-w-0">
                  <span className="text-[11px] font-medium text-[#6677ff] tracking-[0.02em]">
                    {instrument.family}
                  </span>
                  <h3 className="m-0 text-[16px] font-bold text-white leading-tight truncate">
                    {instrument.name}
                  </h3>
                  <p className="m-0 text-[12px] leading-[1.45] text-white/70 line-clamp-2">
                    {instrument.summary}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

interface StudioShowcaseProps {
  revealState: RevealState;
  onSelectPreview: (item: PreviewMediaItem) => void;
}

/**
 * Side-by-side color-blended showcase for the user's two uploaded recording-studio photos,
 * placed near the end of the presentation with cobalt + warm studio-amber ambient glow.
 */
export function StudioShowcaseSection({
  revealState,
  onSelectPreview,
}: StudioShowcaseProps) {
  const openStudioPhoto = (photo: StudioPhotoItem) => {
    onSelectPreview({
      title: photo.title,
      subtitle: photo.subtitle,
      detail: photo.detail,
      image: photo.image,
      alt: photo.alt,
      objectPosition: photo.objectPosition,
      useStudioBlend: true,
    });
  };

  return (
    <div
      data-reveal={revealState}
      className="relative w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 pt-16 pb-20 lg:pt-20 lg:pb-24"
    >
      <div
        className="ambient-color-mix-studio absolute rounded-full -z-0"
        style={{ left: '6%', top: '12%', width: '88%', height: '76%' }}
        aria-hidden="true"
      />

      <div className="relative z-10 flex flex-col gap-8 lg:gap-10">
        <div
          data-reveal={revealState}
          className="scroll-reveal flex flex-col lg:flex-row lg:items-end justify-between gap-4"
        >
          <h2 className="m-0 text-white tracking-[-0.02em] leading-[1.03]">
            <span className="block text-[28px] sm:text-[36px] lg:text-[40px] font-light">
              Inside
            </span>
            <span className="block text-[36px] sm:text-[46px] lg:text-[54px] font-bold mt-1">
              Alex Shreesh Studio
            </span>
          </h2>
          <p className="m-0 text-[#f0f0f0]/80 text-[15px] sm:text-[16px] leading-[1.55] max-w-[440px]">
            Real recording-booth moments color-blended with cobalt blue and warm studio light to match the entire instrument collection.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {STUDIO_SHOWCASE_PHOTOS.map((photo, idx) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => openStudioPhoto(photo)}
              data-reveal={revealState}
              className="scroll-reveal group text-left rounded-[30px] bg-[#060812] p-3.5 flex flex-col gap-4 cursor-pointer border border-white/12 hover:border-[#0019ff]/80 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0019ff]"
              style={{ transitionDelay: `${idx * 100}ms` }}
            >
              <div className="relative w-full aspect-[3/2] rounded-[22px] overflow-hidden bg-black">
                <img
                  src={photo.image}
                  alt={photo.alt}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  draggable={false}
                  className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.04]"
                  style={{ objectPosition: photo.objectPosition }}
                />
                <div
                  className="photo-edge-blend-studio absolute inset-0"
                  aria-hidden="true"
                />
              </div>

              <div className="px-2 pb-1.5 flex items-baseline justify-between gap-4">
                <h3 className="m-0 text-[20px] sm:text-[22px] font-bold text-white leading-tight truncate">
                  {photo.title}
                </h3>
                <span className="text-[12px] sm:text-[13px] font-medium text-[#8b98ff] whitespace-nowrap shrink-0">
                  {photo.subtitle}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

interface MediaLightboxModalProps {
  item: PreviewMediaItem;
  activeInstrumentId: InstrumentId | null;
  loadingInstrumentId: InstrumentId | null;
  onToggleInstrument: (id: InstrumentId) => void;
  onClose: () => void;
}

/**
 * Shared accessible lightbox modal used for both the 10-instrument collection
 * and the 2-photo creator studio showcase.
 */
export function MediaLightboxModal({
  item,
  activeInstrumentId,
  loadingInstrumentId,
  onToggleInstrument,
  onClose,
}: MediaLightboxModalProps) {
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-labelledby="media-lightbox-title"
      onClick={onClose}
    >
      <div
        className="modal-enter w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-[32px] border border-white/25 bg-[#05060c] p-5 sm:p-7 flex flex-col gap-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative w-full aspect-[3/2] rounded-[22px] overflow-hidden bg-black">
          <img
            src={item.image}
            alt={item.alt}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
            style={{ objectPosition: item.objectPosition ?? '50% 50%' }}
          />
          <div
            className={
              item.useStudioBlend
                ? 'photo-edge-blend-studio absolute inset-0'
                : 'photo-edge-blend absolute inset-0'
            }
            aria-hidden="true"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close preview"
            className="absolute top-3 right-3 w-10 h-10 rounded-full bg-black/75 border border-white/25 flex items-center justify-center text-white hover:bg-white hover:text-black transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex flex-col gap-2 px-1">
          <span className="text-xs font-medium text-[#6677ff]">
            {item.subtitle}
          </span>
          <h3
            id="media-lightbox-title"
            className="m-0 text-2xl sm:text-3xl font-bold text-white tracking-[-0.02em]"
          >
            {item.title}
          </h3>
          <p className="m-0 text-[15px] leading-relaxed text-white/80 pt-1">
            {item.detail}
          </p>
        </div>

        <div className="flex items-center justify-between gap-3 pt-1">
          {item.instrumentId ? (
            <InstrumentVibeButton
              instrumentId={item.instrumentId}
              isPlaying={activeInstrumentId === item.instrumentId}
              isLoading={loadingInstrumentId === item.instrumentId}
              onToggle={onToggleInstrument}
              size="md"
            />
          ) : (
            <span />
          )}

          <button
            type="button"
            onClick={onClose}
            className="rounded-full bg-[#0019ff] px-7 py-2.5 text-sm font-bold text-white hover:bg-[#1e35ff] transition-colors cursor-pointer min-h-[44px]"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
