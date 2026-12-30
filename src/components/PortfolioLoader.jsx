'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

const STEPS = [
  { text: 'PayPal', detail: 'Software Engineer Intern, 2026', delay: 150 },
  { text: "Hack'IT 2025", detail: '1st place', delay: 350 },
  { text: 'Smart India Hackathon 2024', detail: 'National finalist', delay: 550 },
];
const HOLD_UNTIL = 1000;
const FADE_MS = 300;

export default function PortfolioLoader({ onComplete }) {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [isFadingOut, setIsFadingOut] = useState(false);
  const hasFinishedRef = useRef(false);

  const finish = () => {
    if (hasFinishedRef.current) return;
    hasFinishedRef.current = true;
    setIsFadingOut(true);
    setTimeout(() => {
      onComplete?.();
    }, FADE_MS);
  };

  useEffect(() => {
    const timers = STEPS.map((step, idx) =>
      setTimeout(() => setCurrentStepIndex(idx + 1), step.delay)
    );
    timers.push(setTimeout(finish, HOLD_UNTIL));
    return () => timers.forEach(clearTimeout);
  }, []);

  const progress = (currentStepIndex / STEPS.length) * 100;

  return (
    <div
      onClick={finish}
      className={`intro-loader fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black select-none transition-opacity duration-300 ${
        isFadingOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      style={{
        background: '#000000',
      }}
    >
      {/* Subtle brand ambient glow in the center */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 60% 45% at 50% 50%, rgba(255, 87, 34, 0.05) 0%, rgba(56, 189, 248, 0.02) 40%, transparent 70%)',
        }}
        aria-hidden="true"
      />

      {/* ── COMPILER TERMINAL WINDOW ── */}
      <div className="relative w-full max-w-[620px] px-4 sm:px-8">
        <div className="rounded-xl bg-[#050608] border border-white/[0.1] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9)] overflow-hidden">
          {/* Terminal Window Header Bar */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-white/[0.08] bg-[#030406]">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-white/[0.12]" />
              <span className="w-2.5 h-2.5 rounded-full bg-white/[0.12]" />
              <span className="w-2.5 h-2.5 rounded-full bg-white/[0.12]" />
            </div>

            <div className="font-mono text-[11px] tracking-wider text-neutral-400 uppercase">
              Portfolio
            </div>
            <div className="w-[46px]" aria-hidden="true" />
          </div>

          {/* Terminal Logs Body */}
          <div className="p-4 sm:p-6 font-mono text-[11px] xs:text-[12px] sm:text-[13px] leading-[1.7] sm:leading-[1.8] min-h-[170px] flex flex-col justify-start">
            <div className="text-white font-semibold mb-1">Madhumithra M</div>
            {STEPS.slice(0, currentStepIndex).map((step) => (
              <div key={step.text} className="flex flex-wrap items-baseline gap-x-2 pt-1">
                <span className="text-emerald-400 font-bold">✓</span>
                <span className="text-neutral-200">{step.text}</span>
                <span className="text-neutral-400 text-xs">{step.detail}</span>
              </div>
            ))}

            {/* Pulsing Command-Line Cursor */}
            <div className="flex items-center gap-1 text-[var(--accent)] pt-1">
              <span className="w-2 h-4 bg-[var(--accent)] animate-pulse inline-block" />
            </div>
          </div>

          {/* Compiler Progress Track (Bottom border of terminal) */}
          <div className="w-full bg-white/[0.05] h-[2px] relative overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-[var(--accent)] to-[#FF7043]"
              style={{
                width: `${progress}%`,
                boxShadow: '0 0 10px rgba(255, 87, 34, 0.7)',
              }}
              transition={{ ease: 'easeOut', duration: 0.2 }}
            />
          </div>
        </div>

        {/* Footer Subtext */}
        <div className="mt-3 flex items-center justify-end text-[10.5px] font-mono text-neutral-400 px-1">
          <button
            onClick={finish}
            className="hover:text-white transition-colors cursor-pointer bg-transparent border-none p-0 tracking-wider uppercase text-[10px]"
          >
            Click anywhere to skip ↗
          </button>
        </div>
      </div>
    </div>
  );
}