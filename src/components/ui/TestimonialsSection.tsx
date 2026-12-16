import { VERIFIED_TESTIMONIALS, type TestimonialItem } from '@/config/about';
import { Container } from './Container';
import { SectionHeading } from './SectionHeading';

interface TestimonialsSectionProps {
  items?: readonly TestimonialItem[];
}

/**
 * Reusable Testimonials component.
 * Intentionally returns null until genuine, verified customer testimonials
 * are provided in src/config/about.ts (or passed via props).
 */
export function TestimonialsSection({ items = VERIFIED_TESTIMONIALS }: TestimonialsSectionProps) {
  if (!items || items.length === 0) {
    return null;
  }

  return (
    <section className="border-t border-line bg-white py-20 lg:py-24" aria-label="Customer testimonials">
      <Container>
        <SectionHeading
          eyebrow="From Restaurant Owners"
          title="What Our Customers Say."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <figure
              key={item.id}
              className="flex flex-col justify-between border border-line bg-ivory p-7"
            >
              <blockquote className="text-[0.975rem] leading-[1.7] text-charcoal">
                &ldquo;{item.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-6 border-t border-line pt-4">
                <p className="font-display text-sm font-semibold text-charcoal">
                  {item.authorName}
                </p>
                <p className="text-xs text-muted">
                  {item.businessName} · {item.city}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
