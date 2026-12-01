import { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Image as ImageIcon,
  Maximize2,
  Play,
} from 'lucide-react';
import type { LightboxItem, ProjectImage, ProjectVideo } from '../types/project';

interface MediaGalleryProps {
  readonly projectTitle: string;
  readonly video?: ProjectVideo;
  readonly gallery: readonly ProjectImage[];
  readonly onOpenLightbox?: (
    items: readonly LightboxItem[],
    startIndex: number
  ) => void;
}

function getVideoSrc(item: ProjectImage): string | undefined {
  if (item.localSrc) {
    return item.localSrc;
  }
  if (item.src && /\.(mp4|webm)$/i.test(item.src.trim())) {
    return item.src;
  }
  return undefined;
}

function isLightboxImage(
  item: ProjectImage
): item is ProjectImage & { readonly src: string } {
  return Boolean(item.src) && !getVideoSrc(item);
}

export function MediaGallery({
  projectTitle,
  video,
  gallery,
  onOpenLightbox,
}: MediaGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setActiveIndex(0);
  }, [projectTitle]);

  const activeImage = gallery[activeIndex];
  const activeVideoSrc = activeImage ? getVideoSrc(activeImage) : undefined;
  const hasMultipleImages = gallery.length > 1;

  const openItemInLightbox = (targetItem: ProjectImage) => {
    if (!onOpenLightbox || !isLightboxImage(targetItem)) {
      return;
    }

    const lightboxSourceItems = gallery.filter(isLightboxImage);
    const lightboxItems: readonly LightboxItem[] = lightboxSourceItems.map(
      (img) => ({
        src: img.src,
        alt: img.alt,
        caption: img.caption,
      })
    );
    const targetIndex = lightboxSourceItems.findIndex(
      (img) => img.id === targetItem.id
    );

    if (targetIndex !== -1) {
      onOpenLightbox(lightboxItems, targetIndex);
    }
  };

  const handlePrev = () => {
    if (gallery.length === 0) {
      return;
    }
    setActiveIndex((current) => (current - 1 + gallery.length) % gallery.length);
  };

  const handleNext = () => {
    if (gallery.length === 0) {
      return;
    }
    setActiveIndex((current) => (current + 1) % gallery.length);
  };

  return (
    <div className="space-y-8">
      {/* Video Showcase */}
      {video ? (
        <section aria-labelledby="media-video-heading">
          <div className="mb-3 flex items-center justify-between gap-2">
            <h4
              id="media-video-heading"
              className="text-sm font-semibold text-[#F4F3F8]"
            >
              {video.title}
            </h4>
            <span className="font-mono text-xs text-[#A19CB2]">Video Showcase</span>
          </div>

          {video.youtubeId ? (
            <div className="aspect-video w-full overflow-hidden rounded-lg border border-[#262138] bg-[#0A090F]">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}`}
                title={`${projectTitle} video demonstration`}
                className="h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                loading="lazy"
              />
            </div>
          ) : video.localSrc ? (
            <div className="aspect-video w-full overflow-hidden rounded-lg border border-[#262138] bg-[#0A090F]">
              <video
                src={video.localSrc}
                poster={video.posterSrc}
                controls
                loop
                playsInline
                className="h-full w-full object-contain"
              >
                Your browser does not support embedded video playback.
              </video>
            </div>
          ) : (
            <div className="flex aspect-video w-full flex-col items-center justify-center rounded-lg border border-dashed border-[#262138] bg-[#0A090F] p-6 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#5B21B6] bg-[#13111C] text-[#A78BFA]">
                <Play className="ml-0.5 h-5 w-5" aria-hidden="true" />
              </div>
              <p className="mt-4 text-sm font-medium text-[#F4F3F8]">{video.title}</p>
              <p className="mt-1.5 max-w-md text-xs leading-relaxed text-[#A19CB2]">
                {video.placeholderNote}
              </p>
            </div>
          )}
        </section>
      ) : null}

      {/* Image Gallery */}
      {gallery.length > 0 && activeImage ? (
        <section aria-labelledby="media-gallery-heading">
          <div className="mb-3 flex items-center justify-between gap-2">
            <h4
              id="media-gallery-heading"
              className="text-sm font-semibold text-[#F4F3F8]"
            >
              Architecture &amp; Screenshot Gallery
            </h4>
            <span className="font-mono text-xs text-[#A19CB2]">
              {activeIndex + 1} / {gallery.length}
            </span>
          </div>

          <div className="relative overflow-hidden rounded-lg border border-[#262138] bg-[#0A090F]">
            {activeVideoSrc ? (
              <div className="aspect-video w-full border-b border-[#262138] bg-[#0A090F]">
                <video
                  key={activeVideoSrc}
                  src={activeVideoSrc}
                  controls
                  loop
                  playsInline
                  className="h-full w-full object-contain"
                >
                  Your browser does not support embedded video playback.
                </video>
              </div>
            ) : isLightboxImage(activeImage) ? (
              <button
                type="button"
                onClick={() => openItemInLightbox(activeImage)}
                aria-label={`Expand ${activeImage.placeholderLabel} in fullscreen lightbox`}
                className="group relative block aspect-video w-full cursor-zoom-in border-b border-[#262138] bg-[#0A090F] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA]"
              >
                <img
                  src={activeImage.src}
                  alt={activeImage.alt}
                  className="h-full w-full object-contain"
                />
                <span className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-md border border-[#262138] bg-[#13111C]/90 px-2.5 py-1 font-mono text-[11px] font-medium text-[#F4F3F8] opacity-85 shadow-md transition-opacity group-hover:border-[#6D28D9] group-hover:opacity-100">
                  <Maximize2 className="h-3.5 w-3.5 text-[#A78BFA]" aria-hidden="true" />
                  <span>Expand</span>
                </span>
              </button>
            ) : (
              <div className="flex aspect-video w-full flex-col items-center justify-center border-b border-[#262138] p-6 text-center">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#262138] bg-[#13111C] text-[#A78BFA]">
                  <ImageIcon className="h-5 w-5" aria-hidden="true" />
                </div>
                <p className="mt-3 text-sm font-semibold text-[#F4F3F8]">
                  {activeImage.placeholderLabel}
                </p>
                <p className="mt-1 max-w-md text-xs text-[#A19CB2]">
                  {activeImage.caption}
                </p>
                <p className="mt-3 rounded border border-[#262138] bg-[#13111C] px-2.5 py-1 font-mono text-[11px] text-[#A78BFA]">
                  Drop image at public{activeImage.suggestedPath}
                </p>
              </div>
            )}

            <div className="flex items-center justify-between gap-4 bg-[#13111C] px-4 py-3">
              <p className="text-xs text-[#A19CB2]">{activeImage.caption}</p>

              {hasMultipleImages ? (
                <div className="flex shrink-0 items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous gallery item"
                    className="cursor-pointer rounded-md border border-[#262138] bg-[#0A090F] p-1.5 text-[#A19CB2] transition-colors hover:border-[#6D28D9] hover:text-[#F4F3F8]"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next gallery item"
                    className="cursor-pointer rounded-md border border-[#262138] bg-[#0A090F] p-1.5 text-[#A19CB2] transition-colors hover:border-[#6D28D9] hover:text-[#F4F3F8]"
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              ) : null}
            </div>
          </div>

          {hasMultipleImages ? (
            <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              {gallery.map((item, idx) => {
                const isSelected = idx === activeIndex;
                const itemVideoSrc = getVideoSrc(item);
                const itemIsImage = isLightboxImage(item);

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setActiveIndex(idx);
                      if (itemIsImage) {
                        openItemInLightbox(item);
                      }
                    }}
                    className={`group rounded-lg border p-2.5 text-left transition-colors ${
                      itemIsImage ? 'cursor-zoom-in' : 'cursor-pointer'
                    } ${
                      isSelected
                        ? 'border-[#A78BFA] bg-[#1A1726]'
                        : 'border-[#262138] bg-[#0A090F] hover:border-[#6D28D9]'
                    }`}
                  >
                    {itemIsImage ? (
                      <div className="relative mb-2 aspect-video w-full overflow-hidden rounded border border-[#262138] bg-[#0A090F]">
                        <img
                          src={item.src}
                          alt={item.alt}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.03]"
                        />
                        <span className="pointer-events-none absolute right-1.5 bottom-1.5 rounded bg-[#0A090F]/80 p-1 text-[#A78BFA] opacity-0 transition-opacity group-hover:opacity-100">
                          <Maximize2 className="h-3 w-3" aria-hidden="true" />
                        </span>
                      </div>
                    ) : itemVideoSrc ? (
                      <div className="mb-2 flex aspect-video w-full flex-col items-center justify-center gap-1 rounded border border-[#262138] bg-[#13111C] text-[#A78BFA]">
                        <Play className="h-4 w-4" aria-hidden="true" />
                        <span className="font-mono text-[10px] uppercase tracking-wider text-[#A19CB2]">
                          MP4 Video
                        </span>
                      </div>
                    ) : null}

                    <span className="block font-mono text-[11px] text-[#A78BFA]">
                      Slot 0{idx + 1}
                    </span>
                    <span className="mt-0.5 block truncate text-xs font-medium text-[#F4F3F8]">
                      {item.placeholderLabel}
                    </span>
                  </button>
                );
              })}
            </div>
          ) : null}
        </section>
      ) : null}
    </div>
  );
}
