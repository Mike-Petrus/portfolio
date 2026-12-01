import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { LightboxItem } from '../types/project';

interface MediaLightboxProps {
  readonly items: readonly LightboxItem[];
  readonly currentIndex: number;
  readonly onClose: () => void;
  readonly onNavigate?: (nextIndex: number) => void;
}

/**
 * Fullscreen in-page overlay for inspecting project gallery images, GIFs, and README media.
 */
export function MediaLightbox({
  items,
  currentIndex,
  onClose,
  onNavigate,
}: MediaLightboxProps) {
  const currentItem =
    currentIndex >= 0 && currentIndex < items.length ? items[currentIndex] : undefined;
  const hasMultiple = items.length > 1 && onNavigate !== undefined;

  useEffect(() => {
    if (!currentItem) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        event.stopPropagation();
        onClose();
        return;
      }

      if (!hasMultiple || !onNavigate) {
        return;
      }

      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        onNavigate((currentIndex - 1 + items.length) % items.length);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        onNavigate((currentIndex + 1) % items.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [currentItem, currentIndex, hasMultiple, items.length, onClose, onNavigate]);

  if (!currentItem) {
    return null;
  }

  const captionText = currentItem.caption ?? currentItem.alt;

  return (
    <div
      className="fixed inset-0 z-[60] flex flex-col items-center justify-center bg-[#0A090F]/95 p-4 backdrop-blur-md sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={currentItem.alt || 'Expanded media view'}
      onClick={onClose}
    >
      {/* Top Controls */}
      <div
        className="mb-3 flex w-full max-w-[90vw] items-center justify-between gap-4"
        onClick={(event) => event.stopPropagation()}
      >
        <div>
          {hasMultiple ? (
            <span className="rounded-md border border-[#262138] bg-[#13111C] px-2.5 py-1 font-mono text-xs text-[#A78BFA]">
              {currentIndex + 1} / {items.length}
            </span>
          ) : null}
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close fullscreen preview"
          className="cursor-pointer rounded-lg border border-[#262138] bg-[#13111C] p-2 text-[#A19CB2] transition-colors hover:border-[#6D28D9] hover:text-[#F4F3F8]"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      {/* Main Stage */}
      <div
        className="relative flex max-w-[90vw] items-center justify-center"
        onClick={(event) => event.stopPropagation()}
      >
        {hasMultiple && onNavigate ? (
          <button
            type="button"
            onClick={() => onNavigate((currentIndex - 1 + items.length) % items.length)}
            aria-label="Previous image"
            className="absolute left-2 z-10 cursor-pointer rounded-full border border-[#262138] bg-[#13111C]/90 p-2.5 text-[#F4F3F8] shadow-lg transition-colors hover:border-[#6D28D9] hover:bg-[#5B21B6] sm:-left-14"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
        ) : null}

        {currentItem.kind === 'svg' ? (
          <div
            className="max-h-[82vh] max-w-[92vw] overflow-auto rounded-lg border border-[#262138] bg-[#13111C] p-6 shadow-2xl [&_svg]:mx-auto [&_svg]:h-auto [&_svg]:max-h-[74vh] [&_svg]:w-auto [&_svg]:max-w-none"
            dangerouslySetInnerHTML={{ __html: currentItem.svgHtml }}
          />
        ) : (
          <img
            src={currentItem.src}
            alt={currentItem.alt}
            className="max-h-[78vh] max-w-[90vw] rounded-lg border border-[#262138] bg-[#13111C] object-contain shadow-2xl"
          />
        )}

        {hasMultiple && onNavigate ? (
          <button
            type="button"
            onClick={() => onNavigate((currentIndex + 1) % items.length)}
            aria-label="Next image"
            className="absolute right-2 z-10 cursor-pointer rounded-full border border-[#262138] bg-[#13111C]/90 p-2.5 text-[#F4F3F8] shadow-lg transition-colors hover:border-[#6D28D9] hover:bg-[#5B21B6] sm:-right-14"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        ) : null}
      </div>

      {/* Caption Bar */}
      {captionText ? (
        <div
          className="mt-4 max-w-2xl rounded-lg border border-[#262138] bg-[#13111C] px-4 py-2.5 text-center"
          onClick={(event) => event.stopPropagation()}
        >
          <p className="text-xs leading-relaxed text-[#F4F3F8] sm:text-sm">
            {captionText}
          </p>
        </div>
      ) : null}
    </div>
  );
}
