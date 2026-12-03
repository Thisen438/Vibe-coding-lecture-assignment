"use client";

import Image from "next/image";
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
        className="relative rounded-3xl transition-transform hover:scale-105 active:scale-95 focus-visible:outline-4 focus-visible:outline-turmeric"
      >
        <span aria-hidden="true" className="absolute inset-6 -z-10 rounded-full bg-chilli/50 blur-3xl" />
        <span className="bob block">
          {/* key restarts the wiggle on every tap */}
          <Image
            key={line}
            src="/kotti.webp"
            alt=""
            width={596}
            height={720}
            priority
            className="wiggle h-auto w-56 drop-shadow-[0_10px_30px_rgba(255,59,78,0.35)] sm:w-64 lg:w-80"
          />
        </span>
      </button>
      <span className="rounded-full border border-cream/15 bg-cream/5 px-3 py-1 text-sm text-cream/70">
        Tap Kotti 👆
      </span>
    </div>
  );
}

