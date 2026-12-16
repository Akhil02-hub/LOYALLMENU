import { cn } from '@/lib/utils';

interface SectionHeadingProps {
  headingId?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  tone?: 'light' | 'dark';
  as?: 'h1' | 'h2' | 'h3';
  size?: 'lg' | 'md' | 'sm';
  className?: string;
}

export function SectionHeading({
  headingId,
  eyebrow,
  title,
  description,
  align = 'left',
  tone = 'light',
  as = 'h2',
  size = 'lg',
  className,
}: SectionHeadingProps) {
  const Tag = as;
  const headingSize =
    size === 'lg' ? 'text-display-lg' : size === 'md' ? 'text-display-md' : 'text-display-sm';

  return (
    <div
      className={cn(
        align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl',
        className
      )}
    >
      {eyebrow && (
        <p
          className={cn(
            'mb-3 inline-flex items-center gap-2 text-[0.75rem] font-semibold uppercase tracking-[0.14em]',
            tone === 'dark' ? 'text-amberbrand-light' : 'text-forest'
          )}
        >
          <span
            className={cn(
              'inline-block h-[1px] w-5',
              tone === 'dark' ? 'bg-amberbrand' : 'bg-amberbrand-dark'
            )}
            aria-hidden="true"
          />
          {eyebrow}
        </p>
      )}
      <Tag
        id={headingId}
        className={cn(
          'font-display font-semibold',
          headingSize,
          tone === 'dark' ? 'text-ivory' : 'text-charcoal'
        )}
      >
        {title}
      </Tag>
      {description && (
        <p
          className={cn(
            'mt-4 text-[1rem] leading-[1.68] sm:text-[1.0625rem]',
            tone === 'dark' ? 'text-ivory/80' : 'text-muted'
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
