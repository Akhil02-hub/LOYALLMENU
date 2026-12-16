'use client';

import * as React from 'react';
import { ArrowRight, Check, CreditCard, Globe, Monitor, Smartphone, UtensilsCrossed } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { LaptopFrame, PhoneFrame } from '@/components/ui/DeviceFrames';
import { Button } from '@/components/ui/Button';
import { useEnquiry } from '@/components/forms/EnquiryContext';
import { DigitalMenuPreview } from './DigitalMenuPreview';
import { LoyaltyCardPreview } from './LoyaltyCardPreview';
import { WebsitePreview } from './WebsitePreview';

type DemoTabId = 'menu' | 'loyalty' | 'website';

const DEMO_TABS: readonly {
  id: DemoTabId;
  code: string;
  label: string;
  shortLabel: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'menu', code: 'Demo A', label: 'Digital Menu', shortLabel: 'Menu', icon: UtensilsCrossed },
  { id: 'loyalty', code: 'Demo B', label: 'Loyalty Card', shortLabel: 'Loyalty', icon: CreditCard },
  { id: 'website', code: 'Demo C', label: 'Restaurant Website', shortLabel: 'Website', icon: Globe },
];

export function DemoCentre() {
  const [active, setActive] = React.useState<DemoTabId>('menu');
  const [websiteMode, setWebsiteMode] = React.useState<'desktop' | 'mobile'>('desktop');
  const { openEnquiry } = useEnquiry();

  return (
    <section
      id="demo-centre"
      className="border-y border-line bg-white py-20 lg:py-28"
      aria-labelledby="demo-centre-heading"
    >
      <Container>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            headingId="demo-centre-heading"
            eyebrow="Interactive Product Demo Centre"
            title="See What Your Customers Will Experience."
            description="Try working previews of our three core customer interfaces right here. All outlet names, dishes, prices and loyalty actions below are clearly labelled samples."
          />

          {/* Architectural Tab Switcher */}
          <div
            role="tablist"
            aria-label="Interactive product demonstrations"
            className="grid shrink-0 grid-cols-3 border border-line-strong bg-ivory p-1"
          >
            {DEMO_TABS.map((tab) => {
              const Icon = tab.icon;
              const isSelected = active === tab.id;
              return (
                <button
                  key={tab.id}
                  id={`tab-${tab.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`panel-${tab.id}`}
                  onClick={() => setActive(tab.id)}
                  className={cn(
                    'flex min-h-[44px] flex-col items-center justify-center gap-0.5 rounded-[2px] px-3 py-2 text-center transition-colors sm:flex-row sm:gap-2 sm:px-4',
                    isSelected
                      ? 'bg-forest text-ivory'
                      : 'text-charcoal/80 hover:bg-ivory-subtle hover:text-forest'
                  )}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span className="text-[11px] font-semibold sm:text-[13px]">
                    <span className="sm:hidden">{tab.shortLabel}</span>
                    <span className="hidden sm:inline">{tab.label}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Demo Stage */}
        <div className="mt-10 border border-line bg-ivory p-5 sm:p-8 lg:p-10">
          {active === 'menu' && (
            <div
              id="panel-menu"
              role="tabpanel"
              aria-labelledby="tab-menu"
              className="grid items-center gap-10 lg:grid-cols-12"
            >
              <div className="flex justify-center lg:col-span-5">
                <PhoneFrame
                  urlLabel="kaverikitchen.example/menu"
                  className="w-full max-w-[336px]"
                  screenClassName="h-[585px]"
                >
                  <DigitalMenuPreview initialCategory="starters" enableOwnerControls />
                </PhoneFrame>
              </div>

              <div className="lg:col-span-7 lg:pl-4">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-amberbrand-dark">
                  Demo A — Digital Menu
                </p>
                <h3 className="mt-2 font-display text-display-sm font-semibold text-charcoal">
                  Fast, readable browsing directly in the mobile browser.
                </h3>
                <p className="mt-3 max-w-xl text-[0.975rem] leading-[1.68] text-muted">
                  Switch across Starters, Biryani, Main Course, Beverages and Desserts. Try the
                  Veg-only filter, search dishes, or click &ldquo;Mark sold out (demo)&rdquo; on any
                  item to preview live availability updates.
                </p>

                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {[
                    'Instant category switching',
                    'Food photos & crisp INR pricing',
                    'Veg / non-veg FSSAI-style markers',
                    'Bestseller & recommended tags',
                    'Live unavailable / sold-out state',
                    'Zero app download for guests',
                  ].map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-sm text-charcoal">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-6 border-l-2 border-amberbrand pl-3.5 text-xs leading-relaxed text-muted">
                  Note: The Digital Menu is for menu presentation and discovery. Online ordering and
                  online payments are not included unless separately implemented.
                </p>

                <div className="mt-7 flex flex-wrap gap-3">
                  <Button onClick={() => openEnquiry('digital-menu')}>
                    Request Digital Menu
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                  <Button variant="secondary" onClick={() => openEnquiry('menu-loyalty-combo')}>
                    Or pair with Loyalty
                  </Button>
                </div>
              </div>
            </div>
          )}

          {active === 'loyalty' && (
            <div
              id="panel-loyalty"
              role="tabpanel"
              aria-labelledby="tab-loyalty"
              className="grid items-start gap-10 lg:grid-cols-12"
            >
              <div className="mx-auto w-full max-w-[440px] lg:col-span-6">
                <LoyaltyCardPreview initialStamps={4} showHistory />
              </div>

              <div className="lg:col-span-6 lg:pl-4 lg:pt-2">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-amberbrand-dark">
                  Demo B — Digital Loyalty Card
                </p>
                <h3 className="mt-2 font-display text-display-sm font-semibold text-charcoal">
                  A clean Buy 6 Get 1 Free stamp card guests can&apos;t misplace.
                </h3>
                <p className="mt-3 text-[0.975rem] leading-[1.68] text-muted">
                  This sample café card tracks purchases of one selected coffee item across six
                  purchase stamps plus a seventh free-reward slot. Click the simulation button twice
                  to unlock the reward and test redemption.
                </p>

                <ul className="mt-6 space-y-3">
                  {[
                    'Six purchase stamps + dedicated free-reward slot',
                    'Clear progress tracking and loyalty history',
                    'Reward unlocked state and verified redemption step',
                    'Duplicate transaction prevention & status management',
                    'Customisable eligible product and reward rules',
                  ].map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-sm text-charcoal">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 border border-line-strong bg-white p-4 text-xs leading-relaxed text-muted">
                  <strong className="font-semibold text-charcoal">
                    Demonstration only:
                  </strong>{' '}
                  The simulation button does not record a real purchase or issue real loyalty
                  credit. In production, stamps are credited only after verified purchase
                  confirmation.
                </div>

                <div className="mt-7 flex flex-wrap gap-3">
                  <Button onClick={() => openEnquiry('loyalty-card')}>
                    Request Loyalty Card
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                  <Button variant="secondary" onClick={() => openEnquiry('menu-loyalty-combo')}>
                    See One-QR Combo
                  </Button>
                </div>
              </div>
            </div>
          )}

          {active === 'website' && (
            <div
              id="panel-website"
              role="tabpanel"
              aria-labelledby="tab-website"
              className="space-y-6"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-amberbrand-dark">
                    Demo C — Full Business Website
                  </p>
                  <h3 className="mt-1 font-display text-display-sm font-semibold text-charcoal">
                    Explore the sample Kaveri Kitchen website across desktop and mobile.
                  </h3>
                </div>

                <div className="inline-flex shrink-0 border border-line-strong bg-white p-0.5 self-start">
                  <button
                    type="button"
                    onClick={() => setWebsiteMode('desktop')}
                    aria-pressed={websiteMode === 'desktop'}
                    className={cn(
                      'inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium transition-colors',
                      websiteMode === 'desktop'
                        ? 'bg-forest text-ivory'
                        : 'text-muted hover:text-charcoal'
                    )}
                  >
                    <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
                    Desktop
                  </button>
                  <button
                    type="button"
                    onClick={() => setWebsiteMode('mobile')}
                    aria-pressed={websiteMode === 'mobile'}
                    className={cn(
                      'inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium transition-colors',
                      websiteMode === 'mobile'
                        ? 'bg-forest text-ivory'
                        : 'text-muted hover:text-charcoal'
                    )}
                  >
                    <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                    Mobile
                  </button>
                </div>
              </div>

              {websiteMode === 'desktop' ? (
                <div className="mx-auto max-w-[880px] pt-2">
                  <LaptopFrame
                    urlLabel="kaverikitchen.example"
                    screenClassName="h-[440px] sm:h-[470px]"
                  >
                    <WebsitePreview />
                  </LaptopFrame>
                </div>
              ) : (
                <div className="flex justify-center pt-2">
                  <PhoneFrame
                    urlLabel="kaverikitchen.example"
                    className="w-full max-w-[320px]"
                    screenClassName="h-[520px]"
                  >
                    <WebsitePreview mobileViewport />
                  </PhoneFrame>
                </div>
              )}

              <div className="flex flex-col items-start justify-between gap-4 border-t border-line pt-5 sm:flex-row sm:items-center">
                <p className="text-xs leading-relaxed text-muted">
                  Click <strong className="text-charcoal">Home</strong>,{' '}
                  <strong className="text-charcoal">Menu</strong>,{' '}
                  <strong className="text-charcoal">Gallery</strong> and{' '}
                  <strong className="text-charcoal">Visit</strong> inside the browser frame above.
                  Sample restaurant for demonstration only.
                </p>
                <Button onClick={() => openEnquiry('business-website')} className="shrink-0">
                  Build My Website
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
