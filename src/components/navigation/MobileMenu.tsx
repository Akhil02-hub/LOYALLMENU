'use client';

import * as React from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, X } from 'lucide-react';
import { PRIMARY_NAV } from '@/config/navigation';
import { BRAND } from '@/config/brand';
import { cn } from '@/lib/utils';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { Button, ButtonLink } from '@/components/ui/Button';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onGetStarted: () => void;
  isActive: (href: string, sectionId?: string) => boolean;
}

export function MobileMenu({ isOpen, onClose, onGetStarted, isActive }: MobileMenuProps) {
  const closeBtnRef = React.useRef<HTMLButtonElement | null>(null);

  React.useEffect(() => {
    if (!isOpen) return;

    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    const prevOverflow = document.body.style.overflow;
    const prevPaddingRight = document.body.style.paddingRight;
    document.body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    const timer = setTimeout(() => closeBtnRef.current?.focus(), 40);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
      document.body.style.paddingRight = prevPaddingRight;
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          id="mobile-navigation"
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-charcoal/50"
            aria-hidden="true"
          />

          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-y-0 right-0 flex w-full max-w-[340px] flex-col border-l border-line bg-ivory shadow-2xl"
          >
            <div className="flex h-16 items-center justify-between border-b border-line px-5">
              <Link href="/" onClick={onClose} aria-label={`${BRAND.name} home`}>
                <BrandLogo size="sm" />
              </Link>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close navigation menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-[3px] border border-line bg-white text-charcoal transition-colors hover:border-forest hover:text-forest"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto px-5 py-6" aria-label="Mobile navigation">
              <ul className="divide-y divide-line">
                {PRIMARY_NAV.map((item) => {
                  const active = isActive(item.href, item.sectionId);
                  return (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        onClick={onClose}
                        aria-current={active ? 'page' : undefined}
                        className={cn(
                          'flex min-h-[48px] items-center justify-between py-3 font-display text-[1.0625rem] font-medium transition-colors',
                          active ? 'text-forest font-semibold' : 'text-charcoal hover:text-forest'
                        )}
                      >
                        <span>{item.label}</span>
                        {active && (
                          <span className="h-1.5 w-1.5 rounded-full bg-amberbrand" aria-hidden="true" />
                        )}
                      </Link>
                    </li>
                  );
                })}
                <li>
                  <Link
                    href="/contact"
                    onClick={onClose}
                    className="flex min-h-[48px] items-center justify-between py-3 font-display text-[1.0625rem] font-medium text-charcoal transition-colors hover:text-forest"
                  >
                    Contact
                  </Link>
                </li>
              </ul>

              <div className="mt-8 space-y-2.5 border-t border-line pt-6">
                <Button
                  fullWidth
                  size="lg"
                  onClick={() => {
                    onClose();
                    onGetStarted();
                  }}
                >
                  Get Started
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <ButtonLink
                  href="/solutions"
                  variant="secondary"
                  fullWidth
                  size="lg"
                  onClick={onClose}
                >
                  Explore Products
                </ButtonLink>
              </div>

              <p className="mt-6 text-xs leading-relaxed text-muted">
                {BRAND.category} · {BRAND.market.regionSummary}
              </p>
            </nav>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
