export type NavSection = 'Home' | 'About' | 'Content' | 'Others';

export const TOTAL_SLIDES = 14;
export const AUTOPLAY_INTERVAL_MS = 5000;

export const NAV_SECTION_TARGETS: Record<NavSection, number> = {
  Home: 1,
  About: 2,
  Content: 3,
  Others: 14,
};

/**
 * Clamp a slide number to the valid inclusive range [1, total].
 */
export function clampSlide(page: number, total: number = TOTAL_SLIDES): number {
  if (!Number.isFinite(page)) return 1;
  const rounded = Math.trunc(page);
  if (rounded < 1) return 1;
  if (rounded > total) return total;
  return rounded;
}

/**
 * Format a 1-indexed slide number as "Page 01" .. "Page 14".
 */
export function formatPageBadge(page: number): string {
  const safe = clampSlide(page);
  return `Page ${String(safe).padStart(2, '0')}`;
}

/**
 * Map a slide number to its active top-bar navigation section,
 * matching the reference presentation exactly:
 * - Page 01 -> Home
 * - Page 02 -> About
 * - Pages 03..13 -> Content
 * - Page 14 -> Others
 */
export function getActiveNavSection(page: number): NavSection {
  const safe = clampSlide(page);
  if (safe === 1) return 'Home';
  if (safe === 2) return 'About';
  if (safe === TOTAL_SLIDES) return 'Others';
  return 'Content';
}

/**
 * Step forward by one slide (optionally wrapping to slide 1 for autoplay).
 */
export function getNextSlide(current: number, wrap: boolean = false): number {
  const safe = clampSlide(current);
  if (safe >= TOTAL_SLIDES) return wrap ? 1 : TOTAL_SLIDES;
  return safe + 1;
}

/**
 * Step backward by one slide.
 */
export function getPrevSlide(current: number): number {
  const safe = clampSlide(current);
  if (safe <= 1) return 1;
  return safe - 1;
}

/**
 * Calculate completion progress percentage from 0..100.
 */
export function getProgressPercent(page: number): number {
  const safe = clampSlide(page);
  return Math.round((safe / TOTAL_SLIDES) * 1000) / 10;
}

/**
 * Parse a slide number from a URL hash like "#slide-04" or "#4".
 */
export function parseSlideFromHash(hash: string): number | null {
  if (!hash) return null;
  const match = hash.match(/^#(?:slide[-_]?)?(\d{1,2})$/i);
  if (!match) return null;
  const num = Number.parseInt(match[1], 10);
  if (num < 1 || num > TOTAL_SLIDES) return null;
  return num;
}

/**
 * Format a slide number as a URL hash.
 */
export function formatSlideHash(page: number): string {
  const safe = clampSlide(page);
  return `#slide-${String(safe).padStart(2, '0')}`;
}

export interface ContactFormInput {
  name: string;
  email: string;
  message: string;
}

export interface ContactFormErrors {
  name?: string;
  email?: string;
  message?: string;
}

/**
 * Validate the contact / Follow Us inquiry form on Slide 14.
 */
export function validateContactForm(input: ContactFormInput): ContactFormErrors {
  const errors: ContactFormErrors = {};
  const trimmedName = input.name.trim();
  const trimmedEmail = input.email.trim();
  const trimmedMessage = input.message.trim();

  if (trimmedName.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (trimmedMessage.length < 10) {
    errors.message = 'Please enter a brief message (at least 10 characters).';
  }
  return errors;
}

/**
 * Compute uniform CSS scale factor to fit a 1920x1080 virtual stage inside a viewport.
 */
export function computeStageScale(
  viewportWidth: number,
  viewportHeight: number,
  stageWidth: number = 1920,
  stageHeight: number = 1080
): number {
  if (viewportWidth <= 0 || viewportHeight <= 0) return 1;
  return Math.min(viewportWidth / stageWidth, viewportHeight / stageHeight);
}

/**
 * Compute continuous vertical scroll progress percentage [0, 100].
 */
export function getScrollProgress(
  scrollTop: number,
  scrollHeight: number,
  clientHeight: number
): number {
  const maxScroll = scrollHeight - clientHeight;
  if (maxScroll <= 0) return 0;
  const raw = (scrollTop / maxScroll) * 100;
  if (!Number.isFinite(raw)) return 0;
  return Math.min(100, Math.max(0, Math.round(raw * 10) / 10));
}

/**
 * Format an audio timestamp in seconds as "m:ss" (returns "0:00" for invalid inputs).
 */
export function formatAudioTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds <= 0) return '0:00';
  const total = Math.floor(seconds);
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${mins}:${String(secs).padStart(2, '0')}`;
}
