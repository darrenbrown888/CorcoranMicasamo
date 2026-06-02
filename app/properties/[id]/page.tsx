import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import SiteHeader from "../../components/site-header";
import SiteFooter from "../../components/site-footer";
import { exampleProperty, coastlines, team, contact } from "../../data";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (id !== exampleProperty.id) return { title: "Property — Corcoran Micasamo" };
  const p = exampleProperty;
  return {
    title: `${p.title} · ${p.town} — Corcoran Micasamo`,
    description: `${p.type} for sale in ${p.town}. ${p.beds} bed, ${p.baths} bath, ${p.sqm} m². ${p.price}.`,
  };
}

export default async function PropertyDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (id !== exampleProperty.id) notFound();

  const p = exampleProperty;
  const coastline = coastlines.find((c) => c.key === p.region)!;
  const agent = team[0];

  return (
    <main className="min-h-screen bg-[color:var(--color-bg)]">
      <SiteHeader variant="solid" />

      <nav aria-label="Breadcrumb" className="container-x pt-10 pb-6 text-[12px] tracking-wide text-[color:var(--color-muted)]">
        <Link href="/" className="hover:text-[color:var(--color-primary-700)]">Home</Link>
        <span className="mx-2 text-[color:var(--color-neutral-400)]">/</span>
        <Link href="/properties" className="hover:text-[color:var(--color-primary-700)]">Properties</Link>
        <span className="mx-2 text-[color:var(--color-neutral-400)]">/</span>
        <span className="hover:text-[color:var(--color-primary-700)]">{coastline.name}</span>
        <span className="mx-2 text-[color:var(--color-neutral-400)]">/</span>
        <span className="text-[color:var(--color-neutral-900)]">{p.town}</span>
      </nav>

      <section className="relative">
        <div className="relative aspect-[16/9] md:aspect-[16/8] xl:aspect-[2/1] overflow-hidden bg-[color:var(--color-neutral-100)]">
          <Image src={p.image} alt={p.title} fill priority sizes="100vw" className="object-cover" />
          <div className="absolute top-5 right-5 inline-flex gap-2">
            <button className="rounded-full bg-white/90 backdrop-blur px-4 py-2 text-[12px] tracking-wide text-[color:var(--color-neutral-900)] hover:bg-white transition-colors">♥ Save</button>
            <button className="rounded-full bg-white/90 backdrop-blur px-4 py-2 text-[12px] tracking-wide text-[color:var(--color-neutral-900)] hover:bg-white transition-colors">Share</button>
          </div>
          <figcaption className="absolute bottom-5 left-5 inline-flex items-center gap-3 bg-black/40 backdrop-blur-sm rounded-full px-4 py-1.5 text-[11px] tracking-[0.18em] uppercase text-white/90">
            {p.town} · Ref {p.ref}
          </figcaption>
        </div>
      </section>

      <section className="container-x py-12 md:py-16 border-b border-[color:var(--color-line)]">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
          <div>
            <span className="eyebrow"><span className="rule" />{coastline.name} · {p.town}</span>
            <h1 className="mt-4 text-[clamp(2.25rem,5vw,4rem)] leading-[1.02] max-w-[22ch]">{p.title}</h1>
            <p className="mt-5 text-[color:var(--color-neutral-700)] text-[15px]">
              {p.type} · {p.beds} bedrooms · {p.baths} bathrooms · {p.sqm} m² built{p.sqmPlot ? ` · ${p.sqmPlot} m² plot` : ""}
            </p>
          </div>
          <div className="lg:text-right">
            <p className="text-[11px] tracking-[0.18em] uppercase text-[color:var(--color-muted)]">Asking price</p>
            <p className="mt-2 font-display text-[clamp(2rem,4vw,3.25rem)] leading-none text-[color:var(--color-neutral-900)]">{p.price}</p>
            <p className="mt-3 text-[12px] text-[color:var(--color-muted)]">€{Math.round(p.priceNum / p.sqm).toLocaleString("en-US")} / m²</p>
          </div>
        </div>
      </section>

      <section className="container-x py-20 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        <div className="lg:col-span-7 xl:col-span-8">
          <span className="eyebrow"><span className="rule" />The property</span>
          <h2 className="mt-4 text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.1]">A villa where the day shapes itself.</h2>

          <div className="mt-8 space-y-5 text-[color:var(--color-neutral-800)] text-[16px] leading-[1.75] max-w-prose">
            {p.description.map((para, i) => (<p key={i}>{para}</p>))}
          </div>

          <h3 className="mt-14 text-[11px] tracking-[0.18em] uppercase text-[color:var(--color-muted)] font-semibold">Features</h3>
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-3 max-w-2xl">
            {p.features.map((f) => (
              <div key={f} className="flex items-center gap-3 py-2 border-b border-[color:var(--color-line)]/60">
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" className="text-[color:var(--color-primary-500)]" aria-hidden="true">
                  <path d="m5 12 5 5L20 7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className="text-[14px] text-[color:var(--color-neutral-800)]">{f}</span>
              </div>
            ))}
          </div>

          <div className="mt-14">
            <h3 className="text-[11px] tracking-[0.18em] uppercase text-[color:var(--color-muted)] font-semibold">Location</h3>
            <div className="mt-4 relative aspect-[16/8] overflow-hidden border border-[color:var(--color-line)] bg-[color:var(--color-primary-50)]">
              <div className="absolute inset-0 grid place-items-center text-center px-6">
                <div>
                  <p className="font-display text-2xl text-[color:var(--color-primary-700)]">{p.town}, {coastline.name}</p>
                  <p className="mt-2 text-[13px] text-[color:var(--color-neutral-700)]">Map embed lives here — Mapbox or Google Maps once a key is provisioned.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <aside className="lg:col-span-5 xl:col-span-4">
          <div className="lg:sticky lg:top-24 space-y-8">
            <div className="border border-[color:var(--color-line)] p-7">
              <h3 className="text-[11px] tracking-[0.18em] uppercase text-[color:var(--color-muted)] font-semibold">Key facts</h3>
              <dl className="mt-5 divide-y divide-[color:var(--color-line)]">
                <Fact k="Type" v={p.type} />
                <Fact k="Bedrooms" v={String(p.beds)} />
                <Fact k="Bathrooms" v={String(p.baths)} />
                <Fact k="Built" v={`${p.sqm} m²`} />
                {p.sqmPlot && <Fact k="Plot" v={`${p.sqmPlot} m²`} />}
                <Fact k="Reference" v={p.ref} />
                <Fact k="Coastline" v={coastline.name} />
              </dl>
            </div>

            <div className="bg-[color:var(--color-neutral-50)] border border-[color:var(--color-line)] p-7">
              <h3 className="text-[11px] tracking-[0.18em] uppercase text-[color:var(--color-muted)] font-semibold">Your advisor</h3>
              <div className="mt-5 flex items-start gap-4">
                <div className="relative w-16 h-16 shrink-0 rounded-full overflow-hidden bg-[color:var(--color-neutral-100)]">
                  <Image src={agent.photo} alt={agent.name} fill sizes="64px" className="object-cover" />
                </div>
                <div className="min-w-0">
                  <p className="font-display text-lg leading-tight">{agent.name}</p>
                  <p className="text-[12px] text-[color:var(--color-muted)] mt-0.5">{agent.role}</p>
                  <a href={`mailto:${agent.email}`} className="block mt-2 text-[12px] text-[color:var(--color-primary-700)] hover:text-[color:var(--color-primary-600)] truncate">
                    {agent.email}
                  </a>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-2">
                <a href="#enquire" className="inline-flex items-center justify-center gap-2 rounded-full bg-[color:var(--color-primary-700)] hover:bg-[color:var(--color-primary-600)] px-5 py-3 text-[13px] font-medium text-white transition-colors">
                  Request a viewing
                </a>
                <a href={`tel:${(agent.phone ?? contact.phone).replace(/\s/g, "")}`} className="inline-flex items-center justify-center gap-2 rounded-full border border-[color:var(--color-line)] hover:border-[color:var(--color-neutral-900)] px-5 py-3 text-[13px] font-medium text-[color:var(--color-neutral-900)] transition-colors">
                  Call {agent.phone ?? contact.phone}
                </a>
              </div>
            </div>

            <form id="enquire" className="border border-[color:var(--color-line)] p-7" action="#" method="post" aria-label="Enquire about this property">
              <h3 className="text-[11px] tracking-[0.18em] uppercase text-[color:var(--color-muted)] font-semibold">Enquire</h3>
              <p className="mt-3 text-[13px] text-[color:var(--color-neutral-700)] leading-relaxed">
                We&rsquo;ll come back to you within one business day &mdash; usually much sooner.
              </p>
              <div className="mt-5 space-y-3">
                <input className="w-full border border-[color:var(--color-line)] px-4 py-3 text-[14px] focus:border-[color:var(--color-primary-500)] outline-none" placeholder="Your name" />
                <input className="w-full border border-[color:var(--color-line)] px-4 py-3 text-[14px] focus:border-[color:var(--color-primary-500)] outline-none" placeholder="Email" type="email" />
                <textarea className="w-full border border-[color:var(--color-line)] px-4 py-3 text-[14px] focus:border-[color:var(--color-primary-500)] outline-none" rows={3} placeholder={`I'd like to know more about Ref ${p.ref}.`} defaultValue={`I'd like to know more about Ref ${p.ref}.`} />
                <button type="submit" className="w-full rounded-full bg-[color:var(--color-accent-500)] hover:bg-[color:var(--color-accent-600)] px-5 py-3 text-[13px] font-medium text-white transition-colors">
                  Send enquiry
                </button>
              </div>
            </form>
          </div>
        </aside>
      </section>

      <SiteFooter />
    </main>
  );
}

function Fact({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-baseline justify-between py-2.5">
      <dt className="text-[12px] tracking-wide text-[color:var(--color-muted)]">{k}</dt>
      <dd className="font-display text-[15px] text-[color:var(--color-neutral-900)]">{v}</dd>
    </div>
  );
}
