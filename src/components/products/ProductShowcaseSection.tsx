'use client';

import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { getPackagePricing } from '@/config/pricing';
import { getProductBySlug } from '@/config/products';
import { formatInr } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { LaptopFrame, PhoneFrame } from '@/components/ui/DeviceFrames';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { useEnquiry } from '@/components/forms/EnquiryContext';
import { DigitalMenuPreview } from '@/components/demos/DigitalMenuPreview';
import { LoyaltyCardPreview } from '@/components/demos/LoyaltyCardPreview';
import { WebsitePreview } from '@/components/demos/WebsitePreview';
import { ComboHighlightBlock } from './ComboHighlightBlock';

export function ProductShowcaseSection() {
  const { openEnquiry } = useEnquiry();

  const menuProduct = getProductBySlug('digital-menu')!;
  const menuPricing = getPackagePricing('digital-menu');

  const loyaltyProduct = getProductBySlug('loyalty-card')!;
  const loyaltyPricing = getPackagePricing('loyalty-card');

  const websiteProduct = getProductBySlug('business-website')!;
  const websitePricing = getPackagePricing('business-website');

  return (
    <div id="solutions">
      {/* Solutions Intro */}
      <section className="bg-ivory pb-12 pt-20 lg:pb-16 lg:pt-28" aria-labelledby="solutions-heading">
        <Container>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              headingId="solutions-heading"
              eyebrow="Our Solutions"
              title="Four Focused Products. Built to Work Alone or Together."
              description="Choose the single digital solution your restaurant needs today, or connect your menu and loyalty programme under one QR code."
            />
            <Link
              href="/solutions"
              className="inline-flex items-center gap-1.5 self-start text-sm font-medium text-forest underline underline-offset-4 transition-colors hover:text-forest-hover lg:self-end"
            >
              Compare all four products
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Quick jump strip */}
          <div className="mt-10 grid grid-cols-2 gap-px border border-line bg-line lg:grid-cols-4">
            {[
              { code: '01', name: 'Digital Menu', href: '#product-menu' },
              { code: '02', name: 'Digital Loyalty Card', href: '#product-loyalty' },
              { code: '03', name: 'Menu + Loyalty Combo', href: '#product-combo', flagship: true },
              { code: '04', name: 'Full Business Website', href: '#product-website' },
            ].map((item) => (
              <a
                key={item.code}
                href={item.href}
                className={
                  item.flagship
                    ? 'flex items-center justify-between gap-2 bg-forest px-4 py-3.5 text-ivory transition-colors hover:bg-forest-hover'
                    : 'flex items-center justify-between gap-2 bg-white px-4 py-3.5 text-charcoal transition-colors hover:bg-ivory-subtle'
                }
              >
                <span className="min-w-0 truncate text-xs font-semibold sm:text-sm">
                  <span className={item.flagship ? 'mr-2 text-amberbrand-light' : 'mr-2 text-muted'}>
                    {item.code}
                  </span>
                  {item.name}
                </span>
                {item.flagship && (
                  <span className="hidden shrink-0 bg-amberbrand px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-[0.08em] text-charcoal sm:inline-block">
                    Flagship
                  </span>
                )}
              </a>
            ))}
          </div>
        </Container>
      </section>

      {/* PRODUCT 01 — DIGITAL MENU */}
      <section
        id="product-menu"
        className="border-t border-line bg-ivory py-16 lg:py-24"
        aria-labelledby="product-menu-heading"
      >
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-forest">
                {menuProduct.label} — {menuProduct.name}
              </p>
              <h3
                id="product-menu-heading"
                className="mt-3 font-display text-display-md font-semibold text-charcoal"
              >
                {menuProduct.headline}
              </h3>
              <p className="mt-4 text-[1rem] leading-[1.68] text-muted">
                {menuProduct.shortDescription}
              </p>

              <p className="mt-4 border-l-2 border-forest pl-4 text-sm font-medium leading-relaxed text-charcoal">
                {menuProduct.keyBenefit}
              </p>

              <div className="mt-6">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">
                  Key Capabilities
                </p>
                <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                  {menuProduct.features.slice(0, 10).map((feat) => (
                    <li key={feat} className="flex items-start gap-2 text-sm text-charcoal">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-2.5 text-xs text-muted">
                  Plus logo &amp; branding, optional multilingual menu, menu editing dashboard and QR
                  engagement analytics.
                </p>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-6 border-y border-line py-4">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.08em] text-muted">One-time setup</p>
                  <p className="font-display text-xl font-bold tabular-nums text-charcoal">
                    {formatInr(menuPricing.setupFeeInr)}
                  </p>
                </div>
                <div className="h-8 w-[1px] bg-line-strong" aria-hidden="true" />
                <div>
                  <p className="text-[11px] uppercase tracking-[0.08em] text-muted">Monthly</p>
                  <p className="font-display text-xl font-bold tabular-nums text-charcoal">
                    {formatInr(menuPricing.monthlyFeeInr)}
                    <span className="text-xs font-normal text-muted">/month</span>
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Button size="lg" onClick={() => openEnquiry('digital-menu')}>
                  {menuPricing.ctaLabel}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Link
                  href="/solutions/digital-menu"
                  className="inline-flex h-12 items-center px-3 text-sm font-medium text-forest underline underline-offset-4 hover:text-forest-hover"
                >
                  View full details
                </Link>
              </div>

              <p className="mt-3 text-xs text-muted">{menuPricing.clarificationNote}</p>
            </Reveal>

            <Reveal delay={0.1} className="flex flex-col items-center lg:col-span-6">
              <div className="flex w-full justify-center border border-line bg-ivory-subtle px-5 py-8 sm:py-10">
                <PhoneFrame
                  urlLabel="kaverikitchen.example/menu"
                  className="w-full max-w-[318px]"
                  screenClassName="h-[545px]"
                >
                  <DigitalMenuPreview initialCategory="biryani" />
                </PhoneFrame>
              </div>
              <p className="mt-2.5 text-center text-xs text-muted">
                Interactive preview — tap categories to explore sample dishes.
              </p>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* PRODUCT 02 — DIGITAL LOYALTY CARD */}
      <section
        id="product-loyalty"
        className="border-t border-line bg-white py-16 lg:py-24"
        aria-labelledby="product-loyalty-heading"
      >
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <Reveal delay={0.08} className="order-2 lg:order-1 lg:col-span-6">
              <div className="border border-line bg-ivory p-5 sm:p-8">
                <div className="mx-auto max-w-[420px]">
                  <LoyaltyCardPreview initialStamps={4} />
                </div>
              </div>
            </Reveal>

            <Reveal className="order-1 lg:order-2 lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-forest">
                {loyaltyProduct.label} — {loyaltyProduct.name}
              </p>
              <h3
                id="product-loyalty-heading"
                className="mt-3 font-display text-display-md font-semibold text-charcoal"
              >
                {loyaltyProduct.headline}
              </h3>
              <p className="mt-4 text-[1rem] leading-[1.68] text-muted">
                {loyaltyProduct.shortDescription}
              </p>

              <p className="mt-4 border-l-2 border-amberbrand-dark pl-4 text-sm font-medium leading-relaxed text-charcoal">
                Example campaign: <strong>BUY 6 GET 1 FREE</strong> on one selected coffee product—six
                verified purchase stamps plus one free-reward slot.
              </p>

              <div className="mt-6">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">
                  Included Features
                </p>
                <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                  {loyaltyProduct.features.slice(0, 10).map((feat) => (
                    <li key={feat} className="flex items-start gap-2 text-sm text-charcoal">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-6 border-y border-line py-4">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.08em] text-muted">One-time setup</p>
                  <p className="font-display text-xl font-bold tabular-nums text-charcoal">
                    {formatInr(loyaltyPricing.setupFeeInr)}
                  </p>
                </div>
                <div className="h-8 w-[1px] bg-line-strong" aria-hidden="true" />
                <div>
                  <p className="text-[11px] uppercase tracking-[0.08em] text-muted">Monthly</p>
                  <p className="font-display text-xl font-bold tabular-nums text-charcoal">
                    {formatInr(loyaltyPricing.monthlyFeeInr)}
                    <span className="text-xs font-normal text-muted">/month</span>
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Button size="lg" onClick={() => openEnquiry('loyalty-card')}>
                  {loyaltyPricing.ctaLabel}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Link
                  href="/solutions/loyalty-card"
                  className="inline-flex h-12 items-center px-3 text-sm font-medium text-forest underline underline-offset-4 hover:text-forest-hover"
                >
                  View full details
                </Link>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* PRODUCT 03 — FLAGSHIP MENU + LOYALTY COMBO */}
      <ComboHighlightBlock />

      {/* PRODUCT 04 — FULL BUSINESS WEBSITE */}
      <section
        id="product-website"
        className="border-t border-line bg-ivory py-16 lg:py-24"
        aria-labelledby="product-website-heading"
      >
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-forest">
                {websiteProduct.label} — {websiteProduct.name}
              </p>
              <h3
                id="product-website-heading"
                className="mt-3 font-display text-display-md font-semibold text-charcoal"
              >
                {websiteProduct.headline}
              </h3>
              <p className="mt-4 text-[1rem] leading-[1.68] text-muted">
                {websiteProduct.shortDescription}
              </p>

              <p className="mt-4 border-l-2 border-forest pl-4 text-sm font-medium leading-relaxed text-charcoal">
                {websiteProduct.keyBenefit}
              </p>

              <div className="mt-6">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">
                  What&apos;s Built In
                </p>
                <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                  {websiteProduct.features.slice(0, 12).map((feat) => (
                    <li key={feat} className="flex items-start gap-2 text-sm text-charcoal">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-6 border-y border-line py-4">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.08em] text-muted">One-time setup</p>
                  <p className="font-display text-xl font-bold tabular-nums text-charcoal">
                    {formatInr(websitePricing.setupFeeInr)}
                  </p>
                </div>
                <div className="h-8 w-[1px] bg-line-strong" aria-hidden="true" />
                <div>
                  <p className="text-[11px] uppercase tracking-[0.08em] text-muted">Monthly</p>
                  <p className="font-display text-xl font-bold tabular-nums text-charcoal">
                    {formatInr(websitePricing.monthlyFeeInr)}
                    <span className="text-xs font-normal text-muted">/month</span>
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Button size="lg" onClick={() => openEnquiry('business-website')}>
                  {websitePricing.ctaLabel}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Link
                  href="/solutions/business-website"
                  className="inline-flex h-12 items-center px-3 text-sm font-medium text-forest underline underline-offset-4 hover:text-forest-hover"
                >
                  View full details
                </Link>
              </div>

              <p className="mt-3 text-xs leading-relaxed text-muted">
                {websitePricing.clarificationNote}
              </p>
            </Reveal>

            {/* Desktop + Mobile Website Preview */}
            <Reveal delay={0.1} className="lg:col-span-7">
              <div className="relative border border-line bg-ivory-subtle p-4 pb-10 sm:p-7 sm:pb-12">
                <div className="sm:pr-16">
                  <LaptopFrame
                    urlLabel="kaverikitchen.example"
                    screenClassName="h-[340px] sm:h-[385px]"
                  >
                    <WebsitePreview />
                  </LaptopFrame>
                </div>

                {/* Overlapping mobile screen on sm+ */}
                <div className="mt-6 hidden w-[190px] sm:absolute sm:bottom-5 sm:right-5 sm:mt-0 sm:block lg:w-[205px]">
                  <PhoneFrame
                    urlLabel="kaverikitchen.example"
                    screenClassName="h-[295px]"
                  >
                    <WebsitePreview mobileViewport />
                  </PhoneFrame>
                </div>
              </div>
              <p className="mt-2.5 text-center text-xs text-muted">
                Desktop &amp; mobile preview — click Home, Menu, Gallery or Visit to explore.
              </p>
            </Reveal>
          </div>
        </Container>
      </section>
    </div>
  );
}
