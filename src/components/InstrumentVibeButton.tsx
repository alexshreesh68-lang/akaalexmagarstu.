import { Loader2, Play, Square } from 'lucide-react';
import { INSTRUMENT_VIBES, InstrumentId } from '../utils/instrumentAudio';

interface InstrumentVibeButtonProps {
  instrumentId: InstrumentId;
  isPlaying: boolean;
  isLoading?: boolean;
  onToggle: (id: InstrumentId) => void;
  size?: 'sm' | 'md' | 'slide';
  className?: string;
}

/**
 * Compact cobalt-and-amber color-mixed Play / Stop control positioned on
 * instrument photographs to launch each instrument's real studio sound loop.
 */
export function InstrumentVibeButton({
  instrumentId,
  isPlaying,
  isLoading = false,
  onToggle,
  size = 'sm',
  className = '',
}: InstrumentVibeButtonProps) {
  const meta = INSTRUMENT_VIBES[instrumentId];
  const label = isLoading
    ? `Loading ${meta.label} real sound`
    : isPlaying
      ? `Stop ${meta.label} vibe`
      : `Play ${meta.label} vibe`;

  const sizeClasses =
    size === 'slide'
      ? 'h-[62px] px-6 gap-2.5 text-[20px] rounded-full'
      : size === 'md'
        ? 'h-10 px-4 gap-2 text-[13px] rounded-full'
        : 'h-8 px-3 gap-1.5 text-[11px] rounded-full';

  const iconSize = size === 'slide' ? 'w-5 h-5' : size === 'md' ? 'w-3.5 h-3.5' : 'w-3 h-3';

  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onToggle(instrumentId);
      }}
      aria-label={label}
      aria-pressed={isPlaying}
      aria-busy={isLoading}
      title={`${meta.label} — ${meta.vibeTag}`}
      className={`vibe-btn ${isPlaying ? 'vibe-btn-active' : ''} inline-flex items-center justify-center font-bold text-white whitespace-nowrap backdrop-blur-md cursor-pointer transition-all duration-150 active:scale-[0.95] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4d62ff] ${sizeClasses} ${className}`}
    >
      {isLoading ? (
        <Loader2 className={`${iconSize} animate-spin`} aria-hidden="true" />
      ) : isPlaying ? (
        <Square className={`${iconSize} fill-current`} aria-hidden="true" />
      ) : (
        <Play className={`${iconSize} fill-current ml-0.5`} aria-hidden="true" />
      )}
      <span>{isLoading ? 'Load' : isPlaying ? 'Stop' : 'Play'}</span>
    </button>
  );
}
