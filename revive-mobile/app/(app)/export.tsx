import React from 'react';
import { useRouter } from 'expo-router';
import { SelectiveExport } from '@/features/export/selective-export';
import { Screen } from '@/ui/components';
import { BackHeader } from '@/ui/editorial';

export default function ExportScreen() {
  const router = useRouter();
  return (
    <Screen>
      <BackHeader section="Exportar" onBack={() => router.back()} />
      <SelectiveExport />
    </Screen>
  );
}
