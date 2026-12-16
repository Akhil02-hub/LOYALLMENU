'use client';

import * as React from 'react';
import Image from 'next/image';
import { Coffee, Check, Search, Sparkles } from 'lucide-react';
import {
  DEMO_CAFE,
  DEMO_MENU_CATEGORIES,
  DEMO_MENU_ITEMS,
  DEMO_RESTAURANT,
  type MenuCategoryId,
} from '@/config/demo-data';
import { cn, formatInr } from '@/lib/utils';
import { VegBadge } from '@/components/ui/VegBadge';

interface DigitalMenuPreviewProps {
  initialCategory?: MenuCategoryId;
  compact?: boolean;
  /** Enables toggling to the connected loyalty tab inside the same browser session (Combo). */
  connectedLoyalty?: {
    stamps: number;
    redeemed: boolean;
    activeTab: 'menu' | 'loyalty';
    onTabChange: (tab: 'menu' | 'loyalty') => void;
  };
  /** Allows simulating toggling an item unavailable (used in full Demo A). */
  enableOwnerControls?: boolean;
  priority?: boolean;
  className?: string;
}

export function DigitalMenuPreview({
  initialCategory = 'biryani',
  compact = false,
  connectedLoyalty,
  enableOwnerControls = false,
  priority = false,
  className,
}: DigitalMenuPreviewProps) {
  const [category, setCategory] = React.useState<MenuCategoryId>(initialCategory);
  const [vegOnly, setVegOnly] = React.useState(false);
  const [unavailableOverrides, setUnavailableOverrides] = React.useState<Record<string, boolean>>({});
  const [searchQuery, setSearchQuery] = React.useState('');

  const items = React.useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return DEMO_MENU_ITEMS.filter((item) => {
      if (q) {
        const matches =
          item.name.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q);
        if (!matches) return false;
      } else if (item.category !== category) {
        return false;
      }
      if (vegOnly && !item.isVeg) return false;
      return true;
    });
  }, [category, vegOnly, searchQuery]);

  const toggleAvailability = (id: string, defaultAvailable: boolean) => {
    setUnavailableOverrides((prev) => {
      const current = prev[id] !== undefined ? prev[id] : defaultAvailable;
      return { ...prev, [id]: !current };
    });
  };

  const activeTab = connectedLoyalty?.activeTab ?? 'menu';

  return (
    <div className={cn('flex h-full flex-col bg-ivory text-charcoal', className)}>
      {/* Restaurant top bar */}
      <div className={cn('shrink-0 border-b border-line bg-white', compact ? 'px-3 py-2.5' : 'px-4 py-3.5')}>
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="truncate font-display text-[0.6rem] font-semibold uppercase tracking-[0.11em] text-amberbrand-dark">
              {compact ? 'Sample · Demo' : DEMO_RESTAURANT.badge}
            </p>
            <p className={cn('truncate font-display font-semibold text-forest', compact ? 'text-sm' : 'text-[1.02rem]')}>
              {DEMO_RESTAURANT.name}
            </p>
          </div>
          {!compact && activeTab === 'menu' && (
            <button
              type="button"
              onClick={() => setVegOnly((v) => !v)}
              aria-pressed={vegOnly}
              className={cn(
                'inline-flex shrink-0 items-center gap-1.5 rounded-[2px] border px-2 py-1 text-[10px] font-medium transition-colors',
                vegOnly
                  ? 'border-diet-veg bg-diet-veg/10 text-diet-veg'
                  : 'border-line-strong bg-ivory text-muted hover:text-charcoal'
              )}
            >
              <VegBadge isVeg className="h-3 w-3" />
              Veg only
            </button>
          )}
        </div>

        {/* Optional connected Menu / Loyalty switcher for the flagship 1-QR Combo */}
        {connectedLoyalty && (
          <div
            className="mt-2.5 grid grid-cols-2 border border-line bg-ivory p-0.5"
            role="tablist"
            aria-label="Connected QR experience tabs"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'menu'}
              onClick={() => connectedLoyalty.onTabChange('menu')}
              className={cn(
                'py-1.5 text-[11px] font-medium transition-colors',
                activeTab === 'menu'
                  ? 'bg-forest text-ivory'
                  : 'text-muted hover:text-charcoal'
              )}
            >
              Digital Menu
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'loyalty'}
              onClick={() => connectedLoyalty.onTabChange('loyalty')}
              className={cn(
                'flex items-center justify-center gap-1.5 py-1.5 text-[11px] font-medium transition-colors',
                activeTab === 'loyalty'
                  ? 'bg-forest text-ivory'
                  : 'text-muted hover:text-charcoal'
              )}
            >
              <span>Loyalty</span>
              <span
                className={cn(
                  'rounded-full px-1.5 py-[1px] text-[9px] font-semibold tabular-nums',
                  activeTab === 'loyalty'
                    ? 'bg-amberbrand text-charcoal'
                    : 'bg-forest-soft text-forest'
                )}
              >
                {connectedLoyalty.redeemed
                  ? 'Used'
                  : `${connectedLoyalty.stamps}/${DEMO_CAFE.requiredStamps}`}
              </span>
            </button>
          </div>
        )}
      </div>

      {activeTab === 'loyalty' && connectedLoyalty ? (
        <div className="flex-1 overflow-y-auto p-3.5">
          <div className="border border-forest/20 bg-forest p-4 text-ivory">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-amberbrand-light">
                Same QR · Connected Card
              </span>
              <span className="text-[10px] text-ivory/75 tabular-nums">
                {connectedLoyalty.stamps}/{DEMO_CAFE.requiredStamps}
              </span>
            </div>
            <p className="mt-1.5 font-display text-sm font-semibold">
              {DEMO_CAFE.ruleLabel}
            </p>
            <p className="mt-0.5 text-[11px] text-ivory/80">
              Eligible item: Signature Filter Coffee
            </p>

            <div className="mt-3.5 grid grid-cols-7 gap-1.5" aria-label={`Demo loyalty progress: ${connectedLoyalty.stamps} of ${DEMO_CAFE.requiredStamps} stamps`}>
              {Array.from({ length: 6 }).map((_, idx) => {
                const filled = idx < connectedLoyalty.stamps && !connectedLoyalty.redeemed;
                return (
                  <div
                    key={idx}
                    className={cn(
                      'flex aspect-square items-center justify-center rounded-full border text-[10px] font-semibold transition-all duration-300',
                      filled
                        ? 'border-amberbrand bg-amberbrand text-charcoal scale-100'
                        : 'border-ivory/25 bg-ivory/5 text-ivory/50'
                    )}
                  >
                    {filled ? <Check className="h-3 w-3 stroke-[2.5]" aria-hidden="true" /> : idx + 1}
                  </div>
                );
              })}
              <div
                className={cn(
                  'flex aspect-square items-center justify-center rounded-full border text-[9px] font-bold transition-all duration-300',
                  connectedLoyalty.stamps >= 6 && !connectedLoyalty.redeemed
                    ? 'border-ivory bg-ivory text-forest'
                    : 'border-amberbrand/50 bg-amberbrand/15 text-amberbrand-light'
                )}
                title="Free reward slot"
              >
                {connectedLoyalty.stamps >= 6 && !connectedLoyalty.redeemed ? (
                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                ) : (
                  <Coffee className="h-3 w-3" aria-hidden="true" />
                )}
              </div>
            </div>

            <p className="mt-3 text-[11px] leading-snug text-ivory/85">
              {connectedLoyalty.redeemed
                ? 'Reward marked redeemed in this demo. Reset to test again.'
                : connectedLoyalty.stamps >= 6
                  ? 'Reward unlocked! Show at counter for verified redemption.'
                  : `${6 - connectedLoyalty.stamps} more verified purchase${6 - connectedLoyalty.stamps === 1 ? '' : 's'} for 1 free coffee.`}
            </p>
          </div>

          <div className="mt-3 space-y-2 border border-line bg-white p-3 text-[11px]">
            <p className="font-semibold text-charcoal">How your card updates</p>
            <p className="leading-relaxed text-muted">
              No second QR scan required. After your qualifying purchase is verified at the counter,
              POS or ordering flow, the backend credits your stamp automatically.
            </p>
            <p className="border-t border-line pt-2 text-[10px] text-amberbrand-dark">
              Demo preview only — not a real purchase or loyalty credit.
            </p>
          </div>
        </div>
      ) : (
        <>
          {/* Optional search bar in full demo */}
          {enableOwnerControls && (
            <div className="shrink-0 border-b border-line bg-white px-4 py-2">
              <div className="relative">
                <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-subtle" aria-hidden="true" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter sample dishes…"
                  aria-label="Filter sample dishes"
                  className="h-8 w-full rounded-[2px] border border-line bg-ivory pl-8 pr-2.5 text-xs text-charcoal placeholder:text-muted-subtle focus:border-forest focus:outline-none"
                />
              </div>
            </div>
          )}

          {/* Category Tabs */}
          {!compact && !searchQuery.trim() && (
            <div
              className="no-scrollbar flex shrink-0 gap-1 overflow-x-auto border-b border-line bg-white px-3 py-2"
              role="tablist"
              aria-label="Sample menu categories"
            >
              {DEMO_MENU_CATEGORIES.map((cat) => {
                const active = cat.id === category;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setCategory(cat.id)}
                    className={cn(
                      'shrink-0 rounded-[2px] px-2.5 py-1 text-[11px] font-medium whitespace-nowrap transition-colors',
                      active
                        ? 'bg-forest text-ivory'
                        : 'bg-ivory text-muted hover:bg-ivory-subtle hover:text-charcoal'
                    )}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          )}

          {/* Dish list */}
          <div className={cn('flex-1 overflow-y-auto', compact ? 'divide-y divide-line px-3 py-1' : 'space-y-2.5 p-3')}>
            {items.length === 0 ? (
              <div className="border border-line bg-white p-5 text-center text-xs text-muted">
                No sample dishes match the current filter.
                {vegOnly && (
                  <button
                    type="button"
                    onClick={() => setVegOnly(false)}
                    className="mt-2 block w-full font-medium text-forest underline underline-offset-2"
                  >
                    Show all items
                  </button>
                )}
              </div>
            ) : (
              items.slice(0, compact ? 2 : 10).map((item) => {
                const available =
                  unavailableOverrides[item.id] !== undefined
                    ? unavailableOverrides[item.id]
                    : item.isAvailable;

                return (
                  <article
                    key={item.id}
                    className={cn(
                      'flex gap-3 transition-opacity',
                      compact
                        ? 'py-2.5'
                        : 'border border-line bg-white p-3',
                      !available && 'opacity-65'
                    )}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <VegBadge isVeg={item.isVeg} />
                        {item.tag && available && (
                          <span
                            className={cn(
                              'px-1.5 py-[1px] text-[9px] font-semibold uppercase tracking-[0.06em]',
                              item.tag === 'Bestseller'
                                ? 'bg-amberbrand-soft text-amberbrand-dark'
                                : 'bg-forest-soft text-forest'
                            )}
                          >
                            {item.tag}
                          </span>
                        )}
                        {!available && (
                          <span className="bg-charcoal/10 px-1.5 py-[1px] text-[9px] font-semibold uppercase tracking-[0.06em] text-charcoal">
                            Unavailable
                          </span>
                        )}
                      </div>

                      <h4
                        className={cn(
                          'mt-1 font-display font-semibold leading-snug text-charcoal',
                          compact ? 'text-[12px]' : 'text-[13px]'
                        )}
                      >
                        {item.name}
                      </h4>

                      {!compact && (
                        <p className="mt-1 line-clamp-2 text-[11px] leading-[1.5] text-muted">
                          {item.description}
                        </p>
                      )}

                      <div className="mt-1.5 flex items-center justify-between gap-2">
                        <span className={cn('font-display font-semibold tabular-nums text-charcoal', compact ? 'text-[11px]' : 'text-[12.5px]')}>
                          {formatInr(item.priceInr)}
                        </span>
                        {enableOwnerControls && (
                          <button
                            type="button"
                            onClick={() => toggleAvailability(item.id, item.isAvailable)}
                            className="text-[10px] font-medium text-forest underline underline-offset-2 hover:text-forest-hover"
                          >
                            {available ? 'Mark sold out (demo)' : 'Mark available'}
                          </button>
                        )}
                      </div>
                    </div>

                    {item.image ? (
                      <div
                        className={cn(
                          'relative shrink-0 overflow-hidden bg-ivory-subtle',
                          compact ? 'h-[58px] w-[58px]' : 'h-[78px] w-[78px]'
                        )}
                      >
                        <Image
                          src={item.image}
                          alt={item.imageAlt}
                          fill
                          sizes={compact ? '64px' : '96px'}
                          priority={priority}
                          className={cn('object-cover', !available && 'grayscale')}
                        />
                      </div>
                    ) : (
                      <div className="flex h-[78px] w-[78px] shrink-0 items-center justify-center border border-dashed border-line-strong bg-ivory text-center text-[9px] font-medium uppercase tracking-[0.06em] text-muted px-1">
                        Sold out
                      </div>
                    )}
                  </article>
                );
              })
            )}
          </div>

          {!compact && (
            <div className="shrink-0 border-t border-line bg-white px-3.5 py-2 text-[10px] text-muted flex items-center justify-between gap-2 whitespace-nowrap">
              <span className="truncate">Sample menu · Browser</span>
              <span className="shrink-0 text-forest font-medium">No app required</span>
            </div>
          )}
        </>
      )}
    </div>
  );
}
