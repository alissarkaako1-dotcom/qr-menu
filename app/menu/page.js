import Hero from '@/components/common/Hero';
import MenuClient from '@/components/menu/MenuClient';

export default function MenuPage() {
  return (
    <div>
      <Hero badge="قائمة الطعام" title="المنيو" description="اكتشف تشكيلتنا الواسعة من الأطباق." image="/images/menu-bg.jpg" />
      <MenuClient />
    </div>
  );
}