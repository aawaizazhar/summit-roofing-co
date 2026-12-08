'use client';

import React from 'react';
import type { ServiceSlug } from '@/types/roofing';
import { useSite } from '@/components/providers/SiteContext';
import { ButtonLink, type ButtonSize, type ButtonVariant } from '@/components/ui/Button';

export default function EstimateSheetButtonLink({
  href,
  variant = 'primary',
  size = 'md',
  inverse = false,
  className,
  modalParams,
  projectKey,
  serviceKey,
  directLinks = false,
  children,
}: {
  href: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  inverse?: boolean;
  className?: string;
  modalParams?: Record<string, string>;
  projectKey?: string;
  serviceKey?: ServiceSlug;
  directLinks?: boolean;
  children: React.ReactNode;
}) {
  const { openEstimateSheet, openProjectSheet, openServiceSheet } = useSite();

  return (
    <ButtonLink
      variant={variant}
      size={size}
      inverse={inverse}
      className={className}
      href={href}
      onClick={
        directLinks
          ? undefined
          : (e) => {
              e.preventDefault();
              if (projectKey) {
                openProjectSheet(projectKey);
              } else if (serviceKey) {
                openServiceSheet(serviceKey);
              } else {
                openEstimateSheet(modalParams);
              }
            }
      }
    >
      {children}
    </ButtonLink>
  );
}
