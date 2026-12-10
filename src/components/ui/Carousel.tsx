"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useInView } from "motion/react";

export interface Slide {
  src: string;
  era: string;
  caption?: string;
}

interface Props {
  slides: Slide[];
  label: string;
  /** Milliseconds between automatic advances. */
  interval?: number;
}

const pad = (n: number) => String(n).padStart(2, "0");
const DOT_LIMIT = 8;

/**
 * Auto-advancing photo carousel that fills its parent's height.
 * Pauses on hover, keyboard focus, when scrolled off-screen, or via the pause button.
 * Arrows, dots (or a progress bar for long sets), keyboard and swipe.
 */
export default function Carousel({ slides, label, interval = 5000 }: Props) {
  const [[index, dir], setState] = useState<[number, number]>([0, 0]);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [paused, setPaused] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const inView = useInView(root, { amount: 0.4 });
  const total = slides.length;
  const slide = slides[index];

  const go = useCallback(
    (next: number, d?: number) =>
      setState(([cur]) => {
        const target = (next + total) % total;
        return [target, d ?? (target > cur ? 1 : -1)];
      }),
    [total],
  );

  const playing = !paused && !hovered && !focused && inView;

  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => go(index + 1, 1), interval);
    return () => clearTimeout(t);
  }, [playing, index, interval, go]);

  return (
    <div
      ref={root}
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      tabIndex={0}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setFocused(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(index + 1, 1);
        if (e.key === "ArrowLeft") go(index - 1, -1);
      }}
      className="h-full flex flex-col focus-visible:outline focus-visible:outline-2 focus-visible:outline-slate-blue"
    >
      <div className="relative flex-1 min-h-0 overflow-hidden bg-brown-dark select-none">
        <AnimatePresence initial={false} custom={dir} mode="popLayout">
          <motion.div
            key={index}
            custom={dir}
            variants={{
              enter: (d: number) => ({ opacity: 0, x: d * 60 }),
              center: { opacity: 1, x: 0 },
              exit: (d: number) => ({ opacity: 0, x: d * -60 }),
            }}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.2}
            onDragEnd={(_, info) => {
              if (info.offset.x < -60) go(index + 1, 1);
              else if (info.offset.x > 60) go(index - 1, -1);
            }}
            className="absolute inset-0 cursor-grab active:cursor-grabbing"
          >
            <Image
              src={slide.src}
              alt=""
              aria-hidden
              fill
              sizes="200px"
              className="object-cover scale-110 blur-2xl opacity-60 pointer-events-none"
            />
            <Image
              src={slide.src}
              alt={`${label}: ${slide.era}`}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-contain pointer-events-none"
              priority={index === 0}
            />
          </motion.div>
        </AnimatePresence>

        {/* Preload the next photo so auto-advance never shows a blank frame */}
        <Image
          src={slides[(index + 1) % total].src}
          alt=""
          aria-hidden
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-contain opacity-0 pointer-events-none"
        />

        <button
          type="button"
          onClick={() => go(index - 1, -1)}
          aria-label="Previous photo"
          className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-cream/90 text-brown flex items-center justify-center shadow hover:bg-cream transition-colors"
        >
          <span aria-hidden>‹</span>
        </button>
        <button
          type="button"
          onClick={() => go(index + 1, 1)}
          aria-label="Next photo"
          className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-cream/90 text-brown flex items-center justify-center shadow hover:bg-cream transition-colors"
        >
          <span aria-hidden>›</span>
        </button>
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? "Play slideshow" : "Pause slideshow"}
          className="absolute right-3 bottom-3 w-9 h-9 rounded-full bg-cream/80 text-brown text-xs flex items-center justify-center shadow hover:bg-cream transition-colors"
        >
          <span aria-hidden>{paused ? "▶" : "❚❚"}</span>
        </button>
      </div>

      {/* Caption + position */}
      <div className="pt-5 flex flex-col gap-3">
        <div aria-live={playing ? "off" : "polite"}>
          <p className="font-body text-xs tracking-[0.2em] uppercase text-slate-blue">
            {pad(index + 1)} / {pad(total)}
          </p>
          <h4 className="font-heading text-xl md:text-2xl text-brown mt-1">{slide.era}</h4>
          {slide.caption && <p className="font-body text-brown/70 mt-1">{slide.caption}</p>}
        </div>

        {total <= DOT_LIMIT ? (
          <ol className="flex gap-2 -ml-1" aria-label="Choose a photo">
            {slides.map((s, i) => (
              <li key={s.src}>
                <button
                  type="button"
                  onClick={() => go(i)}
                  aria-label={`${i + 1}: ${s.era}`}
                  aria-current={i === index}
                  className="h-11 px-1 flex items-center group"
                >
                  <span
                    className={`block h-1 transition-all duration-300 ${
                      i === index ? "w-10 bg-brown" : "w-6 bg-brown/25 group-hover:bg-brown/50"
                    }`}
                  />
                </button>
              </li>
            ))}
          </ol>
        ) : (
          <div className="h-11 flex items-center" aria-hidden>
            <div className="relative h-1 w-full bg-brown/15">
              <div
                className="absolute inset-y-0 left-0 bg-brown transition-all duration-500"
                style={{ width: `${((index + 1) / total) * 100}%` }}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
