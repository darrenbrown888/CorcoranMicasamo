import Image from "next/image";
import Link from "next/link";
import type { Property } from "../data";

export default function PropertyCard({ p }: { p: Property }) {
  return (
    <article className="group card-lift">
      <Link href={`/properties/${p.id}`} className="block">
        <div className="relative aspect-[4/5] overflow-hidden bg-[color:var(--color-neutral-100)]">
          <Image
            src={p.image}
            alt={p.title}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover img-zoom"
          />
          <span className="absolute top-3 left-3 rounded-full bg-white/95 backdrop-blur px-3 py-1 text-[11px] tracking-[0.12em] uppercase text-[color:var(--color-neutral-900)]">
            {p.town}
          </span>
        </div>
        <div className="pt-5">
          <h3 className="font-display text-xl leading-snug text-[color:var(--color-neutral-900)] group-hover:text-[color:var(--color-primary-600)] transition-colors">
            {p.title}
          </h3>
          <p className="mt-2 text-[13px] text-[color:var(--color-muted)]">
            {p.type} · {p.beds} BD · {p.baths} BA · {p.sqm} m²
          </p>
          <div className="mt-3 flex items-baseline justify-between">
            <p className="font-display text-lg text-[color:var(--color-neutral-900)]">{p.price}</p>
            <p className="text-[11px] tracking-wider uppercase text-[color:var(--color-muted)]">Ref {p.ref}</p>
          </div>
        </div>
      </Link>
    </article>
  );
}
