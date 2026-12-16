import { CheckCircle2, ClipboardList, Layers, Share2, Wrench } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';

const STEPS = [
  {
    number: '01',
    title: 'Choose your solution',
    description:
      'Select Digital Menu, Digital Loyalty Card, the Menu + Loyalty Combo or a Full Business Website.',
    icon: Layers,
  },
  {
    number: '02',
    title: 'Share your business details',
    description:
      'Provide your restaurant name, logo, menu, photographs, prices and other required information.',
    icon: ClipboardList,
  },
  {
    number: '03',
    title: 'We build your digital experience',
    description:
      'loyallmenu configures the selected solution and aligns it carefully with your branding.',
    icon: Wrench,
  },
  {
    number: '04',
    title: 'Review and launch',
    description:
      'You review the finished setup on your own phone and approve it before going live.',
    icon: CheckCircle2,
  },
  {
    number: '05',
    title: 'Start sharing',
    description:
      'Place your QR codes at tables or counters and share your website link with customers.',
    icon: Share2,
  },
] as const;

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="border-b border-line bg-ivory py-20 lg:py-28"
      aria-labelledby="how-it-works-heading"
    >
      <Container>
        <SectionHeading
          headingId="how-it-works-heading"
          eyebrow="How It Works"
          title="From Setup to Customer Experience. Made Simple."
          description="A straightforward five-step process—no technical setup headaches or confusing handoffs."
        />

        {/* Desktop horizontal timeline */}
        <ol className="relative mt-14 hidden lg:grid lg:grid-cols-5 lg:gap-6">
          {/* Connecting hairline rule */}
          <div
            className="pointer-events-none absolute left-[10%] right-[10%] top-[22px] h-[1px] bg-line-strong"
            aria-hidden="true"
          />
          {STEPS.map((step, idx) => {
            const Icon = step.icon;
            return (
              <Reveal key={step.number} delay={idx * 0.06} className="relative flex flex-col">
                <div className="flex items-center gap-3">
                  <span className="relative z-10 inline-flex h-11 w-11 shrink-0 items-center justify-center border border-forest/30 bg-white font-display text-xs font-bold tabular-nums text-forest">
                    {step.number}
                  </span>
                  <span className="bg-ivory pr-2">
                    <Icon className="h-4 w-4 text-amberbrand-dark" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                </div>
                <div className="mt-6 border-t border-line pt-5">
                  <h3 className="font-display text-[1.02rem] font-semibold leading-snug text-charcoal">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-[1.65] text-muted">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </ol>

        {/* Mobile & Tablet vertical timeline */}
        <ol className="relative mt-10 space-y-6 before:absolute before:bottom-4 before:left-[19px] before:top-4 before:w-[1px] before:bg-line-strong lg:hidden">
          {STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <li key={step.number} className="relative flex items-start gap-4 pl-0">
                <span className="relative z-10 inline-flex h-10 w-10 shrink-0 items-center justify-center border border-forest/30 bg-white font-display text-xs font-bold tabular-nums text-forest">
                  {step.number}
                </span>
                <div className="flex-1 border border-line bg-white p-4">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-[0.98rem] font-semibold text-charcoal">
                      {step.title}
                    </h3>
                    <Icon className="h-4 w-4 shrink-0 text-amberbrand-dark" strokeWidth={1.75} aria-hidden="true" />
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">
                    {step.description}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
