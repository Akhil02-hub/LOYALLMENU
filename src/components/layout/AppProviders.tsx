'use client';

import * as React from 'react';
import { MotionConfig } from 'framer-motion';
import { EnquiryProvider } from '@/components/forms/EnquiryContext';
import { EnquiryModal } from '@/components/forms/EnquiryModal';

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <EnquiryProvider>
        {children}
        <EnquiryModal />
      </EnquiryProvider>
    </MotionConfig>
  );
}
