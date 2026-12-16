import { cn } from '@/lib/utils';

interface QrCodeGraphicProps {
  className?: string;
  fg?: string;
}

/**
 * Clean geometric sample QR illustration for table-tent / product UI mockups.
 */
export function QrCodeGraphic({ className, fg = 'currentColor' }: QrCodeGraphicProps) {
  return (
    <svg
      viewBox="0 0 88 88"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn('h-16 w-16', className)}
      aria-hidden="true"
    >
      {/* Top-left finder */}
      <rect x="4" y="4" width="24" height="24" stroke={fg} strokeWidth="4" />
      <rect x="11" y="11" width="10" height="10" fill={fg} />
      {/* Top-right finder */}
      <rect x="60" y="4" width="24" height="24" stroke={fg} strokeWidth="4" />
      <rect x="67" y="11" width="10" height="10" fill={fg} />
      {/* Bottom-left finder */}
      <rect x="4" y="60" width="24" height="24" stroke={fg} strokeWidth="4" />
      <rect x="11" y="67" width="10" height="10" fill={fg} />
      {/* Data modules */}
      <rect x="36" y="4" width="6" height="6" fill={fg} />
      <rect x="48" y="4" width="6" height="6" fill={fg} />
      <rect x="36" y="16" width="12" height="6" fill={fg} />
      <rect x="42" y="28" width="6" height="12" fill={fg} />
      <rect x="4" y="36" width="6" height="12" fill={fg} />
      <rect x="16" y="36" width="12" height="6" fill={fg} />
      <rect x="22" y="48" width="12" height="6" fill={fg} />
      <rect x="38" y="46" width="12" height="6" fill={fg} />
      <rect x="56" y="36" width="6" height="6" fill={fg} />
      <rect x="68" y="36" width="16" height="6" fill={fg} />
      <rect x="60" y="48" width="12" height="6" fill={fg} />
      <rect x="78" y="48" width="6" height="12" fill={fg} />
      <rect x="36" y="60" width="6" height="12" fill={fg} />
      <rect x="48" y="66" width="12" height="6" fill={fg} />
      <rect x="66" y="60" width="10" height="10" fill={fg} />
      <rect x="36" y="78" width="16" height="6" fill={fg} />
      <rect x="60" y="78" width="6" height="6" fill={fg} />
      <rect x="72" y="72" width="12" height="12" fill={fg} />
    </svg>
  );
}
