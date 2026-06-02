import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer id="contact" className="bg-[color:var(--color-neutral-900)] text-white">
      <div className="container-x py-20 md:py-24 grid grid-cols-1 md:grid-cols-12 gap-10">
        <div className="md:col-span-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/logo-stacked-light.png" alt="Corcoran Micasamo" className="h-20 w-auto" />
          <p className="mt-6 text-white/70 text-sm leading-relaxed max-w-xs">
            A Corcoran affiliate. Real estate on the Costa Blanca, Costa Cálida and Costa Almería &mdash;
            Spain&rsquo;s southern Mediterranean coastlines.
          </p>
        </div>

        <FooterCol
          title="Discover"
          links={[
            ["Meet Micasamo", "/meet"],
            ["Properties", "/properties"],
            ["Sell with us", "/sell"],
            ["Power of Corcoran", "/sell#corcoran"],
          ]}
        />
        <FooterCol
          title="Resources"
          links={[
            ["Buying in Spain", "/meet#buyers"],
            ["Selling in Spain", "/sell"],
            ["Saved properties", "/properties"],
            ["Search by reference", "/properties"],
          ]}
        />
        <FooterCol
          title="Contact"
          links={[
            ["hello@corcoranmicasamo.com", "mailto:hello@corcoranmicasamo.com"],
            ["+34 868 482 547", "tel:+34868482547"],
            ["Find an office", "/contact"],
          ]}
        />
      </div>

      <div className="border-t border-white/10">
        <div className="container-x py-6 flex flex-col md:flex-row gap-3 md:items-center md:justify-between text-[12px] text-white/55">
          <p>© {new Date().getFullYear()} Corcoran Micasamo. All rights reserved.</p>
          <p className="flex gap-5">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Cookies</a>
            <a href="#" className="hover:text-white transition-colors">Legal</a>
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: [string, string][] }) {
  return (
    <div className="md:col-span-2">
      <h2 className="font-body text-[11px] tracking-[0.18em] uppercase text-white/55 font-semibold">{title}</h2>
      <ul className="mt-5 space-y-3">
        {links.map(([label, href]) => (
          <li key={label}>
            <Link href={href} className="text-sm text-white/85 hover:text-white transition-colors">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
