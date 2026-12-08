"use client";

import { motion, AnimatePresence } from "motion/react";
import type { Project } from "@/data/projects";
import Image from "next/image";
import TagIcon from "@/components/ui/TagIcon";

interface Props {
  projects: Project[];
  onSelect: (project: Project) => void;
}

export default function ProjectGrid({ projects, onSelect }: Props) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      <AnimatePresence mode="popLayout">
        {projects.map((p) => (
          <motion.button
            key={p.id}
            layout
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.35 }}
            onClick={() => onSelect(p)}
            className="group text-left"
          >
            <div className="aspect-[4/3] bg-cream-dark overflow-hidden relative">
              <Image
                src={p.thumbnail}
                alt={p.title}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              {p.pair && (
                <span className="absolute top-3 left-3 bg-cream/90 text-brown font-body text-[10px] tracking-[1.5px] uppercase px-2 py-1">
                  Before / After
                </span>
              )}
              <div className="absolute inset-0 bg-brown/0 group-hover:bg-brown/20 transition-colors duration-300 flex items-center justify-center">
                <span className="font-body text-[11px] tracking-[2px] uppercase text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  View Project
                </span>
              </div>
            </div>
            <h3 className="font-heading text-brown text-lg mt-3 group-hover:text-slate-blue-dark transition-colors">
              {p.title}
            </h3>
            <p className="font-body text-[12px] tracking-[1px] text-slate-blue-dark mt-1">{p.era}</p>
            <div className="flex gap-2 mt-2">
              {p.tags.map((t) => (
                <TagIcon key={t} tag={t} className="w-5 h-5 text-brown/40" />
              ))}
            </div>
          </motion.button>
        ))}
      </AnimatePresence>
    </div>
  );
}
