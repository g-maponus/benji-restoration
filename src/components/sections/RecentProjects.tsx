"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { useAnimationsEnabled } from "@/context/animations";
import SectionHeading from "@/components/ui/SectionHeading";
import { projects } from "@/data/projects";
import BeforeAfter from "@/components/projects/BeforeAfter";

export default function RecentProjects() {
  const animated = useAnimationsEnabled();
  const featured = projects.filter((p) => p.featured && p.pair).slice(0, 3);

  return (
    <section className="bg-slate-blue section-padding py-20 md:py-28">
      <SectionHeading label="Portfolio" title="Recent Projects" light />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
        {featured.map((p, i) => (
          <motion.div
            key={p.id}
            initial={animated ? { opacity: 0, y: 24 } : { opacity: 1, y: 0 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.6 }}
            className="group"
          >
            {p.pair && (
              <BeforeAfter
                before={p.pair.before}
                after={p.pair.after}
                alt={p.title}
                sizes="(min-width: 768px) 33vw, 100vw"
              />
            )}
            <div className="mt-4">
              <p className="font-body text-white/60 text-[12px] tracking-[1px]">{p.era}</p>
              <h3 className="font-heading text-white text-xl mt-1">{p.title}</h3>
              <p className="font-body text-white/50 text-sm mt-2 line-clamp-2">{p.description}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="text-center mt-12">
        <Link
          href="/projects"
          className="font-body text-[12px] tracking-[2px] uppercase text-white/70 hover:text-white transition-colors"
        >
          View All Projects →
        </Link>
      </div>
    </section>
  );
}
