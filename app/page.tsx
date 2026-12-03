import { Suspense } from "react";
import Kotti from "./components/Kotti";
import Waitlist from "./components/Waitlist";

const FEATURES = [
  { icon: "🌙", title: "Open till 3 AM", text: "Kottu when the rest of the city is asleep." },
  { icon: "⚡", title: "Hot in 30 minutes", text: "Straight from the stall's griddle to your door." },
  { icon: "🏪", title: "Real local stalls", text: "Your neighbourhood kottu masters, paid fairly." },
];

const TIERS = [
  {
    name: "Snack Run",
    price: "Free",
    note: "LKR 249 delivery per order",
    perks: ["Order any time, no commitment", "Live order tracking", "All partner stalls"],
  },
  {
    name: "Kottu Club",
    price: "LKR 1,490",
    note: "per month",
    perks: ["Free delivery on every order", "10% off every kottu", "Priority late-night dispatch"],
    popular: true,
  },
  {
    name: "Family Feast",
    price: "LKR 3,990",
    note: "per month",
    perks: ["Free delivery for up to 4 members", "15% off every kottu", "Weekend family-size combos"],
  },
];

const PROMPTS = [
  "The task is to make a site with a start up name, tagline and a button along with a mascot that speaks at least once with three features or benefits. Include one interactive element that works. Pricing should be in LKR, at least 2 tiers… Use Vercel and Supabase… it should be Live on a public link and works on a phone.",
  "Lets do this as a step by step process first lets plan how we should process and ask me questions when making it as well. First lets finalize the tech stack i was thinking of Next.js.",
  "1. Kottu Express — then: Hand-coded SVG mascot, night street-food theme, 3 pricing tiers, tap Kotti for new lines. Yes, start building.",
];

export default function Home() {
  return (
    <>
      <header className="sticky top-0 z-10 border-b border-ash/60 bg-coal/90 backdrop-blur">
        <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
          <a href="#" className="font-display text-xl font-extrabold text-turmeric">
            🔥 Kottu Express
          </a>
          <a
            href="#waitlist"
            className="rounded-lg bg-chilli px-4 py-2 text-sm font-bold transition hover:brightness-110"
          >
            Join waitlist
          </a>
        </nav>
      </header>

      <main>
        {/* Hero */}
        <section className="mx-auto grid max-w-5xl items-center gap-10 px-4 py-14 md:grid-cols-2 md:py-24">
          <div className="text-center md:text-left">
            <p className="mb-3 inline-block rounded-full bg-ember px-3 py-1 text-sm text-turmeric">
              Late-night kottu, delivered
            </p>
            <h1 className="font-display text-5xl font-extrabold leading-none sm:text-6xl">
              Kottu <span className="text-chilli">Express</span>
            </h1>
            <p className="mt-4 text-2xl font-semibold text-turmeric">Chop chop, it&apos;s on the way.</p>
            <p className="mt-4 text-cream/75">
              Hot, fresh kottu from the street-food stalls near you, delivered when you&apos;re
              hungriest, even at 2 AM.
            </p>
            <a
              href="#waitlist"
              className="mt-8 inline-block rounded-xl bg-chilli px-8 py-4 text-lg font-bold shadow-lg shadow-chilli/30 transition hover:brightness-110"
            >
              Get early access
            </a>
          </div>
          <Kotti />
        </section>

        {/* Features */}
        <section className="mx-auto max-w-5xl px-4 py-14">
          <h2 className="text-center font-display text-3xl font-extrabold sm:text-4xl">Why Kottu Express?</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {FEATURES.map((f) => (
              <div key={f.title} className="rounded-2xl border border-ash bg-ember p-6">
                <div className="text-4xl" aria-hidden="true">{f.icon}</div>
                <h3 className="mt-3 font-display text-xl font-bold text-turmeric">{f.title}</h3>
                <p className="mt-1 text-cream/75">{f.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Pricing */}
        <section className="mx-auto max-w-5xl px-4 py-14">
          <h2 className="text-center font-display text-3xl font-extrabold sm:text-4xl">Simple pricing</h2>
          <p className="mt-2 text-center text-cream/70">All prices in Sri Lankan Rupees (LKR).</p>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {TIERS.map((t) => (
              <div
                key={t.name}
                className={`relative rounded-2xl border-2 p-6 ${
                  t.popular ? "border-turmeric bg-ember" : "border-ash bg-ember/60"
                }`}
              >
                {t.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-turmeric px-3 py-0.5 text-sm font-bold text-coal">
                    Most popular
                  </span>
                )}
                <h3 className="font-display text-xl font-bold">{t.name}</h3>
                <p className="mt-2 font-display text-4xl font-extrabold text-turmeric">{t.price}</p>
                <p className="text-sm text-cream/60">{t.note}</p>
                <ul className="mt-4 space-y-2 text-cream/85">
                  {t.perks.map((p) => (
                    <li key={p}>✔ {p}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Waitlist */}
        <section id="waitlist" className="scroll-mt-20 px-4 py-14">
          <div className="mx-auto max-w-3xl rounded-3xl border-2 border-chilli/60 bg-ember px-6 py-10 text-center">
            <h2 className="font-display text-3xl font-extrabold sm:text-4xl">Join the waitlist</h2>
            <p className="mt-2 mb-6 text-cream/75">We&apos;re launching in Colombo soon. Get first dibs.</p>
            <Suspense fallback={<p className="text-cream/60">Warming up the griddle…</p>}>
              <Waitlist />
            </Suspense>
          </div>
        </section>

        {/* How we built this */}
        <section className="mx-auto max-w-3xl px-4 py-14">
          <h2 className="text-center font-display text-3xl font-extrabold sm:text-4xl">How we built this</h2>
          <p className="mt-4 text-cream/80">
            <strong className="text-turmeric">AI agent:</strong> Claude Code (Claude Opus 5.5) in the
            Claude desktop app. It planned the site with me step by step, asked questions before each
            decision, wrote the code, set up the Supabase database and deployed it to Vercel.
          </p>
          <p className="mt-2 text-cream/80">
            <strong className="text-turmeric">Stack:</strong> Next.js, Tailwind CSS, Supabase, Vercel.
          </p>
          <h3 className="mt-6 font-display text-xl font-bold">Top prompts</h3>
          <ol className="mt-3 space-y-3">
            {PROMPTS.map((p, i) => (
              <li key={i} className="rounded-xl border-l-4 border-turmeric bg-ember p-4 text-cream/85">
                <span className="font-bold text-turmeric">#{i + 1}</span> “{p}”
              </li>
            ))}
          </ol>
        </section>
      </main>

      <footer className="border-t border-ash/60 px-4 py-8 text-center text-cream/70">
        <p className="font-semibold text-cream">Thisen Senvidu Senarathna</p>
        <p className="mt-1">Built in 15 mins with AI</p>
      </footer>
    </>
  );
}
