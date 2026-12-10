"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { useAnimationsEnabled } from "@/context/animations";

export default function About() {
  const animated = useAnimationsEnabled();

  return (
    <section id="about" className="bg-cream section-padding py-20 md:py-28">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center max-w-6xl mx-auto">
        {/* Portrait */}
        <motion.div
          initial={animated ? { opacity: 0, x: -30 } : { opacity: 1, x: 0 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8 }}
          className="relative aspect-[1179/1344] bg-cream-dark overflow-hidden"
        >
          <Image
            src="/about/elisa-ian.jpg"
            alt="Elisa and Ian in front of the Dowell House, holding a framed Benji poster"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </motion.div>

        {/* Bio */}
        <motion.div
          initial={animated ? { opacity: 0, x: 30 } : { opacity: 1, x: 0 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, delay: 0.15 }}
        >
          <h2 className="font-heading text-[clamp(28px,3.5vw,42px)] text-brown leading-[1.2]">
            Built on a Lifetime of
            <br />
            <em className="text-slate-blue font-bold">Getting It Right.</em>
          </h2>
          <p className="font-body text-brown/70 leading-relaxed mt-6">
            Benji Restoration is Ian and his wife, Elisa. Between them they cover both halves of
            a historic project: the construction itself, and the design, decoration and research
            that make sure the finished house is true to its history.
          </p>
          <p className="font-body text-brown/70 leading-relaxed mt-4">
            Ian bought his first house in the late 1980s, a fixer-upper in Kansas City that he
            worked on with his father for several years. He went on to graduate as an electrical
            engineer, and the two go together more than people expect: engineering teaches you to
            understand a system before you change it, and buildings are no different. In Dallas,
            abroad and eventually McKinney, he has worked on every house he lived in, from
            Victorian and Colonial Revival to Tudor and mid-century.
          </p>
          <p className="font-body text-brown/70 leading-relaxed mt-4">
            Elisa leads design and decoration, and does the historical research behind each
            project, so that every finish and detail fits the house it goes into.
          </p>
          <p className="font-body text-brown/70 leading-relaxed mt-4">
            By the time they took on the Dowell House in 2020, Ian had been doing this kind of
            work for over thirty years. He also serves as vice chair of the board of the Historic
            Village at Chestnut Square in McKinney.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
