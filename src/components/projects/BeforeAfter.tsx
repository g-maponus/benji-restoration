"use client";

import { useRef, useState } from "react";
import Image from "next/image";

interface Props {
  before: string;
  after: string;
  alt: string;
  sizes?: string;
  priority?: boolean;
}

/** Drag (or use arrow keys) to compare a before and after photo taken from a similar angle. */
export default function BeforeAfter({ before, after, alt, sizes = "(min-width: 1024px) 60vw, 100vw", priority }: Props) {
  const [pos, setPos] = useState(50);
  const box = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const move = (clientX: number) => {
    const r = box.current?.getBoundingClientRect();
    if (!r) return;
    setPos(Math.max(0, Math.min(100, ((clientX - r.left) / r.width) * 100)));
  };

  return (
    <div
      ref={box}
      role="slider"
      tabIndex={0}
      aria-label={`${alt}: before and after comparison`}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(pos)}
      className="relative aspect-[4/3] overflow-hidden bg-cream-dark select-none cursor-ew-resize touch-pan-y focus-visible:outline focus-visible:outline-2 focus-visible:outline-slate-blue"
      onPointerDown={(e) => {
        dragging.current = true;
        e.currentTarget.setPointerCapture(e.pointerId);
        move(e.clientX);
      }}
      onPointerMove={(e) => dragging.current && move(e.clientX)}
      onPointerUp={() => (dragging.current = false)}
      onPointerCancel={() => (dragging.current = false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") setPos((p) => Math.max(0, p - 5));
        if (e.key === "ArrowRight") setPos((p) => Math.min(100, p + 5));
      }}
    >
      <Image src={after} alt={`${alt}, after`} fill sizes={sizes} priority={priority} className="object-cover pointer-events-none" />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <Image src={before} alt={`${alt}, before`} fill sizes={sizes} priority={priority} className="object-cover pointer-events-none" />
      </div>
      <div className="absolute inset-y-0 w-0.5 -ml-px bg-white shadow" style={{ left: `${pos}%` }} />
      <div
        className="absolute top-1/2 w-11 h-11 -ml-[22px] -mt-[22px] rounded-full bg-white text-brown flex items-center justify-center shadow-lg font-body text-sm"
        style={{ left: `${pos}%` }}
        aria-hidden
      >
        ⇔
      </div>
      <span className="absolute bottom-3 left-3 bg-brown/80 text-white font-body text-[11px] tracking-[1.5px] uppercase px-2.5 py-1">Before</span>
      <span className="absolute bottom-3 right-3 bg-brown/80 text-white font-body text-[11px] tracking-[1.5px] uppercase px-2.5 py-1">After</span>
    </div>
  );
}
