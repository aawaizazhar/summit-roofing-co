import Link from 'next/link';
import React from 'react';
import { IconArrowUr } from '@/components/ui/SummitIcons';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'phone';
export type ButtonSize = 'sm' | 'md';

interface SharedButtonProps {
  variant?: ButtonVariant;
  inverse?: boolean;
  size?: ButtonSize;
  block?: boolean;
  loading?: boolean;
  disabled?: boolean;
  icon?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

export type ButtonProps = SharedButtonProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'className'>;

export type ButtonLinkProps = SharedButtonProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'children' | 'className'> & {
    href: string;
  };

function buildButtonClasses({
  variant = 'primary',
  inverse = false,
  size = 'md',
  block = false,
  className = '',
}: Pick<
  SharedButtonProps,
  'variant' | 'inverse' | 'size' | 'block' | 'className'
>): string {
  return [
    'btn',
    `btn--${variant}`,
    size === 'sm' ? 'btn--sm' : '',
    block ? 'btn--block' : '',
    inverse ? 'btn--inverse' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');
}

function PitchGlyph() {
  return (
    <svg
      className="btn-pitch-glyph"
      viewBox="0 0 18 9"
      aria-hidden="true"
    >
      <path d="M1 8 L9 2 L17 8" />
    </svg>
  );
}

function GhostRule() {
  return (
    <svg
      className="ghost-rule"
      viewBox="0 0 180 7"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      {/* 4:12 pitch kick at end of underline (run 18, rise 6) */}
      <path d="M 0 6 H 162 L 180 0.5" />
    </svg>
  );
}

function renderInnerContent({
  variant,
  loading,
  icon,
  children,
}: Pick<SharedButtonProps, 'variant' | 'loading' | 'icon' | 'children'>) {
  return (
    <>
      {variant === 'phone' ? (
        <span className="phone-dot" aria-hidden="true" />
      ) : null}
      {loading ? <span className="btn-spinner" aria-hidden="true" /> : null}
      <span>{children}</span>
      {icon ? (
        icon
      ) : variant === 'primary' ? (
        <PitchGlyph />
      ) : variant === 'ghost' ? (
        <IconArrowUr />
      ) : null}
      {variant === 'ghost' ? <GhostRule /> : null}
    </>
  );
}

export function Button({
  variant = 'primary',
  inverse = false,
  size = 'md',
  block = false,
  loading = false,
  disabled = false,
  icon,
  children,
  className = '',
  type = 'button',
  ...rest
}: ButtonProps) {
  const classes = buildButtonClasses({
    variant,
    inverse,
    size,
    block,
    className,
  });

  return (
    <button
      type={type}
      className={classes}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...rest}
    >
      {renderInnerContent({ variant, loading, icon, children })}
    </button>
  );
}

export function ButtonLink({
  href,
  variant = 'primary',
  inverse = false,
  size = 'md',
  block = false,
  loading = false,
  disabled = false,
  icon,
  children,
  className = '',
  onClick,
  ...rest
}: ButtonLinkProps) {
  const classes = buildButtonClasses({
    variant,
    inverse,
    size,
    block,
    className,
  });

  const isExternalProtocol =
    href.startsWith('tel:') ||
    href.startsWith('mailto:') ||
    href.startsWith('http');

  const content = renderInnerContent({ variant, loading, icon, children });

  if (isExternalProtocol || href.startsWith('#')) {
    return (
      <a
        href={href}
        className={classes}
        aria-disabled={disabled || loading || undefined}
        onClick={onClick}
        {...rest}
      >
        {content}
      </a>
    );
  }

  return (
    <Link
      href={href}
      className={classes}
      aria-disabled={disabled || loading || undefined}
      onClick={onClick}
      {...rest}
    >
      {content}
    </Link>
  );
}
