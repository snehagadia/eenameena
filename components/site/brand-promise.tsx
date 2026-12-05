import { SectionHeading } from './category-grid';

const PROMISES = [
  {
    title: 'Free Shipping',
    text: 'Complimentary delivery across India on all orders above ₹999.',
  },
  {
    title: '7-Day Easy Returns',
    text: 'Changed your mind? Return unworn pieces within 7 days, hassle-free.',
  },
  {
    title: 'Secure Payments',
    text: 'UPI, cards and net banking — every transaction is encrypted and verified.',
  },
  {
    title: 'Quality Assured',
    text: 'Every piece is quality-checked before it leaves our atelier for you.',
  },
];

export function BrandPromise() {
  return (
    <section className="bg-muted/50 py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 lg:px-6">
        <SectionHeading title="The Eena Meena Promise" subtitle="Every detail tells your style" />
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          {PROMISES.map((p) => (
            <div key={p.title} className="text-center">
              <div className="mx-auto mb-4 h-px w-10 bg-primary" />
              <p className="font-serif text-lg font-medium">{p.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
