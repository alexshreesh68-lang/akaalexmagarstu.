import { Fragment, useCallback, useEffect, useRef, useState } from 'react';
import { ContactModal } from './components/ContactModal';
import { DetailModal } from './components/DetailModal';
import { FixedAudioPlayer } from './components/FixedAudioPlayer';
import { PresentationHeader } from './components/Graphics';
import {
  InstrumentGallerySection,
  MediaLightboxModal,
  PreviewMediaItem,
  StudioShowcaseSection,
} from './components/InstrumentGallery';
import {
  DesktopSlideCanvas,
  MobileSlideCanvas,
  RevealState,
} from './components/SlideCanvas';
import { SLIDES, SlideMeta } from './data/slidesData';
import {
  clampSlide,
  computeStageScale,
  formatSlideHash,
  parseSlideFromHash,
} from './utils/presentation';
import { InstrumentId, instrumentAudioEngine } from './utils/instrumentAudio';

function buildInitialRevealMap(): Record<number, RevealState> {
  const map: Record<number, RevealState> = {};
  for (const s of SLIDES) {
    map[s.page] = s.page === 1 ? 'visible' : 'below';
  }
  return map;
}

export default function App() {
  const [activePage, setActivePage] = useState<number>(1);
  const [revealMap, setRevealMap] = useState<Record<number, RevealState>>(
    buildInitialRevealMap
  );
  const [galleryReveal, setGalleryReveal] = useState<RevealState>('below');
  const [studioReveal, setStudioReveal] = useState<RevealState>('below');
  const [previewItem, setPreviewItem] = useState<PreviewMediaItem | null>(null);
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const [detailSlide, setDetailSlide] = useState<SlideMeta | null>(null);
  const [contactOpen, setContactOpen] = useState<boolean>(false);
  const [activeInstrumentId, setActiveInstrumentId] = useState<InstrumentId | null>(null);
  const [loadingInstrumentId, setLoadingInstrumentId] = useState<InstrumentId | null>(null);
  const [songPauseSignal, setSongPauseSignal] = useState<number>(0);
  const [viewport, setViewport] = useState({
    width: typeof window === 'undefined' ? 1440 : window.innerWidth,
    height: typeof window === 'undefined' ? 900 : window.innerHeight,
  });

  const sectionRefs = useRef<Record<number, HTMLElement | null>>({});
  const galleryRef = useRef<HTMLElement | null>(null);
  const studioRef = useRef<HTMLElement | null>(null);
  const activeInstrumentRef = useRef<InstrumentId | null>(null);
  const isMobile = viewport.width < 768;

  activeInstrumentRef.current = activeInstrumentId;

  const handleToggleInstrument = useCallback((id: InstrumentId) => {
    if (activeInstrumentRef.current === id) {
      instrumentAudioEngine.stop();
      setActiveInstrumentId(null);
      setLoadingInstrumentId(null);
      return;
    }

    setSongPauseSignal((n) => n + 1);
    setActiveInstrumentId(id);
    void instrumentAudioEngine.play(id, (loading) => {
      setLoadingInstrumentId((curr) => {
        if (loading) return id;
        return curr === id ? null : curr;
      });
    });
  }, []);

  const handleSongPlayStart = useCallback(() => {
    instrumentAudioEngine.stop();
    setActiveInstrumentId(null);
    setLoadingInstrumentId(null);
  }, []);

  useEffect(() => {
    return () => {
      instrumentAudioEngine.dispose();
    };
  }, []);

  const scrollToSlide = useCallback((targetPage: number, smooth = true) => {
    const safe = clampSlide(targetPage);
    const el = sectionRefs.current[safe];
    if (el) {
      el.scrollIntoView({
        behavior: smooth ? 'smooth' : 'auto',
        block: 'start',
      });
    }
    setActivePage(safe);
    const targetHash = formatSlideHash(safe);
    if (window.location.hash !== targetHash) {
      window.history.replaceState(null, '', targetHash);
    }
  }, []);

  // Track viewport size for crisp 1920x1080 scaling
  useEffect(() => {
    const handleResize = () => {
      setViewport({ width: window.innerWidth, height: window.innerHeight });
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Scroll to hash slide or named section on initial load if present
  useEffect(() => {
    const rawHash = window.location.hash.toLowerCase();
    if (rawHash === '#collection') {
      window.requestAnimationFrame(() => {
        galleryRef.current?.scrollIntoView({ behavior: 'auto', block: 'start' });
      });
      return;
    }
    if (rawHash === '#studio') {
      window.requestAnimationFrame(() => {
        studioRef.current?.scrollIntoView({ behavior: 'auto', block: 'start' });
      });
      return;
    }
    const parsed = parseSlideFromHash(window.location.hash);
    if (parsed !== null && parsed > 1) {
      window.requestAnimationFrame(() => scrollToSlide(parsed, false));
    }
  }, [scrollToSlide]);

  // Track subtle scrolled backdrop state for top header
  useEffect(() => {
    const handleScroll = () => {
      const top = window.scrollY || document.documentElement.scrollTop;
      setIsScrolled(top > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Bidirectional Scroll-Down / Scroll-Up reveal + active nav section tracking
  useEffect(() => {
    const elements = SLIDES.map((s) => sectionRefs.current[s.page]).filter(
      (el): el is HTMLElement => el !== null
    );
    if (elements.length === 0) return;

    const revealObserver = new IntersectionObserver(
      (entries) => {
        setRevealMap((prev) => {
          let changed = false;
          const next = { ...prev };
          for (const entry of entries) {
            const state: RevealState = entry.isIntersecting
              ? 'visible'
              : entry.boundingClientRect.top < 0
                ? 'above'
                : 'below';

            if (entry.target === galleryRef.current) {
              setGalleryReveal((curr) => (curr === state ? curr : state));
              continue;
            }
            if (entry.target === studioRef.current) {
              setStudioReveal((curr) => (curr === state ? curr : state));
              continue;
            }
            const page = Number(entry.target.getAttribute('data-slide-page'));
            if (!Number.isFinite(page)) continue;
            if (next[page] !== state) {
              next[page] = state;
              changed = true;
            }
          }
          return changed ? next : prev;
        });
      },
      {
        threshold: [0.12],
        rootMargin: '-4% 0px -4% 0px',
      }
    );

    const activeObserver = new IntersectionObserver(
      (entries) => {
        let bestPage: number | null = null;
        let bestRatio = 0;
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio > bestRatio) {
            bestRatio = entry.intersectionRatio;
            const page = Number(entry.target.getAttribute('data-slide-page'));
            if (Number.isFinite(page)) bestPage = page;
          }
        }
        if (bestPage !== null) {
          setActivePage(bestPage);
        }
      },
      {
        threshold: [0.35, 0.55, 0.75],
      }
    );

    for (const el of elements) {
      revealObserver.observe(el);
      activeObserver.observe(el);
    }
    if (galleryRef.current) {
      revealObserver.observe(galleryRef.current);
      activeObserver.observe(galleryRef.current);
    }
    if (studioRef.current) {
      revealObserver.observe(studioRef.current);
      activeObserver.observe(studioRef.current);
    }

    return () => {
      revealObserver.disconnect();
      activeObserver.disconnect();
    };
  }, [isMobile]);

  // Close open modals with Escape key
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (previewItem) setPreviewItem(null);
        else if (detailSlide) setDetailSlide(null);
        else if (contactOpen) setContactOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [contactOpen, detailSlide, previewItem]);

  const stageScale = computeStageScale(viewport.width, viewport.height, 1920, 1080);

  return (
    <div className="relative w-full min-h-screen bg-black text-white overflow-x-hidden">
      {/* Clean Fixed Header with pro photo-backed brand emblem */}
      <PresentationHeader
        currentPage={activePage}
        isScrolled={isScrolled}
        onNavigate={(page) => scrollToSlide(page, true)}
      />

      {/* Full Vertical Scroll-Down / Scroll-Up 14-Slide Presentation + 10-Instrument Collection + Studio Showcase */}
      <main className="w-full bg-black">
        {SLIDES.map((slide) => {
          const revealState = revealMap[slide.page] ?? 'below';
          return (
            <Fragment key={slide.page}>
              <section
                id={formatSlideHash(slide.page).slice(1)}
                data-slide-page={slide.page}
                ref={(node) => {
                  sectionRefs.current[slide.page] = node;
                }}
                className={
                  isMobile
                    ? 'w-full min-h-[82vh] flex items-center bg-black pt-16'
                    : 'relative w-full h-screen min-h-[600px] flex items-center justify-center bg-black overflow-hidden'
                }
              >
                {isMobile ? (
                  <MobileSlideCanvas
                    slide={slide}
                    revealState={revealState}
                    activeInstrumentId={activeInstrumentId}
                    loadingInstrumentId={loadingInstrumentId}
                    onToggleInstrument={handleToggleInstrument}
                    onOpenDetail={(s) => setDetailSlide(s)}
                    onOpenContact={() => setContactOpen(true)}
                  />
                ) : (
                  <div
                    className="relative bg-black shrink-0 deck-stage-text-shadow"
                    style={{
                      width: '1920px',
                      height: '1080px',
                      transform: `scale(${stageScale})`,
                      transformOrigin: 'center center',
                    }}
                  >
                    <DesktopSlideCanvas
                      slide={slide}
                      revealState={revealState}
                      activeInstrumentId={activeInstrumentId}
                      loadingInstrumentId={loadingInstrumentId}
                      onToggleInstrument={handleToggleInstrument}
                      onOpenDetail={(s) => setDetailSlide(s)}
                      onOpenContact={() => setContactOpen(true)}
                    />
                  </div>
                )}
              </section>

              {slide.page === 13 && (
                <>
                  <section
                    id="collection"
                    data-slide-page={13}
                    ref={galleryRef}
                    className="relative w-full bg-black overflow-hidden scroll-mt-16"
                  >
                    <InstrumentGallerySection
                      revealState={galleryReveal}
                      activeInstrumentId={activeInstrumentId}
                      loadingInstrumentId={loadingInstrumentId}
                      onToggleInstrument={handleToggleInstrument}
                      onSelectPreview={setPreviewItem}
                    />
                  </section>

                  <section
                    id="studio"
                    data-slide-page={13}
                    ref={studioRef}
                    className="relative w-full bg-black overflow-hidden scroll-mt-16"
                  >
                    <StudioShowcaseSection
                      revealState={studioReveal}
                      onSelectPreview={setPreviewItem}
                    />
                  </section>
                </>
              )}
            </Fragment>
          );
        })}
      </main>

      {/* Fixed bottom-right color-mixed music player ("Maya Vaneko Kasto Hora") */}
      <FixedAudioPlayer
        pauseSignal={songPauseSignal}
        onPlayStart={handleSongPlayStart}
      />

      {/* Shared Lightbox Modal for Instruments & Studio Photos */}
      {previewItem && (
        <MediaLightboxModal
          item={previewItem}
          activeInstrumentId={activeInstrumentId}
          loadingInstrumentId={loadingInstrumentId}
          onToggleInstrument={handleToggleInstrument}
          onClose={() => setPreviewItem(null)}
        />
      )}

      {/* Modals for Know More (Slides 03, 05, 07) & Follow Us (Slide 14) */}
      {detailSlide && (
        <DetailModal
          slide={detailSlide}
          onClose={() => setDetailSlide(null)}
          onNextSlide={() => scrollToSlide(detailSlide.page + 1, true)}
        />
      )}

      {contactOpen && <ContactModal onClose={() => setContactOpen(false)} />}
    </div>
  );
}
