"use client";

import { useState } from "react";

const LINES = [
  "Ayubowan! Hungry at midnight? I'll chop you a fresh kottu!",
  "Cheese kottu? Say less.",
  "I've chopped 10,000 rotis. My arms are fine. Probably.",
  "Clack-clack-clack! That's the sound of dinner coming.",
  "Extra chilli? I like the way you think.",
  "Join the waitlist and I'll save you the first plate!",
];

export default function Kotti() {
  const [line, setLine] = useState(0);

  return (
    <div className="flex flex-col items-center gap-4">
      <p
        aria-live="polite"
        className="relative min-h-16 max-w-xs rounded-2xl border border-turmeric/60 bg-coal/80 px-5 py-3 text-center font-semibold text-cream shadow-[0_0_30px_-4px] shadow-turmeric/50 backdrop-blur after:absolute after:left-1/2 after:top-full after:-translate-x-1/2 after:border-8 after:border-transparent after:border-t-turmeric/60 after:content-['']"
      >
        {LINES[line]}
      </p>
      <button
        type="button"
        onClick={() => setLine((line + 1) % LINES.length)}
        aria-label="Tap Kotti to hear another line"
        className="relative rounded-full transition-transform hover:scale-105 active:scale-95 focus-visible:outline-4 focus-visible:outline-turmeric"
      >
        <span aria-hidden="true" className="absolute inset-6 -z-10 rounded-full bg-chilli/50 blur-3xl" />
        <span className="bob block">
          <KottiSvg />
        </span>
      </button>
      <span className="rounded-full border border-cream/15 bg-cream/5 px-3 py-1 text-sm text-cream/70">
        Tap Kotti 👆
      </span>
    </div>
  );
}

function KottiSvg() {
  return (
    <svg viewBox="0 0 240 230" className="h-56 w-56 sm:h-64 sm:w-64 lg:h-80 lg:w-80" aria-hidden="true">
      {/* left spatula */}
      <g className="chop-left">
        <rect x="18" y="40" width="34" height="46" rx="5" fill="#cfd6dc" stroke="#14110f" strokeWidth="4" />
        <rect x="31" y="84" width="8" height="70" rx="4" fill="#8b5a2b" stroke="#14110f" strokeWidth="3" />
      </g>
      {/* right spatula */}
      <g className="chop-right">
        <rect x="188" y="40" width="34" height="46" rx="5" fill="#cfd6dc" stroke="#14110f" strokeWidth="4" />
        <rect x="201" y="84" width="8" height="70" rx="4" fill="#8b5a2b" stroke="#14110f" strokeWidth="3" />
      </g>
      {/* chef hat */}
      <g fill="#fffaf0" stroke="#14110f" strokeWidth="4">
        <circle cx="90" cy="42" r="24" />
        <circle cx="150" cy="42" r="24" />
        <circle cx="120" cy="30" r="28" />
        <rect x="80" y="50" width="80" height="34" rx="6" />
      </g>
      <rect x="80" y="70" width="80" height="10" fill="#e63946" />
      {/* face */}
      <circle cx="120" cy="140" r="62" fill="#c68642" stroke="#14110f" strokeWidth="4" />
      {/* cheeks */}
      <circle cx="82" cy="155" r="10" fill="#e63946" opacity="0.45" />
      <circle cx="158" cy="155" r="10" fill="#e63946" opacity="0.45" />
      {/* eyes */}
      <ellipse cx="98" cy="128" rx="11" ry="13" fill="#fff" stroke="#14110f" strokeWidth="3" />
      <ellipse cx="142" cy="128" rx="11" ry="13" fill="#fff" stroke="#14110f" strokeWidth="3" />
      <circle cx="101" cy="131" r="5" fill="#14110f" />
      <circle cx="145" cy="131" r="5" fill="#14110f" />
      {/* moustache */}
      <path d="M90 160 q15 -14 30 -2 q15 -12 30 2 q-14 6 -30 0 q-16 6 -30 0z" fill="#14110f" />
      {/* smile */}
      <path d="M100 172 q20 20 40 0" fill="none" stroke="#14110f" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}
