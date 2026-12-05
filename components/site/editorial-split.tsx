import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export function EditorialSplit({
  image,
  eyebrow,
  title,
  text,
  href,
  cta,
  reverse = false,
}: {
  image: string;
  eyebrow: string;
  title: string;
  text: string;
  href: string;
  cta: string;
  reverse?: boolean;
}) {
  return (
    <section className="mx-auto max-w-7xl px-4 lg:px-6">
      <div className={`grid items-center gap-8 lg:grid-cols-2 lg:gap-16 ${reverse ? 'lg:[direction:rtl]' : ''}`}>
        <div className="overflow-hidden rounded-lg lg:[direction:ltr]">
          <div className="aspect-[4/3] w-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={image} alt={title} loading="lazy" className="h-full w-full object-cover" />
          </div>
        </div>
        <div className="lg:[direction:ltr]">
          <p className="text-xs uppercase tracking-luxe text-primary">{eyebrow}</p>
          <h2 className="mt-3 font-serif text-3xl font-medium leading-snug sm:text-4xl">{title}</h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">{text}</p>
          <Link
            href={href}
            className="mt-6 inline-flex items-center gap-2 rounded-md bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            {cta} <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
