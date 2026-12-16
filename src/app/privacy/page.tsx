import Link from 'next/link';
import { BRAND } from '@/config/brand';
import { CONTACT_CONFIG } from '@/config/contact';
import { createPageMetadata } from '@/lib/metadata';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';

export const metadata = createPageMetadata({
  title: 'Privacy Policy',
  description: `How ${BRAND.displayName} collects, uses, and protects information submitted through this website.`,
  path: '/privacy',
});

export default function PrivacyPage() {
  return (
    <section className="bg-ivory py-14 lg:py-20">
      <Container narrow>
        <SectionHeading
          as="h1"
          eyebrow="Legal"
          title="Privacy Policy"
          description={`Effective date: December 2026 · ${BRAND.displayName}`}
        />

        <div className="mt-6 border border-amberbrand/45 bg-amberbrand-soft px-4 py-3 text-xs text-charcoal">
          {BRAND.legalReviewNote}
        </div>

        <article className="mt-8 space-y-8 border border-line bg-white p-6 text-[0.95rem] leading-[1.75] text-charcoal sm:p-10">
          <section>
            <h2 className="font-display text-lg font-semibold text-forest">1. Information we collect</h2>
            <p className="mt-2.5 text-muted">
              We follow a data-minimisation approach. When you submit an enquiry form on this
              website, we collect only the information you voluntarily provide:
            </p>
            <ul className="mt-2.5 list-disc space-y-1 pl-5 text-muted">
              <li>Your full name (owner or contact person).</li>
              <li>Your restaurant or business name.</li>
              <li>Your mobile or telephone number.</li>
              <li>Your city or town.</li>
              <li>Your selected package or service enquiry option.</li>
              <li>Any optional message you choose to include.</li>
            </ul>
            <p className="mt-2.5 text-muted">
              We do not run invasive advertising trackers or request your precise device location
              on this website.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-forest">2. How we use your information</h2>
            <p className="mt-2.5 text-muted">
              Your enquiry details are used strictly to:
            </p>
            <ul className="mt-2.5 list-disc space-y-1 pl-5 text-muted">
              <li>Respond to your request and provide accurate package information.</li>
              <li>Coordinate onboarding if you choose to proceed with a service.</li>
              <li>Maintain an internal reference record for follow-up communication.</li>
              <li>Protect the website from spam and automated abuse (including temporary in-memory rate limiting by request IP address).</li>
            </ul>
            <p className="mt-2.5 text-muted">
              We do not sell, rent, or trade your personal or business contact details to third
              parties.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-forest">3. Consent</h2>
            <p className="mt-2.5 text-muted">
              Enquiry submissions require explicit confirmation via the consent checkbox before being
              transmitted. If you follow a configured WhatsApp link after submitting, your message
              will also be subject to WhatsApp&apos;s own privacy policy.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-forest">4. Storage &amp; security</h2>
            <p className="mt-2.5 text-muted">
              Submitted enquiries are validated and sanitised on the server and stored using the
              configured delivery channel (local restricted file storage and/or a configured webhook
              endpoint). We apply reasonable technical safeguards to protect submitted records from
              unauthorised access.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-forest">5. Interactive product demos</h2>
            <p className="mt-2.5 text-muted">
              The sample digital menu, loyalty card, and restaurant website demonstrations on this
              site run locally inside your browser session with fictional sample data. Interacting
              with them does not record a real purchase, loyalty credit, or personal account.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-forest">6. Retention &amp; your rights</h2>
            <p className="mt-2.5 text-muted">
              We retain enquiry records only as long as reasonably necessary to respond to your
              request, conduct business discussions, or meet applicable legal obligations in India.
              You may request access to, correction of, or deletion of your enquiry details at any
              time.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-forest">7. Contact us about privacy</h2>
            <p className="mt-2.5 text-muted">
              {CONTACT_CONFIG.email ? (
                <>
                  For privacy-related requests, email{' '}
                  <a href={`mailto:${CONTACT_CONFIG.email}`} className="font-medium text-forest underline underline-offset-2">
                    {CONTACT_CONFIG.email}
                  </a>{' '}
                  or reach us via the{' '}
                </>
              ) : (
                <>For privacy-related requests, please reach out through our </>
              )}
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
