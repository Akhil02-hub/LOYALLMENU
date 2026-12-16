import Link from 'next/link';
import { ArrowRight, MapPin } from 'lucide-react';
import { ABOUT_CONFIG } from '@/config/about';
import { BRAND } from '@/config/brand';
import { CONTACT_CONFIG } from '@/config/contact';
import { createPageMetadata } from '@/lib/metadata';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ButtonLink } from '@/components/ui/Button';
import { FinalCtaSection } from '@/components/sections/FinalCtaSection';

export const metadata = createPageMetadata({
  title: 'About Us — loyallmenu',
  description:
    'Learn why loyallmenu exists, our approach to practical restaurant technology, and our focus on helping local food businesses across Kodad and India.',
  path: '/about',
});

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="border-b border-line bg-ivory pb-16 pt-14 lg:pb-24 lg:pt-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <SectionHeading
                as="h1"
                eyebrow={ABOUT_CONFIG.eyebrow}
                title={ABOUT_CONFIG.heading}
                description={ABOUT_CONFIG.lead}
              />
            </div>
            <div className="lg:col-span-4 lg:flex lg:justify-end">
              <div className="inline-flex items-start gap-2.5 border border-line bg-white px-4 py-3 text-xs text-muted">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-charcoal">Initial Market Focus</p>
                  <p className="mt-0.5">{BRAND.market.regionSummary}</p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Company Story */}
      <section className="border-b border-line bg-white py-16 lg:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-forest">
                Our Story
              </p>
              <h2 className="mt-3 font-display text-display-sm font-semibold text-charcoal">
                Practical software for everyday hospitality.
              </h2>
            </div>
            <div className="space-y-5 text-[1rem] leading-[1.76] text-muted lg:col-span-8">
              {ABOUT_CONFIG.storyParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Mission & Vision */}
      <section className="border-b border-line bg-ivory py-16 lg:py-24">
        <Container>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="border border-line bg-white p-8 lg:p-10">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-amberbrand-dark">
                01
              </p>
              <h2 className="mt-3 font-display text-display-sm font-semibold text-forest">
                {ABOUT_CONFIG.mission.title}
              </h2>
              <p className="mt-3.5 text-[0.98rem] leading-[1.72] text-muted">
                {ABOUT_CONFIG.mission.body}
              </p>
            </div>

            <div className="border border-forest bg-forest p-8 text-ivory lg:p-10">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-amberbrand-light">
                02
              </p>
              <h2 className="mt-3 font-display text-display-sm font-semibold text-ivory">
                {ABOUT_CONFIG.vision.title}
              </h2>
              <p className="mt-3.5 text-[0.98rem] leading-[1.72] text-ivory/85">
                {ABOUT_CONFIG.vision.body}
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Guiding Principles */}
      <section className="border-b border-line bg-white py-16 lg:py-24">
        <Container>
          <SectionHeading
            eyebrow="How We Build"
            title="Three Principles Behind Every Interface."
            size="md"
          />
          <div className="mt-10 grid divide-y divide-line border-y border-line md:grid-cols-3 md:divide-x md:divide-y-0">
            {ABOUT_CONFIG.principles.map((item) => (
              <div key={item.index} className="py-7 md:px-7 md:py-8 md:first:pl-0 md:last:pr-0">
                <p className="font-display text-xs font-semibold tracking-[0.14em] text-amberbrand-dark">
                  {item.index}
                </p>
                <h3 className="mt-3 font-display text-xl font-semibold text-charcoal">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Configurable Team Section */}
      <section className="border-b border-line bg-ivory py-16 lg:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-forest">
                Team
              </p>
              <h2 className="mt-3 font-display text-display-sm font-semibold text-charcoal">
                The people behind {BRAND.displayName}.
              </h2>
            </div>

            <div className="lg:col-span-8">
              {ABOUT_CONFIG.team.length > 0 ? (
                <div className="grid gap-6 sm:grid-cols-2">
                  {ABOUT_CONFIG.team.map((member) => (
                    <article key={member.name} className="border border-line bg-white p-6">
                      <h3 className="font-display text-lg font-semibold text-charcoal">
                        {member.name}
                      </h3>
                      <p className="mt-0.5 text-xs font-semibold uppercase tracking-[0.08em] text-forest">
                        {member.role}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-muted">{member.bio}</p>
                    </article>
                  ))}
                </div>
              ) : (
                <div className="border border-line bg-white p-6 sm:p-8">
                  <p className="text-sm leading-[1.7] text-muted">
                    {BRAND.displayName} is built with a direct, hands-on focus on product design,
                    engineering, and onboarding support for local restaurants. Individual team
                    profiles can be published here in{' '}
                    <code className="rounded bg-ivory px-1.5 py-0.5 text-xs text-charcoal">
                      src/config/about.ts
                    </code>{' '}
                    when ready.
                  </p>
                  <div className="mt-5 flex flex-wrap items-center gap-4 text-sm">
                    <Link
                      href="/solutions"
                      className="inline-flex items-center gap-1.5 font-semibold text-forest underline underline-offset-4 hover:text-forest-hover"
                    >
                      Explore our products
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <Link
                      href="/contact"
                      className="font-medium text-charcoal underline underline-offset-4 hover:text-forest"
                    >
                      Get in touch
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        </Container>
      </section>

      {/* Contact summary strip */}
      <section className="bg-white py-14">
        <Container>
          <div className="flex flex-col gap-6 border border-line bg-ivory p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-forest">
                Contact Information
              </p>
              <p className="mt-1.5 text-sm text-muted">
                Serving {CONTACT_CONFIG.serviceArea}.
                {CONTACT_CONFIG.email ? ` Email: ${CONTACT_CONFIG.email}.` : ''}
                {CONTACT_CONFIG.phone ? ` Phone: ${CONTACT_CONFIG.phone}.` : ''}
              </p>
            </div>
            <ButtonLink href="/contact" size="md" className="self-start lg:self-auto">
              Visit Contact Page
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </div>
        </Container>
      </section>

      <FinalCtaSection />
    </>
  );
}
