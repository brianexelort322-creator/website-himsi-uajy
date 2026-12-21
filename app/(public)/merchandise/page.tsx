import PageHeader from '@/components/public/PageHeader';
import MerchandiseSection from '@/components/public/MerchandiseSection';
import { getMerchandise, getSiteSettings } from '@/lib/queries/public';
import { createPageMetadata } from '@/lib/site';

export const revalidate = 300;

export const metadata = createPageMetadata({
  title: 'Merchandise',
  description:
    'Katalog merchandise resmi HIMSI UAJY Kabinet Red Warriors 2026/2027, dikelola Divisi Usaha Dana.',
  path: '/merchandise',
});

export default async function MerchandisePage() {
  const [items, settings] = await Promise.all([getMerchandise(), getSiteSettings()]);

  return (
    <div className="bg-surface">
      <PageHeader
        title="Merchandise & Pre-Order Resmi"
        description={`Katalog merchandise resmi HIMSI UAJY ${settings.cabinet_name} ${settings.period_label}. Dikelola Divisi Usaha Dana (USDA); pemesanan diarahkan ke Google Form atau WhatsApp resmi.`}
        section="Merchandise"
      />

      <section className="mx-auto max-w-[1280px] px-5 py-10 lg:px-8">
        <MerchandiseSection items={items} />
      </section>
    </div>
  );
}
