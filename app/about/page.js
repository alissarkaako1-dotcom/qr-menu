import Hero from '@/components/common/Hero';
import AboutClient from '@/components/about/AboutClient';

export default function AboutPage() {
  return (
    <div>
      <Hero 
        badge="من نحن" 
        title="قصة مطعمنا" 
        description="نصنع لكم تجربة طعام فرنسية أصيلة." 
        image="/images/about-bg.jpg" 
      />
      <AboutClient />
    </div>
  );
}