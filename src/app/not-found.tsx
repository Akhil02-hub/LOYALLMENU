import { Container } from '@/components/ui/Container';
import { ButtonLink } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <section className="py-24 lg:py-32">
      <Container narrow>
        <div className="border border-line bg-white p-8 sm:p-12">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-amberbrand-dark">
            404 — Page not found
          </p>
          <h1 className="mt-3 font-display text-display-md font-semibold text-charcoal">
            That page doesn&apos;t exist on loyallmenu.
          </h1>
          <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted">
            The link may have moved or been typed incorrectly. Explore our four restaurant solutions
            or head back to the homepage.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <ButtonLink href="/">Return Home</ButtonLink>
            <ButtonLink href="/solutions" variant="secondary">
              Explore Solutions
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
