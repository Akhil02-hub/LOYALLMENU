'use client';

import * as React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { FAQ_ITEMS, type FaqItem } from '@/config/faq';
import { cn } from '@/lib/utils';

interface FaqAccordionProps {
  items?: readonly FaqItem[];
  defaultOpenId?: string | null;
}

export function FaqAccordion({
  items = FAQ_ITEMS,
  defaultOpenId = null,
}: FaqAccordionProps) {
  const [openId, setOpenId] = React.useState<string | null>(defaultOpenId);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="divide-y divide-line border-y border-line bg-white">
      {items.map((item, idx) => {
        const isOpen = openId === item.id;
        const buttonId = `faq-btn-${item.id}`;
        const panelId = `faq-panel-${item.id}`;
        const num = String(idx + 1).padStart(2, '0');

        return (
          <div key={item.id}>
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(item.id)}
                className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left transition-colors hover:bg-ivory/60 sm:px-6"
              >
                <span className="flex items-baseline gap-3.5">
                  <span className="hidden text-xs font-semibold tabular-nums text-amberbrand-dark sm:inline">
                    {num}
                  </span>
                  <span className="font-display text-[0.98rem] font-semibold leading-snug text-charcoal sm:text-[1.03rem]">
                    {item.question}
                  </span>
                </span>
                <span
                  className={cn(
                    'inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-line-strong text-forest transition-transform duration-200',
                    isOpen && 'rotate-45 border-forest bg-forest text-ivory'
                  )}
                  aria-hidden="true"
                >
                  <Plus className="h-3.5 w-3.5" />
                </span>
              </button>
            </h3>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="px-5 pb-5 pt-0 text-[0.94rem] leading-[1.7] text-muted sm:pl-[3.65rem] sm:pr-14 sm:pb-6">
                    {item.answer}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
