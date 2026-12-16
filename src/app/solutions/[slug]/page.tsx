import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, Check, Info, ShieldCheck } from 'lucide-react';
import { BRAND } from '@/config/brand';
import { getFaqsByCategory, type FaqCategory } from '@/config/faq';
import { getComboSavings, getPackagePricing, type PackageId } from '@/config/pricing';
import {
  COMBO_VERIFICATION_FLOW,
  getProductBySlug,
  PRODUCTS,
  VERIFICATION_MECHANISMS,
} from '@/config/products';
import { createPageMetadata } from '@/lib/metadata';
import { cn, formatInr } from '@/lib/utils';
import { Container } from '@/components/ui/Container';
import { LaptopFrame, PhoneFrame } from '@/components/ui/DeviceFrames';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { PackageCtaButton } from '@/components/forms/PackageCtaButton';
import { DigitalMenuPreview } from '@/components/demos/DigitalMenuPreview';
import { LoyaltyCardPreview } from '@/components/demos/LoyaltyCardPreview';
import { ComboFlowPreview } from '@/components/demos/ComboFlowPreview';
import { WebsitePreview } from '@/components/demos/WebsitePreview';
import { FaqAccordion } from '@/components/faq/FaqAccordion';
import { FinalCtaSection } from '@/components/sections/FinalCtaSection';

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return createPageMetadata({
      title: 'Solution Not Found',
      description: 'The requested product page could not be found.',
      path: `/solutions/${slug}`,
      noIndex: true,
    });
  }
  return createPageMetadata({
    title: product.seoTitle,
    description: product.seoDescription,
    path: `/solutions/${product.slug}`,
  });
}

const FAQ_MAP: Record<PackageId, FaqCategory[]> = {
  'digital-menu': ['menu', 'general'],
  'loyalty-card': ['loyalty', 'general'],
  'menu-loyalty-combo': ['combo', 'loyalty', 'pricing'],
  'business-website': ['website', 'pricing', 'general'],
};

function ProductHeroVisual({ slug }: { slug: PackageId }) {
  if (slug === 'digital-menu') {
    return (
      <div className="flex flex-col items-center">
        <div className="flex w-full justify-center border border-line bg-ivory-subtle px-5 py-8">
          <PhoneFrame
            urlLabel="kaverikitchen.example/menu"
            className="w-full max-w-[320px]"
            screenClassName="h-[520px]"
          >
            <DigitalMenuPreview initialCategory="starters" enableOwnerControls priority />
          </PhoneFrame>
        </div>
        <p className="mt-2.5 text-center text-xs text-muted">
          Interactive preview — switch categories, filter veg only, or toggle sample availability.
        </p>
      </div>
    );
  }

  if (slug === 'loyalty-card') {
    return (
      <div className="border border-line bg-ivory-subtle p-5 sm:p-8">
        <div className="mx-auto max-w-[440px]">
          <LoyaltyCardPreview initialStamps={4} showHistory />
        </div>
      </div>
    );
  }

  if (slug === 'menu-loyalty-combo') {
    return <ComboFlowPreview />;
  }

  return (
    <div>
      <div className="border border-line bg-ivory-subtle p-4 sm:p-7">
        <LaptopFrame urlLabel="kaverikitchen.example" screenClassName="h-[380px] sm:h-[430px]">
          <WebsitePreview priority />
        </LaptopFrame>
      </div>
      <p className="mt-2.5 text-center text-xs text-muted">
        Interactive sample restaurant website — switch Home, Menu, Gallery and Visit.
      </p>
    </div>
  );
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const pricing = getPackagePricing(product.slug);
  const isCombo = product.slug === 'menu-loyalty-combo';
  const savings = isCombo ? getComboSavings() : null;
  const relatedFaqs = getFaqsByCategory(FAQ_MAP[product.slug]).slice(0, 7);
  const otherProducts = PRODUCTS.filter((p) => p.slug !== product.slug);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: product.name,
    description: product.shortDescription,
    provider: { '@type': 'Organization', name: BRAND.name, url: BRAND.siteUrl },
    url: `${BRAND.siteUrl}/solutions/${product.slug}`,
    offers: {
      '@type': 'Offer',
      priceCurrency: 'INR',
      price: pricing.setupFeeInr,
      description: `One-time setup ${formatInr(pricing.setupFeeInr)} plus ${formatInr(pricing.monthlyFeeInr)} recurring monthly fee.`,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <section
        data-theme={isCombo ? 'dark' : undefined}
        className={cn(
          'border-b pb-16 pt-10 lg:pb-24 lg:pt-14',
          isCombo ? 'border-ivory/15 bg-forest text-ivory' : 'border-line bg-ivory text-charcoal'
        )}
      >
        <Container>
          <Link
            href="/solutions"
            className={cn(
              'inline-flex items-center gap-1.5 text-xs font-medium transition-colors',
              isCombo ? 'text-ivory/75 hover:text-ivory' : 'text-muted hover:text-forest'
            )}
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            All Solutions
          </Link>

          <div className="mt-8 grid items-center gap-12 lg:grid-cols-12">
            <div className={isCombo ? 'lg:col-span-5' : 'lg:col-span-6'}>
              <div className="flex flex-wrap items-center gap-2.5">
                <span
                  className={cn(
                    'text-xs font-semibold uppercase tracking-[0.14em]',
                    isCombo ? 'text-amberbrand-light' : 'text-forest'
                  )}
                >
                  {product.label} — {product.name}
                </span>
                {pricing.badge && (
                  <span className="bg-amberbrand px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.1em] text-charcoal">
                    {pricing.badge}
                  </span>
                )}
              </div>

              <h1
                className={cn(
                  'mt-4 font-display text-display-xl font-semibold',
                  isCombo ? 'text-ivory' : 'text-charcoal'
                )}
              >
                {product.headline}
              </h1>

              <p
                className={cn(
                  'mt-4 text-[1.03rem] leading-[1.68]',
                  isCombo ? 'text-ivory/85' : 'text-muted'
                )}
              >
                {product.shortDescription}
              </p>

              <p
                className={cn(
                  'mt-5 border-l-2 pl-4 text-sm font-medium leading-relaxed',
                  isCombo ? 'border-amberbrand text-ivory' : 'border-forest text-charcoal'
                )}
              >
                {product.keyBenefit}
              </p>

              {/* Pricing Card */}
              <div
                className={cn(
                  'mt-7 border p-5',
                  isCombo ? 'border-ivory/20 bg-forest-deep' : 'border-line bg-white'
                )}
              >
                <div className="flex flex-wrap items-baseline gap-8">
                  <div>
                    <p className={cn('text-[11px] uppercase tracking-[0.08em]', isCombo ? 'text-ivory/70' : 'text-muted')}>
                      One-time setup
                    </p>
                    <p className="mt-0.5 font-display text-2xl font-bold tabular-nums">
                      {formatInr(pricing.setupFeeInr)}
                    </p>
                  </div>
                  <div className={cn('h-9 w-[1px]', isCombo ? 'bg-ivory/15' : 'bg-line')} aria-hidden="true" />
                  <div>
                    <p className={cn('text-[11px] uppercase tracking-[0.08em]', isCombo ? 'text-ivory/70' : 'text-muted')}>
                      Monthly subscription
                    </p>
                    <p className="mt-0.5 font-display text-2xl font-bold tabular-nums">
                      {formatInr(pricing.monthlyFeeInr)}
                      <span className={cn('text-xs font-normal', isCombo ? 'text-ivory/70' : 'text-muted')}>
                        /month
                      </span>
                    </p>
                  </div>
                </div>

                {savings && (
                  <p className="mt-3.5 border-t border-ivory/15 pt-3 text-xs font-medium text-amberbrand-light">
                    Save {formatInr(savings.setupSavingsInr)} on setup and{' '}
                    {formatInr(savings.monthlySavingsInr)}/month compared with buying Digital Menu (
                    {formatInr(savings.menu.setupFeeInr)} + {formatInr(savings.menu.monthlyFeeInr)}/mo)
                    and Loyalty Card ({formatInr(savings.loyalty.setupFeeInr)} +{' '}
                    {formatInr(savings.loyalty.monthlyFeeInr)}/mo) separately.
                  </p>
                )}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <PackageCtaButton
                  packageId={product.slug}
                  variant={isCombo ? 'amber' : 'primary'}
                  size="lg"
                >
                  {pricing.ctaLabel}
                </PackageCtaButton>
                <Link
                  href="/pricing"
                  className={cn(
                    'inline-flex h-12 items-center px-3 text-sm font-medium underline underline-offset-4',
                    isCombo ? 'text-ivory/85 hover:text-ivory' : 'text-forest hover:text-forest-hover'
                  )}
                >
                  Compare packages
                </Link>
              </div>
            </div>

            <div className={isCombo ? 'lg:col-span-7' : 'lg:col-span-6'}>
              <ProductHeroVisual slug={product.slug} />
            </div>
          </div>
        </Container>
      </section>

      {/* Problem Solved + Ideal For */}
      <section className="border-b border-line bg-white py-16 lg:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-forest">
                {product.problemTitle}
              </p>
              <h2 className="mt-3 font-display text-display-md font-semibold text-charcoal">
                Designed to remove practical friction.
              </h2>
              <p className="mt-4 text-[1rem] leading-[1.72] text-muted">
                {product.problemSolved}
              </p>
            </div>
            <div className="border border-line bg-ivory p-6 lg:col-span-5 lg:p-8">
              <h3 className="font-display text-sm font-semibold uppercase tracking-[0.12em] text-forest">
                Ideal For
              </h3>
              <ul className="mt-4 space-y-2.5">
                {product.idealFor.map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-sm text-charcoal">
                    <Check className="h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* Combo Verification Flow & Technical Accuracy */}
      {isCombo && (
        <section className="border-b border-line bg-ivory-subtle py-16 lg:py-24">
          <Container>
            <SectionHeading
              eyebrow="Verification Architecture"
              title="Connected Under One QR. Credited Only on Verified Purchases."
              description="Customers scan once and never need a second loyalty QR code. At the same time, a QR scan is never treated as proof of a purchase."
              size="md"
            />

            <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {COMBO_VERIFICATION_FLOW.map((node, idx) => (
                <div
                  key={node.step}
                  className="flex flex-col justify-between border border-line bg-white p-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-amberbrand-dark tabular-nums">
                      {node.step}
                    </span>
                    {idx < COMBO_VERIFICATION_FLOW.length - 1 && (
                      <ArrowRight className="hidden h-3.5 w-3.5 text-muted-subtle lg:block" aria-hidden="true" />
                    )}
                  </div>
                  <p className="mt-3 font-display text-sm font-semibold uppercase tracking-[0.04em] text-forest">
                    {node.label}
                  </p>
                  <p className="mt-1 text-xs text-muted">{node.detail}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {VERIFICATION_MECHANISMS.map((mech) => (
                <div key={mech.title} className="border border-line bg-white p-6">
                  <ShieldCheck className="h-5 w-5 text-forest" aria-hidden="true" />
                  <h3 className="mt-3 font-display text-base font-semibold text-charcoal">
                    {mech.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{mech.description}</p>
                </div>
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* Customer Journey */}
      <section className="border-b border-line bg-ivory py-16 lg:py-24">
        <Container>
          <SectionHeading
            eyebrow="Customer Journey"
            title={`How ${product.name} Works Step by Step.`}
            size="md"
          />
          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {product.journey.map((step) => (
              <li key={step.step} className="border border-line bg-white p-5">
                <span className="font-display text-xs font-bold tracking-[0.12em] text-amberbrand-dark tabular-nums">
                  STEP {step.step}
                </span>
                <h3 className="mt-2.5 font-display text-base font-semibold text-charcoal">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{step.description}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Complete Feature List + Scope Notes */}
      <section className="border-b border-line bg-white py-16 lg:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SectionHeading
                eyebrow="Complete Feature Set"
                title={`Everything Included in ${product.name}.`}
                size="md"
              />
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {product.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2.5 border border-line bg-ivory px-4 py-3 text-sm text-charcoal"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5">
              <div className="border border-forest/20 bg-forest-tint p-6 lg:p-7">
                <div className="flex items-center gap-2 text-forest">
                  <Info className="h-4 w-4" aria-hidden="true" />
                  <h3 className="font-display text-sm font-semibold uppercase tracking-[0.1em]">
                    {product.importantNotes.title}
                  </h3>
                </div>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-charcoal/90">
                  {product.importantNotes.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-forest" aria-hidden="true" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Related FAQs */}
      <section className="border-b border-line bg-ivory py-16 lg:py-24">
        <Container narrow>
          <SectionHeading
            eyebrow="Common Questions"
            title={`Questions About ${product.name}.`}
            size="md"
          />
          <div className="mt-8">
            <FaqAccordion items={relatedFaqs} />
          </div>
        </Container>
      </section>

      {/* Other Solutions */}
      <section className="border-b border-line bg-white py-16 lg:py-20">
        <Container>
          <h2 className="font-display text-display-sm font-semibold text-charcoal">
            Explore Other Solutions
          </h2>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {otherProducts.map((other) => {
              const otherPricing = getPackagePricing(other.slug);
              return (
                <Link
                  key={other.slug}
                  href={`/solutions/${other.slug}`}
                  className="group flex flex-col justify-between border border-line bg-ivory p-6 transition-colors hover:border-forest hover:bg-white"
                >
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-forest">
                      {other.label}
                    </p>
                    <h3 className="mt-2 font-display text-lg font-semibold text-charcoal group-hover:text-forest">
                      {other.name}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">
                      {other.headline}
                    </p>
                  </div>
                  <div className="mt-5 flex items-center justify-between border-t border-line pt-3.5 text-xs font-medium text-charcoal tabular-nums">
                    <span>
                      {formatInr(otherPricing.setupFeeInr)} setup +{' '}
                      {formatInr(otherPricing.monthlyFeeInr)}/mo
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 text-forest transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </div>
                </Link>
              );
            })}
          </div>
        </Container>
      </section>

      <FinalCtaSection
        title={`Interested in ${product.name}?`}
        description="Send a quick enquiry and we will share onboarding details and confirm everything required for your restaurant."
        primaryLabel={pricing.ctaLabel}
        packageId={product.slug}
      />
    </>
  );
}
