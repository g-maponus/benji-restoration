"use client";

import { useCallback, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { dowellSlides } from "@/data/dowellHouse";

const pad = (n: number) => String(n).padStart(2, "0");

/** Walks through the Dowell House's eras, in order. Arrows, dots, keyboard and swipe. */
export default function DowellCarousel() {
  const [[index, dir], setState] = useState<[number, number]>([0, 0]);
  const total = dowellSlides.length;
  const slide = dowellSlides[index];

  const go = useCallback(
    (next: number) =>
      setState(([cur]) => {
        const target = (next + total) % total;
        return [target, target > cur ? 1 : -1];
      }),
    [total],
  );

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="The Dowell House through the years"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(index + 1);
        if (e.key === "ArrowLeft") go(index - 1);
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
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.2}
            onDragEnd={(_, info) => {
              if (info.offset.x < -60) go(index + 1);
              else if (info.offset.x > 60) go(index - 1);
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
              alt={`The Dowell House, ${slide.era}`}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-contain pointer-events-none"
              priority={index === 0}
            />
          </motion.div>
        </AnimatePresence>

        <button
          type="button"
          onClick={() => go(index - 1)}
          aria-label="Previous photo"
          className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-cream/90 text-brown flex items-center justify-center shadow hover:bg-cream transition-colors"
        >
          <span aria-hidden>‹</span>
        </button>
        <button
          type="button"
          onClick={() => go(index + 1)}
          aria-label="Next photo"
          className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-cream/90 text-brown flex items-center justify-center shadow hover:bg-cream transition-colors"
        >
          <span aria-hidden>›</span>
        </button>
      </div>

      {/* Caption + timeline */}
      <div className="pt-5 flex flex-col gap-3">
        <div aria-live="polite">
          <p className="font-body text-xs tracking-[0.2em] uppercase text-slate-blue">
            {pad(index + 1)} / {pad(total)}
          </p>
          <h4 className="font-heading text-xl md:text-2xl text-brown mt-1">{slide.era}</h4>
          <p className="font-body text-brown/70 mt-1">{slide.caption}</p>
        </div>

        <ol className="flex gap-2 -ml-1" aria-label="Choose a photo">
          {dowellSlides.map((s, i) => (
            <li key={s.src}>
              <button
                type="button"
                onClick={() => go(i)}
                aria-label={`${i + 1}: ${s.era}`}
                aria-current={i === index}
                className={`h-11 px-1 flex items-center group`}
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
      </div>
    </div>
  );
}
