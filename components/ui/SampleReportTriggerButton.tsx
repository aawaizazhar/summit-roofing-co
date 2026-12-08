'use client';

import { useSite } from '@/components/providers/SiteContext';
import {
  Button,
  type ButtonSize,
  type ButtonVariant,
} from '@/components/ui/Button';
import { IconDoc } from '@/components/ui/SummitIcons';

export default function SampleReportTriggerButton({
  label = 'Open interactive sample report',
  variant = 'primary',
  size = 'sm',
  className,
}: {
  label?: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}) {
  const { openSampleReport } = useSite();

  return (
    <Button
      variant={variant}
      size={size}
      className={className}
      onClick={openSampleReport}
      icon={<IconDoc />}
    >
      {label}
    </Button>
  );
}
