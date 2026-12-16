import { Compass, Layers, Sparkles } from 'lucide-react';
import { ABOUT_CONFIG } from '@/config/about';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';

const PRINCIPLE_ICONS = [Sparkles, Layers, Compass] as const;

export function TrustIntroSection() {
  return (
    <section
      className="border-b border-line bg-white py-20 lg:py-24"
      aria-labelledby="trust-intro-heading"
    >
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <SectionHeading
              headingId="trust-intro-heading"
              eyebrow="Why loyallmenu Exists"
              title="Technology That Makes Everyday Business Better."
              size="md"
            />
          </div>
          <div className="flex items-end lg:col-span-7">
            <p className="max-w-2xl text-[1.03rem] leading-[1.72] text-muted">
              Running a restaurant requires attention to food, customers and service. Your digital
              experience should not make things more complicated. loyallmenu creates simple,
              practical digital solutions that help your business present itself professionally and
              serve customers more effectively.
            </p>
          </div>
        </div>

        <div className="mt-14 grid divide-y divide-line border-y border-line md:grid-cols-3 md:divide-x md:divide-y-0">
          {ABOUT_CONFIG.principles.map((principle, idx) => {
            const Icon = PRINCIPLE_ICONS[idx] ?? Sparkles;
            return (
              <Reveal
                key={principle.index}
                delay={idx * 0.08}
                className="py-7 md:px-7 md:py-9 md:first:pl-0 md:last:pr-0"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-xs font-semibold tracking-[0.14em] text-amberbrand-dark tabular-nums">
                    {principle.index}
                  </span>
                  <Icon className="h-4 w-4 text-forest" strokeWidth={1.75} aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-display text-xl font-semibold text-charcoal">
                  {principle.title}
                </h3>
                <p className="mt-2.5 text-[0.95rem] leading-[1.65] text-muted">
                  {principle.description}
                </p>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
