import Image from "next/image";
import Link from "next/link";
import SiteHeader from "../components/site-header";
import SiteFooter from "../components/site-footer";
import { team, coastlines, missionValues, contact } from "../data";

export const metadata = {
  title: "Meet Micasamo — Corcoran Micasamo",
  description:
    "We are real estate advisors on Spain's Costa Blanca, Costa Cálida and Costa Almería — proud Corcoran affiliates with deep local roots and a global reach.",
};

export default function MeetPage() {
  return (
    <main className="min-h-screen bg-[color:var(--color-bg)]">
      <SiteHeader variant="solid" />

      <Hero />
      <Values />
      <Team />
      <Coastlines />
      <Cta />

      <SiteFooter />
    </main>
  );
}

function Hero() {
  return (
    <section className="border-b border-[color:var(--color-line)]">
      <div className="container-x pt-16 md:pt-20 pb-20 md:pb-28 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-end">
        <div className="lg:col-span-7">
          <nav aria-label="Breadcrumb" className="text-[12px] tracking-wide text-[color:var(--color-muted)]">
            <Link href="/" className="hover:text-[color:var(--color-primary-700)]">Home</Link>
            <span className="mx-2 text-[color:var(--color-neutral-400)]">/</span>
            <span className="text-[color:var(--color-neutral-900)]">Meet Micasamo</span>
          </nav>
          <span className="eyebrow mt-8 block"><span className="rule" />Who we are</span>
          <h1 className="mt-5 text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.98] tracking-[-0.015em]">
            Listed locally. <em className="not-italic" style={{ fontStyle: "italic" }}>Sold globally.</em>
          </h1>
        </div>
        <div className="lg:col-span-5">
          <p className="text-[17px] leading-[1.75] text-[color:var(--color-neutral-800)] max-w-prose">
            Micasamo is the Corcoran affiliate for Spain&rsquo;s southern coastlines &mdash; the same brand
            trusted to sell homes in Manhattan, the Hamptons, Miami and London, now operating on the
            Costa Blanca, Costa Cálida and Costa Almería.
          </p>
          <p className="mt-5 text-[17px] leading-[1.75] text-[color:var(--color-neutral-800)] max-w-prose">
            We still walk the streets, eat in the restaurants, send our children to the schools.
            Our advice is grounded in living here, not just listing here.
          </p>
        </div>
      </div>
    </section>
  );
}

function Values() {
  return (
    <section className="bg-[color:var(--color-neutral-50)] border-b border-[color:var(--color-line)]">
      <div className="container-x py-24 md:py-32">
        <div className="max-w-2xl mb-14">
          <span className="eyebrow"><span className="rule" />We&rsquo;re on a mission</span>
          <h2 className="mt-4 text-[clamp(2rem,4vw,3.5rem)] leading-[1.02]">
            Three values guide every property journey we lead.
          </h2>
          <p className="mt-5 text-[16px] leading-[1.7] text-[color:var(--color-neutral-700)] max-w-prose">
            We&rsquo;d rather lose your business than dilute them.
          </p>
        </div>
        <ul className="grid grid-cols-1 md:grid-cols-3 gap-x-12 gap-y-14">
          {missionValues.map((v, i) => (
            <li key={v.title}>
              <p className="font-display text-[2.25rem] text-[color:var(--color-primary-500)] leading-none">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-4 font-display text-[1.5rem] leading-tight text-[color:var(--color-neutral-900)]">{v.title}</h3>
              <p className="mt-3 text-[15px] leading-[1.7] text-[color:var(--color-neutral-700)] max-w-md">{v.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Team() {
  return (
    <section id="buyers" className="container-x py-24 md:py-32">
      <div className="max-w-2xl mb-14">
        <span className="eyebrow"><span className="rule" />The team</span>
        <h2 className="mt-4 text-[clamp(2rem,4vw,3.5rem)] leading-[1.02]">The people you&rsquo;ll actually speak to.</h2>
        <p className="mt-5 text-[16px] leading-[1.7] text-[color:var(--color-neutral-800)] max-w-prose">
          No call centres, no scripts. Reach out to any of us directly &mdash; we&rsquo;ll route you to whoever
          best fits the property, the town and the timeline.
        </p>
        <p className="mt-3 text-[14px] text-[color:var(--color-muted)]">
          Or call the head office on{" "}
          <a href={`tel:${contact.phone.replace(/\s/g, "")}`} className="text-[color:var(--color-primary-700)] hover:text-[color:var(--color-primary-600)]">{contact.phone}</a>.
        </p>
      </div>

      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14">
        {team.map((m) => (
          <li key={m.slug}>
            <div className="relative aspect-[4/5] overflow-hidden bg-[color:var(--color-neutral-100)] group">
              <Image
                src={m.photo}
                alt={`${m.name}, ${m.role}`}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover img-zoom"
              />
            </div>
            <div className="mt-5">
              <h3 className="font-display text-xl text-[color:var(--color-neutral-900)]">{m.name}</h3>
              <p className="mt-1 text-[13px] text-[color:var(--color-muted)]">{m.role}</p>
              <div className="mt-4 space-y-1 text-[13px]">
                <a href={`mailto:${m.email}`} className="block text-[color:var(--color-primary-700)] hover:text-[color:var(--color-primary-600)] transition-colors break-all">
                  {m.email}
                </a>
                {m.phone && (
                  <a href={`tel:${m.phone.replace(/\s/g, "")}`} className="block text-[color:var(--color-neutral-800)] hover:text-[color:var(--color-primary-700)] transition-colors">
                    {m.phone}
                  </a>
                )}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Coastlines() {
  return (
    <section className="bg-[color:var(--color-primary-700)] text-white">
      <div className="container-x py-24 md:py-32">
        <div className="max-w-2xl mb-14">
          <span className="eyebrow text-white/80"><span className="rule bg-white/70" />Three coastlines, one team</span>
          <h2 className="mt-4 text-white text-[clamp(2rem,4vw,3.5rem)] leading-[1.02]">
            From Alicante to Almería &mdash; the south of the south of Spain.
          </h2>
        </div>
        <ul className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/15">
          {coastlines.map((c) => (
            <li key={c.key} className="bg-[color:var(--color-primary-700)] p-8 md:p-10">
              <p className="font-display text-[10px] tracking-[0.2em] uppercase text-white/60">{c.key.replace("-", " ")}</p>
              <h3 className="mt-3 font-display text-[1.75rem] leading-tight text-white">{c.name}</h3>
              <p className="mt-4 text-[14px] leading-[1.7] text-white/80">{c.towns}</p>
              <Link href={`/properties?region=${c.key}`} className="mt-6 inline-flex items-center gap-2 text-[13px] text-white/90 hover:text-white transition-colors group">
                Browse properties
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
                  <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Cta() {
  return (
    <section className="container-x py-24 md:py-32">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
        <div className="lg:col-span-7">
          <span className="eyebrow"><span className="rule" />Get in touch</span>
          <h2 className="mt-4 text-[clamp(2rem,4vw,3.5rem)] leading-[1.02]">
            Start with a conversation. The rest follows.
          </h2>
          <p className="mt-5 text-[16px] leading-[1.7] text-[color:var(--color-neutral-700)] max-w-prose">
            Whether you&rsquo;re three years from buying or already packed, the first call is the most useful one we&rsquo;ll have. No commitments &mdash; just clarity.
          </p>
        </div>
        <div className="lg:col-span-5 flex flex-col sm:flex-row gap-3">
          <Link href="/contact" className="inline-flex items-center justify-center gap-2 rounded-full bg-[color:var(--color-primary-700)] hover:bg-[color:var(--color-primary-600)] px-7 py-4 text-sm font-medium text-white transition-colors">
            Contact us
          </Link>
          <Link href="/properties" className="inline-flex items-center justify-center gap-2 rounded-full border border-[color:var(--color-line)] hover:border-[color:var(--color-neutral-900)] px-7 py-4 text-sm font-medium text-[color:var(--color-neutral-900)] transition-colors">
            Browse properties
          </Link>
        </div>
      </div>
    </section>
  );
}
