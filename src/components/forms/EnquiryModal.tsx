'use client';

import * as React from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import { useEnquiry } from './EnquiryContext';
import { EnquiryForm } from './EnquiryForm';

export function EnquiryModal() {
  const { isOpen, selectedPackage, closeEnquiry } = useEnquiry();
  const closeButtonRef = React.useRef<HTMLButtonElement | null>(null);

  React.useEffect(() => {
    if (!isOpen) return;

    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    const prevOverflow = document.body.style.overflow;
    const prevPaddingRight = document.body.style.paddingRight;
    document.body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    const focusTimer = setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 50);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeEnquiry();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
      document.body.style.paddingRight = prevPaddingRight;
    };
  }, [isOpen, closeEnquiry]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="enquiry-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeEnquiry}
            className="fixed inset-0 bg-charcoal/55"
            aria-hidden="true"
          />

          {/* Slide-over drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex h-full w-full max-w-[540px] flex-col border-l border-line bg-ivory shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 border-b border-line bg-white px-5 py-5 sm:px-7">
              <div>
                <p className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-forest">
                  Get Started
                </p>
                <h2
                  id="enquiry-modal-title"
                  className="mt-1 font-display text-xl font-semibold text-charcoal"
                >
                  Request Your Setup
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-muted">
                  Share your business details and we will follow up with next steps.
                </p>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeEnquiry}
                aria-label="Close enquiry form"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[3px] border border-line text-charcoal transition-colors hover:border-forest hover:text-forest"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-7">
              <EnquiryForm
                key={selectedPackage}
                initialPackage={selectedPackage}
                compact
                idPrefix="modal-enquiry"
              />
            </div>

            <div className="flex items-center justify-between border-t border-line bg-white px-5 py-3.5 text-xs text-muted sm:px-7">
              <span>Prefer the full contact page?</span>
              <Link
                href={`/contact?package=${encodeURIComponent(selectedPackage)}`}
                onClick={closeEnquiry}
                className="inline-flex items-center gap-1 font-medium text-forest hover:underline underline-offset-2"
              >
                Open contact page
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
