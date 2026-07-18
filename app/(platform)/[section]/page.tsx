'use client';

import { notFound, useParams } from 'next/navigation';
import { ModuleSections } from '@/components/modules/module-sections';
import { sectionMap } from '@/lib/mock-data';

export default function SectionPage() {
  const params = useParams<{ section: string }>();
  const config = sectionMap[params.section];

  if (!config) {
    notFound();
  }

  return <ModuleSections config={config} />;
}
