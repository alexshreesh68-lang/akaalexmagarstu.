import { X } from 'lucide-react';
import { SlideMeta } from '../data/slidesData';
import { formatPageBadge } from '../utils/presentation';

interface DetailModalProps {
  slide: SlideMeta;
  onClose: () => void;
  onNextSlide: () => void;
}

export function DetailModal({ slide, onClose, onNextSlide }: DetailModalProps) {
  const detail = slide.detail;
  if (!detail) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-modal-title"
      onClick={onClose}
    >
      <div
        className="modal-enter w-full max-w-3xl max-h-[88vh] flex flex-col rounded-[32px] border border-white/30 bg-[#050507] p-6 sm:p-9"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-white/10">
          <div>
            <p className="text-xs font-medium text-[#6677ff] mb-1.5 tabular-nums">
              {formatPageBadge(slide.page)} · {slide.titleLight} {slide.titleBold}
            </p>
            <h2
              id="detail-modal-title"
              className="text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-white"
            >
              {detail.heading}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close details"
            className="w-11 h-11 rounded-full border border-white/25 flex items-center justify-center text-white hover:bg-white hover:text-black transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-y-auto pt-5 flex flex-col gap-5 pr-1">
          <p className="text-[15px] leading-relaxed text-white/80 m-0">
            {detail.intro}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {detail.items.map((item) => (
              <div
                key={item.title}
                className="rounded-[20px] border border-white/15 bg-black p-5 flex flex-col gap-2"
              >
                <h3 className="text-[16px] font-bold text-white m-0">
                  {item.title}
                </h3>
                <p className="text-[14px] leading-relaxed text-white/75 m-0">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-6 mt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-white/30 px-6 py-2.5 text-sm font-medium text-white hover:bg-white/10 transition-colors cursor-pointer min-h-[44px]"
          >
            Back to Slide
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              onNextSlide();
            }}
            className="rounded-full bg-[#0019ff] px-7 py-2.5 text-sm font-bold text-white hover:bg-[#1e35ff] transition-colors cursor-pointer min-h-[44px]"
          >
            Next Slide
          </button>
        </div>
      </div>
    </div>
  );
}
