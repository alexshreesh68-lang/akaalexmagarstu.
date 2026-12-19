import { useId } from 'react';
import { INSTRUMENT_PHOTOS, OWNER_BRAND, OWNER_PHOTOS, SlideMeta } from '../data/slidesData';
import type { InstrumentId } from '../utils/instrumentAudio';
import { ActionPill, ChevronPair, SingleChevron } from './Graphics';
import { InstrumentVibeButton } from './InstrumentVibeButton';

export type RevealState = 'visible' | 'above' | 'below';

interface SlideCanvasProps {
  slide: SlideMeta;
  revealState: RevealState;
  activeInstrumentId: InstrumentId | null;
  loadingInstrumentId: InstrumentId | null;
  onToggleInstrument: (id: InstrumentId) => void;
  onOpenDetail: (slide: SlideMeta) => void;
  onOpenContact: () => void;
}

/**
 * Real photo clipped into the exact organic notched frame (Slides 02 & 12),
 * preserving natural background colors with subtle ambient blue-black edge blending.
 */
function NotchedPhoto({
  src,
  alt,
  className = '',
  style,
  rimRectStyle,
  preserveAspectRatio = 'xMidYMid slice',
}: {
  src: string;
  alt: string;
  className?: string;
  style?: React.CSSProperties;
  rimRectStyle?: React.CSSProperties;
  preserveAspectRatio?: string;
}) {
  const uid = useId().replace(/:/g, '');
  const clipId = `notchedClip-${uid}`;
  const vigId = `notchedVig-${uid}`;
  const rimId = `notchedRim-${uid}`;
  return (
    <svg
      viewBox="0 0 720 640"
      className={className}
      style={style}
      role="img"
      aria-label={alt}
    >
      <defs>
        <clipPath id={clipId}>
          <path d="M 88 0 L 632 0 C 681 0 720 39 720 88 L 720 264 C 720 302 696 334 662 346 C 632 356 614 385 614 416 L 614 552 C 614 601 575 640 526 640 L 88 640 C 39 640 0 601 0 552 L 0 88 C 0 39 39 0 88 0 Z" />
        </clipPath>
        <radialGradient id={vigId} cx="50%" cy="38%" r="72%">
          <stop offset="52%" stopColor="#000000" stopOpacity="0" />
          <stop offset="82%" stopColor="#000926" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.72" />
        </radialGradient>
        <linearGradient id={rimId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0019ff" stopOpacity="0.16" />
          <stop offset="45%" stopColor="#000000" stopOpacity="0" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.32" />
        </linearGradient>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        <rect width="720" height="640" fill="#060812" />
        <image
          href={src}
          width="720"
          height="640"
          preserveAspectRatio={preserveAspectRatio}
        />
        <rect width="720" height="640" fill={`url(#${vigId})`} />
        <rect width="720" height="640" fill={`url(#${rimId})`} style={rimRectStyle} />
      </g>
    </svg>
  );
}

/**
 * Real photo clipped into the inverted-L rounded frame (Slide 04).
 */
function InvertedLPhoto({
  src,
  alt,
  style,
}: {
  src: string;
  alt: string;
  style?: React.CSSProperties;
}) {
  const uid = useId().replace(/:/g, '');
  const clipId = `invLClip-${uid}`;
  const vigId = `invLVig-${uid}`;
  return (
    <svg viewBox="0 0 820 390" style={style} role="img" aria-label={alt}>
      <defs>
        <clipPath id={clipId}>
          <path d="M 70 0 L 750 0 C 789 0 820 31 820 70 L 820 218 C 820 250 806 280 782 301 L 700 370 C 684 383 664 390 643 390 L 386 390 C 344 390 310 356 310 314 C 310 296 296 282 278 282 L 70 282 C 31 282 0 251 0 212 L 0 70 C 0 31 31 0 70 0 Z" />
        </clipPath>
        <radialGradient id={vigId} cx="52%" cy="32%" r="72%">
          <stop offset="50%" stopColor="#000000" stopOpacity="0" />
          <stop offset="82%" stopColor="#000926" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.72" />
        </radialGradient>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        <rect width="820" height="390" fill="#060812" />
        <image
          href={src}
          x="-60"
          y="-135"
          width="980"
          height="551"
          preserveAspectRatio="xMinYMax slice"
        />
        <rect width="820" height="390" fill={`url(#${vigId})`} />
      </g>
    </svg>
  );
}

/**
 * Real photo clipped into the rounded pentagon/hexagon frame (Slide 06).
 */
function HexagonPhoto({
  src,
  alt,
  style,
}: {
  src: string;
  alt: string;
  style?: React.CSSProperties;
}) {
  const uid = useId().replace(/:/g, '');
  const clipId = `hexClip-${uid}`;
  const vigId = `hexVig-${uid}`;
  const rimId = `hexRim-${uid}`;
  return (
    <svg viewBox="0 0 680 650" style={style} role="img" aria-label={alt}>
      <defs>
        <clipPath id={clipId}>
          <path d="M 248 16 C 272 6 298 0 326 0 L 502 0 C 556 0 604 30 628 78 L 664 152 C 684 192 684 240 680 286 L 680 546 C 680 604 634 650 576 650 L 320 650 C 266 650 216 624 186 580 L 28 360 C -6 312 -8 248 24 198 L 116 68 C 148 24 198 16 248 16 Z" />
        </clipPath>
        <radialGradient id={vigId} cx="52%" cy="34%" r="72%">
          <stop offset="52%" stopColor="#000000" stopOpacity="0" />
          <stop offset="84%" stopColor="#000926" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.72" />
        </radialGradient>
        <linearGradient id={rimId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0019ff" stopOpacity="0.14" />
          <stop offset="50%" stopColor="#000000" stopOpacity="0" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.28" />
        </linearGradient>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        <rect width="680" height="650" fill="#060812" />
        <image
          href={src}
          width="680"
          height="650"
          preserveAspectRatio="xMidYMid slice"
        />
        <rect width="680" height="650" fill={`url(#${vigId})`} />
        <rect width="680" height="650" fill={`url(#${rimId})`} />
      </g>
    </svg>
  );
}

/**
 * Real HTML portrait card with authentic natural color and soft cobalt/black edge blend.
 */
function BlendedPhotoCard({
  src,
  alt,
  objectPosition = '50% 18%',
  className = '',
}: {
  src: string;
  alt: string;
  objectPosition?: string;
  className?: string;
}) {
  return (
    <div className={`relative overflow-hidden bg-[#050711] ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        draggable={false}
        className="w-full h-full object-cover select-none pointer-events-none block"
        style={{ objectPosition }}
      />
      <div className="photo-edge-blend absolute inset-0" aria-hidden="true" />
    </div>
  );
}

/**
 * Exact 1920x1080 desktop slide layout with all circles removed,
 * user's real uploaded photos blended naturally into the black + blue background,
 * and bidirectional scroll-down / scroll-up reveal animations.
 */
export function DesktopSlideCanvas({
  slide,
  revealState,
  activeInstrumentId,
  loadingInstrumentId,
  onToggleInstrument,
  onOpenDetail,
  onOpenContact,
}: SlideCanvasProps) {
  switch (slide.page) {
    /* ────────────────────── PAGE 01: Alex Shreesh Studio ────────────────────── */
    case 1:
      return (
        <div className="absolute inset-0" data-reveal={revealState}>
          <div
            className="ambient-color-mix-studio absolute rounded-full"
            style={{ left: '96px', top: '216px', width: '760px', height: '650px' }}
            aria-hidden="true"
          />

          <ChevronPair
            className="chevron-reveal-left"
            style={{
              position: 'absolute',
              left: '-224px',
              top: '238px',
              width: '1044px',
              height: '734px',
            }}
          />

          <div
            data-reveal={revealState}
            className="scroll-reveal absolute"
            style={{ left: '148px', top: '286px', width: '660px', height: '504px' }}
          >
            <div className="relative w-full h-full rounded-[44px] overflow-hidden bg-[#050711] border border-white/18 shadow-2xl">
              <img
                src={OWNER_PHOTOS.studioSeated}
                alt="Alex Shreesh seated inside the recording booth wearing a cap surrounded by studio gear"
                referrerPolicy="no-referrer"
                draggable={false}
                className="w-full h-full object-cover select-none pointer-events-none block"
                style={{ objectPosition: '50% 18%' }}
              />
              <div className="photo-edge-blend-studio absolute inset-0" aria-hidden="true" />
            </div>
          </div>

          <div
            className="absolute"
            style={{ left: '892px', top: '326px', width: '890px' }}
          >
            <h1
              data-reveal={revealState}
              className="scroll-reveal m-0 text-white tracking-[-0.02em] leading-[1.03]"
            >
              <span className="block text-[114px] font-light whitespace-nowrap">
                {slide.titleLight}
              </span>
              <span className="block text-[142px] font-bold mt-[6px]">
                {slide.titleBold}
              </span>
            </h1>

            <p
              data-reveal={revealState}
              className="scroll-reveal scroll-reveal-delay-1 mt-[48px] text-[#f0f0f0] text-[29px] font-normal leading-[1.3] text-justify"
              style={{ width: '838px' }}
            >
              {slide.body}
            </p>
          </div>
        </div>
      );

    /* ───────────────────── PAGE 02: Understanding Logistics ───────────────────── */
    case 2:
      return (
        <div className="absolute inset-0" data-reveal={revealState}>
          <div
            className="ambient-color-mix absolute rounded-full"
            style={{ left: '68px', top: '190px', width: '860px', height: '740px' }}
            aria-hidden="true"
          />

          <SingleChevron
            className="chevron-reveal-left"
            style={{
              position: 'absolute',
              left: '-66px',
              top: '162px',
              width: '238px',
              height: '290px',
            }}
          />

          <div
            data-reveal={revealState}
            className="scroll-reveal absolute"
            style={{ left: '148px', top: '250px', width: '720px', height: '640px' }}
          >
            <NotchedPhoto
              src={OWNER_PHOTOS.studioSeated}
              alt="Alex Shreesh seated inside the recording booth wearing a cap surrounded by studio gear"
              className="w-full h-full block"
              rimRectStyle={{ color: '#0b0707' }}
              preserveAspectRatio="xMidYMin slice"
            />
            <div className="absolute left-[34px] bottom-[34px]">
              <InstrumentVibeButton
                instrumentId="acoustic-guitar"
                isPlaying={activeInstrumentId === 'acoustic-guitar'}
                isLoading={loadingInstrumentId === 'acoustic-guitar'}
                onToggle={onToggleInstrument}
                size="slide"
              />
            </div>
          </div>

          <ChevronPair
            direction="left"
            className="chevron-reveal-right"
            style={{
              position: 'absolute',
              left: '1542px',
              top: '828px',
              width: '490px',
              height: '330px',
            }}
          />

          <div
            className="absolute"
            style={{ left: '992px', top: '312px', width: '800px' }}
          >
            <h1
              data-reveal={revealState}
              className="scroll-reveal m-0 text-white tracking-[-0.02em] leading-[1.05]"
            >
              <span className="block text-[104px] font-light">{slide.titleLight}</span>
              <span className="block text-[134px] font-bold mt-[14px]">
                {slide.titleBold}
              </span>
            </h1>

            <p
              data-reveal={revealState}
              className="scroll-reveal scroll-reveal-delay-1 mt-[54px] text-[#f0f0f0] text-[29px] font-normal leading-[1.28] text-justify"
              style={{ width: '724px' }}
            >
              {slide.body}
            </p>
          </div>
        </div>
      );

    /* ─────────────────────── PAGE 03: Types of Logistics ──────────────────────── */
    case 3:
      return (
        <div className="absolute inset-0" data-reveal={revealState}>
          <ChevronPair
            direction="left"
            className="chevron-reveal-right"
            style={{
              position: 'absolute',
              left: '1046px',
              top: '238px',
              width: '1020px',
              height: '724px',
            }}
          />

          <div
            className="absolute"
            style={{ left: '158px', top: '286px', width: '790px' }}
          >
            <h1
              data-reveal={revealState}
              className="scroll-reveal m-0 text-white tracking-[-0.02em] leading-[1.03]"
            >
              <span className="block text-[126px] font-light">{slide.titleLight}</span>
              <span className="block text-[118px] font-bold mt-[10px]">
                {slide.titleBold}
              </span>
            </h1>

            <p
              data-reveal={revealState}
              className="scroll-reveal scroll-reveal-delay-1 mt-[48px] text-[#f0f0f0] text-[28px] font-normal leading-[1.28] text-justify"
              style={{ width: '724px' }}
            >
              {slide.body}
            </p>

            <div
              data-reveal={revealState}
              className="scroll-reveal scroll-reveal-delay-2 mt-[46px]"
            >
              <ActionPill label="Know More" onClick={() => onOpenDetail(slide)} />
            </div>
          </div>
        </div>
      );

    /* ─────────────────── PAGE 04: The Importance of Logistics ─────────────────── */
    case 4:
      return (
        <div className="absolute inset-0" data-reveal={revealState}>
          <div
            className="ambient-color-mix absolute rounded-full"
            style={{ left: '920px', top: '188px', width: '940px', height: '520px' }}
            aria-hidden="true"
          />

          <ChevronPair
            className="chevron-reveal-right"
            style={{
              position: 'absolute',
              left: '1180px',
              top: '576px',
              width: '720px',
              height: '434px',
            }}
          />

          <div
            data-reveal={revealState}
            className="scroll-reveal absolute"
            style={{ left: '994px', top: '248px', width: '820px', height: '390px' }}
          >
            <InvertedLPhoto
              src={INSTRUMENT_PHOTOS.grandPiano}
              alt="Grand piano black and ivory keys lit with subtle cobalt blue studio glow"
            />
            <div className="absolute left-[30px] top-[28px]">
              <InstrumentVibeButton
                instrumentId="grand-piano"
                isPlaying={activeInstrumentId === 'grand-piano'}
                isLoading={loadingInstrumentId === 'grand-piano'}
                onToggle={onToggleInstrument}
                size="slide"
              />
            </div>
          </div>

          <p
            data-reveal={revealState}
            className="scroll-reveal scroll-reveal-delay-1 absolute text-[#f0f0f0] text-[28px] font-normal leading-[1.28] text-justify"
            style={{ left: '182px', top: '266px', width: '652px' }}
          >
            {slide.body}
          </p>

          <div
            className="absolute"
            style={{ left: '148px', top: '650px', width: '1080px' }}
          >
            <h1
              data-reveal={revealState}
              className="scroll-reveal m-0 text-white tracking-[-0.02em] leading-[1.06]"
            >
              <span className="block text-[112px] font-light">{slide.titleLight}</span>
              <span className="block text-[134px] font-bold mt-[6px]">
                {slide.titleBold}
              </span>
            </h1>
          </div>
        </div>
      );

    /* ─────────────────── PAGE 05: Supply Chain and Logistics ──────────────────── */
    case 5:
      return (
        <div className="absolute inset-0" data-reveal={revealState}>
          <ChevronPair
            className="chevron-reveal-left"
            style={{
              position: 'absolute',
              left: '-118px',
              top: '214px',
              width: '396px',
              height: '214px',
            }}
          />

          <ChevronPair
            className="chevron-reveal-right"
            style={{
              position: 'absolute',
              left: '1506px',
              top: '758px',
              width: '332px',
              height: '218px',
            }}
          />

          <div
            className="absolute inset-x-0 flex flex-col items-center text-center"
            style={{ top: '314px' }}
          >
            <h1
              data-reveal={revealState}
              className="scroll-reveal m-0 text-white tracking-[-0.02em] leading-[1.03]"
            >
              <span className="block text-[124px] font-light">{slide.titleLight}</span>
              <span className="block text-[134px] font-bold mt-[8px]">
                {slide.titleBold}
              </span>
            </h1>

            <p
              data-reveal={revealState}
              className="scroll-reveal scroll-reveal-delay-1 mt-[46px] text-[#f0f0f0] text-[28px] font-normal leading-[1.28]"
              style={{ width: '886px' }}
            >
              {slide.body}
            </p>

            <div
              data-reveal={revealState}
              className="scroll-reveal scroll-reveal-delay-2 mt-[48px]"
            >
              <ActionPill label="Know More" onClick={() => onOpenDetail(slide)} />
            </div>
          </div>
        </div>
      );

    /* ─────────────────── PAGE 06: Transportation in Logistics ─────────────────── */
    case 6:
      return (
        <div className="absolute inset-0" data-reveal={revealState}>
          <div
            className="ambient-color-mix absolute rounded-full"
            style={{ left: '1040px', top: '188px', width: '820px', height: '760px' }}
            aria-hidden="true"
          />

          <ChevronPair
            className="chevron-reveal-right"
            style={{
              position: 'absolute',
              left: '1540px',
              top: '204px',
              width: '374px',
              height: '256px',
            }}
          />

          <div
            data-reveal={revealState}
            className="scroll-reveal absolute"
            style={{ left: '1122px', top: '248px', width: '680px', height: '650px' }}
          >
            <HexagonPhoto
              src={INSTRUMENT_PHOTOS.classicalTabla}
              alt="Classical wooden dayan and hammered bayan tabla drums in dark studio"
            />
            <div className="absolute right-[34px] bottom-[34px]">
              <InstrumentVibeButton
                instrumentId="classical-tabla"
                isPlaying={activeInstrumentId === 'classical-tabla'}
                isLoading={loadingInstrumentId === 'classical-tabla'}
                onToggle={onToggleInstrument}
                size="slide"
              />
            </div>
          </div>

          <ChevronPair
            className="chevron-reveal-left"
            style={{
              position: 'absolute',
              left: '-96px',
              top: '808px',
              width: '374px',
              height: '234px',
            }}
          />

          <div
            className="absolute"
            style={{ left: '158px', top: '302px', width: '940px' }}
          >
            <h1
              data-reveal={revealState}
              className="scroll-reveal m-0 text-white tracking-[-0.02em] leading-[1.04]"
            >
              <span className="block text-[108px] font-light whitespace-nowrap">
                {slide.titleLight}
              </span>
              <span className="block text-[136px] font-bold mt-[10px]">
                {slide.titleBold}
              </span>
            </h1>

            <p
              data-reveal={revealState}
              className="scroll-reveal scroll-reveal-delay-1 mt-[54px] text-[#f0f0f0] text-[28px] font-normal leading-[1.28] text-justify"
              style={{ width: '724px' }}
            >
              {slide.body}
            </p>
          </div>
        </div>
      );

    /* ─────────────── PAGE 07: Warehousing and Inventory Management ────────────── */
    case 7:
      return (
        <div className="absolute inset-0" data-reveal={revealState}>
          <div
            data-reveal={revealState}
            className="scroll-reveal absolute border-[3px] border-white rounded-[44px] flex flex-col items-center justify-center text-center"
            style={{
              left: '162px',
              top: '236px',
              width: '1596px',
              height: '706px',
            }}
          >
            <h1 className="m-0 text-white tracking-[-0.02em] leading-[1.04]">
              <span className="block text-[96px] font-light">{slide.titleLight}</span>
              <span className="block text-[134px] font-bold mt-[22px]">
                {slide.titleBold}
              </span>
            </h1>

            <p
              className="mt-[44px] text-[#f0f0f0] text-[28px] font-normal leading-[1.28]"
              style={{ width: '910px' }}
            >
              {slide.body}
            </p>

            <div className="mt-[44px]">
              <ActionPill label="Know More" onClick={() => onOpenDetail(slide)} />
            </div>
          </div>
        </div>
      );

    /* ───────────────────── PAGE 08: Technology in Logistics ───────────────────── */
    case 8:
      return (
        <div className="absolute inset-0" data-reveal={revealState}>
          <div
            className="ambient-color-mix absolute rounded-full"
            style={{ left: '120px', top: '490px', width: '1680px', height: '500px' }}
            aria-hidden="true"
          />

          <SingleChevron
            className="chevron-reveal-left"
            style={{
              position: 'absolute',
              left: '-42px',
              top: '186px',
              width: '194px',
              height: '236px',
            }}
          />

          <div
            className="absolute"
            style={{ left: '158px', top: '236px', width: '820px' }}
          >
            <h1
              data-reveal={revealState}
              className="scroll-reveal m-0 text-white tracking-[-0.02em] leading-[1.03]"
            >
              <span className="block text-[104px] font-light whitespace-nowrap">
                {slide.titleLight}
              </span>
              <span className="block text-[118px] font-bold mt-[10px]">
                {slide.titleBold}
              </span>
            </h1>
          </div>

          <div
            className="absolute"
            style={{ left: '1028px', top: '276px', width: '740px' }}
          >
            <p
              data-reveal={revealState}
              className="scroll-reveal scroll-reveal-delay-1 m-0 text-[#f0f0f0] text-[28px] font-normal leading-[1.3] text-justify"
            >
              {slide.body}
            </p>
          </div>

          <ChevronPair
            className="chevron-reveal-right"
            style={{
              position: 'absolute',
              left: '1638px',
              top: '816px',
              width: '390px',
              height: '266px',
            }}
          />

          <div
            data-reveal={revealState}
            className="scroll-reveal scroll-reveal-delay-1 absolute"
            style={{ left: '138px', top: '545px', width: '488px', height: '410px' }}
          >
            <BlendedPhotoCard
              src={INSTRUMENT_PHOTOS.electricGuitar}
              alt="Matte black electric guitar neck and pickups in cobalt studio lighting"
              objectPosition="50% 50%"
              className={`w-full h-full rounded-[44px] border border-transparent transition-all duration-200 ${activeInstrumentId === 'electric-guitar' ? 'vibe-card-active' : ''}`}
            />
            <div className="absolute right-[24px] bottom-[24px]">
              <InstrumentVibeButton
                instrumentId="electric-guitar"
                isPlaying={activeInstrumentId === 'electric-guitar'}
                isLoading={loadingInstrumentId === 'electric-guitar'}
                onToggle={onToggleInstrument}
                size="slide"
              />
            </div>
          </div>

          <div
            data-reveal={revealState}
            className="scroll-reveal scroll-reveal-delay-2 absolute"
            style={{ left: '686px', top: '545px', width: '548px', height: '410px' }}
          >
            <BlendedPhotoCard
              src={INSTRUMENT_PHOTOS.classicalTabla}
              alt="Classical tabla pair under moody studio rim lighting"
              objectPosition="50% 50%"
              className={`w-full h-full rounded-[44px] border border-transparent transition-all duration-200 ${activeInstrumentId === 'classical-tabla' ? 'vibe-card-active' : ''}`}
            />
            <div className="absolute right-[24px] bottom-[24px]">
              <InstrumentVibeButton
                instrumentId="classical-tabla"
                isPlaying={activeInstrumentId === 'classical-tabla'}
                isLoading={loadingInstrumentId === 'classical-tabla'}
                onToggle={onToggleInstrument}
                size="slide"
              />
            </div>
          </div>

          <div
            data-reveal={revealState}
            className="scroll-reveal scroll-reveal-delay-3 absolute"
            style={{ left: '1296px', top: '548px', width: '486px', height: '406px' }}
          >
            <BlendedPhotoCard
              src={INSTRUMENT_PHOTOS.drumKit}
              alt="Acoustic studio drums and bronze cymbals under low-key lighting"
              objectPosition="50% 50%"
              className={`w-full h-full rounded-[44px] border border-transparent transition-all duration-200 ${activeInstrumentId === 'drum-kit' ? 'vibe-card-active' : ''}`}
            />
            <div className="absolute right-[24px] bottom-[24px]">
              <InstrumentVibeButton
                instrumentId="drum-kit"
                isPlaying={activeInstrumentId === 'drum-kit'}
                isLoading={loadingInstrumentId === 'drum-kit'}
                onToggle={onToggleInstrument}
                size="slide"
              />
            </div>
          </div>
        </div>
      );

    /* ───────────────────── PAGE 09: Challenges in Logistics ───────────────────── */
    case 9:
      return (
        <div className="absolute inset-0" data-reveal={revealState}>
          <ChevronPair
            className="chevron-reveal-left"
            style={{
              position: 'absolute',
              left: '-136px',
              top: '258px',
              width: '1030px',
              height: '660px',
            }}
          />

          <div
            className="absolute"
            style={{ left: '992px', top: '274px', width: '640px' }}
          >
            <h1
              data-reveal={revealState}
              className="scroll-reveal m-0 text-white tracking-[-0.02em] leading-[1.03]"
            >
              <span className="block text-[86px] font-light whitespace-nowrap">
                {slide.titleLight}
              </span>
              <span className="block text-[122px] font-bold mt-[10px]">
                {slide.titleBold}
              </span>
            </h1>
          </div>

          <div
            data-reveal={revealState}
            className="scroll-reveal scroll-reveal-delay-1 absolute border-[3px] border-white rounded-[44px] flex items-center justify-center"
            style={{
              left: '1000px',
              top: '580px',
              width: '726px',
              height: '326px',
              paddingLeft: '72px',
              paddingRight: '72px',
            }}
          >
            <p className="m-0 text-[#f0f0f0] text-[27px] font-normal leading-[1.28] text-justify">
              {slide.body}
            </p>
          </div>
        </div>
      );

    /* ──────────────────── PAGE 10: Sustainable in Logistics ───────────────────── */
    case 10:
      return (
        <div className="absolute inset-0" data-reveal={revealState}>
          <div
            className="ambient-color-mix absolute rounded-full"
            style={{ left: '190px', top: '250px', width: '680px', height: '680px' }}
            aria-hidden="true"
          />

          <div
            data-reveal={revealState}
            className="scroll-reveal absolute border-[3px] border-white rounded-[44px]"
            style={{
              left: '162px',
              top: '236px',
              width: '1596px',
              height: '706px',
            }}
          >
            <div
              className="absolute"
              style={{
                left: '76px',
                top: '72px',
                width: '558px',
                height: '562px',
              }}
            >
              <BlendedPhotoCard
                src={INSTRUMENT_PHOTOS.drumKit}
                alt="Acoustic studio drums and cymbals in moody blue lighting"
                objectPosition="50% 50%"
                className={`w-full h-full rounded-[44px] border border-transparent transition-all duration-200 ${activeInstrumentId === 'drum-kit' ? 'vibe-card-active' : ''}`}
              />
              <div className="absolute left-[26px] bottom-[26px]">
                <InstrumentVibeButton
                  instrumentId="drum-kit"
                  isPlaying={activeInstrumentId === 'drum-kit'}
                  isLoading={loadingInstrumentId === 'drum-kit'}
                  onToggle={onToggleInstrument}
                  size="slide"
                />
              </div>
            </div>

            <div
              className="absolute"
              style={{ left: '734px', top: '132px', width: '740px' }}
            >
              <h1 className="m-0 text-white tracking-[-0.02em] leading-[1.03]">
                <span className="block text-[88px] font-light whitespace-nowrap">
                  {slide.titleLight}
                </span>
                <span className="block text-[118px] font-bold mt-[14px]">
                  {slide.titleBold}
                </span>
              </h1>

              <p
                className="mt-[48px] text-[#f0f0f0] text-[28px] font-normal leading-[1.3] text-justify"
                style={{ width: '724px' }}
              >
                {slide.body}
              </p>
            </div>
          </div>
        </div>
      );

    /* ───────────────────── PAGE 11: E-commerce and Logistics ──────────────────── */
    case 11:
      return (
        <div className="absolute inset-0" data-reveal={revealState}>
          <div
            className="absolute"
            style={{ left: '158px', top: '262px', width: '1320px' }}
          >
            <h1
              data-reveal={revealState}
              className="scroll-reveal m-0 text-white tracking-[-0.02em] leading-[1.05]"
            >
              <span className="block text-[138px] font-light whitespace-nowrap">
                {slide.titleLight}
              </span>
              <span className="block text-[142px] font-bold mt-[12px]">
                {slide.titleBold}
              </span>
            </h1>
          </div>

          <ChevronPair
            className="chevron-reveal-left"
            style={{
              position: 'absolute',
              left: '188px',
              top: '674px',
              width: '454px',
              height: '300px',
            }}
          />

          <p
            data-reveal={revealState}
            className="scroll-reveal scroll-reveal-delay-1 absolute text-[#f0f0f0] text-[28px] font-normal leading-[1.28]"
            style={{ left: '1128px', top: '766px', width: '630px' }}
          >
            {slide.body}
          </p>
        </div>
      );

    /* ──────────────────── PAGE 12: Future Trends in Logistics ─────────────────── */
    case 12:
      return (
        <div className="absolute inset-0" data-reveal={revealState}>
          <div
            className="ambient-color-mix absolute rounded-full"
            style={{ left: '960px', top: '190px', width: '880px', height: '760px' }}
            aria-hidden="true"
          />

          <div
            data-reveal={revealState}
            className="scroll-reveal absolute"
            style={{ left: '1044px', top: '248px', width: '720px', height: '640px' }}
          >
            <NotchedPhoto
              src={INSTRUMENT_PHOTOS.electricGuitar}
              alt="Matte black electric guitar neck and pickups in dark recording studio"
              className="w-full h-full block"
            />
            <div className="absolute left-[34px] bottom-[34px]">
              <InstrumentVibeButton
                instrumentId="electric-guitar"
                isPlaying={activeInstrumentId === 'electric-guitar'}
                isLoading={loadingInstrumentId === 'electric-guitar'}
                onToggle={onToggleInstrument}
                size="slide"
              />
            </div>
          </div>

          <ChevronPair
            opacity={0.78}
            className="chevron-reveal-left"
            style={{
              position: 'absolute',
              left: '936px',
              top: '216px',
              width: '286px',
              height: '198px',
            }}
          />

          <div
            className="absolute"
            style={{ left: '170px', top: '322px', width: '740px' }}
          >
            <h1
              data-reveal={revealState}
              className="scroll-reveal m-0 text-white tracking-[-0.02em] leading-[1.05]"
            >
              <span className="block text-[88px] font-light whitespace-nowrap">
                {slide.titleLight}
              </span>
              <span className="block text-[124px] font-bold mt-[14px]">
                {slide.titleBold}
              </span>
            </h1>

            <p
              data-reveal={revealState}
              className="scroll-reveal scroll-reveal-delay-1 mt-[48px] text-[#f0f0f0] text-[28px] font-normal leading-[1.3] text-justify"
              style={{ width: '696px' }}
            >
              {slide.body}
            </p>
          </div>
        </div>
      );

    /* ────────────────── PAGE 13: The Role of Logistic Companies ───────────────── */
    case 13:
      return (
        <div className="absolute inset-0" data-reveal={revealState}>
          <div
            className="ambient-color-mix absolute rounded-full"
            style={{ left: '130px', top: '180px', width: '1660px', height: '470px' }}
            aria-hidden="true"
          />

          <div
            data-reveal={revealState}
            className="scroll-reveal absolute"
            style={{ left: '162px', top: '228px', width: '1596px', height: '374px' }}
          >
            <BlendedPhotoCard
              src={INSTRUMENT_PHOTOS.musicMixing}
              alt="Alex Shreesh Studio recording booth with analog mixing console, guitar, and keyboard"
              objectPosition="50% 56%"
              className="w-full h-full rounded-[44px]"
            />
          </div>

          <div
            data-reveal={revealState}
            className="scroll-reveal scroll-reveal-delay-1 absolute border-[3px] border-white rounded-[44px] flex items-center justify-between gap-[64px]"
            style={{
              left: '162px',
              top: '660px',
              width: '1596px',
              height: '306px',
              paddingLeft: '58px',
              paddingRight: '72px',
            }}
          >
            <h1 className="m-0 text-white tracking-[-0.02em] leading-[1.06] shrink-0">
              <span className="block text-[64px] font-light">{slide.titleLight}</span>
              <span className="block text-[64px] font-bold mt-[6px] whitespace-nowrap">
                {slide.titleBold}
              </span>
            </h1>

            <p
              className="m-0 text-[#f0f0f0] text-[26px] font-normal leading-[1.3] text-justify"
              style={{ width: '580px' }}
            >
              {slide.body}
            </p>
          </div>
        </div>
      );

    /* ──────────────────────────── PAGE 14: Thank You ──────────────────────────── */
    case 14:
    default:
      return (
        <div className="absolute inset-0" data-reveal={revealState}>
          <ChevronPair
            className="chevron-reveal-left"
            style={{
              position: 'absolute',
              left: '-46px',
              top: '228px',
              width: '376px',
              height: '188px',
            }}
          />

          <ChevronPair
            className="chevron-reveal-right"
            style={{
              position: 'absolute',
              left: '1532px',
              top: '604px',
              width: '286px',
              height: '198px',
            }}
          />

          <div
            className="absolute inset-x-0 flex flex-col items-center text-center"
            style={{ top: '296px' }}
          >
            <h1
              data-reveal={revealState}
              className="scroll-reveal m-0 text-white text-[162px] font-bold tracking-[-0.025em] leading-[1.0]"
            >
              {slide.titleBold}
            </h1>

            <p
              data-reveal={revealState}
              className="scroll-reveal scroll-reveal-delay-1 mt-[36px] text-[#f0f0f0] text-[26px] font-normal leading-[1.28]"
              style={{ width: '1040px' }}
            >
              {slide.body}
            </p>

            <div
              data-reveal={revealState}
              className="scroll-reveal scroll-reveal-delay-2 mt-[42px]"
            >
              <ActionPill label="Follow Us" onClick={onOpenContact} />
            </div>
          </div>

          <div
            data-reveal={revealState}
            className="scroll-reveal scroll-reveal-delay-2 absolute border-[3px] border-white rounded-[56px] flex items-center justify-between"
            style={{
              left: '134px',
              top: '860px',
              width: '1652px',
              height: '112px',
              paddingLeft: '54px',
              paddingRight: '54px',
            }}
          >
            <button
              type="button"
              onClick={onOpenContact}
              className="text-white text-[29px] font-bold tracking-[0.005em] whitespace-nowrap cursor-pointer hover:text-[#6677ff] transition-colors"
            >
              {OWNER_BRAND.website}
            </button>

            <span className="text-white text-[32px] font-bold" aria-hidden="true">
              -
            </span>

            <a
              href={`mailto:${OWNER_BRAND.email}`}
              className="text-white text-[29px] font-bold tracking-[0.005em] whitespace-nowrap hover:text-[#6677ff] transition-colors"
            >
              {OWNER_BRAND.email}
            </a>
          </div>
        </div>
      );
  }
}

/**
 * Responsive mobile slide layout (<768px) with all circles removed,
 * user's real uploaded photos with natural background color mixing,
 * and bidirectional scroll-down / scroll-up reveal animations.
 */
export function MobileSlideCanvas({
  slide,
  revealState,
  activeInstrumentId,
  loadingInstrumentId,
  onToggleInstrument,
  onOpenDetail,
  onOpenContact,
}: SlideCanvasProps) {
  const handleAction = () => {
    if (slide.buttonLabel === 'Know More') onOpenDetail(slide);
    else if (slide.buttonLabel === 'Follow Us') onOpenContact();
  };

  return (
    <article
      data-reveal={revealState}
      className="scroll-reveal w-full px-5 py-10 flex flex-col gap-6"
    >
      {slide.page === 1 && (
        <div className="relative">
          <div
            className="ambient-color-mix-studio absolute -inset-4 rounded-full -z-10"
            aria-hidden="true"
          />
          <div className="relative w-full aspect-[3/2] rounded-[28px] overflow-hidden bg-[#050711] border border-white/18 shadow-2xl">
            <img
              src={OWNER_PHOTOS.studioSeated}
              alt="Alex Shreesh seated inside the recording booth wearing a cap surrounded by studio gear"
              referrerPolicy="no-referrer"
              draggable={false}
              className="w-full h-full object-cover select-none pointer-events-none block"
              style={{ objectPosition: '50% 18%' }}
            />
            <div className="photo-edge-blend-studio absolute inset-0" aria-hidden="true" />
          </div>
        </div>
      )}
      {slide.page === 2 && (
        <div className="relative">
          <BlendedPhotoCard
            src={OWNER_PHOTOS.studioSeated}
            alt="Alex Shreesh seated inside the recording booth wearing a cap surrounded by studio gear"
            objectPosition="50% 18%"
            className={`w-full rounded-[28px] aspect-[3/2] border border-transparent transition-all duration-200 ${activeInstrumentId === 'acoustic-guitar' ? 'vibe-card-active' : ''}`}
          />
          <div className="absolute right-3 bottom-3">
            <InstrumentVibeButton
              instrumentId="acoustic-guitar"
              isPlaying={activeInstrumentId === 'acoustic-guitar'}
              isLoading={loadingInstrumentId === 'acoustic-guitar'}
              onToggle={onToggleInstrument}
              size="md"
            />
          </div>
        </div>
      )}
      {slide.page === 4 && (
        <div className="relative">
          <BlendedPhotoCard
            src={INSTRUMENT_PHOTOS.grandPiano}
            alt="Grand piano black and ivory keys lit with subtle cobalt blue studio glow"
            objectPosition="20% 85%"
            className={`w-full rounded-[28px] aspect-video border border-transparent transition-all duration-200 ${activeInstrumentId === 'grand-piano' ? 'vibe-card-active' : ''}`}
          />
          <div className="absolute right-3 bottom-3">
            <InstrumentVibeButton
              instrumentId="grand-piano"
              isPlaying={activeInstrumentId === 'grand-piano'}
              isLoading={loadingInstrumentId === 'grand-piano'}
              onToggle={onToggleInstrument}
              size="md"
            />
          </div>
        </div>
      )}
      {slide.page === 6 && (
        <div className="relative">
          <BlendedPhotoCard
            src={INSTRUMENT_PHOTOS.classicalTabla}
            alt="Classical wooden dayan and hammered bayan tabla drums in dark studio"
            objectPosition="50% 50%"
            className={`w-full rounded-[28px] aspect-4/3 border border-transparent transition-all duration-200 ${activeInstrumentId === 'classical-tabla' ? 'vibe-card-active' : ''}`}
          />
          <div className="absolute right-3 bottom-3">
            <InstrumentVibeButton
              instrumentId="classical-tabla"
              isPlaying={activeInstrumentId === 'classical-tabla'}
              isLoading={loadingInstrumentId === 'classical-tabla'}
              onToggle={onToggleInstrument}
              size="md"
            />
          </div>
        </div>
      )}
      {slide.page === 10 && (
        <div className="relative">
          <BlendedPhotoCard
            src={INSTRUMENT_PHOTOS.drumKit}
            alt="Acoustic studio drums and cymbals in moody blue lighting"
            objectPosition="50% 50%"
            className={`w-full rounded-[28px] aspect-square border border-transparent transition-all duration-200 ${activeInstrumentId === 'drum-kit' ? 'vibe-card-active' : ''}`}
          />
          <div className="absolute right-3 bottom-3">
            <InstrumentVibeButton
              instrumentId="drum-kit"
              isPlaying={activeInstrumentId === 'drum-kit'}
              isLoading={loadingInstrumentId === 'drum-kit'}
              onToggle={onToggleInstrument}
              size="md"
            />
          </div>
        </div>
      )}
      {slide.page === 12 && (
        <div className="relative">
          <BlendedPhotoCard
            src={INSTRUMENT_PHOTOS.electricGuitar}
            alt="Matte black electric guitar neck and pickups in dark recording studio"
            objectPosition="50% 50%"
            className={`w-full rounded-[28px] aspect-4/3 border border-transparent transition-all duration-200 ${activeInstrumentId === 'electric-guitar' ? 'vibe-card-active' : ''}`}
          />
          <div className="absolute right-3 bottom-3">
            <InstrumentVibeButton
              instrumentId="electric-guitar"
              isPlaying={activeInstrumentId === 'electric-guitar'}
              isLoading={loadingInstrumentId === 'electric-guitar'}
              onToggle={onToggleInstrument}
              size="md"
            />
          </div>
        </div>
      )}
      {slide.page === 13 && (
        <BlendedPhotoCard
          src={INSTRUMENT_PHOTOS.musicMixing}
          alt="Alex Shreesh Studio recording booth with analog mixing console, guitar, and keyboard"
          objectPosition="50% 56%"
          className="w-full rounded-[24px] aspect-video"
        />
      )}

      <div
        className={
          slide.page === 7 || slide.page === 9 || slide.page === 10 || slide.page === 13
            ? 'rounded-[28px] border-2 border-white p-6 flex flex-col gap-4'
            : 'flex flex-col gap-4'
        }
      >
        <h1 className="m-0 text-white tracking-[-0.02em] leading-[1.05]">
          {slide.titleLight && (
            <span className="block text-[32px] font-light">{slide.titleLight}</span>
          )}
          <span className="block text-[40px] font-bold mt-1">{slide.titleBold}</span>
        </h1>

        <p className="m-0 text-[#f0f0f0] text-[15px] leading-[1.6] font-normal">
          {slide.body}
        </p>

        {slide.buttonLabel && (
          <div className="pt-2">
            <button
              type="button"
              onClick={handleAction}
              className="rounded-full bg-[#0019ff] text-white font-bold text-[15px] px-7 py-3 min-h-[44px] cursor-pointer hover:bg-[#1e35ff] transition-colors"
            >
              {slide.buttonLabel}
            </button>
          </div>
        )}
      </div>

      {slide.page === 8 && (
        <div className="grid grid-cols-1 gap-4">
          <div className="relative">
            <BlendedPhotoCard
              src={INSTRUMENT_PHOTOS.electricGuitar}
              alt="Matte black electric guitar neck and pickups in cobalt studio lighting"
              objectPosition="50% 50%"
              className={`w-full aspect-4/3 rounded-[24px] border border-transparent transition-all duration-200 ${activeInstrumentId === 'electric-guitar' ? 'vibe-card-active' : ''}`}
            />
            <div className="absolute right-3 bottom-3">
              <InstrumentVibeButton
                instrumentId="electric-guitar"
                isPlaying={activeInstrumentId === 'electric-guitar'}
                isLoading={loadingInstrumentId === 'electric-guitar'}
                onToggle={onToggleInstrument}
                size="md"
              />
            </div>
          </div>
          <div className="relative">
            <BlendedPhotoCard
              src={INSTRUMENT_PHOTOS.classicalTabla}
              alt="Classical tabla pair under moody studio rim lighting"
              objectPosition="50% 50%"
              className={`w-full aspect-4/3 rounded-[24px] border border-transparent transition-all duration-200 ${activeInstrumentId === 'classical-tabla' ? 'vibe-card-active' : ''}`}
            />
            <div className="absolute right-3 bottom-3">
              <InstrumentVibeButton
                instrumentId="classical-tabla"
                isPlaying={activeInstrumentId === 'classical-tabla'}
                isLoading={loadingInstrumentId === 'classical-tabla'}
                onToggle={onToggleInstrument}
                size="md"
              />
            </div>
          </div>
          <div className="relative">
            <BlendedPhotoCard
              src={INSTRUMENT_PHOTOS.drumKit}
              alt="Acoustic studio drums and bronze cymbals under low-key lighting"
              objectPosition="50% 50%"
              className={`w-full aspect-square rounded-[24px] border border-transparent transition-all duration-200 ${activeInstrumentId === 'drum-kit' ? 'vibe-card-active' : ''}`}
            />
            <div className="absolute right-3 bottom-3">
              <InstrumentVibeButton
                instrumentId="drum-kit"
                isPlaying={activeInstrumentId === 'drum-kit'}
                isLoading={loadingInstrumentId === 'drum-kit'}
                onToggle={onToggleInstrument}
                size="md"
              />
            </div>
          </div>
        </div>
      )}

      {slide.page === 14 && (
        <div className="flex flex-col gap-4 pb-20">
          <div className="rounded-[28px] border-2 border-white px-5 py-4 flex flex-col gap-2 text-center">
            <button
              type="button"
              onClick={onOpenContact}
              className="text-white text-[15px] font-bold cursor-pointer hover:text-[#6677ff] min-h-[44px] flex items-center justify-center"
            >
              {OWNER_BRAND.website}
            </button>
            <a
              href={`mailto:${OWNER_BRAND.email}`}
              className="text-white text-[15px] font-bold hover:text-[#6677ff] min-h-[44px] flex items-center justify-center break-all"
            >
              {OWNER_BRAND.email}
            </a>
          </div>
        </div>
      )}

      {(slide.page === 1 ||
        slide.page === 3 ||
        slide.page === 5 ||
        slide.page === 11) && (
        <div className="pt-2 flex items-center">
          <ChevronPair
            direction={slide.page === 3 ? 'left' : 'right'}
            className="w-40 h-auto"
          />
        </div>
      )}
    </article>
  );
}
