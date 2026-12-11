import Hero from '@/components/common/Hero';
import OffersClient from '@/components/offers/OffersClient';

export default function OffersPage() {
  return (
    <div>
      <Hero badge="عروضنا" title="عروض حصرية" description="استمتع بأفضل العروض." image="/images/featured-bg.jpg" />
      <OffersClient />
    </div>
  );
}