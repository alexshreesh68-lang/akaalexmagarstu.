import { useId } from 'react';
import { OWNER_BRAND, OWNER_PHOTOS } from '../data/slidesData';
import {
  NAV_SECTION_TARGETS,
  NavSection,
  getActiveNavSection,
} from '../utils/presentation';

interface ChevronPairProps {
  className?: string;
  direction?: 'right' | 'left';
  opacity?: number;
  style?: React.CSSProperties;
}

/**
 * Exact dual rounded chevron graphic matching the dark-to-electric-blue
 * gradient chevrons from the reference presentation.
 */
export function ChevronPair({
  className = '',
  direction = 'right',
  opacity = 1,
  style,
}: ChevronPairProps) {
  const uid = useId().replace(/:/g, '');
  const gradId = `chevGrad-${uid}`;
  const path =
    'M 0 26 C 0 11 11 0 26 0 L 148 0 C 176 0 202 12 220 34 L 365 210 C 392 243 392 291 365 324 L 220 500 C 202 522 176 534 148 534 L 26 534 C 11 534 0 523 0 508 L 0 492 C 0 486 2 480 6 475 L 142 308 C 162 284 162 250 142 226 L 6 59 C 2 54 0 48 0 42 Z';

  return (
    <svg
      viewBox="0 0 650 534"
      fill="none"
      aria-hidden="true"
      className={className}
      style={{
        opacity,
        transform: direction === 'left' ? 'scaleX(-1)' : undefined,
        ...style,
      }}
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="50%" x2="100%" y2="50%">
          <stop offset="0%" stopColor="#000000" stopOpacity="0" />
          <stop offset="10%" stopColor="#14151a" stopOpacity="0.95" />
          <stop offset="48%" stopColor="#353b89" stopOpacity="1" />
          <stop offset="82%" stopColor="#0f20ef" stopOpacity="1" />
          <stop offset="100%" stopColor="#0019ff" stopOpacity="1" />
        </linearGradient>
      </defs>
      <path d={path} fill={`url(#${gradId})`} transform="translate(0, 0)" />
      <path d={path} fill={`url(#${gradId})`} transform="translate(262, 0)" />
    </svg>
  );
}

/**
 * Single clipped rounded chevron used on Slide 02 top-left and Slide 08 top-left edge.
 */
export function SingleChevron({
  className = '',
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  const uid = useId().replace(/:/g, '');
  const gradId = `singleChevGrad-${uid}`;
  const path =
    'M 0 26 C 0 11 11 0 26 0 L 148 0 C 176 0 202 12 220 34 L 365 210 C 392 243 392 291 365 324 L 220 500 C 202 522 176 534 148 534 L 26 534 C 11 534 0 523 0 508 L 0 492 C 0 486 2 480 6 475 L 142 308 C 162 284 162 250 142 226 L 6 59 C 2 54 0 48 0 42 Z';

  return (
    <svg
      viewBox="0 0 388 534"
      fill="none"
      aria-hidden="true"
      className={className}
      style={style}
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="50%" x2="100%" y2="50%">
          <stop offset="0%" stopColor="#000000" stopOpacity="0" />
          <stop offset="18%" stopColor="#1c1f2e" stopOpacity="0.98" />
          <stop offset="56%" stopColor="#353b89" stopOpacity="1" />
          <stop offset="86%" stopColor="#0f20ef" stopOpacity="1" />
          <stop offset="100%" stopColor="#0019ff" stopOpacity="1" />
        </linearGradient>
      </defs>
      <path d={path} fill={`url(#${gradId})`} />
    </svg>
  );
}

interface ActionPillProps {
  label: string;
  onClick: () => void;
  className?: string;
}

/**
 * Exact electric-blue rounded pill CTA button for interactive modals (Know More / Follow Us).
 */
export function ActionPill({
  label,
  onClick,
  className = '',
}: ActionPillProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center justify-center rounded-full bg-[#0019ff] text-white font-bold tracking-[0.01em] whitespace-nowrap shrink-0 cursor-pointer transition-all duration-150 ease-out hover:bg-[#1e35ff] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white px-[36px] py-[16px] text-[25px] leading-none ${className}`}
    >
      {label}
    </button>
  );
}

interface PresentationHeaderProps {
  currentPage: number;
  isScrolled: boolean;
  onNavigate: (page: number) => void;
}

const NAV_ITEMS: NavSection[] = ['Home', 'About', 'Content', 'Others'];

/**
 * Clean fixed top bar without bottom border line or Page pill:
 * Stacked Owner Brand ("Alex / Shreesh.") — 4 clean smooth-scroll Nav Links.
 */
export function PresentationHeader({
  currentPage,
  isScrolled,
  onNavigate,
}: PresentationHeaderProps) {
  const activeSection = getActiveNavSection(currentPage);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-200 ${
        isScrolled ? 'bg-black/80 backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-14 py-3.5 sm:py-5 flex items-center justify-between gap-4 sm:gap-8">
        <button
          type="button"
          onClick={() => onNavigate(1)}
          aria-label={`${OWNER_BRAND.fullName} — scroll to top`}
          className="group relative overflow-hidden rounded-[14px] px-3.5 py-2 sm:px-4 sm:py-2 text-left leading-[1.05] cursor-pointer whitespace-nowrap shrink-0 border border-white/20 hover:border-[#0019ff] transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0019ff]"
          style={{
            boxShadow:
              '0 0 22px -6px rgba(0, 25, 255, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.14)',
          }}
        >
          <img
            src={OWNER_PHOTOS.studioSeated}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            draggable={false}
            className="absolute inset-0 w-full h-full object-cover object-[50%_20%] opacity-55 scale-110 transition-transform duration-300 group-hover:scale-125 pointer-events-none select-none"
          />
          <span
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'linear-gradient(125deg, rgba(0, 0, 0, 0.72) 0%, rgba(0, 18, 92, 0.62) 55%, rgba(0, 0, 0, 0.8) 100%)',
            }}
          />
          <span className="relative z-10 block text-[15px] sm:text-[19px] font-bold tracking-[-0.015em] text-white drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)]">
            {OWNER_BRAND.firstLine}
          </span>
          <span className="relative z-10 block text-[13px] sm:text-[16px] font-normal tracking-[0.01em] text-[#cdd4ff] drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)]">
            {OWNER_BRAND.secondLine}
          </span>
        </button>

        <nav
          aria-label="Presentation sections"
          className="flex items-center gap-3 sm:gap-10 lg:gap-20"
        >
          {NAV_ITEMS.map((section) => {
            const isActive = activeSection === section;
            return (
              <button
                key={section}
                type="button"
                onClick={() => onNavigate(NAV_SECTION_TARGETS[section])}
                aria-current={isActive ? 'location' : undefined}
                className={`text-[13px] sm:text-[18px] whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0019ff] rounded-sm ${
                  isActive
                    ? 'font-bold text-white'
                    : 'font-normal text-white/75 hover:text-white'
                }`}
              >
                {section}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
