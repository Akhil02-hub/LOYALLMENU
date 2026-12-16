import Link from 'next/link';
import { BRAND } from '@/config/brand';
import { createPageMetadata } from '@/lib/metadata';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';

export const metadata = createPageMetadata({
  title: 'Terms and Conditions',
  description: `General terms governing use of the ${BRAND.displayName} website and service enquiries.`,
  path: '/terms',
});

export default function TermsPage() {
  return (
    <section className="bg-ivory py-14 lg:py-20">
      <Container narrow>
        <SectionHeading
          as="h1"
          eyebrow="Legal"
          title="Terms and Conditions"
          description={`Effective date: December 2026 · ${BRAND.displayName}`}
        />

        <div className="mt-6 border border-amberbrand/45 bg-amberbrand-soft px-4 py-3 text-xs text-charcoal">
          {BRAND.legalReviewNote}
        </div>

        <article className="mt-8 space-y-8 border border-line bg-white p-6 text-[0.95rem] leading-[1.75] text-charcoal sm:p-10">
          <section>
            <h2 className="font-display text-lg font-semibold text-forest">1. Overview</h2>
            <p className="mt-2.5 text-muted">
              This website provides information about digital solutions offered by {BRAND.displayName},
              including Digital Menu, Digital Loyalty Card, Menu + Loyalty Combo, and Full Business
              Website packages. By accessing this website, you agree to these terms.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-forest">2. Enquiries are not binding orders</h2>
            <p className="mt-2.5 text-muted">
              Submitting an enquiry through this website expresses interest in a package and does
              not process a payment or create a binding service contract. Actual service delivery,
              timelines, and deliverables are confirmed directly with the business owner before work
              begins.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-forest">3. Service scope &amp; exclusions</h2>
            <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-muted">
              <li>
                <strong>Digital Menu:</strong> Browser-based menu presentation and management.
                Online ordering and online payments are not included unless explicitly agreed and
                implemented separately.
              </li>
              <li>
                <strong>Digital Loyalty Card &amp; Combo:</strong> Rewards and stamps are tied
                exclusively to verified qualifying purchases through the agreed verification method
                (integrated ordering/payment, supported POS, or authorised staff confirmation). A QR
                scan alone is never treated as proof of purchase.
              </li>
              <li>
                <strong>Full Business Website:</strong> Does not automatically include the
                standalone Digital QR Menu dashboard or Digital Loyalty Card system. Domain
                registration, third-party hosting extras, unlimited redesigns, or unlimited content
                revisions are not included unless explicitly stated in your written service
                agreement.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-forest">4. Pricing &amp; currency</h2>
            <p className="mt-2.5 text-muted">
              All displayed prices are in Indian Rupees (INR). One-time setup fees and recurring
              monthly subscription fees are listed separately on our{' '}
              <Link href="/pricing" className="font-medium text-forest underline underline-offset-2">
                Pricing page
              </Link>
              . Any applicable taxes or custom add-ons outside the standard package will be
              communicated clearly before confirmation.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-forest">5. Client content responsibility</h2>
            <p className="mt-2.5 text-muted">
              Restaurants engaging {BRAND.displayName} are responsible for the accuracy and lawful
              ownership of the logos, food photographs, menu descriptions, pricing, vegetarian or
              non-vegetarian designations, and business details they supply.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-forest">6. Sample demonstrations</h2>
            <p className="mt-2.5 text-muted">
              Interactive previews displayed on this website use clearly labelled fictional sample
              businesses, dishes, and prices for illustration only and do not represent real clients
              or live transactions.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-forest">7. Subscriptions &amp; cancellations</h2>
            <p className="mt-2.5 text-muted">
              Please review our{' '}
              <Link href="/cancellation" className="font-medium text-forest underline underline-offset-2">
                Subscription and Cancellation Policy
              </Link>{' '}
              for details on recurring billing, upgrades, and cancellation requests.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-forest">8. Governing law</h2>
            <p className="mt-2.5 text-muted">
              These terms are governed by the applicable laws of India.
            </p>
          </section>
        </article>
      </Container>
    </section>
  );
}
