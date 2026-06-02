import Image from "next/image";
import Link from "next/link";
import SiteHeader from "../components/site-header";
import SiteFooter from "../components/site-footer";
import { sellerFaqs } from "../data";

export const metadata = {
  title: "Sell with us — Corcoran Micasamo",
  description:
    "Selling on Spain's Costa Blanca, Costa Cálida or Costa Almería? Corcoran Micasamo runs intentional campaigns — not passive listings — and reaches buyers in more than 40 countries.",
};

export default function SellPage() {
  return (
    <main className="min-h-screen bg-[color:var(--color-bg)]">
      <SiteHeader variant="solid" />

      <Hero />
      <ManifestoPullquote />
      <Process />
      <PowerOfCorcoran />
      <Stats />
      <Faq />
      <Cta />

      <SiteFooter />
    </main>
  );
}

function Hero() {
  return (
    <section className="border-b border-[color:var(--color-line)]">
      <div className="container-x pt-16 md:pt-20 pb-20 md:pb-28">
        <nav aria-label="Breadcrumb" className="text-[12px] tracking-wide text-[color:var(--color-muted)]">
          <Link href="/" className="hover:text-[color:var(--color-primary-700)]">Home</Link>
          <span className="mx-2 text-[color:var(--color-neutral-400)]">/</span>
          <span className="text-[color:var(--color-neutral-900)]">Sell with us</span>
        </nav>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
          <div className="lg:col-span-7">
            <span className="eyebrow"><span className="rule" />For owners</span>
            <h1 className="mt-5 text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.98] tracking-[-0.015em]">
              A listing is passive.
              <br />
              <em className="not-italic" style={{ fontStyle: "italic" }}>A campaign is intentional.</em>
            </h1>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[17px] leading-[1.75] text-[color:var(--color-neutral-800)] max-w-prose">
              When you sell with Corcoran Micasamo, your property enters the market with momentum &mdash; presented
              to the highest standard and promoted through a global platform reaching buyers in more than 40 countries.
              These results are driven by positioning, not volume.
            </p>
            <Link href="#process" className="mt-7 inline-flex items-center gap-3 rounded-full bg-[color:var(--color-accent-500)] hover:bg-[color:var(--color-accent-600)] px-7 py-4 text-sm font-medium text-white transition-colors">
              See how we work
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function ManifestoPullquote() {
  return (
    <section className="bg-[color:var(--color-neutral-900)] text-white">
      <div className="container-x py-28 md:py-36 max-w-5xl">
        <p className="font-display italic text-[clamp(1.5rem,3.2vw,2.75rem)] leading-[1.25] text-white">
          &ldquo;The wrong agent will sell your home. The right one will sell it for what it&rsquo;s actually worth &mdash;
          to a buyer who can see it.&rdquo;
        </p>
        <p className="mt-8 text-[12px] tracking-[0.18em] uppercase text-white/55">
          &mdash; A principle we hire and fire on.
        </p>
      </div>
    </section>
  );
}

function Process() {
  const steps: [string, string, string][] = [
    ["01", "Listen.", "Before anything else, we visit, walk the property, and listen. Why are you selling? When do you need to be out? What does success look like for you? Then — and only then — we talk strategy."],
    ["02", "Position.", "Within 72 hours of instructing us, you receive a written market positioning report: comparables, pricing strategy, expected timeline, and a campaign plan tailored to your property and your goals."],
    ["03", "Present.", "Professional photography, video where it warrants, drone shots for setting, and a written narrative that conveys what makes the home worth buying. We don't ship listings; we ship campaigns."],
    ["04", "Promote.", "Your property launches across Corcoran's global network, qualified-buyer databases, paid placements where they convert, and direct outreach to advisors representing matching buyers. Nothing on autopilot."],
    ["05", "Negotiate.", "When offers arrive, we negotiate firmly and quietly. Our job is to defend your number, not to push you toward the first one. You will know every option; you will not feel pressured into any of them."],
    ["06", "Close.", "Lawyer, gestor, notary, banks — we coordinate the network so you don't have to. The keys change hands on a date that works for both sides, and we stay reachable long after."],
  ];

  return (
    <section id="process" className="container-x py-24 md:py-32">
      <div className="max-w-2xl mb-14">
        <span className="eyebrow"><span className="rule" />The process</span>
        <h2 className="mt-4 text-[clamp(2rem,4vw,3.5rem)] leading-[1.02]">Six steps. No shortcuts.</h2>
      </div>

      <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[color:var(--color-line)] border border-[color:var(--color-line)]">
        {steps.map(([num, title, body]) => (
          <li key={num} className="bg-white p-8 md:p-10">
            <p className="font-display text-[2rem] text-[color:var(--color-primary-500)] leading-none">{num}</p>
            <h3 className="mt-4 font-display text-[1.5rem] leading-tight text-[color:var(--color-neutral-900)]">{title}</h3>
            <p className="mt-3 text-[14px] leading-[1.7] text-[color:var(--color-neutral-700)]">{body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function PowerOfCorcoran() {
  return (
    <section id="corcoran" className="bg-[color:var(--color-neutral-50)] border-y border-[color:var(--color-line)]">
      <div className="container-x py-24 md:py-32 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
        <div className="lg:col-span-6 lg:order-2">
          <div className="relative aspect-[4/5] overflow-hidden">
            <Image src="/brand/lake-jump.jpg" alt="The Mediterranean lifestyle" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
        </div>
        <div className="lg:col-span-6">
          <span className="eyebrow"><span className="rule" />The power of Corcoran</span>
          <h2 className="mt-4 text-[clamp(2rem,4vw,3.5rem)] leading-[1.02]">
            Manhattan-grade marketing for a Mediterranean home.
          </h2>
          <div className="mt-7 space-y-5 text-[16px] leading-[1.7] text-[color:var(--color-neutral-800)] max-w-prose">
            <p>
              Corcoran is one of the most recognised real-estate brands in the world &mdash; founded in New York,
              now operating in the most desirable destinations on three continents. When you list with us, your
              property is exposed to the same buyer network that moves Manhattan penthouses and Hamptons estates.
            </p>
            <p>
              That doesn&rsquo;t mean a Costa Blanca villa needs Park Avenue pricing. It means it gets Park Avenue
              attention &mdash; presented properly, syndicated globally, and matched against a real buyer pool.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stats() {
  const stats: [string, string][] = [
    ["40+", "Countries reached through the Corcoran network"],
    ["13,000", "Active buyers in our cross-border database"],
    ["3", "Coastlines covered by our local advisors"],
    ["72h", "From instruction to written campaign plan"],
  ];
  return (
    <section className="container-x py-24 md:py-32">
      <ul className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-[color:var(--color-line)] border border-[color:var(--color-line)]">
        {stats.map(([v, l]) => (
          <li key={v} className="bg-white p-8 md:p-10">
            <p className="font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-none text-[color:var(--color-neutral-900)]">{v}</p>
            <p className="mt-4 text-[12px] tracking-[0.14em] uppercase text-[color:var(--color-neutral-700)] leading-snug">{l}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Faq() {
  return (
    <section className="bg-[color:var(--color-neutral-50)] border-y border-[color:var(--color-line)]">
      <div className="container-x py-24 md:py-32 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
        <div className="lg:col-span-5">
          <span className="eyebrow"><span className="rule" />Common questions</span>
          <h2 className="mt-4 text-[clamp(2rem,3.5vw,3rem)] leading-[1.05]">If you&rsquo;re still asking, ask us directly.</h2>
          <p className="mt-5 text-[15px] leading-[1.7] text-[color:var(--color-neutral-700)] max-w-prose">
            These come up often enough to put in writing. Anything else &mdash; we&rsquo;d rather answer over a coffee.
          </p>
          <Link href="/contact" className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-[color:var(--color-primary-600)] hover:text-[color:var(--color-primary-700)] group">
            Talk to an advisor
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
              <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>
        <div className="lg:col-span-7">
          <dl className="divide-y divide-[color:var(--color-line)] border-y border-[color:var(--color-line)]">
            {sellerFaqs.map((f) => (
              <details key={f.q} className="group py-6">
                <summary className="flex items-start justify-between gap-6 cursor-pointer list-none">
                  <dt className="font-display text-[1.25rem] leading-snug text-[color:var(--color-neutral-900)] group-hover:text-[color:var(--color-primary-700)] transition-colors">{f.q}</dt>
                  <span className="shrink-0 mt-1 text-[color:var(--color-primary-600)] font-display text-2xl leading-none transition-transform group-open:rotate-45">+</span>
                </summary>
                <dd className="mt-4 text-[15px] leading-[1.75] text-[color:var(--color-neutral-700)] max-w-prose">{f.a}</dd>
              </details>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

function Cta() {
  return (
    <section className="bg-[color:var(--color-primary-700)] text-white">
      <div className="container-x py-24 md:py-32 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-8">
          <span className="eyebrow text-white/80"><span className="rule bg-white/70" />Next step</span>
          <h2 className="mt-5 text-white text-[clamp(2rem,4.5vw,3.75rem)] leading-[1.02] max-w-[18ch]">
            Book a confidential valuation.
          </h2>
          <p className="mt-6 text-white/85 text-[17px] leading-[1.7] max-w-2xl">
            We&rsquo;ll come to the property, take an hour, and leave you with a written valuation and a positioning view.
            No fee, no obligation. Whether you sell with us or not, you&rsquo;ll know exactly where you stand.
          </p>
        </div>
        <div className="lg:col-span-4 lg:text-right">
          <Link href="/contact" className="inline-flex items-center gap-3 rounded-full bg-[color:var(--color-accent-500)] hover:bg-[color:var(--color-accent-600)] px-7 py-4 text-sm font-medium text-white transition-colors">
            Request a valuation
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
