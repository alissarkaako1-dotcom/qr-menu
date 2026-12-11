import Hero from '@/components/common/Hero';
import ContactClient from '@/components/contact/ContactClient';

export default function ContactPage() {
  return (
    <div>
      <Hero 
        badge="تواصل معنا" 
        title="نحن هنا لخدمتك" 
        description="لأي استفسار أو حجز." 
        image="/images/contact-bg.jpg" 
      />
      <ContactClient />
    </div>
  );
}