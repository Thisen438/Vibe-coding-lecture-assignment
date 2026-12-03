import Image from "next/image";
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

const MENU = [
  { name: "Chicken Kottu", desc: "Chopped godhamba roti, shredded chicken, leeks and curry gravy.", price: "LKR 1,450", spice: 2, img: "/menu/chicken.webp" },
  { name: "Cheese Kottu", desc: "The late-night legend, smothered in melted cheese.", price: "LKR 1,690", spice: 1, img: "/menu/cheese.webp", pick: true },
  { name: "Egg Kottu", desc: "Scrambled egg, green chillies and crispy leeks.", price: "LKR 1,150", spice: 2, img: "/menu/egg.webp" },
  { name: "Veg Kottu", desc: "Cabbage, carrot, leeks and onion, chopped fresh.", price: "LKR 990", spice: 1, img: "/menu/veg.webp" },
];

const PROMPTS = [
  "The task is to make a site with a start up name, tagline and a button along with a mascot that speaks at least once with three features or benefits. Include one interactive element that works. Pricing should be in LKR, at least 2 tiers… Use Vercel and Supabase… it should be Live on a public link and works on a phone.",
  "Lets do this as a step by step process first lets plan how we should process and ask me questions when making it as well. First lets finalize the tech stack i was thinking of Next.js.",
  "ok the site works but it looks extremely basic… I want you to improve the design greatly. Lets do a step by step plan… it needs to have modern styles and eye catching elements.",
];

// [left %, delay s, duration s] — fixed values so server and client render the same embers
const EMBERS = [
  [5, 0, 7], [12, 2.5, 9], [20, 1, 6], [28, 4, 8], [36, 0.5, 10], [44, 3, 7],
  [52, 1.5, 9], [60, 5, 6], [68, 2, 8], [76, 0.8, 10], [84, 3.5, 7], [92, 1.2, 9],
];

const card =
  "reveal rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-md transition duration-300 hover:-translate-y-1.5 hover:border-turmeric/50 hover:shadow-[0_0_40px_-8px] hover:shadow-turmeric/40";
// Soft coloured light behind a section, so the page isn't one flat black void
const glow = "pointer-events-none absolute -z-10 size-[34rem] rounded-full blur-[120px]";
const divider = "absolute inset-x-0 top-0 mx-auto h-px max-w-4xl bg-linear-to-r from-transparent via-white/15 to-transparent";
const eyebrow = "text-sm font-bold uppercase tracking-[0.3em] text-turmeric";
const heading =
  "mt-2 bg-linear-to-r from-cream via-turmeric to-chilli bg-clip-text font-display text-4xl font-extrabold text-transparent sm:text-5xl";
const cta =
  "inline-block rounded-2xl bg-linear-to-r from-chilli to-orange-500 font-bold text-white shadow-[0_0_30px_-2px] shadow-chilli/70 transition hover:-translate-y-0.5 hover:shadow-[0_0_45px_0px]";

export default function Home() {
  return (
    <>
      {/* Glowing backdrop */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="blob -left-32 -top-32 size-[28rem] bg-chilli" />
        <div className="blob -right-40 top-1/3 size-[32rem] bg-orange-600 [animation-delay:-6s]" />
        <div className="blob -bottom-40 left-1/4 size-[26rem] bg-turmeric/70 [animation-delay:-11s]" />
        <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.07)_1px,transparent_1px)] bg-size-[26px_26px] mask-[radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
      </div>

      <header className="sticky top-0 z-20 border-b border-white/10 bg-coal/60 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <a href="#" className="neon-yellow font-display text-xl font-extrabold">
            🔥 Kottu Express
          </a>
          <a href="#waitlist" className={`${cta} px-4 py-2 text-sm`}>
            Join waitlist
          </a>
        </nav>
      </header>

      <main className="overflow-x-clip">
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div aria-hidden="true">
            {EMBERS.map(([left, delay, dur]) => (
              <span
                key={left}
                className="ember"
                style={{ left: `${left}%`, animationDelay: `${delay}s`, animationDuration: `${dur}s` }}
              />
            ))}
          </div>
          <div className="mx-auto grid min-h-[calc(100dvh-60px)] max-w-6xl items-center gap-12 px-4 py-14 md:grid-cols-2">
            <div className="text-center md:text-left">
              <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-turmeric/40 bg-turmeric/10 px-4 py-1.5 text-sm font-semibold text-turmeric">
                <span className="size-2 animate-pulse rounded-full bg-turmeric shadow-[0_0_8px] shadow-turmeric" />
                Late-night kottu, delivered
              </p>
              <h1 className="font-display text-6xl font-extrabold leading-[0.9] sm:text-7xl lg:text-8xl">
                <span className="neon-yellow">Kottu</span>
                <br />
                <span className="neon-red flicker">Express</span>
              </h1>
              <p className="mt-6 text-2xl font-bold text-cream sm:text-3xl">
                Chop chop, it&apos;s on the way.
              </p>
              <p className="mx-auto mt-4 max-w-md text-lg text-cream/70 md:mx-0">
                Hot, fresh kottu from the street-food stalls near you, delivered when you&apos;re
                hungriest, even at 2 AM.
              </p>
              <a href="#waitlist" className={`${cta} mt-9 px-9 py-4 text-lg`}>
                Get early access →
              </a>
            </div>
            <Kotti />
          </div>
        </section>

        {/* Features */}
        <section className="relative mx-auto max-w-6xl px-4 py-20">
          <div aria-hidden="true" className={`${glow} -left-48 top-10 bg-chilli/20`} />
          <div aria-hidden="true" className={divider} />
          <div className="reveal text-center">
            <p className={eyebrow}>Why us</p>
            <h2 className={heading}>Why Kottu Express?</h2>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-3">
            {FEATURES.map((f) => (
              <div key={f.title} className={card}>
                <div
                  aria-hidden="true"
                  className="grid size-14 place-items-center rounded-2xl bg-linear-to-br from-chilli/40 to-turmeric/30 text-3xl ring-1 ring-white/15"
                >
                  {f.icon}
                </div>
                <h3 className="mt-5 font-display text-2xl font-bold text-turmeric">{f.title}</h3>
                <p className="mt-1 text-cream/70">{f.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Menu */}
        <section className="relative mx-auto max-w-6xl px-4 py-20">
          <div aria-hidden="true" className={`${glow} -right-48 top-20 bg-turmeric/15`} />
          <div aria-hidden="true" className={divider} />
          <div className="reveal text-center">
            <p className={eyebrow}>On the griddle tonight</p>
            <h2 className={heading}>The menu</h2>
            <p className="mt-3 text-cream/60">Chopped to order. Clack-clack-clack.</p>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {MENU.map((m) => (
              <article
                key={m.name}
                className="reveal group overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-md transition duration-300 hover:-translate-y-1.5 hover:border-turmeric/50 hover:shadow-[0_0_40px_-8px] hover:shadow-turmeric/40"
              >
                <div className="relative aspect-video overflow-hidden">
                  <Image
                    src={m.img}
                    alt={m.name}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-coal/90 via-transparent to-transparent" />
                  {m.pick && (
                    <span className="absolute left-3 top-3 rounded-full bg-turmeric px-3 py-1 text-xs font-extrabold text-coal shadow-[0_0_16px] shadow-turmeric/70">
                      Kotti&apos;s pick
                    </span>
                  )}
                  <p className="absolute bottom-3 right-3 rounded-full bg-coal/80 px-3 py-1 font-display text-lg font-extrabold text-turmeric backdrop-blur">
                    {m.price}
                  </p>
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-xl font-bold">{m.name}</h3>
                    <span aria-label={`Spice level ${m.spice} of 3`} title={`Spice ${m.spice}/3`}>
                      {"🌶️".repeat(m.spice)}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-cream/65">{m.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Pricing */}
        <section className="relative mx-auto max-w-6xl px-4 py-20">
          <div aria-hidden="true" className={`${glow} left-1/2 top-1/3 -translate-x-1/2 bg-orange-600/15`} />
          <div aria-hidden="true" className={divider} />
          <div className="reveal text-center">
            <p className={eyebrow}>Pricing</p>
            <h2 className={heading}>Simple pricing</h2>
            <p className="mt-3 text-cream/60">All prices in Sri Lankan Rupees (LKR).</p>
          </div>
          <div className="mt-14 grid items-center gap-6 md:grid-cols-3">
            {TIERS.map((t) => {
              const body = (
                <>
                  <h3 className="font-display text-2xl font-bold">{t.name}</h3>
                  <p className="mt-3 font-display text-5xl font-extrabold text-turmeric">{t.price}</p>
                  <p className="text-sm text-cream/55">{t.note}</p>
                  <ul className="mt-6 space-y-3 text-cream/85">
                    {t.perks.map((p) => (
                      <li key={p} className="flex gap-2">
                        <span className="text-turmeric">✦</span>
                        {p}
                      </li>
                    ))}
                  </ul>
                </>
              );
              return t.popular ? (
                <div key={t.name} className="reveal glow-border relative rounded-3xl p-[2px] md:scale-105">
                  <span className="absolute -top-3.5 left-1/2 z-10 -translate-x-1/2 rounded-full bg-turmeric px-4 py-1 text-sm font-extrabold text-coal shadow-[0_0_20px] shadow-turmeric/70">
                    Most popular
                  </span>
                  <div className="rounded-[calc(1.5rem-2px)] bg-ember p-7">{body}</div>
                </div>
              ) : (
                <div key={t.name} className={card}>
                  {body}
                </div>
              );
            })}
          </div>
        </section>

        {/* Waitlist */}
        <section id="waitlist" className="scroll-mt-20 px-4 py-20">
          <div className="reveal relative mx-auto max-w-3xl overflow-hidden rounded-[2rem] border border-chilli/40 bg-white/[0.04] px-6 py-14 text-center shadow-[0_0_80px_-20px] shadow-chilli backdrop-blur-xl">
            <div aria-hidden="true" className="absolute -top-24 left-1/2 -z-10 size-72 -translate-x-1/2 rounded-full bg-chilli/40 blur-3xl" />
            <p className={eyebrow}>Launching in Colombo</p>
            <h2 className="neon-red mt-2 font-display text-4xl font-extrabold sm:text-5xl">Join the waitlist</h2>
            <p className="mb-8 mt-3 text-cream/70">Get first dibs when the griddles fire up.</p>
            <Suspense fallback={<p className="text-cream/60">Warming up the griddle…</p>}>
              <Waitlist />
            </Suspense>
          </div>
        </section>

        {/* How we built this */}
        <section className="relative mx-auto max-w-4xl px-4 py-20">
          <div aria-hidden="true" className={`${glow} -left-56 top-1/4 bg-chilli/15`} />
          <div aria-hidden="true" className={divider} />
          <div className="reveal text-center">
            <p className={eyebrow}>Behind the griddle</p>
            <h2 className={heading}>How we built this</h2>
          </div>
          <div className={`${card} mt-10`}>
            <p className="text-cream/80">
              <strong className="text-turmeric">AI agent:</strong> Claude Code (Claude Opus 5.5) in the
              Claude desktop app. It planned the site with me step by step, asked questions before each
              decision, wrote the code, set up the Supabase database and deployed it to Vercel.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {["Claude Code", "Next.js", "Tailwind CSS", "Supabase", "Vercel"].map((s) => (
                <span key={s} className="rounded-full border border-turmeric/40 bg-turmeric/10 px-3 py-1 text-sm font-semibold text-turmeric">
                  {s}
                </span>
              ))}
            </div>
          </div>
          <h3 className="reveal mt-12 font-display text-2xl font-bold">Top prompts</h3>
          <ol className="mt-4 space-y-4">
            {PROMPTS.map((p, i) => (
              <li key={i} className={`${card} relative overflow-hidden pl-20`}>
                <span className="neon-red absolute left-5 top-3 font-display text-5xl font-extrabold">
                  {i + 1}
                </span>
                <p className="text-cream/85">“{p}”</p>
              </li>
            ))}
          </ol>
        </section>
      </main>

      <footer className="px-4 pb-10 pt-6 text-center">
        <div className="mx-auto mb-8 h-px max-w-3xl bg-linear-to-r from-transparent via-chilli to-transparent" />
        <p className="neon-yellow font-display text-xl font-bold">Thisen Senvidu Senarathna</p>
        <p className="mt-1 text-cream/60">Built in 15 mins with AI</p>
      </footer>
    </>
  );
}
