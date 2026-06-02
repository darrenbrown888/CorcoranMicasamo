import Image from "next/image";
import Link from "next/link";
import SiteHeader from "./components/site-header";
import SiteFooter from "./components/site-footer";
import { exampleProperty, regionsList } from "./data";

export default function Home() {
  return (
    <main className="min-h-screen bg-[color:var(--color-bg)]">
      <SiteHeader variant="over-hero" />
      <Hero />
      <Featured />
      <Why />
      <Approach />
      <Sell />
      <Regions />
      <SiteFooter />
    </main>
  );
}

function Hero() {
  return (
    <section className="relative isolate min-h-[92vh] grain overflow-hidden">
      <Image src="/brand/hero.jpg" alt="Mediterranean villa on the Costa Blanca coastline" fill priority sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/25 to-black/65" aria-hidden="true" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[color:var(--color-bg)] to-transparent" aria-hidden="true" />

      <div className="relative container-x flex flex-col justify-end min-h-[92vh] pt-32 pb-20 md:pb-28">
        <span className="eyebrow text-white/90"><span className="rule bg-white/80" />A Corcoran affiliate</span>

        <h1 className="mt-6 max-w-[20ch] text-white text-[clamp(2.75rem,7vw,6.5rem)] leading-[0.95] tracking-[-0.02em]">
          Local knowledge.<br />
          <em className="not-italic font-normal text-white/85" style={{ fontStyle: "italic" }}>Global reach.</em>
        </h1>

        <p className="mt-7 max-w-xl text-white/85 text-lg leading-relaxed">
          Three of Spain&rsquo;s finest coastlines &mdash; the Costa Blanca, Costa Cálida and Costa Almería &mdash;
          presented through Corcoran&rsquo;s world-class platform.
        </p>

        <div className="mt-10 flex flex-col gap-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] tracking-[0.18em] uppercase text-white/60 mr-2">Popular towns</span>
            {["Altea", "Calpe", "Jávea", "Moraira", "Dénia"].map((t) => (
              <Link key={t} href={`/properties?town=${encodeURIComponent(t)}`}
                className="rounded-full border border-white/30 bg-white/5 backdrop-blur-sm px-4 py-1.5 text-sm text-white hover:bg-white hover:text-[color:var(--color-primary-700)] transition-colors">
                {t}
              </Link>
            ))}
          </div>

          <Link href="/properties" className="group inline-flex items-center gap-3 self-start rounded-full bg-white px-6 py-3.5 text-sm font-medium text-[color:var(--color-neutral-900)] hover:bg-[color:var(--color-primary-50)] transition-colors">
            Explore the portfolio
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
              <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>
      </div>

      <div className="absolute bottom-6 right-6 hidden md:flex items-center gap-3 text-white/70 text-[11px] tracking-[0.18em] uppercase">
        <span className="h-px w-10 bg-white/50" aria-hidden="true" />Scroll
      </div>
    </section>
  );
}

function Featured() {
  const p = exampleProperty;
  return (
    <section id="properties" className="container-x py-24 md:py-32">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 md:mb-16">
        <div>
          <span className="eyebrow"><span className="rule" />Currently on the market</span>
          <h2 className="mt-4 text-[clamp(2rem,4.5vw,3.75rem)] leading-[1.02]">A property we love.</h2>
        </div>
        <Link href="/properties" className="group inline-flex items-center gap-2 text-sm font-medium text-[color:var(--color-primary-600)] hover:text-[color:var(--color-primary-700)] transition-colors">
          See the full portfolio
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
            <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Link>
      </div>

      <Link href={`/properties/${p.id}`} className="group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        <div className="lg:col-span-7 relative aspect-[5/4] lg:aspect-[7/5] overflow-hidden bg-[color:var(--color-neutral-100)]">
          <Image src={p.image} alt={p.title} fill sizes="(min-width: 1024px) 58vw, 100vw" className="object-cover img-zoom" />
          <span className="absolute top-4 left-4 rounded-full bg-white/95 backdrop-blur px-3 py-1 text-[11px] tracking-[0.12em] uppercase text-[color:var(--color-neutral-900)]">
            {p.town}
          </span>
        </div>
        <div className="lg:col-span-5">
          <p className="text-[11px] tracking-[0.18em] uppercase text-[color:var(--color-muted)]">Ref {p.ref}</p>
          <h3 className="mt-3 font-display text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.05] text-[color:var(--color-neutral-900)] group-hover:text-[color:var(--color-primary-600)] transition-colors">
            {p.title}
          </h3>
          <p className="mt-4 text-[15px] text-[color:var(--color-neutral-700)] leading-[1.7] max-w-prose">
            {p.description[0]}
          </p>
          <dl className="mt-7 grid grid-cols-4 gap-4 max-w-md">
            <Spec k="Type" v={p.type} />
            <Spec k="Beds" v={String(p.beds)} />
            <Spec k="Baths" v={String(p.baths)} />
            <Spec k="Built" v={`${p.sqm} m²`} />
          </dl>
          <p className="mt-8 font-display text-2xl text-[color:var(--color-neutral-900)]">{p.price}</p>
          <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[color:var(--color-primary-600)] group-hover:text-[color:var(--color-primary-700)] transition-colors">
            View this property
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
              <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </div>
      </Link>
    </section>
  );
}

function Spec({ k, v }: { k: string; v: string }) {
  return (
    <div>
      <dt className="text-[10px] tracking-[0.14em] uppercase text-[color:var(--color-muted)]">{k}</dt>
      <dd className="mt-1 font-display text-[15px] text-[color:var(--color-neutral-900)]">{v}</dd>
    </div>
  );
}

function Why() {
  return (
    <section id="meet" className="bg-[color:var(--color-neutral-50)] border-y border-[color:var(--color-line)]">
      <div className="container-x py-24 md:py-32 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
        <div className="lg:col-span-7 lg:order-2">
          <div className="relative aspect-[5/6] md:aspect-[6/5] overflow-hidden">
            <Image src="/brand/lake-jump.jpg" alt="Coastal Spain lifestyle" fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover" />
          </div>
        </div>

        <div className="lg:col-span-5 lg:order-1">
          <span className="eyebrow"><span className="rule" />Why Corcoran Micasamo</span>
          <h2 className="mt-5 text-[clamp(2rem,4vw,3.25rem)] leading-[1.05]">The right home changes everything.</h2>

          <div className="mt-7 space-y-5 text-[color:var(--color-neutral-800)] text-[17px] leading-[1.7] max-w-prose">
            <p>Maybe it&rsquo;s morning coffee with a sea view. A slower pace. Space for the family. Somewhere that finally feels like yours.</p>
            <p>The right broker doesn&rsquo;t just find you a home &mdash; they help you find where you belong. Our people know these communities from the inside. And through Corcoran&rsquo;s global platform, we have the reach to connect you with the right place, wherever you&rsquo;re starting from.</p>
          </div>

          <p className="mt-10 pl-5 border-l-2 border-[color:var(--color-accent-500)] font-display italic text-[1.5rem] leading-snug text-[color:var(--color-neutral-900)] max-w-prose">
            Find the life. The property follows.
          </p>
        </div>
      </div>
    </section>
  );
}

function Approach() {
  return (
    <section className="container-x py-24 md:py-32">
      <div className="max-w-3xl">
        <span className="eyebrow"><span className="rule" />Our approach</span>
        <h2 className="mt-4 text-[clamp(2rem,4.5vw,3.75rem)] leading-[1.02]">Because the details matter.</h2>
        <p className="mt-7 text-[17px] leading-[1.7] text-[color:var(--color-neutral-800)]">
          Buying or selling a home in Spain is one of the most significant decisions you&rsquo;ll ever make. It deserves more than a portal listing and a hope for the best. We take the time to understand what you&rsquo;re actually looking for &mdash; not just the specification, but the life behind it. The right morning light. The right town. The right distance from everything that matters.
        </p>
      </div>

      <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-px bg-[color:var(--color-line)] border border-[color:var(--color-line)]">
        <div className="bg-white p-8 md:p-12">
          <div className="flex items-center gap-3 text-[11px] tracking-[0.18em] uppercase text-[color:var(--color-primary-600)] font-semibold">
            01 &mdash; For buyers
          </div>
          <h3 className="mt-4 font-display text-2xl md:text-3xl leading-tight">From your first search to the keys in your hand.</h3>
          <p className="mt-4 text-[15px] leading-[1.7] text-[color:var(--color-neutral-700)]">
            Honest advice, no pressure, and access to a vast global network. We guide you through legal, tax and practical matters with people who&rsquo;ve done it hundreds of times.
          </p>
          <Link href="/meet#buyers" className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-[color:var(--color-primary-600)] hover:text-[color:var(--color-primary-700)] transition-colors group">
            Buying with us
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
              <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>

        <div className="bg-white p-8 md:p-12">
          <div className="flex items-center gap-3 text-[11px] tracking-[0.18em] uppercase text-[color:var(--color-primary-600)] font-semibold">
            02 &mdash; For owners
          </div>
          <h3 className="mt-4 font-display text-2xl md:text-3xl leading-tight">A campaign, not a listing.</h3>
          <p className="mt-4 text-[15px] leading-[1.7] text-[color:var(--color-neutral-700)]">
            Your property is presented to the highest standard and promoted through a global platform reaching buyers across more than 40 countries. Driven by positioning, not volume.
          </p>
          <Link href="/sell" className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-[color:var(--color-primary-600)] hover:text-[color:var(--color-primary-700)] transition-colors group">
            Selling with us
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
              <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}

function Sell() {
  return (
    <section id="sell" className="bg-[color:var(--color-primary-700)] text-white">
      <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[640px]">
        <div className="lg:col-span-6 xl:col-span-5 relative flex">
          <div className="w-full max-w-[640px] ml-auto px-6 sm:px-10 lg:px-14 xl:px-20 py-20 md:py-28 lg:py-32 flex flex-col">
            <span className="eyebrow text-white/80"><span className="rule bg-white/70" />For owners</span>

            <h2 className="mt-6 text-white text-[clamp(2rem,3.5vw,3.5rem)] leading-[1.02] max-w-[16ch]">
              Selling on the Costa Blanca, Costa Cálida or Costa Almería?
            </h2>

            <p className="mt-7 text-white/85 text-[17px] leading-[1.7] max-w-prose">
              A listing is passive. A campaign is intentional. When you sell with Corcoran Micasamo, your property enters the market with momentum &mdash; presented to the highest standard and promoted through a global platform reaching buyers across more than 40 countries.
            </p>

            <div className="mt-10">
              <Link href="/sell" className="group inline-flex items-center gap-3 rounded-full bg-[color:var(--color-accent-500)] hover:bg-[color:var(--color-accent-600)] px-7 py-4 text-sm font-medium text-white transition-colors">
                Read the power of Corcoran
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
                  <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            </div>

            <dl className="mt-14 pt-10 border-t border-white/15 grid grid-cols-3 gap-6">
              <Stat value="40+" label="Countries reached" />
              <Stat value="3" label="Coastlines covered" />
              <Stat value="1" label="Global platform" />
            </dl>
          </div>
        </div>

        <div className="lg:col-span-6 xl:col-span-7 relative min-h-[420px] lg:min-h-0 order-first lg:order-last">
          <Image src="/properties/six-bed-la-manga.jpg" alt="A Corcoran Micasamo villa, recently brought to market" fill sizes="(min-width: 1024px) 58vw, 100vw" className="object-cover" />
          <figcaption className="absolute bottom-5 right-5 text-[11px] tracking-[0.18em] uppercase text-white/85 bg-black/35 backdrop-blur-sm px-3 py-1.5 rounded-full">
            La Manga Club · brought to market
          </figcaption>
        </div>
      </div>
    </section>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <dt className="font-display text-3xl md:text-4xl text-white leading-none">{value}</dt>
      <dd className="mt-2 text-[11px] tracking-[0.14em] uppercase text-white/70 leading-snug">{label}</dd>
    </div>
  );
}

function Regions() {
  return (
    <section className="container-x py-20 md:py-24">
      <div className="max-w-2xl">
        <span className="eyebrow"><span className="rule" />Where we work</span>
        <h2 className="mt-4 text-[clamp(1.75rem,3.5vw,2.75rem)] leading-[1.05]">Three coastlines. One trusted team.</h2>
      </div>
      <ul className="mt-10 flex flex-wrap gap-2.5">
        {regionsList.map((r) => (
          <li key={r}>
            <Link href={`/properties?town=${encodeURIComponent(r)}`} className="inline-flex items-center rounded-full border border-[color:var(--color-line)] hover:border-[color:var(--color-primary-500)] hover:text-[color:var(--color-primary-700)] px-5 py-2 text-sm text-[color:var(--color-neutral-800)] transition-colors">
              {r}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
