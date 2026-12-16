'use client';

import { ArrowRight } from 'lucide-react';
import { Button, ButtonLink } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { useEnquiry } from '@/components/forms/EnquiryContext';

import type { PackageId } from '@/config/pricing';

interface FinalCtaSectionProps {
  title?: string;
  description?: string;
  primaryLabel?: string;
  packageId?: PackageId | 'general-consultation';
}

export function FinalCtaSection({
  title = 'Ready to Give Your Restaurant a Clearer Digital Experience?',
  description = 'Share a few details about your business and the package you are considering. We will walk you through the setup steps clearly—with no obligation.',
  primaryLabel = 'Get Started',
  packageId = 'menu-loyalty-combo',
}: FinalCtaSectionProps) {
  const { openEnquiry } = useEnquiry();

  return (
    <section data-theme="dark" className="bg-forest py-20 text-ivory lg:py-24">
      <Container>
        <div className="flex flex-col gap-8 border border-ivory/15 bg-forest-deep p-8 sm:p-12 lg:flex-row lg:items-center lg:justify-between lg:p-14">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-amberbrand-light">
              Start a Conversation
            </p>
            <h2 className="mt-3 font-display text-display-md font-semibold text-ivory">
              {title}
            </h2>
            <p className="mt-3.5 text-[0.98rem] leading-[1.68] text-ivory/80">
              {description}
            </p>
          </div>
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
            <Button
              variant="amber"
              size="lg"
              onClick={() => openEnquiry(packageId)}
            >
              {primaryLabel}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <ButtonLink href="/contact" variant="lightOutline" size="lg">
              Contact Page
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
