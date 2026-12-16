import { Container } from '@/components/ui/Container';

export default function Loading() {
  return (
    <div className="py-24" role="status" aria-label="Loading page">
      <Container>
        <div className="mx-auto max-w-xl animate-pulse space-y-4">
          <div className="h-3 w-32 bg-ivory-deep" />
          <div className="h-9 w-3/4 bg-ivory-deep" />
          <div className="h-4 w-full bg-ivory-deep" />
          <div className="h-4 w-5/6 bg-ivory-deep" />
        </div>
      </Container>
    </div>
  );
}
