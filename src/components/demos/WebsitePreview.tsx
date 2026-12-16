'use client';

import * as React from 'react';
import Image from 'next/image';
import { Clock, Instagram, MapPin, MessageCircle, Sparkles } from 'lucide-react';
import {
  DEMO_GALLERY_IMAGES,
  DEMO_MENU_ITEMS,
  DEMO_RESTAURANT,
} from '@/config/demo-data';
import { cn, formatInr } from '@/lib/utils';
import { VegBadge } from '@/components/ui/VegBadge';

type SiteTab = 'home' | 'menu' | 'gallery' | 'visit';

interface WebsitePreviewProps {
  compact?: boolean;
  mobileViewport?: boolean;
  priority?: boolean;
  className?: string;
}

const FEATURED_DISHES = DEMO_MENU_ITEMS.filter((item) =>
  ['hyderabadi-biryani', 'paneer-tikka', 'butter-chicken', 'filter-coffee'].includes(item.id)
);

export function WebsitePreview({
  compact = false,
  mobileViewport = false,
  priority = false,
  className,
}: WebsitePreviewProps) {
  const [tab, setTab] = React.useState<SiteTab>('home');
  const [actionNotice, setActionNotice] = React.useState<string | null>(null);

  const showDemoNote = (text: string) => {
    setActionNotice(text);
    setTimeout(() => setActionNotice(null), 3200);
  };

  if (compact) {
    return (
      <div className={cn('flex h-full flex-col bg-ivory text-charcoal', className)}>
        <div className="flex items-center justify-between border-b border-line bg-white px-4 py-2">
          <span className="font-display text-[11px] font-semibold tracking-[0.06em] text-forest">
            KAVERI KITCHEN
          </span>
          <div className="flex gap-3 text-[9px] font-medium text-muted">
            <span className="text-forest">Home</span>
            <span>Menu</span>
            <span>Gallery</span>
            <span>Visit</span>
          </div>
        </div>
        <div className="relative h-[58%] w-full overflow-hidden">
          <Image
            src={DEMO_RESTAURANT.heroImage}
            alt={DEMO_RESTAURANT.heroImageAlt}
            fill
            sizes="(max-width: 768px) 92vw, 560px"
            priority={priority}
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-charcoal/55 via-charcoal/20 to-charcoal/70" />
          <div className="absolute inset-x-4 top-3.5 text-center text-ivory">
            <p className="text-[8px] font-semibold uppercase tracking-[0.14em] text-amberbrand-light">
              {DEMO_RESTAURANT.badge}
            </p>
            <p className="mx-auto mt-0.5 max-w-[260px] font-display text-[13px] font-semibold leading-tight">
              Warm hospitality &amp; slow-cooked regional dining.
            </p>
          </div>
        </div>
        <div className="grid flex-1 grid-cols-3 divide-x divide-line bg-white px-2 py-2.5 text-left">
          <div className="px-2">
            <p className="text-[8px] font-semibold uppercase tracking-[0.08em] text-forest">
              Menu
            </p>
            <p className="mt-0.5 text-[9.5px] text-muted leading-snug">
              Curated starters, biryani &amp; mains
            </p>
          </div>
          <div className="px-2">
            <p className="text-[8px] font-semibold uppercase tracking-[0.08em] text-forest">
              Hours
            </p>
            <p className="mt-0.5 text-[9.5px] text-muted leading-snug">
              11:30 AM – 10:30 PM Daily
            </p>
          </div>
          <div className="px-2">
            <p className="text-[8px] font-semibold uppercase tracking-[0.08em] text-forest">
              Location
            </p>
            <p className="mt-0.5 text-[9.5px] text-muted leading-snug">
              Maps &amp; WhatsApp ready
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={cn('relative flex h-full flex-col bg-ivory text-charcoal', className)}>
      {/* Sample site header */}
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-x-2 gap-y-1.5 border-b border-line bg-white px-3 py-2 sm:px-4 sm:py-2.5">
        <div className="min-w-0">
          <p className="truncate font-display text-[11px] font-bold tracking-[0.08em] text-forest sm:text-[12px]">
            KAVERI KITCHEN
          </p>
          <p className="truncate text-[8.5px] text-amberbrand-dark font-medium sm:text-[9px]">
            {DEMO_RESTAURANT.badge}
          </p>
        </div>
        <div className="flex items-center gap-0.5 sm:gap-1" role="tablist" aria-label="Sample restaurant website pages">
          {(
            [
              { id: 'home', label: 'Home' },
              { id: 'menu', label: 'Menu' },
              { id: 'gallery', label: 'Gallery' },
              { id: 'visit', label: 'Visit' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={tab === item.id}
              onClick={() => setTab(item.id)}
              className={cn(
                'rounded-[2px] px-2 py-1 text-[10.5px] font-medium transition-colors',
                tab === item.id
                  ? 'bg-forest text-ivory'
                  : 'text-muted hover:bg-ivory hover:text-charcoal'
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Scrollable viewport */}
      <div className="flex-1 overflow-y-auto">
        {tab === 'home' && (
          <div>
            <div className={cn('relative w-full overflow-hidden', mobileViewport ? 'h-40' : 'h-48 sm:h-52')}>
              <Image
                src={DEMO_RESTAURANT.heroImage}
                alt={DEMO_RESTAURANT.heroImageAlt}
                fill
                sizes={mobileViewport ? '300px' : '(max-width: 1024px) 92vw, 720px'}
                priority={priority}
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/35 to-transparent" />
              <div className="absolute inset-x-4 bottom-4 text-ivory sm:inset-x-6">
                <p className="text-[9.5px] font-semibold uppercase tracking-[0.14em] text-amberbrand-light">
                  {DEMO_RESTAURANT.tagline}
                </p>
                <h4 className={cn('mt-1 font-display font-semibold leading-tight', mobileViewport ? 'text-base' : 'text-lg sm:text-xl')}>
                  Honest recipes, prepared fresh for every table.
                </h4>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setTab('menu')}
                    className="bg-ivory px-3 py-1.5 text-[10.5px] font-semibold text-forest transition-colors hover:bg-white"
                  >
                    Explore Menu
                  </button>
                  <button
                    type="button"
                    onClick={() => setTab('visit')}
                    className="border border-ivory/45 px-3 py-1.5 text-[10.5px] font-medium text-ivory transition-colors hover:bg-ivory/10"
                  >
                    Location &amp; Contact
                  </button>
                </div>
              </div>
            </div>

            <div className={cn('grid gap-4 p-4 sm:p-5', mobileViewport ? 'grid-cols-1' : 'sm:grid-cols-12')}>
              <div className={mobileViewport ? '' : 'sm:col-span-7'}>
                <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-forest">
                  Our Story (Sample)
                </p>
                <p className="mt-1.5 text-[11.5px] leading-[1.6] text-muted">
                  {DEMO_RESTAURANT.story}
                </p>
              </div>
              <div className={cn('border border-line bg-white p-3', mobileViewport ? '' : 'sm:col-span-5')}>
                <p className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-amberbrand-dark">
                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                  Special Offer Slot
                </p>
                <p className="mt-1 font-display text-xs font-semibold text-charcoal">
                  {DEMO_RESTAURANT.specialOffer.title}
                </p>
                <p className="mt-0.5 text-[10.5px] leading-snug text-muted">
                  {DEMO_RESTAURANT.specialOffer.detail}
                </p>
              </div>
            </div>
          </div>
        )}

        {tab === 'menu' && (
          <div className="p-4 sm:p-5">
            <div className="flex items-baseline justify-between gap-2 border-b border-line pb-2.5">
              <div>
                <p className="font-display text-sm font-semibold text-forest">
                  Sample Menu Presentation
                </p>
                <p className="text-[10.5px] text-muted">
                  Curated highlights displayed on your business website
                </p>
              </div>
            </div>
            <div className={cn('mt-3 grid gap-2.5', mobileViewport ? 'grid-cols-1' : 'sm:grid-cols-2')}>
              {FEATURED_DISHES.map((dish) => (
                <div key={dish.id} className="flex gap-2.5 border border-line bg-white p-2.5">
                  {dish.image && (
                    <div className="relative h-14 w-14 shrink-0 overflow-hidden bg-ivory-subtle">
                      <Image
                        src={dish.image}
                        alt={dish.imageAlt}
                        fill
                        sizes="64px"
                        className="object-cover"
                      />
                    </div>
                  )}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1">
                      <VegBadge isVeg={dish.isVeg} className="h-3 w-3" />
                      <p className="truncate font-display text-[11.5px] font-semibold text-charcoal">
                        {dish.name}
                      </p>
                    </div>
                    <p className="mt-0.5 line-clamp-2 text-[10px] text-muted">{dish.description}</p>
                    <p className="mt-1 font-display text-[11px] font-semibold tabular-nums text-forest">
                      {formatInr(dish.priceInr)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'gallery' && (
          <div className="p-4 sm:p-5">
            <p className="font-display text-sm font-semibold text-forest">Food Gallery (Sample)</p>
            <p className="text-[10.5px] text-muted">
              Showcase your dishes, ambience and signature plates
            </p>
            <div className="mt-3 grid grid-cols-2 gap-2.5">
              {DEMO_GALLERY_IMAGES.map((img) => (
                <figure key={img.src} className="overflow-hidden border border-line bg-white">
                  <div className="relative aspect-[4/3] w-full">
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      sizes="(max-width: 768px) 44vw, 320px"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="px-2 py-1.5 text-[10px] font-medium text-charcoal">
                    {img.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        )}

        {tab === 'visit' && (
          <div className={cn('grid gap-4 p-4 sm:p-5', mobileViewport ? 'grid-cols-1' : 'sm:grid-cols-12')}>
            <div className={cn('space-y-3', mobileViewport ? '' : 'sm:col-span-6')}>
              <p className="font-display text-sm font-semibold text-forest">
                Visit &amp; Contact (Sample)
              </p>
              <div className="flex items-start gap-2 text-[11px] text-muted">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-forest" aria-hidden="true" />
                <span>{DEMO_RESTAURANT.addressLine}</span>
              </div>
              <div className="flex items-start gap-2 text-[11px] text-muted">
                <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-forest" aria-hidden="true" />
                <span>{DEMO_RESTAURANT.hours}</span>
              </div>
              <div className="flex flex-wrap gap-2 pt-1">
                <button
                  type="button"
                  onClick={() =>
                    showDemoNote("Demo button — links to your restaurant's real WhatsApp number.")
                  }
                  className="inline-flex items-center gap-1.5 bg-forest px-3 py-1.5 text-[10.5px] font-medium text-ivory hover:bg-forest-hover"
                >
                  <MessageCircle className="h-3 w-3" aria-hidden="true" />
                  WhatsApp
                </button>
                <button
                  type="button"
                  onClick={() =>
                    showDemoNote("Demo button — links to your restaurant's real Instagram profile.")
                  }
                  className="inline-flex items-center gap-1.5 border border-line-strong bg-white px-3 py-1.5 text-[10.5px] font-medium text-charcoal hover:border-forest"
                >
                  <Instagram className="h-3 w-3" aria-hidden="true" />
                  Instagram
                </button>
              </div>
            </div>
            {/* Clean architectural map placeholder */}
            <div
              className={cn(
                'relative flex min-h-[140px] flex-col items-center justify-center border border-line bg-forest-tint p-4 text-center',
                mobileViewport ? '' : 'sm:col-span-6'
              )}
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-forest text-ivory">
                <MapPin className="h-4 w-4" aria-hidden="true" />
              </div>
              <p className="mt-2 font-display text-xs font-semibold text-forest">
                Google Maps Integration
              </p>
              <p className="mt-0.5 text-[10px] text-muted">
                Your verified location pin embeds here for one-tap directions.
              </p>
            </div>
          </div>
        )}
      </div>

      {actionNotice && (
        <div
          role="status"
          aria-live="polite"
          className="absolute inset-x-3 bottom-3 bg-charcoal px-3 py-2 text-[11px] text-ivory shadow-lg"
        >
          {actionNotice}
        </div>
      )}
    </div>
  );
}
