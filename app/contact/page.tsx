import Link from "next/link";
import SiteHeader from "../components/site-header";
import SiteFooter from "../components/site-footer";
import { offices, contact } from "../data";

export const metadata = {
  title: "Contact — Corcoran Micasamo",
  description:
    "Talk to a Corcoran Micasamo advisor. Offices in Calpe, Altea and La Manga Club covering Spain's Costa Blanca, Costa Cálida and Costa Almería.",
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[color:var(--color-bg)]">
      <SiteHeader variant="solid" />

      <Hero />
      <Offices />
      <Form />
      <Hours />

      <SiteFooter />
    </main>
  );
}

function Hero() {
  return (
    <section className="border-b border-[color:var(--color-line)]">
      <div className="container-x pt-16 md:pt-20 pb-16 md:pb-20">
        <nav aria-label="Breadcrumb" className="text-[12px] tracking-wide text-[color:var(--color-muted)]">
          <Link href="/" className="hover:text-[color:var(--color-primary-700)]">Home</Link>
          <span className="mx-2 text-[color:var(--color-neutral-400)]">/</span>
          <span className="text-[color:var(--color-neutral-900)]">Contact</span>
        </nav>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-7">
            <span className="eyebrow"><span className="rule" />Get in touch</span>
            <h1 className="mt-5 text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.98] tracking-[-0.015em]">
              The first call <em className="not-italic" style={{ fontStyle: "italic" }}>is the most useful one.</em>
            </h1>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[16px] leading-[1.75] text-[color:var(--color-neutral-800)] max-w-prose">
              Whether you&rsquo;re buying, selling, or just exploring, talk to an advisor in the town you&rsquo;re interested in. No call centres, no scripts &mdash; just the person who can actually help.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Offices() {
  return (
    <section className="container-x py-20 md:py-24">
      <div className="max-w-2xl mb-12">
        <span className="eyebrow"><span className="rule" />Offices</span>
        <h2 className="mt-4 text-[clamp(1.75rem,3.5vw,2.75rem)] leading-[1.05]">
          Two offices on the Costa Cálida.
        </h2>
      </div>
      <ul className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[color:var(--color-line)] border border-[color:var(--color-line)]">
        {offices.map((o) => (
          <li key={o.city} className="bg-white p-8 md:p-10 flex flex-col">
            <p className="text-[11px] tracking-[0.2em] uppercase text-[color:var(--color-primary-700)] font-semibold">{o.label}</p>
            <address className="mt-4 not-italic text-[15px] leading-[1.6] text-[color:var(--color-neutral-800)]">
              {o.street}<br />
              {o.locality}<br />
              {o.region}
            </address>
            <a
              href={`https://maps.google.com/?q=${encodeURIComponent(`${o.street}, ${o.locality}, ${o.region}`)}`}
              target="_blank"
              rel="noreferrer"
              className="mt-auto pt-8 inline-flex items-center gap-2 text-[12px] tracking-wider uppercase text-[color:var(--color-muted)] hover:text-[color:var(--color-primary-700)] transition-colors group"
            >
              Get directions
              <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </li>
        ))}
      </ul>

      {/* Reach us directly */}
      <div className="mt-14">
        <p className="text-[11px] tracking-[0.2em] uppercase text-[color:var(--color-primary-700)] font-semibold">Reach us directly</p>
        <dl className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-px bg-[color:var(--color-line)] border border-[color:var(--color-line)]">
          <Cell k="Email" v={contact.email} href={`mailto:${contact.email}`} />
          <Cell k="Head office & sales" v={contact.phone} href={`tel:${contact.phone.replace(/\s/g, "")}`} />
          <Cell k="WhatsApp" v={contact.whatsapp} href={`https://wa.me/${contact.whatsapp.replace(/\D/g, "")}`} />
        </dl>
      </div>
    </section>
  );
}

function Cell({ k, v, href }: { k: string; v: string; href: string }) {
  return (
    <div className="bg-white p-6 md:p-7">
      <dt className="text-[11px] tracking-[0.18em] uppercase text-[color:var(--color-muted)]">{k}</dt>
      <dd className="mt-2 font-display text-[1.125rem] leading-tight">
        <a href={href} className="text-[color:var(--color-neutral-900)] hover:text-[color:var(--color-primary-700)] transition-colors break-all">{v}</a>
      </dd>
    </div>
  );
}

function Form() {
  return (
    <section className="bg-[color:var(--color-neutral-50)] border-y border-[color:var(--color-line)]">
      <div className="container-x py-24 md:py-32 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
        <div className="lg:col-span-5">
          <span className="eyebrow"><span className="rule" />Write to us</span>
          <h2 className="mt-4 text-[clamp(2rem,3.5vw,3rem)] leading-[1.05]">Tell us what you&rsquo;re looking for.</h2>
          <p className="mt-5 text-[15px] leading-[1.7] text-[color:var(--color-neutral-700)] max-w-prose">
            We come back to every enquiry personally within one business day &mdash; usually much sooner. If it&rsquo;s urgent, please call the nearest office.
          </p>

          <dl className="mt-10 space-y-5 text-[14px]">
            <Inline k="Email" v={contact.email} href={`mailto:${contact.email}`} />
            <Inline k="Head office" v={contact.phone} href={`tel:${contact.phone.replace(/\s/g, "")}`} />
            <Inline k="WhatsApp" v={contact.whatsapp} href={`https://wa.me/${contact.whatsapp.replace(/\D/g, "")}`} />
          </dl>
        </div>

        <form className="lg:col-span-7 bg-white border border-[color:var(--color-line)] p-8 md:p-10 space-y-5" action="#" method="post" aria-label="Contact form">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <Field id="name" label="Your name" required />
            <Field id="email" label="Email" type="email" required />
            <Field id="phone" label="Phone (optional)" />
            <SelectField id="reason" label="Reason for contact" options={["Buying", "Selling", "Both", "Press", "Other"]} />
          </div>

          <SelectField id="area" label="Area of interest" options={["Costa Blanca", "Costa Cálida", "Costa Almería", "Not sure yet"]} />

          <div>
            <label htmlFor="message" className="block text-[12px] tracking-wider uppercase text-[color:var(--color-muted)] mb-2">Message</label>
            <textarea
              id="message"
              name="message"
              rows={5}
              required
              className="w-full border border-[color:var(--color-line)] px-4 py-3 text-[14px] focus:border-[color:var(--color-primary-500)] outline-none"
              placeholder="Tell us about the property, the timeline, the budget — as much or as little as you want to share."
            />
          </div>

          <label className="flex items-start gap-3 text-[12px] text-[color:var(--color-neutral-700)] leading-[1.5]">
            <input type="checkbox" className="mt-1 accent-[color:var(--color-primary-600)]" />
            <span>I agree to be contacted about my enquiry. We don&rsquo;t share data and we don&rsquo;t send marketing.</span>
          </label>

          <div className="pt-2">
            <button type="submit" className="inline-flex items-center gap-3 rounded-full bg-[color:var(--color-accent-500)] hover:bg-[color:var(--color-accent-600)] px-7 py-4 text-sm font-medium text-white transition-colors">
              Send message
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}

function Hours() {
  return (
    <section className="container-x py-20 md:py-24">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5">
          <span className="eyebrow"><span className="rule" />Office hours</span>
          <h2 className="mt-4 text-[clamp(1.5rem,2.5vw,2rem)] leading-[1.1]">When you can walk in.</h2>
        </div>
        <div className="lg:col-span-7">
          <dl className="divide-y divide-[color:var(--color-line)] border-y border-[color:var(--color-line)]">
            <Row k="Monday – Friday" v="09:30 – 18:30" />
            <Row k="Saturday" v="10:00 – 14:00 (by appointment)" />
            <Row k="Sunday" v="Closed" />
            <Row k="Bank holidays" v="Closed — emergency line available" />
          </dl>
          <p className="mt-6 text-[13px] text-[color:var(--color-muted)] leading-relaxed">
            Outside these hours, send an email or text and the closest available advisor will reply.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ───── tiny field primitives ───── */

function Field({ id, label, type = "text", required = false }: { id: string; label: string; type?: string; required?: boolean }) {
  return (
    <div>
      <label htmlFor={id} className="block text-[12px] tracking-wider uppercase text-[color:var(--color-muted)] mb-2">
        {label}{required && <span className="text-[color:var(--color-accent-500)] ml-1">*</span>}
      </label>
      <input id={id} name={id} type={type} required={required} className="w-full border border-[color:var(--color-line)] px-4 py-3 text-[14px] focus:border-[color:var(--color-primary-500)] outline-none" />
    </div>
  );
}

function SelectField({ id, label, options }: { id: string; label: string; options: string[] }) {
  return (
    <div>
      <label htmlFor={id} className="block text-[12px] tracking-wider uppercase text-[color:var(--color-muted)] mb-2">{label}</label>
      <select id={id} name={id} className="w-full border border-[color:var(--color-line)] px-4 py-3 text-[14px] focus:border-[color:var(--color-primary-500)] outline-none bg-white">
        {options.map((o) => (<option key={o}>{o}</option>))}
      </select>
    </div>
  );
}

function Inline({ k, v, href }: { k: string; v: string; href: string }) {
  return (
    <div className="flex items-baseline justify-between gap-6 border-b border-[color:var(--color-line)] pb-3">
      <dt className="text-[11px] tracking-[0.18em] uppercase text-[color:var(--color-muted)]">{k}</dt>
      <dd><a href={href} className="text-[color:var(--color-primary-700)] hover:text-[color:var(--color-primary-600)] transition-colors">{v}</a></dd>
    </div>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-baseline justify-between gap-6 py-4">
      <dt className="text-[14px] text-[color:var(--color-neutral-800)]">{k}</dt>
      <dd className="font-display text-[15px] text-[color:var(--color-neutral-900)]">{v}</dd>
    </div>
  );
}
