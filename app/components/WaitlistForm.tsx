"use client";

import { useActionState } from "react";
import { joinWaitlist, type WaitlistState } from "@/app/actions";

export default function WaitlistForm({ initialCount }: { initialCount: number | null }) {
  const [state, action, pending] = useActionState<WaitlistState, FormData>(joinWaitlist, {
    status: "idle",
    message: "",
    count: initialCount,
  });

  return (
    <div className="flex flex-col items-center gap-4">
      <p className="text-lg text-cream/80">
        {!state.count ? (
          "Be the very first hungry person to join."
        ) : (
          <>
            🔥{" "}
            <strong className="neon-yellow font-display text-3xl align-middle">
              {state.count.toLocaleString("en-LK")}
            </strong>{" "}
            hungry {state.count === 1 ? "person has" : "people have"} joined
          </>
        )}
      </p>
      <form action={action} className="relative flex w-full max-w-md flex-col gap-3 sm:flex-row">
        {/* Honeypot for bots; off-screen and skipped by keyboard and screen readers */}
        <input
          type="text"
          name="company"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="absolute -left-[9999px] size-px opacity-0"
        />
        <label htmlFor="email" className="sr-only">
          Email address
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          maxLength={254}
          autoComplete="email"
          placeholder="you@example.com"
          className="min-h-13 flex-1 rounded-2xl border border-white/15 bg-white/5 px-5 text-cream backdrop-blur placeholder:text-cream/40 transition focus:border-turmeric focus:shadow-[0_0_25px_-5px] focus:shadow-turmeric focus:outline-none"
        />
        <button
          type="submit"
          disabled={pending}
          className="min-h-13 rounded-2xl bg-linear-to-r from-chilli to-orange-500 px-7 font-bold text-white shadow-[0_0_30px_-2px] shadow-chilli/70 transition hover:-translate-y-0.5 hover:shadow-[0_0_45px_0px] disabled:translate-y-0 disabled:opacity-60"
        >
          {pending ? "Joining…" : "Join the waitlist"}
        </button>
      </form>
      <p
        aria-live="polite"
        className={`min-h-6 font-semibold ${state.status === "error" ? "text-chilli" : "text-turmeric"}`}
      >
        {state.message}
      </p>
    </div>
  );
}
