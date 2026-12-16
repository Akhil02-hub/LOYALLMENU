import { cn } from '@/lib/utils';

interface VegBadgeProps {
  isVeg: boolean;
  className?: string;
}

/**
 * Standard Indian FSSAI-style vegetarian / non-vegetarian indicator.
 */
export function VegBadge({ isVeg, className }: VegBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-[2px] border-[1.25px]',
        isVeg ? 'border-diet-veg' : 'border-diet-nonveg',
        className
      )}
      role="img"
      aria-label={isVeg ? 'Vegetarian' : 'Non-vegetarian'}
      title={isVeg ? 'Vegetarian' : 'Non-vegetarian'}
    >
      {isVeg ? (
        <span className="h-1.5 w-1.5 rounded-full bg-diet-veg" />
      ) : (
        <span
          className="h-0 w-0 border-x-[3.2px] border-b-[5.5px] border-x-transparent border-b-diet-nonveg"
          aria-hidden="true"
        />
      )}
    </span>
  );
}
