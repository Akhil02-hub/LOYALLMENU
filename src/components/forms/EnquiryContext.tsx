'use client';

import * as React from 'react';
import type { PackageId } from '@/config/pricing';

interface EnquiryContextValue {
  isOpen: boolean;
  selectedPackage: string;
  openEnquiry: (packageId?: PackageId | 'general-consultation') => void;
  closeEnquiry: () => void;
}

const EnquiryContext = React.createContext<EnquiryContextValue | null>(null);

export function EnquiryProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = React.useState(false);
  const [selectedPackage, setSelectedPackage] = React.useState<string>('menu-loyalty-combo');
  const triggerRef = React.useRef<HTMLElement | null>(null);

  const openEnquiry = React.useCallback((packageId?: PackageId | 'general-consultation') => {
    if (typeof document !== 'undefined' && document.activeElement instanceof HTMLElement) {
      triggerRef.current = document.activeElement;
    }
    setSelectedPackage(packageId ?? 'menu-loyalty-combo');
    setIsOpen(true);
  }, []);

  const closeEnquiry = React.useCallback(() => {
    setIsOpen(false);
    requestAnimationFrame(() => {
      triggerRef.current?.focus();
    });
  }, []);

  const value = React.useMemo(
    () => ({ isOpen, selectedPackage, openEnquiry, closeEnquiry }),
    [isOpen, selectedPackage, openEnquiry, closeEnquiry]
  );

  return <EnquiryContext.Provider value={value}>{children}</EnquiryContext.Provider>;
}

export function useEnquiry(): EnquiryContextValue {
  const ctx = React.useContext(EnquiryContext);
  if (!ctx) {
    throw new Error('useEnquiry must be used within an EnquiryProvider');
  }
  return ctx;
}
