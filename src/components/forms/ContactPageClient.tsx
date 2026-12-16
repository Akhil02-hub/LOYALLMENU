'use client';

import * as React from 'react';
import {
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import {
  buildWhatsAppUrl,
  CONTACT_CONFIG,
  ENQUIRY_TYPES,
} from '@/config/contact';
import { cn } from '@/lib/utils';
import { EnquiryForm } from './EnquiryForm';

interface ContactPageClientProps {
  initialPackage?: string;
}

export function ContactPageClient({ initialPackage = 'menu-loyalty-combo' }: ContactPageClientProps) {
  const [selectedPackage, setSelectedPackage] = React.useState(initialPackage);
  const [activeOptionTitle, setActiveOptionTitle] = React.useState<string>(() => {
    const match = ENQUIRY_TYPES.find((o) => o.packageId === initialPackage);
    return match ? match.title : '';
  });
  const formRef = React.useRef<HTMLDivElement | null>(null);

  const whatsappDirectUrl = buildWhatsAppUrl(
    'Hello loyallmenu, I would like to discuss digital solutions for my restaurant.'
  );

  const configuredSocials = CONTACT_CONFIG.socials.filter(
    (s): s is typeof s & { url: string } => Boolean(s.url)
  );

  const handleSelectEnquiryType = (title: string, packageId: string) => {
    setActiveOptionTitle(title);
    setSelectedPackage(packageId);
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="space-y-12">
      {/* Quick business enquiry option selectors */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {ENQUIRY_TYPES.map((option) => {
          const isSelected = activeOptionTitle === option.title;
          return (
            <button
              key={option.title}
              type="button"
              onClick={() => handleSelectEnquiryType(option.title, option.packageId)}
              className={cn(
                'flex flex-col border p-4 text-left transition-colors',
                isSelected
                  ? 'border-forest bg-forest-tint'
                  : 'border-line bg-white hover:border-forest/45'
              )}
            >
              <span className="font-display text-sm font-semibold text-charcoal">
                {option.title}
              </span>
              <span className="mt-1 text-xs leading-relaxed text-muted">
                {option.description}
              </span>
            </button>
          );
        })}
      </div>

      {/* Main grid: Form + Direct Contact Channels */}
      <div className="grid gap-10 lg:grid-cols-12">
        <div
          id="enquiry-form"
          ref={formRef}
          className="border border-line bg-white p-6 sm:p-8 lg:col-span-7 lg:p-10"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-forest">
            Enquiry Form
          </p>
          <h2 className="mt-2 font-display text-display-sm font-semibold text-charcoal">
            Tell Us About Your Business.
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Fill in the details below and choose the package you are interested in.
          </p>

          <div className="mt-7">
            <EnquiryForm initialPackage={selectedPackage} idPrefix="contact-page" />
          </div>
        </div>

        <aside className="space-y-6 lg:col-span-5" aria-label="Direct contact channels">
          {/* WhatsApp CTA card */}
          <div className="border border-forest bg-forest p-6 text-ivory sm:p-7">
            <div className="flex items-center gap-2 text-amberbrand-light">
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <p className="text-xs font-semibold uppercase tracking-[0.14em]">
                WhatsApp Business
              </p>
            </div>
            <h3 className="mt-2.5 font-display text-lg font-semibold text-ivory">
              Prefer a quick WhatsApp message?
            </h3>
            {whatsappDirectUrl ? (
              <>
                <p className="mt-2 text-sm leading-relaxed text-ivory/80">
                  Start a direct conversation with our team about menus, loyalty cards, or a
                  website.
                </p>
                <a
                  href={whatsappDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex h-11 w-full items-center justify-center gap-2 rounded-[3px] bg-amberbrand px-5 text-sm font-semibold text-charcoal transition-colors hover:bg-amberbrand-light"
                >
                  Chat on WhatsApp
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </>
            ) : (
              <p className="mt-2 text-xs leading-relaxed text-ivory/80">
                The direct WhatsApp number has not been configured yet. Set{' '}
                <code className="rounded bg-forest-deep px-1 py-0.5 text-[11px] text-amberbrand-light">
                  NEXT_PUBLIC_WHATSAPP_NUMBER
                </code>{' '}
                in your environment file to enable this button. In the meantime, please submit the
                enquiry form alongside.
              </p>
            )}
          </div>

          {/* Direct channels list (strictly from env config — never fabricated) */}
          <div className="border border-line bg-white p-6 sm:p-7">
            <h3 className="font-display text-base font-semibold text-charcoal">
              Direct Contact Details
            </h3>
            <dl className="mt-5 divide-y divide-line text-sm">
              <div className="flex items-start gap-3 py-3.5 first:pt-0">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
                <div className="min-w-0">
                  <dt className="text-xs font-medium uppercase tracking-[0.08em] text-muted">
                    Email Address
                  </dt>
                  <dd className="mt-0.5 break-all">
                    {CONTACT_CONFIG.email ? (
                      <a
                        href={`mailto:${CONTACT_CONFIG.email}`}
                        className="font-medium text-charcoal hover:text-forest hover:underline underline-offset-2"
                      >
                        {CONTACT_CONFIG.email}
                      </a>
                    ) : (
                      <span className="text-xs text-muted">
                        Pending configuration — use the enquiry form.
                      </span>
                    )}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3 py-3.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
                <div>
                  <dt className="text-xs font-medium uppercase tracking-[0.08em] text-muted">
                    Phone Number
                  </dt>
                  <dd className="mt-0.5">
                    {CONTACT_CONFIG.phone ? (
                      <a
                        href={`tel:${CONTACT_CONFIG.phone.replace(/\s+/g, '')}`}
                        className="font-medium tabular-nums text-charcoal hover:text-forest hover:underline underline-offset-2"
                      >
                        {CONTACT_CONFIG.phone}
                      </a>
                    ) : (
                      <span className="text-xs text-muted">
                        Pending configuration — use the enquiry form.
                      </span>
                    )}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3 py-3.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
                <div>
                  <dt className="text-xs font-medium uppercase tracking-[0.08em] text-muted">
                    Service Region
                  </dt>
                  <dd className="mt-0.5 text-charcoal">{CONTACT_CONFIG.serviceArea}</dd>
                  {CONTACT_CONFIG.officeAddress && (
                    <dd className="mt-1 text-xs text-muted">{CONTACT_CONFIG.officeAddress}</dd>
                  )}
                </div>
              </div>

              {CONTACT_CONFIG.businessHours && (
                <div className="flex items-start gap-3 py-3.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-medium uppercase tracking-[0.08em] text-muted">
                      Hours
                    </dt>
                    <dd className="mt-0.5 text-charcoal">{CONTACT_CONFIG.businessHours}</dd>
                  </div>
                </div>
              )}
            </dl>
          </div>

          {/* Social media */}
          <div className="border border-line bg-white p-6 sm:p-7">
            <h3 className="font-display text-base font-semibold text-charcoal">
              Social Channels
            </h3>
            {configuredSocials.length > 0 ? (
              <div className="mt-4 flex flex-wrap gap-2.5">
                {configuredSocials.map((social) => (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 border border-line-strong bg-ivory px-3.5 py-2 text-xs font-semibold text-charcoal transition-colors hover:border-forest hover:text-forest"
                  >
                    {social.label}
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                ))}
              </div>
            ) : (
              <p className="mt-2 text-xs leading-relaxed text-muted">
                Official social media links will appear here once configured in{' '}
                <code className="rounded bg-ivory px-1 py-0.5 text-[11px] text-charcoal">
                  .env.local
                </code>{' '}
                (Instagram, LinkedIn, X). See <code className="text-charcoal">README.md</code> for
                setup keys.
              </p>
            )}
          </div>

          {/* Privacy reassurance */}
          <div className="border border-line bg-ivory-subtle p-5 text-xs leading-relaxed text-muted">
            <p className="font-semibold text-charcoal">Data minimisation</p>
            <p className="mt-1">
              We ask only for the details needed to respond to your enquiry. Your submission is
              validated on both the client and server, protected against automated spam, and never
              sold to third parties.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
