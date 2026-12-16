import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { getComboSavings, getPackagePricing } from '@/config/pricing';
import { PRODUCTS } from '@/config/products';
import { createPageMetadata } from '@/lib/metadata';
import { cn, formatInr } from '@/lib/utils';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ButtonLink } from '@/components/ui/Button';
import { PackageCtaButton } from '@/components/forms/PackageCtaButton';
import { FinalCtaSection } from '@/components/sections/FinalCtaSection';

export const metadata = createPageMetadata({
  title: 'Solutions — Four Restaurant Technology Products',
  description:
    'Explore Digital Menu, Digital Loyalty Card, the flagship One-QR Menu + Loyalty Combo, and Full Business Website packages by loyallmenu.',
  path: '/solutions',
});

export default function SolutionsPage() {
  const savings = getComboSavings();

  return (
    <>
      <section className="border-b border-line bg-ivory pb-16 pt-14 lg:pb-20 lg:pt-20">
        <Container>
          <SectionHeading
            as="h1"
            eyebrow="Solutions"
            title="Digital Products Designed for Everyday Restaurant Operations."
            description="Start with one focused product or combine your menu and loyalty experience under a single QR code. Every package is browser-based for guests and backed by clear INR pricing."
          />

          <div className="mt-14 space-y-6">
            {PRODUCTS.map((product) => {
              const pricing = getPackagePricing(product.slug);
              const isFlagship = pricing.isFlagship;

              return (
                <article
                  key={product.slug}
                  className={cn(
                    'grid gap-8 border p-6 sm:p-8 lg:grid-cols-12 lg:p-10',
                    isFlagship
                      ? 'border-forest bg-forest text-ivory'
                      : 'border-line bg-white text-charcoal'
                  )}
                >
                  <div className="lg:col-span-7">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span
                        className={cn(
                          'text-xs font-semibold uppercase tracking-[0.14em]',
                          isFlagship ? 'text-amberbrand-light' : 'text-forest'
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

                    <h2
                      className={cn(
                        'mt-3 font-display text-display-md font-semibold',
                        isFlagship ? 'text-ivory' : 'text-charcoal'
                      )}
                    >
                      {product.headline}
                    </h2>

                    <p
                      className={cn(
                        'mt-3 max-w-2xl text-[0.98rem] leading-[1.68]',
                        isFlagship ? 'text-ivory/85' : 'text-muted'
                      )}
                    >
                      {product.shortDescription}
                    </p>

                    <p
                      className={cn(
                        'mt-4 border-l-2 pl-4 text-sm font-medium leading-relaxed',
                        isFlagship
                          ? 'border-amberbrand text-ivory'
                          : 'border-forest text-charcoal'
                      )}
                    >
                      {product.keyBenefit}
                    </p>

                    <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                      {product.features.slice(0, 6).map((feat) => (
                        <li
                          key={feat}
                          className={cn(
                            'flex items-start gap-2 text-sm',
                            isFlagship ? 'text-ivory/90' : 'text-charcoal'
                          )}
                        >
                          <Check
                            className={cn(
                              'mt-0.5 h-4 w-4 shrink-0',
                              isFlagship ? 'text-amberbrand-light' : 'text-forest'
                            )}
                            aria-hidden="true"
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div
                    className={cn(
                      'flex flex-col justify-between border-t pt-6 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0',
                      isFlagship ? 'border-ivory/15' : 'border-line'
                    )}
                  >
                    <div>
                      <p
                        className={cn(
                          'text-xs font-semibold uppercase tracking-[0.12em]',
                          isFlagship ? 'text-ivory/70' : 'text-muted'
                        )}
                      >
                        Package Pricing
                      </p>
                      <div className="mt-4 grid grid-cols-2 gap-4">
                        <div
                          className={cn(
                            'border p-4',
                            isFlagship ? 'border-ivory/15 bg-forest-deep' : 'border-line bg-ivory'
                          )}
                        >
                          <p className={cn('text-[11px] uppercase tracking-[0.06em]', isFlagship ? 'text-ivory/70' : 'text-muted')}>
                            One-time setup
                          </p>
                          <p className="mt-1 font-display text-2xl font-bold tabular-nums">
                            {formatInr(pricing.setupFeeInr)}
                          </p>
                        </div>
                        <div
                          className={cn(
                            'border p-4',
                            isFlagship ? 'border-ivory/15 bg-forest-deep' : 'border-line bg-ivory'
                          )}
                        >
                          <p className={cn('text-[11px] uppercase tracking-[0.06em]', isFlagship ? 'text-ivory/70' : 'text-muted')}>
                            Monthly
                          </p>
                          <p className="mt-1 font-display text-2xl font-bold tabular-nums">
                            {formatInr(pricing.monthlyFeeInr)}
                            <span className={cn('text-xs font-normal', isFlagship ? 'text-ivory/70' : 'text-muted')}>
                              /mo
                            </span>
                          </p>
                        </div>
                      </div>

                      {isFlagship && (
                        <p className="mt-3 text-xs font-medium text-amberbrand-light">
                          Saves {formatInr(savings.setupSavingsInr)} on setup and{' '}
                          {formatInr(savings.monthlySavingsInr)}/month compared with buying Digital
                          Menu and Loyalty Card separately.
                        </p>
                      )}

                      <div className="mt-5">
                        <p className={cn('text-[11px] font-semibold uppercase tracking-[0.08em]', isFlagship ? 'text-ivory/70' : 'text-muted')}>
                          Well suited for
                        </p>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {product.idealFor.map((audience) => (
                            <span
                              key={audience}
                              className={cn(
                                'px-2.5 py-1 text-xs',
                                isFlagship
                                  ? 'border border-ivory/15 bg-forest-deep text-ivory/85'
                                  : 'border border-line bg-ivory text-charcoal'
                              )}
                            >
                              {audience}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="mt-7 flex flex-col gap-2.5 sm:flex-row">
                      <PackageCtaButton
                        packageId={product.slug}
                        variant={isFlagship ? 'amber' : 'primary'}
                        size="lg"
                        className="flex-1"
                      >
                        {pricing.ctaLabel}
                      </PackageCtaButton>
                      <ButtonLink
                        href={`/solutions/${product.slug}`}
                        variant={isFlagship ? 'lightOutline' : 'secondary'}
                        size="lg"
                      >
                        Full Details
                      </ButtonLink>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-4 border border-line bg-white p-6 sm:flex-row sm:items-center">
            <div>
              <p className="font-display text-base font-semibold text-charcoal">
                Want to compare features side by side?
              </p>
              <p className="mt-0.5 text-sm text-muted">
                See our complete package matrix and billing overview on the Pricing page.
              </p>
            </div>
            <Link
              href="/pricing"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-forest underline underline-offset-4 hover:text-forest-hover"
            >
              View comparison table
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Container>
      </section>

      <FinalCtaSection />
    </>
  );
}
