import { connection } from "next/server";
import { getWaitlistCount } from "@/app/lib/supabase";
import WaitlistForm from "./WaitlistForm";

export default async function Waitlist() {
  await connection(); // count is per-request, never prerendered
  const count = await getWaitlistCount();
  return <WaitlistForm initialCount={count} />;
}
