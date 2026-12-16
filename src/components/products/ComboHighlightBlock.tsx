'use client';

import Link from 'next/link';
import { ArrowRight, Check, QrCode, ShieldCheck } from 'lucide-react';
import { getComboSavings } from '@/config/pricing';
import {
  COMBO_VERIFICATION_FLOW,
  getProductBySlug,
  VERIFICATION_MECHANISMS,
} from '@/config/products';
import { formatInr } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { useEnquiry } from '@/components/forms/EnquiryContext';
import { ComboFlowPreview } from '@/components/demos/ComboFlowPreview';

export function ComboHighlightBlock() {
  const { openEnquiry } = useEnquiry();
  const savings = getComboSavings();
  const product = getProductBySlug('menu-loyalty-combo');
  if (!product) return null;

  return (
    <section
      id="product-combo"
      data-theme="dark"
      className="bg-forest py-20 text-ivory lg:py-28"
      aria-labelledby="combo-heading"
    >
      <Container>
        {/* Top split: Headline, Value & Interactive 1-QR Phone+Staff Simulator */}
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-5">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="bg-amberbrand px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-charcoal">
                {savings.combo.badge}
              </span>
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-ivory/75">
                {product.label}
              </span>
            </div>

            <h3
              id="combo-heading"
              className="mt-5 font-display text-display-lg font-semibold text-ivory"
            >
              {product.headline}
            </h3>

            <p className="mt-4 text-[1.03rem] leading-[1.68] text-ivory/85">
              Combine a professional digital menu and a smart loyalty programme into one connected
              experience.
            </p>

            {/* Key differentiator callout */}
            <div className="mt-6 flex items-start gap-3 border-l-2 border-amberbrand bg-forest-deep/70 p-4">
              <QrCode className="mt-0.5 h-5 w-5 shrink-0 text-amberbrand-light" aria-hidden="true" />
              <p className="text-sm font-medium leading-relaxed text-ivory">
                Customers do not need to scan a separate loyalty QR code. One scan opens the menu
                and connects directly to their loyalty progress.
              </p>
            </div>

            {/* Pricing + Savings Comparison */}
            <div className="mt-7 border border-ivory/20 bg-forest-deep p-5">
              <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-ivory/15 pb-4">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.1em] text-ivory/65">
                    One-time setup
                  </p>
                  <p className="mt-0.5 font-display text-2xl font-bold tabular-nums text-ivory">
                    {formatInr(savings.combo.setupFeeInr)}
                  </p>
                </div>
                <div className="h-8 w-[1px] bg-ivory/15" aria-hidden="true" />
                <div>
                  <p className="text-[11px] uppercase tracking-[0.1em] text-ivory/65">
                    Monthly subscription
                  </p>
                  <p className="mt-0.5 font-display text-2xl font-bold tabular-nums text-ivory">
                    {formatInr(savings.combo.monthlyFeeInr)}
                    <span className="text-sm font-normal text-ivory/70">/month</span>
                  </p>
                </div>
              </div>

              <div className="mt-4 space-y-1.5 text-xs text-ivory/75">
                <div className="flex justify-between gap-2">
                  <span>{savings.menu.name} separately</span>
                  <span className="tabular-nums">
                    {formatInr(savings.menu.setupFeeInr)} setup + {formatInr(savings.menu.monthlyFeeInr)}/mo
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span>{savings.loyalty.name} separately</span>
                  <span className="tabular-nums">
                    {formatInr(savings.loyalty.setupFeeInr)} setup + {formatInr(savings.loyalty.monthlyFeeInr)}/mo
                  </span>
                </div>
                <div className="flex justify-between gap-2 border-t border-ivory/10 pt-2 font-semibold text-amberbrand-light">
                  <span>You save with the Combo</span>
                  <span className="tabular-nums">
                    {formatInr(savings.setupSavingsInr)} setup &amp; {formatInr(savings.monthlySavingsInr)}/mo
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Button
                variant="amber"
                size="lg"
                onClick={() => openEnquiry('menu-loyalty-combo')}
              >
                {savings.combo.ctaLabel}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Link
                href="/solutions/menu-loyalty-combo"
                className="inline-flex h-12 items-center px-3 text-sm font-medium text-ivory/90 underline underline-offset-4 transition-colors hover:text-amberbrand-light"
              >
                Full combo details
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7">
            <ComboFlowPreview />
          </Reveal>
        </div>

        {/* Visual Flow: QR MENU → PRODUCT PURCHASE → VERIFICATION → AUTOMATIC LOYALTY CREDIT → REWARD */}
        <div className="mt-16 border-t border-ivory/15 pt-12">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-amberbrand-light">
            Connected Flow — Verified Purchases Only
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {COMBO_VERIFICATION_FLOW.map((node, idx) => (
              <div
                key={node.step}
                className="relative flex flex-col justify-between border border-ivory/15 bg-forest-deep p-4"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold tracking-[0.1em] text-amberbrand-light tabular-nums">
                    {node.step}
                  </span>
                  {idx < COMBO_VERIFICATION_FLOW.length - 1 && (
                    <ArrowRight
                      className="hidden h-3.5 w-3.5 text-ivory/40 lg:block"
                      aria-hidden="true"
                    />
                  )}
                </div>
                <p className="mt-3 font-display text-sm font-semibold uppercase tracking-[0.04em] text-ivory">
                  {node.label}
                </p>
                <p className="mt-1 text-xs text-ivory/75">{node.detail}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 7-Step Customer Journey + Technical Purchase Verification */}
        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          <div className="border border-ivory/15 bg-forest-deep p-6 lg:col-span-7 lg:p-7">
            <h4 className="font-display text-base font-semibold text-ivory">
              Complete 7-Step Customer Journey
            </h4>
            <ol className="mt-5 grid gap-4 sm:grid-cols-2">
              {product.journey.map((item) => (
                <li key={item.step} className="flex items-start gap-3">
                  <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center border border-amberbrand/50 text-[10px] font-semibold tabular-nums text-amberbrand-light">
                    {item.step}
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.06em] text-ivory">
                      {item.title}
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-ivory/75">
                      {item.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="flex flex-col justify-between border border-ivory/15 bg-forest-deep p-6 lg:col-span-5 lg:p-7">
            <div>
              <div className="flex items-center gap-2 text-amberbrand-light">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <h4 className="font-display text-sm font-semibold uppercase tracking-[0.08em]">
                  Real Purchase Verification
                </h4>
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-ivory/80">
                A QR scan alone is never treated as proof of a purchase. Rewards are tied strictly
                to verified qualifying purchases, not menu visits.
              </p>

              <ul className="mt-4 space-y-3 border-t border-ivory/10 pt-4">
                {VERIFICATION_MECHANISMS.map((mech) => (
                  <li key={mech.title} className="flex items-start gap-2.5 text-xs">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amberbrand-light" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-ivory">{mech.title}</p>
                      <p className="mt-0.5 leading-relaxed text-ivory/70">{mech.description}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 flex flex-wrap gap-1.5 border-t border-ivory/10 pt-4 text-[10.5px] text-ivory/80">
              {[
                'No mandatory app',
                'No mandatory account',
                'Persistent browser ID',
                'Duplicate protection',
                'Optional recovery',
              ].map((pill) => (
                <span key={pill} className="border border-ivory/15 bg-forest px-2 py-0.5">
                  {pill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
