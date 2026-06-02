import Link from "next/link";

type Props = {
  /** "over-hero" places header transparent over a dark image; "solid" sits on a light page */
  variant?: "over-hero" | "solid";
};

export default function SiteHeader({ variant = "solid" }: Props) {
  const isOverHero = variant === "over-hero";
  const wrap = isOverHero
    ? "absolute top-0 left-0 right-0 z-30"
    : "sticky top-0 z-30 bg-white/85 backdrop-blur border-b border-[color:var(--color-line)]";
  const linkColor = isOverHero ? "text-white/90 hover:text-white" : "text-[color:var(--color-neutral-800)] hover:text-[color:var(--color-primary-700)]";
  const divider = isOverHero ? "bg-white/30" : "bg-[color:var(--color-line)]";
  const langActive = isOverHero ? "text-white" : "text-[color:var(--color-neutral-900)]";
  const langInactive = isOverHero ? "text-white/70 hover:text-white" : "text-[color:var(--color-neutral-600)] hover:text-[color:var(--color-neutral-900)]";
  const langSlash = isOverHero ? "text-white/40" : "text-[color:var(--color-neutral-400)]";

  const logoSrc = isOverHero ? "/brand/logo-horizontal-light.png" : "/brand/logo-horizontal.png";

  return (
    <header className={wrap}>
      <div className="container-x flex items-center justify-between py-5 md:py-6">
        <Link href="/" aria-label="Corcoran Micasamo home" className="block">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logoSrc} alt="Corcoran Micasamo" className="h-9 md:h-10 w-auto" />
        </Link>

        <nav className="hidden md:flex items-center gap-9 text-[13px] tracking-wide">
          <Link href="/meet" className={`${linkColor} transition-colors`}>Meet Micasamo</Link>
          <Link href="/properties" className={`${linkColor} transition-colors`}>Properties</Link>
          <Link href="/sell" className={`${linkColor} transition-colors`}>Sell with us</Link>
          <Link href="/contact" className={`${linkColor} transition-colors`}>Contact</Link>
        </nav>

        <div className={`flex items-center gap-3 md:gap-5 text-[13px] ${isOverHero ? "text-white/90" : "text-[color:var(--color-neutral-700)]"}`}>
          <button type="button" className={`hidden md:inline-flex items-center gap-2 ${linkColor} transition-colors`} aria-label="Search by reference">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" strokeLinecap="round" />
            </svg>
            Reference
          </button>
          <span className={`hidden md:inline h-4 w-px ${divider}`} aria-hidden="true" />
          <button type="button" className={`font-medium ${langActive}`}>EN</button>
          <span className={langSlash} aria-hidden="true">/</span>
          <button type="button" className={`${langInactive} transition-colors`}>ES</button>
        </div>
      </div>
    </header>
  );
}
