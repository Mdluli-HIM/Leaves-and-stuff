"use client";

import { motion } from "motion/react";
import { Truck } from "lucide-react";

export function HomeHero() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="relative min-h-[210px] overflow-hidden border border-[var(--border-soft)] bg-[#242424] px-5 py-6 text-white md:min-h-[360px] md:px-10 md:py-10"
    >
      <div className="absolute bottom-5 right-5 flex h-24 w-24 items-center justify-center border border-white/20 bg-[#242424] md:bottom-10 md:right-10 md:h-40 md:w-40">
        <Truck
          className="h-11 w-11 text-[var(--gold)] md:h-20 md:w-20"
          strokeWidth={2.2}
        />
      </div>

      <div className="relative max-w-[230px] md:max-w-[520px]">
        <p className="mb-2 text-xs font-black uppercase tracking-[0.12em] text-[var(--gold)] md:text-sm">
          Tap on delivery
        </p>

        <h1 className="text-[28px] font-black leading-[0.95] tracking-[-0.06em] text-white md:text-[68px]">
          Premium cannabis delivered with ease.
        </h1>

        <p className="mt-3 text-sm font-bold leading-snug text-white/70 md:mt-6 md:max-w-[440px] md:text-lg">
          Your driver brings the tap machine. You pay when your order arrives.
        </p>
      </div>
    </motion.section>
  );
}
