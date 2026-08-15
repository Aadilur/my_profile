import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { useEffect, useState } from "react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export type ProjectScreenshot = {
  src: string;
  alt: string;
  device?: "mobile" | "desktop";
};

type ProjectScreenshotsProps = {
  title: string;
  screenshots: ProjectScreenshot[];
  compact?: boolean;
};

export default function ProjectScreenshots({
  title,
  screenshots,
  compact = false,
}: ProjectScreenshotsProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;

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
    };

    document.addEventListener("keydown", closeOnEscape);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.body.style.overflow = previousOverflow;
    };
  }, [activeIndex, screenshots.length]);

  if (screenshots.length === 0) {
    return null;
  }

  return (
    <div className={`min-w-0 ${compact ? "mb-6" : "mt-10"}`}>
      <p className="text-sm font-medium mb-4">{title}</p>
      <div className="grid grid-cols-2 gap-3 pb-3 sm:flex sm:gap-4 sm:overflow-x-auto snap-x snap-mandatory">
        {screenshots.map((screenshot, index) => {
          const isMobile = screenshot.device !== "desktop";

          return (
            <button
              key={screenshot.src}
              type="button"
              onClick={() => setActiveIndex(index)}
              className={`group relative shrink-0 overflow-hidden border bg-muted snap-start ${
                isMobile
                  ? `${compact ? "w-full sm:w-32" : "w-full sm:w-40"} rounded-[1.35rem] p-1.5`
                  : `${compact ? "w-full sm:w-64" : "w-full sm:w-72"} rounded-lg p-1`
              }`}
              aria-label={`View ${screenshot.alt}`}
            >
              <ImageWithFallback
                src={screenshot.src}
                alt={screenshot.alt}
                loading="lazy"
                decoding="async"
                className={`block w-full max-w-full object-cover ${
                  isMobile ? "aspect-[9/19.5] rounded-[1rem]" : "aspect-video rounded-md"
                }`}
              />
              <span className="absolute right-3 top-3 w-7 h-7 rounded-full bg-black/70 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <Maximize2 size={13} />
              </span>
            </button>
          );
        })}
      </div>

      {activeIndex !== null && (
        <div
          className="fixed inset-0 z-[60] bg-black/85 backdrop-blur-sm p-4 md:p-8 flex items-center justify-center"
          role="dialog"
          aria-modal="true"
          aria-label={`${title} viewer`}
          onClick={() => setActiveIndex(null)}
        >
          <button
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
            <p className="text-white/80 text-xs mt-3 text-center">
              {activeIndex + 1} / {screenshots.length} · {screenshots[activeIndex].alt}
            </p>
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
