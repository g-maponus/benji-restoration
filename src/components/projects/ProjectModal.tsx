"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import type { Project } from "@/data/projects";
import TagIcon from "@/components/ui/TagIcon";
import BeforeAfter from "./BeforeAfter";

interface Props {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: Props) {
  // Slide 0 is the before/after comparison when the project has one; photos follow.
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  if (!project) return null;

  const hasPair = !!project.pair;
  const total = project.images.length + (hasPair ? 1 : 0);
  const prev = () => setIdx((i) => (i - 1 + total) % total);
  const next = () => setIdx((i) => (i + 1) % total);
  const showPair = hasPair && idx === 0;
  const img = project.images[idx - (hasPair ? 1 : 0)];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[200] flex items-center justify-center p-4 md:p-8"
        onClick={onClose}
        role="dialog"
        aria-modal="true"
        aria-label={project.title}
      >
        <div className="absolute inset-0 bg-brown/90 backdrop-blur-sm" />

        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.97 }}
          transition={{ duration: 0.35 }}
          onClick={(e) => e.stopPropagation()}
          className="relative bg-cream w-full max-w-4xl max-h-[90vh] overflow-y-auto"
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 text-brown/50 hover:text-brown transition-colors bg-cream/80 backdrop-blur-sm p-2"
            aria-label="Close"
          >
            <X size={20} strokeWidth={1.5} />
          </button>

          <div className="relative">
            {showPair && project.pair ? (
              <BeforeAfter before={project.pair.before} after={project.pair.after} alt={project.title} sizes="(min-width: 896px) 896px, 100vw" />
            ) : (
              img && (
                <div className="relative aspect-[4/3] bg-brown-dark">
                  <Image src={img.src} alt={img.alt} fill sizes="(min-width: 896px) 896px, 100vw" className="object-contain" />
                  <span className="absolute top-3 left-3 bg-brown/80 text-white font-body text-[11px] tracking-[1.5px] uppercase px-2.5 py-1">
                    {img.kind === "before" ? "Before" : "After"}
                  </span>
                </div>
              )
            )}

            {total > 1 && (
              <>
                <button
                  onClick={prev}
                  className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/80 backdrop-blur-sm p-2 hover:bg-white transition-colors"
                  aria-label="Previous photo"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  onClick={next}
                  className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/80 backdrop-blur-sm p-2 hover:bg-white transition-colors"
                  aria-label="Next photo"
                >
                  <ChevronRight size={20} />
                </button>
              </>
            )}
          </div>

          {/* Thumbnails */}
          {total > 1 && (
            <div className="flex gap-2 overflow-x-auto px-4 py-3 bg-cream-dark">
              {hasPair && project.pair && (
                <button
                  onClick={() => setIdx(0)}
                  className={`relative flex-none w-20 aspect-[4/3] overflow-hidden ${idx === 0 ? "ring-2 ring-slate-blue" : "opacity-70 hover:opacity-100"}`}
                  aria-label="Before and after comparison"
                >
                  <Image src={project.pair.after} alt="" fill sizes="80px" className="object-cover" />
                  <span className="absolute inset-0 flex items-center justify-center bg-brown/40 text-white text-[10px] font-body uppercase tracking-wider">B / A</span>
                </button>
              )}
              {project.images.map((im, i) => {
                const slide = i + (hasPair ? 1 : 0);
                return (
                  <button
                    key={im.src}
                    onClick={() => setIdx(slide)}
                    className={`relative flex-none w-20 aspect-[4/3] overflow-hidden ${idx === slide ? "ring-2 ring-slate-blue" : "opacity-70 hover:opacity-100"}`}
                    aria-label={`Photo ${i + 1} (${im.kind})`}
                  >
                    <Image src={im.src} alt="" fill sizes="80px" className="object-cover" />
                  </button>
                );
              })}
            </div>
          )}

          <div className="p-8 md:p-10">
            <div className="flex gap-3 mb-4">
              {project.tags.map((t) => (
                <TagIcon key={t} tag={t} className="w-6 h-6 text-slate-blue" />
              ))}
            </div>
            <p className="font-body text-[12px] tracking-[1.5px] uppercase text-slate-blue-dark">{project.era}</p>
            <h2 className="font-heading text-brown text-3xl md:text-4xl mt-2">{project.title}</h2>
            <p className="font-body text-brown/70 leading-relaxed mt-4">{project.description}</p>
            <ul className="flex flex-wrap gap-2 mt-6">
              {project.scope.map((s) => (
                <li key={s} className="font-body text-xs text-brown/70 border border-brown/15 px-2.5 py-1">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
