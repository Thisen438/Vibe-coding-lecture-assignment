"use server";

import { getSupabase, getWaitlistCount } from "@/app/lib/supabase";

export type WaitlistState = {
  status: "idle" | "ok" | "error";
  message: string;
  count: number | null;
};

const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

const JOINED = "You're in! Kotti is saving you a plate. 🔥";

export async function joinWaitlist(_prev: WaitlistState, formData: FormData): Promise<WaitlistState> {
  // Honeypot: hidden from people, bots fill it in. Pretend success so they don't retry.
  if (formData.get("company")) return { status: "ok", message: JOINED, count: _prev.count };

  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  if (email.length > 254 || !EMAIL_RE.test(email)) {
    return { status: "error", message: "That doesn't look like an email address.", count: _prev.count };
  }

  const supabase = getSupabase();
  if (!supabase) {
    return { status: "error", message: "The waitlist isn't connected yet. Try again soon!", count: _prev.count };
  }

  const { error } = await supabase.from("waitlist").insert({ email });
  // 23505 = unique violation: already joined. Same reply either way, so the form can't reveal who signed up.
  if (error && error.code !== "23505") {
    console.error("waitlist insert failed:", error.message);
    return { status: "error", message: "Kotti dropped the plate. Please try again.", count: _prev.count };
  }

  const count = await getWaitlistCount();
  return {
    status: "ok",
    message: JOINED,
    count: count ?? _prev.count,
  };
}
