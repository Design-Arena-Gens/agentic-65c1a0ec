/* eslint-disable @next/next/no-page-custom-font */
"use client";

import { motion } from "framer-motion";
import { useMemo, useState } from "react";

const toggles = [
  { id: "ai-native", label: "AI Native" },
  { id: "agent-guide", label: "Agent Guide" },
  { id: "deep-plan", label: "Deep Plan Mode" },
];

export default function Page() {
  const [activeToggle, setActiveToggle] = useState(toggles[0].id);

  const gradientMask = useMemo(
    () =>
      "radial-gradient(circle at 30% 0%, rgba(255,255,255,0.55), rgba(255,255,255,0) 55%)",
    []
  );

  return (
    <main className="relative flex min-h-screen flex-col items-center overflow-hidden px-6 pb-32 pt-16 sm:px-10 lg:px-0">
      <div className="floating-orb" />
      <div className="floating-orb" />
      <div className="floating-orb" />

      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="relative mx-auto flex w-full max-w-5xl flex-col items-center text-center"
      >
        <motion.span
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6, ease: "easeOut" }}
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.3em] text-white/60 backdrop-blur-lg"
        >
          Next Evolution Platform
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.7, ease: "easeOut" }}
          className="mt-6 text-balance text-4xl font-semibold leading-tight text-white drop-shadow-[0_18px_30px_rgba(0,0,0,0.55)] sm:text-5xl lg:text-6xl"
        >
          Launch full-stack experiences in minutes with agentic, no-code
          precision.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.7, ease: "easeOut" }}
          className="mt-6 max-w-2xl text-balance text-lg text-white/70 sm:text-xl"
        >
          Emergent Next orchestrates AI-native builders, deep planning flows,
          and guided automation to deliver production-grade apps without
          friction.
        </motion.p>
      </motion.div>

      <motion.section
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: 0.55, duration: 0.8, ease: "easeOut" }}
        className="relative mt-20 w-full lg:w-[66%]"
      >
        <div className="absolute inset-0 -z-10 blur-3xl">
          <div className="mx-auto h-full max-w-5xl rounded-[48px] bg-gradient-to-r from-primary/20 via-transparent to-primary/15 opacity-70" />
        </div>

        <motion.div
          className="glass-panel relative mx-auto max-w-5xl overflow-hidden border border-white/10"
          style={{
            backdropFilter: "blur(24px)",
            WebkitMaskImage: gradientMask,
            maskImage: gradientMask,
          }}
        >
          <div className="absolute inset-px rounded-[inherit] border border-white/10" />
          <div className="absolute inset-0 bg-aurora-gradient opacity-70 mix-blend-soft-light" />

          <div className="relative flex flex-col gap-6 px-6 py-6 sm:px-10 sm:py-10 lg:px-16 lg:py-12">
            <label
              htmlFor="project-brief"
              className="text-left text-sm font-semibold uppercase tracking-[0.4em] text-white/60"
            >
              Project Details
            </label>
            <motion.textarea
              id="project-brief"
              placeholder="Describe the dream experience you&apos;re ready to launch…"
              className="resize-none rounded-2xl border border-white/10 bg-white/5 p-6 text-base text-white/80 shadow-insetGlow outline-none transition focus:border-primary/70 focus:text-white focus:shadow-glow focus:ring-2 focus:ring-primary/40"
              style={{ aspectRatio: "3 / 1" }}
            />

            <div className="flex flex-wrap items-center justify-center gap-4 pt-2 sm:justify-between">
              <span className="text-xs uppercase tracking-[0.4em] text-white/40">
                Activate Modes
              </span>

              <div className="flex flex-wrap items-center justify-center gap-3">
                {toggles.map((toggle) => {
                  const isActive = activeToggle === toggle.id;
                  return (
                    <motion.button
                      key={toggle.id}
                      type="button"
                      whileHover={{ y: -2, scale: 1.02 }}
                      whileTap={{ scale: 0.97 }}
                      className="pill-toggle relative"
                      data-active={isActive}
                      onClick={() => setActiveToggle(toggle.id)}
                    >
                      <motion.span
                        className="absolute inset-0 z-[-1] rounded-full bg-primary/30 blur-lg"
                        animate={{ opacity: isActive ? 0.95 : 0 }}
                        transition={{ type: "spring", stiffness: 210, damping: 30 }}
                      />
                      {toggle.label}
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </div>
        </motion.div>
      </motion.section>
    </main>
  );
}
