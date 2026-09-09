import { ArrowUpRight, ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export type ProjectScreenshot = {
  src: string;
  alt: string;
  device?: "mobile" | "desktop";
  label?: string;
  caption?: string;
};

type ProjectScreenshotsProps = {
  title: string;
  screenshots: ProjectScreenshot[];
  compact?: boolean;
  layout?: "strip" | "grid" | "showcase";
};

export default function ProjectScreenshots({
  title,
  screenshots,
  compact = false,
  layout = "strip",
}: ProjectScreenshotsProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [hasOverflow, setHasOverflow] = useState(false);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const galleryRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const isViewerOpen = activeIndex !== null;

  const updateScrollState = useCallback(() => {
    const gallery = galleryRef.current;
    if (!gallery) return;

    const overflow = gallery.scrollWidth > gallery.clientWidth + 1;
    setHasOverflow(overflow);
    setCanScrollLeft(gallery.scrollLeft > 1);
    setCanScrollRight(
      overflow && gallery.scrollLeft + gallery.clientWidth < gallery.scrollWidth - 1,
    );
  }, []);

  const scrollGallery = (direction: "previous" | "next") => {
    const gallery = galleryRef.current;
    if (!gallery) return;

    gallery.scrollBy({
      left: direction === "previous" ? -gallery.clientWidth * 0.75 : gallery.clientWidth * 0.75,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
  };

  useEffect(() => {
    const gallery = galleryRef.current;
    if (!gallery) return;

    updateScrollState();
    gallery.addEventListener("scroll", updateScrollState, { passive: true });

    const resizeObserver = new ResizeObserver(updateScrollState);
    resizeObserver.observe(gallery);

    return () => {
      gallery.removeEventListener("scroll", updateScrollState);
      resizeObserver.disconnect();
    };
  }, [screenshots.length, updateScrollState]);

  useEffect(() => {
    if (!isViewerOpen) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveIndex(null);
      if (event.key === "ArrowLeft") {
        setActiveIndex((current) =>
          current === null ? 0 : (current - 1 + screenshots.length) % screenshots.length,
        );
      }
      if (event.key === "ArrowRight") {
        setActiveIndex((current) =>
          current === null ? 0 : (current + 1) % screenshots.length,
        );
      }
      if (event.key === "Tab") {
        const controls = dialogRef.current?.querySelectorAll<HTMLElement>("button, a[href]");
        if (!controls?.length) return;
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", closeOnEscape);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, [isViewerOpen, screenshots.length]);

  if (screenshots.length === 0) {
    return null;
  }

  return (
    <div className={`min-w-0 ${compact ? "mb-6" : "mt-10"}`}>
      <div className="mb-4 flex items-center justify-between gap-4">
        <p className="text-sm font-medium">{title}</p>
        {hasOverflow && (
          <div className="flex shrink-0 items-center gap-1" aria-label={`${title} controls`}>
            <button
              type="button"
              onClick={() => scrollGallery("previous")}
              disabled={!canScrollLeft}
              className="flex h-7 w-7 items-center justify-center rounded-md border border-border bg-background text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary disabled:cursor-default disabled:opacity-30"
              aria-label={`Show previous ${title.toLowerCase()}`}
              title="Previous"
            >
              <ChevronLeft size={15} />
            </button>
            <button
              type="button"
              onClick={() => scrollGallery("next")}
              disabled={!canScrollRight}
              className="flex h-7 w-7 items-center justify-center rounded-md border border-border bg-background text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary disabled:cursor-default disabled:opacity-30"
              aria-label={`Show more ${title.toLowerCase()}`}
              title="Next"
            >
              <ChevronRight size={15} />
            </button>
          </div>
        )}
      </div>
      {layout === "showcase" ? (
        <div className="rounded-xl border bg-card overflow-hidden">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 border-b p-3" role="group" aria-label="Choose an ERP screen">
            {screenshots.map((screenshot, index) => (
              <button key={screenshot.src} type="button" aria-pressed={selectedIndex === index}
                onClick={() => setSelectedIndex(index)}
                className={`rounded-md px-3 py-3 text-sm text-left transition-colors ${selectedIndex === index ? "bg-foreground text-background" : "text-muted-foreground hover:bg-muted hover:text-foreground"}`}>
                <span className="opacity-60 mr-2">0{index + 1}</span>{screenshot.label || screenshot.alt}
              </button>
            ))}
          </div>
          <div key={screenshots[selectedIndex].src} className="max-h-[36rem] overflow-y-auto bg-white p-2 sm:p-4" tabIndex={0} aria-label="Screenshot preview; scroll to see the complete screen">
            <button type="button" onClick={() => setActiveIndex(selectedIndex)} className="block w-full cursor-zoom-in" aria-label={`Enlarge ${screenshots[selectedIndex].label || screenshots[selectedIndex].alt}`}>
              <ImageWithFallback src={screenshots[selectedIndex].src} alt={screenshots[selectedIndex].alt} loading="lazy" decoding="async" className="block w-full h-auto" />
            </button>
          </div>
          <div className="border-t px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-sm text-muted-foreground leading-relaxed" aria-live="polite">{screenshots[selectedIndex].caption || screenshots[selectedIndex].alt}</p>
            <button type="button" onClick={() => setActiveIndex(selectedIndex)} className="inline-flex items-center gap-2 shrink-0 text-sm font-medium text-primary hover:underline"><Maximize2 size={16} aria-hidden="true" />Enlarge screen</button>
          </div>
        </div>
      ) : <div
        ref={galleryRef}
        className={layout === "grid" ? "grid grid-cols-1 md:grid-cols-2 gap-5 items-start" : "screenshot-strip flex gap-3 overflow-x-auto pb-2 sm:gap-4 snap-x snap-mandatory"}
      >
        {screenshots.map((screenshot, index) => {
          const isMobile = screenshot.device !== "desktop";

          return (
            <button
              key={screenshot.src}
              type="button"
              onClick={() => setActiveIndex(index)}
              className={`group relative shrink-0 overflow-hidden border bg-muted snap-start ${
                layout === "grid" ? "w-full rounded-lg p-1" : isMobile
                  ? `${compact ? "w-28 sm:w-32" : "w-32 sm:w-40"} rounded-[1.35rem] p-1.5`
                  : `${compact ? "w-56 sm:w-64" : "w-64 sm:w-72"} rounded-lg p-1`
              }`}
              aria-label={`View ${screenshot.alt}`}
            >
              <ImageWithFallback
                src={screenshot.src}
                alt={screenshot.alt}
                loading="lazy"
                decoding="async"
                className={`block w-full max-w-full object-contain bg-white ${
                  layout === "grid" ? "h-auto rounded-md" : isMobile ? "aspect-[9/19.5] rounded-[1rem]" : "aspect-video rounded-md"
                }`}
              />
              <span className="absolute right-3 top-3 w-7 h-7 rounded-full bg-black/70 text-white flex items-center justify-center opacity-100 sm:opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity">
                <Maximize2 size={13} />
              </span>
            </button>
          );
        })}
      </div>}

      {activeIndex !== null && (
        <div
          ref={dialogRef}
          className="fixed inset-0 z-[60] bg-black/85 backdrop-blur-sm p-4 md:p-8 flex items-center justify-center"
          role="dialog"
          aria-modal="true"
          aria-label={`${title} viewer`}
          onClick={() => setActiveIndex(null)}
        >
          <button
            ref={closeButtonRef}
            type="button"
            className="absolute top-4 right-4 md:top-8 md:right-8 w-11 h-11 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-white/20 transition-colors"
            onClick={() => setActiveIndex(null)}
            aria-label="Close screenshot viewer"
          >
            <X size={22} />
          </button>

          <button
            type="button"
            className="absolute left-3 md:left-8 w-11 h-11 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-white/20 transition-colors"
            onClick={(event) => {
              event.stopPropagation();
              setActiveIndex((current) =>
                current === null ? 0 : (current - 1 + screenshots.length) % screenshots.length,
              );
            }}
            aria-label="Previous screenshot"
          >
            <ChevronLeft size={24} />
          </button>

          <div className="max-h-[90vh] max-w-[88vw] flex flex-col items-center" onClick={(event) => event.stopPropagation()}>
            <ImageWithFallback
              src={screenshots[activeIndex].src}
              alt={screenshots[activeIndex].alt}
              className="max-h-[82vh] max-w-[88vw] w-auto rounded-xl object-contain shadow-2xl"
            />
            <p className="text-white/80 text-sm mt-3 text-center">
              {activeIndex + 1} / {screenshots.length} · {screenshots[activeIndex].alt}
            </p>
            <a href={screenshots[activeIndex].src} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-1.5 text-sm text-white underline">Open full-size image <ArrowUpRight size={15} aria-hidden="true" /></a>
          </div>

          <button
            type="button"
            className="absolute right-3 md:right-8 w-11 h-11 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-white/20 transition-colors"
            onClick={(event) => {
              event.stopPropagation();
              setActiveIndex((current) =>
                current === null ? 0 : (current + 1) % screenshots.length,
              );
            }}
            aria-label="Next screenshot"
          >
            <ChevronRight size={24} />
          </button>
        </div>
      )}
    </div>
  );
}
