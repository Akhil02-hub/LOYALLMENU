import { Check, Globe, MapPin, ShieldCheck, SlidersHorizontal, Smartphone } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';

export function WhyOmniSection() {
  return (
    <section
      className="border-b border-line bg-ivory py-20 lg:py-28"
      aria-labelledby="why-omni-heading"
    >
      <Container>
        <SectionHeading
          headingId="why-omni-heading"
          eyebrow="Why loyallmenu"
          title="Built Around What Your Business Actually Needs."
          description="Focused, dependable software interfaces built for real dining rooms, cafés and counters—without bloated dashboards or unnecessary friction."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {/* 01 — Simple for Customers */}
          <Reveal className="flex flex-col justify-between border border-line bg-white p-7 lg:p-8">
            <div>
              <div className="flex items-center justify-between">
                <span className="font-display text-xs font-semibold tracking-[0.14em] text-amberbrand-dark">
                  01
                </span>
                <Smartphone className="h-4 w-4 text-forest" strokeWidth={1.75} aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-display text-xl font-semibold text-charcoal">
                Simple for Customers.
              </h3>
              <p className="mt-2.5 text-[0.95rem] leading-[1.66] text-muted">
                No unnecessary application installation. Guests scan and browse cleanly inside the
                web browser already on their phone—with no mandatory account creation or password
                prompts.
              </p>
            </div>

            {/* Compact realistic UI snippet */}
            <div className="mt-7 border border-line bg-ivory p-4" aria-hidden="true">
              <div className="flex items-center gap-2 border-b border-line pb-2.5 text-[11px] text-muted">
                <span className="h-2 w-2 rounded-full bg-forest" />
                <span className="font-medium text-charcoal">Browser Session</span>
                <span className="ml-auto text-[10px]">Sample UI</span>
              </div>
              <div className="mt-3 grid grid-cols-3 gap-2 text-center text-[11px]">
                <div className="border border-line bg-white px-2 py-2.5">
                  <p className="font-semibold text-forest">App download</p>
                  <p className="mt-0.5 text-muted">Not needed</p>
                </div>
                <div className="border border-line bg-white px-2 py-2.5">
                  <p className="font-semibold text-forest">Sign-up form</p>
                  <p className="mt-0.5 text-muted">Not required</p>
                </div>
                <div className="border border-line bg-white px-2 py-2.5">
                  <p className="font-semibold text-forest">Combo scan</p>
                  <p className="mt-0.5 text-muted">Single QR</p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* 02 — Easier Business Management */}
          <Reveal delay={0.06} className="flex flex-col justify-between border border-line bg-white p-7 lg:p-8">
            <div>
              <div className="flex items-center justify-between">
                <span className="font-display text-xs font-semibold tracking-[0.14em] text-amberbrand-dark">
                  02
                </span>
                <SlidersHorizontal className="h-4 w-4 text-forest" strokeWidth={1.75} aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-display text-xl font-semibold text-charcoal">
                Easier Business Management.
              </h3>
              <p className="mt-2.5 text-[0.95rem] leading-[1.66] text-muted">
                Update your digital information through convenient management interfaces. Adjust
                dish prices, edit descriptions, or toggle an item unavailable during busy service
                hours without calling a printer.
              </p>
            </div>

            {/* Compact realistic menu-toggle UI snippet */}
            <div className="mt-7 border border-line bg-ivory p-4" aria-hidden="true">
              <div className="flex items-center justify-between border-b border-line pb-2 text-[11px]">
                <span className="font-semibold text-charcoal">Menu Editor · Availability</span>
                <span className="text-[10px] text-muted">Sample UI</span>
              </div>
              <div className="mt-2.5 space-y-2 text-xs">
                <div className="flex items-center justify-between border border-line bg-white px-3 py-2">
                  <span className="font-medium text-charcoal">Chicken Dum Biryani · ₹340</span>
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold text-forest">
                    <span className="h-3.5 w-6 rounded-full bg-forest p-0.5 flex justify-end">
                      <span className="h-2.5 w-2.5 rounded-full bg-ivory" />
                    </span>
                    Available
                  </span>
                </div>
                <div className="flex items-center justify-between border border-line bg-white px-3 py-2 opacity-75">
                  <span className="text-muted">Matka Pista Kulfi · ₹120</span>
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-medium text-muted">
                    <span className="h-3.5 w-6 rounded-full bg-line-strong p-0.5 flex justify-start">
                      <span className="h-2.5 w-2.5 rounded-full bg-white" />
                    </span>
                    Sold out
                  </span>
                </div>
              </div>
            </div>
          </Reveal>

          {/* 03 — Better Customer Engagement */}
          <Reveal delay={0.1} className="flex flex-col justify-between border border-line bg-white p-7 lg:p-8">
            <div>
              <div className="flex items-center justify-between">
                <span className="font-display text-xs font-semibold tracking-[0.14em] text-amberbrand-dark">
                  03
                </span>
                <ShieldCheck className="h-4 w-4 text-forest" strokeWidth={1.75} aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-display text-xl font-semibold text-charcoal">
                Better Customer Engagement.
              </h3>
              <p className="mt-2.5 text-[0.95rem] leading-[1.66] text-muted">
                Reward verified qualifying purchases and encourage repeat visits. Built-in
                verification checks and duplicate prevention keep your loyalty programme fair for
                both guests and staff.
              </p>
            </div>

            {/* Compact verified credit UI snippet */}
            <div className="mt-7 border border-line bg-forest p-4 text-ivory" aria-hidden="true">
              <div className="flex items-center justify-between text-[11px]">
                <span className="font-semibold text-amberbrand-light">Verified Stamp Progress</span>
                <span className="tabular-nums text-ivory/80">5 / 6 · Sample</span>
              </div>
              <div className="mt-3 grid grid-cols-7 gap-1.5">
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <div
                    key={n}
                    className={`flex h-7 items-center justify-center rounded-full border text-[10px] font-bold ${n <= 5
                        ? 'border-amberbrand bg-amberbrand text-charcoal'
                        : 'border-ivory/30 text-ivory/50'
                      }`}
                  >
                    {n <= 5 ? <Check className="h-3 w-3 stroke-[2.5]" /> : n}
                  </div>
                ))}
                <div className="flex h-7 items-center justify-center rounded-full border border-dashed border-amberbrand/60 text-[9px] font-semibold uppercase text-amberbrand-light">
                  Free
                </div>
              </div>
              <p className="mt-2.5 text-[10.5px] text-ivory/75">
                Credited automatically only after verified purchase confirmation.
              </p>
            </div>
          </Reveal>

          {/* 04 — Professional Online Presence */}
          <Reveal delay={0.14} className="flex flex-col justify-between border border-line bg-white p-7 lg:p-8">
            <div>
              <div className="flex items-center justify-between">
                <span className="font-display text-xs font-semibold tracking-[0.14em] text-amberbrand-dark">
                  04
                </span>
                <Globe className="h-4 w-4 text-forest" strokeWidth={1.75} aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-display text-xl font-semibold text-charcoal">
                Professional Online Presence.
              </h3>
              <p className="mt-2.5 text-[0.95rem] leading-[1.66] text-muted">
                Give your business a polished and consistent digital identity—one reliable link to
                share across Google, Instagram and WhatsApp so first-time visitors immediately find
                your food, hours and location.
              </p>
            </div>

            {/* Compact shareable link UI snippet */}
            <div className="mt-7 border border-line bg-ivory p-4" aria-hidden="true">
              <div className="flex items-center justify-between gap-2 border border-line bg-white px-3 py-2 text-xs">
                <span className="truncate font-medium text-forest">yourrestaurant.example</span>
                <span className="shrink-0 bg-forest-soft px-2 py-0.5 text-[10px] font-semibold text-forest">
                  Shareable Link
                </span>
              </div>
              <div className="mt-2.5 flex flex-wrap gap-2 text-[10.5px] text-muted">
                <span className="inline-flex items-center gap-1 border border-line bg-white px-2.5 py-1">
                  <MapPin className="h-3 w-3 text-forest" />
                  Google Maps
                </span>
                <span className="border border-line bg-white px-2.5 py-1">Instagram Bio</span>
                <span className="border border-line bg-white px-2.5 py-1">WhatsApp Profile</span>
                <span className="border border-line bg-white px-2.5 py-1">Basic SEO</span>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
