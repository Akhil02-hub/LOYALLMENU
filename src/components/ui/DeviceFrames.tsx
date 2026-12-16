import * as React from 'react';
import { cn } from '@/lib/utils';

interface PhoneFrameProps {
  children: React.ReactNode;
  urlLabel?: string;
  darkSurface?: boolean;
  className?: string;
  screenClassName?: string;
}

export function PhoneFrame({
  children,
  urlLabel,
  darkSurface = false,
  className,
  screenClassName,
}: PhoneFrameProps) {
  return (
    <div
      className={cn(
        'relative rounded-[34px] border-[7px] border-charcoal bg-charcoal p-[1px]',
        darkSurface ? 'shadow-device-dark ring-1 ring-ivory/15' : 'shadow-device ring-1 ring-charcoal/10',
        className
      )}
    >
      {/* Inner screen */}
      <div
        className={cn(
          'relative flex flex-col overflow-hidden rounded-[26px] bg-ivory text-charcoal',
          screenClassName
        )}
      >
        {/* Status bar + subtle pill speaker */}
        <div className="flex shrink-0 items-center justify-between bg-white px-5 pb-1.5 pt-2.5 text-[10px] font-medium text-charcoal">
          <span className="tabular-nums">9:41</span>
          <span className="h-[14px] w-[62px] rounded-full bg-charcoal" aria-hidden="true" />
          <span className="flex items-center gap-1" aria-hidden="true">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-charcoal" />
            <span className="inline-block h-2 w-3.5 rounded-[2px] border border-charcoal p-[1px]">
              <span className="block h-full w-full bg-charcoal" />
            </span>
          </span>
        </div>

        {/* Optional compact browser bar */}
        {urlLabel && (
          <div className="shrink-0 border-b border-line bg-white px-3 pb-2">
            <div className="flex items-center justify-center gap-1.5 rounded-full bg-ivory px-3 py-1 text-[10px] text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-forest" aria-hidden="true" />
              <span className="truncate">{urlLabel}</span>
            </div>
          </div>
        )}

        {/* App content */}
        <div className="flex-1 overflow-hidden">{children}</div>

        {/* Home indicator */}
        <div className="flex shrink-0 justify-center bg-white py-1.5" aria-hidden="true">
          <span className="h-[3px] w-20 rounded-full bg-charcoal/20" />
        </div>
      </div>
    </div>
  );
}

interface LaptopFrameProps {
  children: React.ReactNode;
  urlLabel?: string;
  darkSurface?: boolean;
  className?: string;
  screenClassName?: string;
  showBase?: boolean;
}

export function LaptopFrame({
  children,
  urlLabel = 'kaverikitchen.example',
  darkSurface = false,
  className,
  screenClassName,
  showBase = true,
}: LaptopFrameProps) {
  return (
    <div className={cn('relative w-full', className)}>
      <div
        className={cn(
          'overflow-hidden rounded-t-[14px] border-[7px] border-charcoal bg-charcoal',
          !showBase && 'rounded-b-[14px]',
          darkSurface ? 'shadow-device-dark ring-1 ring-ivory/15' : 'shadow-device ring-1 ring-charcoal/10'
        )}
      >
        {/* Browser chrome */}
        <div className="flex items-center gap-2 border-b border-line bg-ivory-subtle px-3 py-2">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-charcoal/20" />
            <span className="h-2 w-2 rounded-full bg-charcoal/20" />
            <span className="h-2 w-2 rounded-full bg-charcoal/20" />
          </div>
          <div className="mx-auto flex max-w-[260px] flex-1 items-center justify-center gap-1.5 rounded-[3px] border border-line bg-white px-2.5 py-0.5 text-[10px] text-muted">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-forest" aria-hidden="true" />
            <span className="truncate">{urlLabel}</span>
          </div>
          <div className="w-8" aria-hidden="true" />
        </div>

        {/* Viewport */}
        <div className={cn('overflow-hidden bg-ivory text-charcoal', screenClassName)}>
          {children}
        </div>
      </div>

      {showBase && (
        <div className="relative mx-auto h-[10px] w-[104%] -translate-x-[2%] rounded-b-[10px] bg-gradient-to-b from-[#343A36] to-[#202421]">
          <div
            className="mx-auto h-[3px] w-16 rounded-b-full bg-ivory/20"
            aria-hidden="true"
          />
        </div>
      )}
    </div>
  );
}
