'use client';

import { motion } from 'framer-motion';

export default function AboutClient() {
  
  // إعدادات الحركة
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.3 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 80, scale: 0.95 },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: { duration: 0.8, ease: "easeOut" } 
    }
  };

  const sections = [
    {
      id: 1,
      title: "قِصَّتُنَا",
      text: "في عام 2026، قررنا أن نفتح أبواب 'قصتنا' ليس كمجرد مطعم، بل كمساحة تجمع بين شغف الطهي الفرنسي ودفء الضيافة العربية. كل طبق نقدمه هو فصل من فصول حكايتنا، وكل تفصيل صُمم ليروي لكم قصة حبنا للطعام الأصيل والفخامة الهادئة.",
      align: "right"
    },
    {
      id: 2,
      title: "رُؤْيَتُنَا",
      text: "أن نكون الوجهة الأولى في دمشق لكل من يبحث عن الفخامة الهادئة، والذوق الرفيع، والتجارب الرومانسية. نطمح أن نعيد تعريف مفهوم 'العشاء الفاخر' في الشرق، بأن نجمع بين عراقة المطبخ الفرنسي وكرم الضيافة السورية.",
      align: "left"
    },
    {
      id: 3,
      title: "هَدَفُنَا",
      text: "الالتزام بالجودة المطلقة في كل تفصيل، من اختيار المكونات حتى تقديم الطبق. نسعى دائماً لابتكار أطباق تجمع بين الأصالة والحداثة، وتوفير أجواء تجعل كل زائر يشعر وكأنه في بيته الثاني.",
      align: "right"
    }
  ];

  return (
    <div className="relative bg-[var(--bg-main)] py-32 px-6 overflow-hidden font-sans">
      
      {/* خلفيات ضوئية (Glow) */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-[var(--accent-gold)]/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-[var(--accent-wine)]/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="container mx-auto max-w-6xl relative z-10">
        
        {/* العنوان الرئيسي */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-24"
        >
          <span className="text-[var(--accent-gold)] font-bold tracking-[0.3em] uppercase text-sm mb-4 block">
            Our Journey
          </span>
          <h2 className="text-4xl md:text-6xl font-black text-[var(--text-heading)]">
            قِصَّةُ <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--accent-gold)] to-[#F4EFE6]">شَغَف</span>
          </h2>
        </motion.div>

        {/* المربعات */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="space-y-24 md:space-y-32"
        >
          {sections.map((section) => (
            <motion.div 
              key={section.id}
              variants={itemVariants}
              className={`flex flex-col md:flex-row items-center gap-10 ${
                section.align === 'left' ? 'md:flex-row-reverse' : ''
              }`}
            >
              {/* النص (الزجاج الطافي) */}
              <div className="w-full md:w-3/5">
                <div className="relative group p-10 md:p-14 rounded-[2.5rem] bg-[var(--bg-surface)]/40 backdrop-blur-xl border border-[var(--border-subtle)] hover:border-[var(--accent-gold)]/50 transition-all duration-500 hover:shadow-[0_20px_60px_-15px_rgba(198,166,100,0.2)]">
                  
                  {/* رقم الخلفية */}
                  <span className="absolute -top-10 -right-6 text-[10rem] font-black text-[var(--text-heading)]/5 select-none pointer-events-none z-0">
                    0{section.id}
                  </span>

                  <h3 className="text-3xl md:text-4xl font-black text-[var(--text-heading)] mb-6 relative z-10 flex items-center gap-4">
                    <span className="w-12 h-1 bg-[var(--accent-gold)] rounded-full"></span>
                    {section.title}
                  </h3>
                  
                  <p className="text-[var(--text-body)] text-lg md:text-xl leading-loose relative z-10 font-medium">
                    {section.text}
                  </p>
                </div>
              </div>

              {/* الدائرة الفخمة (على الجهة الثانية) */}
              <div className="w-full md:w-2/5 flex justify-center">
                <div className="relative w-48 h-48 md:w-64 md:h-64 rounded-full flex items-center justify-center group">
                  {/* حلقات متوهجة */}
                  <div className="absolute inset-0 rounded-full border border-[var(--accent-gold)]/30 animate-[spin_10s_linear_infinite]"></div>
                  <div className="absolute inset-4 rounded-full border border-[var(--accent-gold)]/50 animate-[spin_15s_linear_infinite_reverse]"></div>
                  
                  {/* قلب الدائرة */}
                  <div className="w-32 h-32 md:w-40 md:h-40 rounded-full bg-gradient-to-br from-[var(--bg-surface)] to-[var(--bg-main)] border-2 border-[var(--accent-gold)] shadow-[0_0_40px_rgba(198,166,100,0.2)] flex items-center justify-center transform group-hover:scale-110 transition-transform duration-500">
                    <span className="text-4xl md:text-5xl font-black text-[var(--accent-gold)]">
                      0{section.id}
                    </span>
                  </div>
                </div>
              </div>

            </motion.div>
          ))}
        </motion.div>

      </div>
    </div>
  );
}