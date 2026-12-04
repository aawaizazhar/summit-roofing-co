'use client';

import { useSite } from '@/components/providers/SiteContext';
import { Button } from '@/components/ui/Button';
import { IconDoc } from '@/components/ui/SummitIcons';

export default function SampleReportTriggerButton({
  label = 'Open interactive sample report',
}: {
  label?: string;
}) {
  const { openSampleReport } = useSite();

  return (
    <Button
      variant="primary"
      size="sm"
      onClick={openSampleReport}
      icon={<IconDoc />}
    >
      {label}
    </Button>
  );
}
