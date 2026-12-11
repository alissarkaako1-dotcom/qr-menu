import { FaQuoteRight } from 'react-icons/fa';

export default function StorySection() {
  return (
    <section className="py-24 bg-[var(--bg-surface)] relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <FaQuoteRight className="text-6xl text-[var(--accent-gold)] mx-auto mb-8 opacity-30" />
        
        <h2 className="text-3xl md:text-4xl font-extrabold text-[var(--text-heading)] mb-8 tracking-wide">
          قصتنا.. <span className="text-[var(--accent-gold)]">ماذا عنا؟</span>
        </h2>
        
        <p className="text-[var(--text-body)] text-xl md:text-2xl leading-loose font-medium">
          في عام 2026، لم نفتح مطعماً فحسب، بل فتحنا كتاباً لسرد حكايتنا. في <span className="text-[var(--accent-gold)] font-bold">"Notre Histoire"</span>، نؤمن أن الطعام ليس مجرد وجبة تسد الرمق، بل هو قصة تُروى على طبق. 
          بدأنا رحلتنا بشغف نحو <span className="text-[var(--text-heading)] font-bold">المطبخ الفرنسي الأصيل</span>، وقررنا أن ندمجه مع دفء الضيافة العربية، لنصنع تجربة لا تُنسى. 
          كل مكون نختاره بعناية، وكل طبق نصممه بشغف، ليحكي لكم فصلاً جديداً من قصتنا.
        </p>
      </div>
    </section>
  );
}