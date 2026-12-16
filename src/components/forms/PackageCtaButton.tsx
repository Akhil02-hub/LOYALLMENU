'use client';

import { ArrowRight } from 'lucide-react';
import type { PackageId } from '@/config/pricing';
import { Button, type ButtonProps } from '@/components/ui/Button';
import { useEnquiry } from './EnquiryContext';

interface PackageCtaButtonProps extends Omit<ButtonProps, 'onClick'> {
  packageId?: PackageId | 'general-consultation';
  showArrow?: boolean;
}

export function PackageCtaButton({
  packageId = 'menu-loyalty-combo',
  showArrow = true,
  children,
  ...props
}: PackageCtaButtonProps) {
  const { openEnquiry } = useEnquiry();
  return (
    <Button onClick={() => openEnquiry(packageId)} {...props}>
      {children}
      {showArrow && <ArrowRight className="h-4 w-4" aria-hidden="true" />}
    </Button>
  );
}
