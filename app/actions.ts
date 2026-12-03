"use server";

import { getSupabase, getWaitlistCount } from "@/app/lib/supabase";

export type WaitlistState = {
  status: "idle" | "ok" | "error";
  message: string;
  count: number | null;
};

const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

export async function joinWaitlist(_prev: WaitlistState, formData: FormData): Promise<WaitlistState> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  if (email.length > 254 || !EMAIL_RE.test(email)) {
    return { status: "error", message: "That doesn't look like an email address.", count: _prev.count };
  }

  const supabase = getSupabase();
  if (!supabase) {
    return { status: "error", message: "The waitlist isn't connected yet. Try again soon!", count: _prev.count };
  }

  const { error } = await supabase.from("waitlist").insert({ email });
  // 23505 = unique violation: they already joined, which is fine
  if (error && error.code !== "23505") {
    console.error("waitlist insert failed:", error.message);
    return { status: "error", message: "Kotti dropped the plate. Please try again.", count: _prev.count };
  }

  const count = await getWaitlistCount();
  return {
    status: "ok",
    message: error ? "You're already on the list. Kotti remembers you! 🔥" : "You're in! Kotti is saving you a plate. 🔥",
    count: count ?? _prev.count,
  };
}
