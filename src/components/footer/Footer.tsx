import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { BRAND } from '@/config/brand';
import { buildWhatsAppUrl, CONTACT_CONFIG } from '@/config/contact';
import { FOOTER_COLUMNS } from '@/config/navigation';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { Container } from '@/components/ui/Container';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const whatsappUrl = buildWhatsAppUrl('Hello loyallmenu, I would like to learn more about your restaurant solutions.');
  const configuredSocials = CONTACT_CONFIG.socials.filter(
    (s): s is typeof s & { url: string } => Boolean(s.url)
  );

  return (
    <footer
      data-theme="dark"
      className="border-t border-ivory/10 bg-charcoal text-ivory"
    >
      <Container className="py-16 lg:py-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Column 1 — Brand */}
          <div className="sm:col-span-2 lg:col-span-4 lg:pr-8">
            <Link href="/" className="inline-block" aria-label={`${BRAND.name} home`}>
              <BrandLogo tone="light" />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-[1.7] text-ivory/75">
              {BRAND.footerDescription}
            </p>
            <p className="mt-5 text-xs tracking-[0.02em] text-ivory/60">
              Serving {BRAND.market.regionSummary}
            </p>

            {/* Configured social & WhatsApp links */}
            {(configuredSocials.length > 0 || whatsappUrl) ? (
              <div className="mt-6 flex flex-wrap items-center gap-3">
                {whatsappUrl && (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 border border-ivory/20 px-3 py-1.5 text-xs font-medium text-ivory transition-colors hover:border-amberbrand hover:text-amberbrand-light"
                  >
                    WhatsApp
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                )}
                {configuredSocials.map((social) => (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 border border-ivory/20 px-3 py-1.5 text-xs font-medium text-ivory transition-colors hover:border-amberbrand hover:text-amberbrand-light"
                  >
                    {social.label}
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                ))}
              </div>
            ) : (
              <p className="mt-5 text-xs text-ivory/55">
                Social &amp; WhatsApp links can be published via environment settings.{' '}
                <Link href="/contact" className="text-amberbrand-light underline underline-offset-2 hover:text-ivory">
                  Send an enquiry
                </Link>
              </p>
            )}
          </div>

          {/* Column 2 — Solutions */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-amberbrand-light">
              Solutions
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {FOOTER_COLUMNS.solutions.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-ivory/80 transition-colors hover:text-ivory"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Company */}
          <div className="lg:col-span-2">
            <h2 className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-amberbrand-light">
              Company
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {FOOTER_COLUMNS.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-ivory/80 transition-colors hover:text-ivory"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 — Legal */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-amberbrand-light">
              Legal
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {FOOTER_COLUMNS.legal.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-ivory/80 transition-colors hover:text-ivory"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            {(CONTACT_CONFIG.email || CONTACT_CONFIG.phone) && (
              <div className="mt-6 space-y-1.5 border-t border-ivory/10 pt-4 text-xs text-ivory/75">
                {CONTACT_CONFIG.email && (
                  <p>
                    <a href={`mailto:${CONTACT_CONFIG.email}`} className="hover:text-ivory">
                      {CONTACT_CONFIG.email}
                    </a>
                  </p>
                )}
                {CONTACT_CONFIG.phone && (
                  <p>
                    <a
                      href={`tel:${CONTACT_CONFIG.phone.replace(/\s+/g, '')}`}
                      className="hover:text-ivory"
                    >
                      {CONTACT_CONFIG.phone}
                    </a>
                  </p>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-ivory/10 pt-7 text-xs text-ivory/60 sm:flex-row sm:items-center sm:justify-between">
          <p>Copyright © {currentYear} {BRAND.displayName}. All rights reserved.</p>
          <p>All product preview outlets &amp; prices shown inside demos are fictional samples.</p>
        </div>
      </Container>
    </footer>
  );
}
