import Link from "next/link";
import SiteHeader from "../components/site-header";
import SiteFooter from "../components/site-footer";
import PropertyCard from "../components/property-card";
import { exampleProperty, coastlines } from "../data";

export const metadata = {
  title: "Property Portfolio — Corcoran Micasamo",
  description:
    "Browse homes for sale on Spain's Costa Blanca, Costa Cálida and Costa Almería. Villas, apartments, townhouses and resort properties from Corcoran Micasamo.",
};

export default function PropertiesPage() {
  const types = ["Villa", "Apartment", "Townhouse", "Penthouse", "Plot"];
  const beds = ["1", "2", "3", "4", "5+"];

  return (
    <main className="min-h-screen bg-[color:var(--color-bg)] flex flex-col">
      <SiteHeader variant="solid" />

      <section className="border-b border-[color:var(--color-line)]">
        <div className="container-x pt-16 md:pt-20 pb-10 md:pb-14">
          <nav aria-label="Breadcrumb" className="text-[12px] tracking-wide text-[color:var(--color-muted)]">
            <Link href="/" className="hover:text-[color:var(--color-primary-700)]">Home</Link>
            <span className="mx-2 text-[color:var(--color-neutral-400)]">/</span>
            <span className="text-[color:var(--color-neutral-900)]">Properties</span>
          </nav>

          <div className="mt-8 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div>
              <span className="eyebrow"><span className="rule" />Property portfolio</span>
              <h1 className="mt-4 text-[clamp(2.25rem,5vw,4rem)] leading-[1.02]">
                Homes worth crossing a border for.
              </h1>
              <p className="mt-5 text-[color:var(--color-neutral-700)] text-[16px] leading-relaxed max-w-2xl">
                Each listing is professionally inspected and represented by a Corcoran Micasamo advisor.
                Filter by coastline, type and size — or search by reference.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Filter rail — visual only, wired up later with the real feed */}
      <section className="sticky top-[68px] md:top-[72px] z-20 bg-white/90 backdrop-blur border-b border-[color:var(--color-line)]">
        <div className="container-x py-4 flex flex-wrap items-center gap-x-3 gap-y-3">
          <FilterGroup label="Coastline">
            <FilterChip active>All</FilterChip>
            {coastlines.map((c) => (<FilterChip key={c.key}>{c.name}</FilterChip>))}
          </FilterGroup>
          <Divider />
          <FilterGroup label="Type">
            <FilterChip active>All</FilterChip>
            {types.map((t) => (<FilterChip key={t}>{t}</FilterChip>))}
          </FilterGroup>
          <Divider />
          <FilterGroup label="Beds">
            <FilterChip active>Any</FilterChip>
            {beds.map((b) => (<FilterChip key={b}>{b}</FilterChip>))}
          </FilterGroup>

          <div className="ml-auto flex items-center gap-2">
            <span className="text-[10px] tracking-[0.18em] uppercase text-[color:var(--color-muted)] font-semibold">Sort</span>
            <FilterChip>Featured</FilterChip>
            <FilterChip>Price ↓</FilterChip>
            <FilterChip>Size ↓</FilterChip>
          </div>
        </div>
      </section>

      {/* Pre-wiring banner */}
      <PreWiringCallout />

      <section className="container-x pb-24 md:pb-32 pt-10">
        <p className="text-[11px] tracking-[0.18em] uppercase text-[color:var(--color-muted)] mb-6">Example listing</p>
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-14 max-w-4xl">
          <li><PropertyCard p={exampleProperty} /></li>
        </ul>
      </section>

      <SiteFooter />
    </main>
  );
}

function PreWiringCallout() {
  return (
    <aside className="container-x pt-10">
      <div className="border-l-2 border-[color:var(--color-accent-500)] bg-[color:var(--color-primary-50)]/40 px-6 py-5 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <div>
          <p className="text-[11px] tracking-[0.18em] uppercase text-[color:var(--color-primary-700)] font-semibold">
            Pre-wiring preview
          </p>
          <p className="mt-1 text-[14px] text-[color:var(--color-neutral-800)] leading-relaxed max-w-3xl">
            The real catalogue (240+ listings) lives in the existing Open-Realty database on micasamo.com. This page renders against a single example listing while we plumb the inventory feed.
          </p>
        </div>
        <Link href="/" className="shrink-0 text-[12px] text-[color:var(--color-primary-700)] hover:text-[color:var(--color-primary-600)] underline underline-offset-4">
          See wiring plan →
        </Link>
      </div>
    </aside>
  );
}

function FilterGroup({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-[10px] tracking-[0.18em] uppercase text-[color:var(--color-muted)] font-semibold mr-1">{label}</span>
      <div className="flex flex-wrap gap-1.5">{children}</div>
    </div>
  );
}

function FilterChip({ active, children }: { active?: boolean; children: React.ReactNode }) {
  return (
    <button
      type="button"
      disabled
      className={
        "inline-flex items-center rounded-full px-3.5 py-1.5 text-[12px] transition-colors cursor-not-allowed " +
        (active
          ? "bg-[color:var(--color-primary-700)] text-white"
          : "border border-[color:var(--color-line)] text-[color:var(--color-neutral-600)]")
      }
      aria-disabled="true"
      title="Filters become active once the inventory feed is wired"
    >
      {children}
    </button>
  );
}

function Divider() {
  return <span className="hidden md:inline h-5 w-px bg-[color:var(--color-line)] mx-2" aria-hidden="true" />;
}
