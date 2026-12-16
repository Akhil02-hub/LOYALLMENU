import * as React from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'light' | 'lightOutline' | 'amber';
type ButtonSize = 'sm' | 'md' | 'lg';

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    'bg-forest text-ivory border border-forest hover:bg-forest-hover hover:border-forest-hover active:translate-y-[0.5px]',
  secondary:
    'bg-transparent text-forest border border-forest/35 hover:border-forest hover:bg-forest-tint active:translate-y-[0.5px]',
  ghost:
    'bg-transparent text-charcoal border border-transparent hover:bg-ivory-subtle hover:text-forest',
  light:
    'bg-ivory text-forest border border-ivory hover:bg-white active:translate-y-[0.5px] focus-on-dark',
  lightOutline:
    'bg-transparent text-ivory border border-ivory/35 hover:border-ivory hover:bg-ivory/10 active:translate-y-[0.5px] focus-on-dark',
  amber:
    'bg-amberbrand text-charcoal border border-amberbrand hover:bg-amberbrand-light hover:border-amberbrand-light active:translate-y-[0.5px] focus-on-dark',
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'h-9 px-3.5 text-[0.8125rem] gap-1.5',
  md: 'h-11 px-5 text-[0.875rem] gap-2',
  lg: 'h-12 px-6 text-[0.9375rem] gap-2.5',
};

const baseStyles =
  'inline-flex items-center justify-center rounded-[3px] font-medium tracking-[-0.005em] whitespace-nowrap transition-[background-color,border-color,color,transform] duration-200 ease-editorial disabled:opacity-55 disabled:pointer-events-none cursor-pointer select-none';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', fullWidth = false, type = 'button', ...props }, ref) => {
    return (
      <button
        ref={ref}
        type={type}
        className={cn(baseStyles, variantStyles[variant], sizeStyles[size], fullWidth && 'w-full', className)}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';

export interface ButtonLinkProps extends React.ComponentPropsWithoutRef<typeof Link> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
}

export function ButtonLink({
  className,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      className={cn(baseStyles, variantStyles[variant], sizeStyles[size], fullWidth && 'w-full', className)}
      {...props}
    />
  );
}
