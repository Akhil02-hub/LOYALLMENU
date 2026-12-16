import Link from 'next/link';
import { getFaqsByCategory } from '@/config/faq';
import { getComboSavings } from '@/config/pricing';
import { createPageMetadata } from '@/lib/metadata';
import { formatInr } from '@/lib/utils';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { PricingGrid } from '@/components/pricing/PricingGrid';
import { ComparisonTable } from '@/components/pricing/ComparisonTable';
import { FaqAccordion } from '@/components/faq/FaqAccordion';
import { PackageCtaButton } from '@/components/forms/PackageCtaButton';

export const metadata = createPageMetadata({
  title: 'Pricing — Simple, Transparent INR Packages',
  description:
    'Clear one-time setup fees and recurring monthly subscriptions in INR for Digital Menu, Digital Loyalty Card, Menu + Loyalty Combo, and Full Business Website.',
  path: '/pricing',
});

export default function PricingPage() {
  const savings = getComboSavings();
  const pricingFaqs = getFaqsByCategory(['pricing', 'combo']);

  return (
    <>
      <section className="border-b border-line bg-ivory pb-16 pt-14 lg:pb-24 lg:pt-20">
        <Container>
          <SectionHeading
            as="h1"
            eyebrow="Pricing & Packages"
            title="Choose What Your Business Needs."
            description="Simple packages. Clear pricing. Digital solutions designed for your business. Every plan displays its one-time setup fee separately from its recurring monthly subscription in INR."
          />

          <div className="mt-12 lg:mt-16">
            <PricingGrid />
          </div>

          {/* Transparent Combo Savings Breakdown */}
          <div className="mt-14 border border-forest/25 bg-white p-6 sm:p-8">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-forest">
                  Straightforward Math
                </p>
                <h2 className="mt-2 font-display text-display-sm font-semibold text-charcoal">
                  Menu + Loyalty Combo vs Buying Separately
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">
                  No artificial countdowns or inflated original prices—just the exact difference
                  between our standalone package rates and our combined one-QR package.
                </p>
                <div className="mt-5">
                  <PackageCtaButton packageId="menu-loyalty-combo" size="md">
                    {savings.combo.ctaLabel}
                  </PackageCtaButton>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="overflow-x-auto border border-line">
                  <table className="w-full min-w-[320px] border-collapse text-left text-sm">
                    <thead>
                      <tr className="border-b border-line bg-ivory-subtle text-xs uppercase tracking-[0.08em] text-muted">
                        <th className="px-4 py-3 font-semibold">Option</th>
                        <th className="px-4 py-3 text-right font-semibold">One-Time Setup</th>
                        <th className="px-4 py-3 text-right font-semibold">Monthly</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-line tabular-nums">
                      <tr>
                        <td className="px-4 py-3 text-charcoal">{savings.menu.name}</td>
                        <td className="px-4 py-3 text-right text-charcoal">
                          {formatInr(savings.menu.setupFeeInr)}
                        </td>
                        <td className="px-4 py-3 text-right text-charcoal">
                          {formatInr(savings.menu.monthlyFeeInr)}/mo
                        </td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 text-charcoal">{savings.loyalty.name}</td>
                        <td className="px-4 py-3 text-right text-charcoal">
                          {formatInr(savings.loyalty.setupFeeInr)}
                        </td>
                        <td className="px-4 py-3 text-right text-charcoal">
                          {formatInr(savings.loyalty.monthlyFeeInr)}/mo
                        </td>
                      </tr>
                      <tr className="bg-ivory">
                        <td className="px-4 py-3 font-medium text-muted">Both bought separately</td>
                        <td className="px-4 py-3 text-right font-medium text-muted">
                          {formatInr(savings.separateSetupInr)}
                        </td>
                        <td className="px-4 py-3 text-right font-medium text-muted">
                          {formatInr(savings.separateMonthlyInr)}/mo
                        </td>
                      </tr>
                      <tr className="bg-forest text-ivory">
                        <td className="px-4 py-3 font-semibold">Menu + Loyalty Combo</td>
                        <td className="px-4 py-3 text-right font-semibold">
                          {formatInr(savings.combo.setupFeeInr)}
                        </td>
                        <td className="px-4 py-3 text-right font-semibold">
                          {formatInr(savings.combo.monthlyFeeInr)}/mo
                        </td>
                      </tr>
                      <tr className="bg-amberbrand-soft">
                        <td className="px-4 py-3 font-semibold text-charcoal">Your savings</td>
                        <td className="px-4 py-3 text-right font-bold text-amberbrand-dark">
                          {formatInr(savings.setupSavingsInr)}
                        </td>
                        <td className="px-4 py-3 text-right font-bold text-amberbrand-dark">
                          {formatInr(savings.monthlySavingsInr)}/mo
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>

          {/* Billing clarity strip */}
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <div className="border border-line bg-white p-5">
              <p className="font-display text-sm font-semibold text-charcoal">
                One-time setup fee
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">
                Covers configuring your selected solution, applying your restaurant branding, and
                setting up initial details before launch review.
              </p>
            </div>
            <div className="border border-line bg-white p-5">
              <p className="font-display text-sm font-semibold text-charcoal">
                Recurring monthly fee
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">
                The ongoing monthly subscription for keeping your selected service active. No online
                card is charged when submitting an enquiry here.
              </p>
            </div>
            <div className="border border-line bg-white p-5">
              <p className="font-display text-sm font-semibold text-charcoal">
                Upgrades &amp; cancellations
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">
                Contact us anytime to discuss upgrading later. Read our{' '}
                <Link href="/cancellation" className="font-medium text-forest underline underline-offset-2">
                  Subscription &amp; Cancellation Policy
                </Link>{' '}
                for full details.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Full Comparison Matrix */}
      <section className="border-b border-line bg-white py-16 lg:py-24">
        <Container>
          <SectionHeading
            eyebrow="Side-by-Side"
            title="Package Comparison"
            description="Only capabilities genuinely included in each package are marked Included."
            size="md"
          />
          <div className="mt-10">
            <ComparisonTable />
          </div>
        </Container>
      </section>

      {/* Pricing FAQs */}
      <section className="bg-ivory py-16 lg:py-24">
        <Container narrow>
          <SectionHeading
            eyebrow="Billing & Plan FAQs"
            title="Questions About Pricing."
            size="md"
          />
          <div className="mt-8">
            <FaqAccordion items={pricingFaqs} />
          </div>
        </Container>
      </section>
    </>
  );
}
