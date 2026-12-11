import Hero from '@/components/common/Hero';
import QRClient from '@/components/qr/QRClient';

export default function QRPage() {
  return (
    <div>
      <Hero badge="رمز المنيو" title="امسح الرمز" description="افتح المنيو مباشرة على هاتفك." image="/images/qr-bg.jpg" />
      <QRClient />
    </div>
  );
}