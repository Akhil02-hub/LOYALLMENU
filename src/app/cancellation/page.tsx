import Link from 'next/link';
import { BRAND } from '@/config/brand';
import { createPageMetadata } from '@/lib/metadata';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';

export const metadata = createPageMetadata({
  title: 'Subscription and Cancellation Policy',
  description: `Details on setup fees, monthly recurring subscriptions, upgrades, and cancellations for ${BRAND.displayName} services.`,
  path: '/cancellation',
});

export default function CancellationPage() {
  return (
    <section className="bg-ivory py-14 lg:py-20">
      <Container narrow>
        <SectionHeading
          as="h1"
          eyebrow="Legal"
          title="Subscription and Cancellation Policy"
          description={`Effective date: December 2026 · ${BRAND.displayName}`}
        />

        <div className="mt-6 border border-amberbrand/45 bg-amberbrand-soft px-4 py-3 text-xs text-charcoal">
          {BRAND.legalReviewNote}
        </div>

        <article className="mt-8 space-y-8 border border-line bg-white p-6 text-[0.95rem] leading-[1.75] text-charcoal sm:p-10">
          <section>
            <h2 className="font-display text-lg font-semibold text-forest">1. Two-part pricing structure</h2>
            <p className="mt-2.5 text-muted">
              Every {BRAND.displayName} package consists of two clearly separated charges in INR:
            </p>
            <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-muted">
              <li>
                <strong>One-time setup fee:</strong> Charged once to configure the selected digital
                solution, apply your branding, and prepare your solution for launch review.
              </li>
              <li>
                <strong>Recurring monthly subscription fee:</strong> Charged monthly to keep the
                active service operating and maintained in accordance with your chosen package.
              </li>
            </ul>
            <p className="mt-2.5 text-muted">
              Current package rates are always published on the{' '}
              <Link href="/pricing" className="font-medium text-forest underline underline-offset-2">
                Pricing page
              </Link>
              .
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-forest">2. Setup fee &amp; launch approval</h2>
            <p className="mt-2.5 text-muted">
              After you submit your business details, {BRAND.displayName} configures your solution
              and shares it for your review prior to launch. Because setup work is performed
              specifically for your business, refund eligibility on setup fees once configuration has
              commenced is defined in your confirmed onboarding agreement.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-forest">3. Upgrades &amp; package changes</h2>
            <p className="mt-2.5 text-muted">
              If you start with a standalone package (such as Digital Menu) and wish to upgrade to
              the Menu + Loyalty Combo or add a Full Business Website later, please contact us. We
              will confirm any applicable setup difference and the updated monthly subscription rate
              in writing before making changes.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-forest">4. Cancelling a monthly subscription</h2>
            <p className="mt-2.5 text-muted">
              You may request cancellation of your recurring monthly subscription by contacting our
              team ahead of your next renewal date. Specific notice periods, renewal dates, and
              data-handling timelines upon cancellation will be stated clearly in your service
              agreement at onboarding.
            </p>
            <p className="mt-2.5 text-muted">
              Upon expiry of the final paid billing period following cancellation, active hosted QR
              menus, loyalty cards, or website services under that subscription will be paused or
              deactivated.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-forest">5. Non-payment &amp; suspension</h2>
            <p className="mt-2.5 text-muted">
              If a recurring subscription renewal remains overdue beyond any agreed grace period,
              {BRAND.displayName} may temporarily suspend the associated service after notifying the
              registered business contact.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-forest">6. Questions or requests</h2>
            <p className="mt-2.5 text-muted">
              To request an upgrade, pause, or cancellation, please contact us via the{' '}
              <Link href="/contact" className="font-medium text-forest underline underline-offset-2">
                Contact page
              </Link>
              .
            </p>
          </section>
        </article>
      </Container>
    </section>
  );
}
