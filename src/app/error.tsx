'use client';

import { useEffect } from 'react';
import { Container } from '@/components/ui/Container';
import { Button, ButtonLink } from '@/components/ui/Button';

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Application boundary error:', error.digest || 'unknown');
  }, [error]);

  return (
    <section className="py-24 lg:py-32">
      <Container narrow>
        <div className="border border-line bg-white p-8 sm:p-12">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-forest">
            Something went wrong
          </p>
          <h1 className="mt-3 font-display text-display-md font-semibold text-charcoal">
            We couldn&apos;t load this view right now.
          </h1>
          <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted">
            An unexpected interruption occurred. Try refreshing the section below or returning to
            the homepage.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button onClick={reset}>Try again</Button>
            <ButtonLink href="/" variant="secondary">
              Back to Home
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
