import SettingsForm from '@/components/admin/SettingsForm';
import { requirePageAccess } from '@/lib/admin/guard';
import { fetchAdminRows } from '@/lib/admin/queries';
import { saveSettings } from './actions';

export default async function Page() {
  await requirePageAccess('pengaturan');
  const settingsRes = await fetchAdminRows('site_settings');

  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-6 sm:px-6 lg:px-8">
      <SettingsForm initial={settingsRes.rows[0] ?? null} saveAction={saveSettings} loadError={settingsRes.error} />
    </div>
  );
}
