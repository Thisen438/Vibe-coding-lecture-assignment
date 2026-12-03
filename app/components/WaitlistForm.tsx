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
        {state.count === null ? (
          "Be one of the first hungry people to join."
        ) : (
          <>
            🔥 <strong className="text-turmeric">{state.count.toLocaleString("en-LK")}</strong>{" "}
            hungry {state.count === 1 ? "person has" : "people have"} joined
          </>
        )}
      </p>
      <form action={action} className="flex w-full max-w-md flex-col gap-3 sm:flex-row">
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
          className="min-h-12 flex-1 rounded-xl border-2 border-ash bg-ember px-4 text-cream placeholder:text-cream/40 focus:border-turmeric focus:outline-none"
        />
        <button
          type="submit"
          disabled={pending}
          className="min-h-12 rounded-xl bg-chilli px-6 font-bold text-cream transition hover:brightness-110 disabled:opacity-60"
        >
          {pending ? "Joining…" : "Join the waitlist"}
        </button>
      </form>
      <p
        aria-live="polite"
        className={state.status === "error" ? "text-chilli" : "text-turmeric"}
      >
        {state.message}
      </p>
    </div>
  );
}
