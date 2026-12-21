import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils/cn';

export type ButtonVariant =
  | 'gold'
  | 'maroon'
  | 'outline'
  | 'outline-light'
  | 'ghost'
  | 'danger';

export type ButtonSize = 'md' | 'lg';

const VARIANT_CLASS: Record<ButtonVariant, string> = {
  gold: 'bg-gold text-maroon hover:bg-gold-hover font-bold btn-gold-sheen',
  maroon: 'bg-maroon text-white hover:bg-maroon-dark font-semibold',
  outline: 'border border-maroon bg-white text-maroon hover:bg-maroon-tint font-semibold',
  'outline-light': 'border-2 border-white/75 bg-transparent text-white hover:bg-white/10 font-semibold',
  ghost: 'bg-transparent text-ink-muted hover:bg-surface-subtle hover:text-ink font-semibold',
  danger: 'border border-status-critical bg-status-critical text-white hover:border-status-critical-dark hover:bg-status-critical-dark font-semibold',
};

const SIZE_CLASS: Record<ButtonSize, string> = {
  md: 'min-h-11 px-4 py-2 text-sm',
  lg: 'min-h-12 px-6 py-3 text-sm',
};

/** Kelas tombol yang dipakai bersama oleh <button> dan <Link>. */
export function buttonClasses(
  variant: ButtonVariant = 'gold',
  size: ButtonSize = 'md',
  className?: string,
): string {
  return cn(
    'inline-flex items-center justify-center gap-2 rounded-lg transition-[background-color,color,transform,border-color] duration-150 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60',
    VARIANT_CLASS[variant],
    SIZE_CLASS[size],
    className,
  );
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  children: ReactNode;
}

export function Button({
  variant = 'gold',
  size = 'md',
  loading = false,
  className,
  children,
  disabled,
  type = 'button',
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonClasses(variant, size, className)}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...rest}
    >
      {loading && (
        <span
          aria-hidden="true"
          className="h-4 w-4 shrink-0 animate-spin rounded-full border-2 border-current border-t-transparent"
        />
      )}
      {children}
    </button>
  );
}
