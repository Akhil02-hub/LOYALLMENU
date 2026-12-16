import { PACKAGES } from '@/config/pricing';
import { PricingCard } from './PricingCard';

export function PricingGrid() {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4 xl:items-stretch">
      {PACKAGES.map((pkg) => (
        <PricingCard key={pkg.id} pkg={pkg} />
      ))}
    </div>
  );
}
