import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { BRAND } from '@/config/brand';
import { FAQ_ITEMS } from '@/config/faq';
import { PACKAGES } from '@/config/pricing';
import { createPageMetadata } from '@/lib/metadata';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { TestimonialsSection } from '@/components/ui/TestimonialsSection';
import { HeroSection } from '@/components/hero/HeroSection';
import { TrustIntroSection } from '@/components/sections/TrustIntroSection';
import { ProductShowcaseSection } from '@/components/products/ProductShowcaseSection';
import { DemoCentre } from '@/components/demos/DemoCentre';
import { HowItWorksSection } from '@/components/sections/HowItWorksSection';
import { PricingGrid } from '@/components/pricing/PricingGrid';
import { ComparisonTable } from '@/components/pricing/ComparisonTable';
import { WhyOmniSection } from '@/components/sections/WhyOmniSection';
import { FaqAccordion } from '@/components/faq/FaqAccordion';
import { FinalCtaSection } from '@/components/sections/FinalCtaSection';

export const metadata = {
  ...createPageMetadata({
    title: BRAND.primaryMessage,
    description: BRAND.supportingMessage,
    path: '/',
  }),
  title: {
    absolute: `${BRAND.name} — ${BRAND.primaryMessage}`,
  },
};

function HomeStructuredData() {
  const organization = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: BRAND.name,
    alternateName: BRAND.displayName,
    url: BRAND.siteUrl,
    description: BRAND.positioning,
    areaServed: [
      { '@type': 'City', name: BRAND.market.primaryRegion },
      { '@type': 'State', name: BRAND.market.state },
      { '@type': 'Country', name: BRAND.market.country },
    ],
  };

  const serviceCatalog = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: `${BRAND.name} Restaurant Technology Packages`,
    itemListElement: PACKAGES.map((pkg, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      item: {
        '@type': 'Service',
        name: pkg.name,
        description: pkg.tagline,
        url: `${BRAND.siteUrl}/solutions/${pkg.id}`,
        provider: { '@type': 'Organization', name: BRAND.name },
        offers: {
          '@type': 'Offer',
          priceCurrency: 'INR',
          price: pkg.setupFeeInr,
          description: `One-time setup fee ₹${pkg.setupFeeInr} plus recurring monthly fee ₹${pkg.monthlyFeeInr}.`,
        },
      },
    })),
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ_ITEMS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceCatalog) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}

export default function HomePage() {
  return (
    <>
      <HomeStructuredData />

      <HeroSection />

      <TrustIntroSection />

      <ProductShowcaseSection />

      <DemoCentre />

      <HowItWorksSection />

      {/* Pricing & Package Comparison */}
      <section
        id="pricing"
        className="border-b border-line bg-white py-20 lg:py-28"
        aria-labelledby="home-pricing-heading"
      >
        <Container>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              headingId="home-pricing-heading"
              eyebrow="Transparent Pricing"
              title="Choose What Your Business Needs."
              description="Simple packages. Clear pricing. Every package clearly separates its one-time setup charge from its recurring monthly subscription in INR."
            />
            <Link
              href="/pricing"
              className="inline-flex items-center gap-1.5 self-start text-sm font-medium text-forest underline underline-offset-4 hover:text-forest-hover lg:self-end"
            >
              Open full pricing page
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 lg:mt-14">
            <PricingGrid />
          </div>

          <div className="mt-16 lg:mt-20">
            <div className="mb-6">
              <h3 className="font-display text-display-sm font-semibold text-charcoal">
                Package Comparison
              </h3>
              <p className="mt-1.5 text-sm text-muted">
                Compare exactly what is included, not included, or available separately across all
                four packages.
              </p>
            </div>
            <ComparisonTable />
          </div>
        </Container>
      </section>

      <WhyOmniSection />

      {/* Renders only when verified customer testimonials are configured */}
      <TestimonialsSection />

      {/* FAQ Section */}
      <section
        id="faq"
        className="border-b border-line bg-ivory py-20 lg:py-28"
        aria-labelledby="faq-heading"
      >
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-24">
                <SectionHeading
                  headingId="faq-heading"
                  eyebrow="Frequently Asked Questions"
                  title="Clear Answers, No Guesswork."
                  description="Straightforward details on how loyallmenu products, purchase verification and pricing work."
                  size="md"
                />
                <p className="mt-6 text-sm text-muted">
                  Have a question specific to your restaurant?{' '}
                  <Link
                    href="/contact"
                    className="font-medium text-forest underline underline-offset-4 hover:text-forest-hover"
                  >
                    Contact our team
                  </Link>
                  .
                </p>
              </div>
            </div>
            <div className="lg:col-span-8">
              <FaqAccordion items={FAQ_ITEMS} defaultOpenId="what-is-omni-sitee" />
            </div>
          </div>
        </Container>
      </section>

      <FinalCtaSection />
    </>
  );
}
