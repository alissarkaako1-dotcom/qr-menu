'use client';

import { motion } from 'framer-motion';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaInstagram, FaWhatsapp } from 'react-icons/fa';

export default function ContactClient() {
  return (
    <div className="bg-[var(--bg-main)] relative min-h-screen py-24 px-4 overflow-hidden">
      
      {/* خلفيات ضوئية ناعمة (تعطي عمق فخم) */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[var(--accent-gold)]/5 rounded-full blur-[150px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[var(--accent-wine)]/5 rounded-full blur-[150px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* عنوان الصفحة (اختياري، بس بيعطي فخامة) */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <span className="text-[var(--accent-gold)] font-bold tracking-[0.3em] uppercase text-sm mb-3 block">Contact Us</span>
          <h1 className="text-4xl md:text-5xl font-black text-[var(--text-heading)]">
            نَحْنُ فِي <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--accent-gold)] to-[#F4EFE6]">خِدْمَتِك</span>
          </h1>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          
          {/* قسم المعلومات (تصميم زجاجي) */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="relative bg-[var(--bg-surface)]/60 backdrop-blur-xl p-10 rounded-[2.5rem] border border-[var(--border-subtle)] shadow-2xl overflow-hidden group hover:border-[var(--accent-gold)]/50 transition-all duration-500"
          >
            {/* خط ذهبي ديكور */}
            <div className="absolute top-0 right-0 w-32 h-1 bg-gradient-to-l from-[var(--accent-gold)] to-transparent"></div>

            <h2 className="text-2xl font-bold text-[var(--text-heading)] mb-8 flex items-center gap-3">
              <span className="w-2 h-8 bg-[var(--accent-gold)] rounded-full"></span>
              معلومات الاتصال
            </h2>
            
            <div className="space-y-8">
              <div className="flex items-center gap-5 group/item">
                <div className="w-14 h-14 rounded-2xl bg-[var(--bg-main)] flex items-center justify-center border border-[var(--border-subtle)] group-hover/item:border-[var(--accent-gold)] group-hover/item:shadow-[0_0_20px_rgba(198,166,100,0.2)] transition-all duration-300">
                  <FaMapMarkerAlt className="text-[var(--accent-gold)] text-xl" />
                </div>
                <div>
                  <p className="text-[var(--text-body)] text-sm mb-1">موقعنا</p>
                  <span className="text-[var(--text-heading)] font-bold text-lg group-hover/item:text-[var(--accent-gold)] transition-colors">دمشق، سوريا - شارع المطاعم</span>
                </div>
              </div>

              <div className="flex items-center gap-5 group/item">
                <div className="w-14 h-14 rounded-2xl bg-[var(--bg-main)] flex items-center justify-center border border-[var(--border-subtle)] group-hover/item:border-[var(--accent-gold)] group-hover/item:shadow-[0_0_20px_rgba(198,166,100,0.2)] transition-all duration-300">
                  <FaPhoneAlt className="text-[var(--accent-gold)] text-xl" />
                </div>
                <div>
                  <p className="text-[var(--text-body)] text-sm mb-1">رقم الهاتف</p>
                  <span className="text-[var(--text-heading)] font-bold text-lg group-hover/item:text-[var(--accent-gold)] transition-colors" dir="ltr">+963 11 000 0000</span>
                </div>
              </div>

              <div className="flex items-center gap-5 group/item">
                <div className="w-14 h-14 rounded-2xl bg-[var(--bg-main)] flex items-center justify-center border border-[var(--border-subtle)] group-hover/item:border-[var(--accent-gold)] group-hover/item:shadow-[0_0_20px_rgba(198,166,100,0.2)] transition-all duration-300">
                  <FaEnvelope className="text-[var(--accent-gold)] text-xl" />
                </div>
                <div>
                  <p className="text-[var(--text-body)] text-sm mb-1">البريد الإلكتروني</p>
                  <span className="text-[var(--text-heading)] font-bold text-lg group-hover/item:text-[var(--accent-gold)] transition-colors">info@notrehistoire.com</span>
                </div>
              </div>
            </div>

            {/* أيقونات السوشيال ميديا */}
            <div className="flex gap-4 mt-10 pt-8 border-t border-[var(--border-subtle)]">
              <a href="#" className="w-12 h-12 rounded-xl bg-[var(--bg-main)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-heading)] hover:bg-[var(--accent-gold)] hover:text-[var(--bg-main)] hover:border-[var(--accent-gold)] transition-all duration-300">
                <FaInstagram size={20} />
              </a>
              <a href="#" className="w-12 h-12 rounded-xl bg-[var(--bg-main)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-heading)] hover:bg-[#25D366] hover:text-white hover:border-[#25D366] transition-all duration-300">
                <FaWhatsapp size={20} />
              </a>
            </div>
          </motion.div>
          
          {/* الفورم (تصميم زجاجي) */}
          <motion.form 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative bg-[var(--bg-surface)]/60 backdrop-blur-xl p-10 rounded-[2.5rem] border border-[var(--border-subtle)] shadow-2xl space-y-6 overflow-hidden group hover:border-[var(--accent-gold)]/50 transition-all duration-500"
          >
            {/* خط ذهبي ديكور */}
            <div className="absolute top-0 left-0 w-32 h-1 bg-gradient-to-r from-[var(--accent-gold)] to-transparent"></div>

            <h2 className="text-2xl font-bold text-[var(--text-heading)] mb-8 flex items-center gap-3">
              <span className="w-2 h-8 bg-[var(--accent-gold)] rounded-full"></span>
              أرسل لنا رسالة
            </h2>
            
            <div className="space-y-6">
              <input 
                type="text" 
                placeholder="الاسم الكامل" 
                className="w-full bg-[var(--bg-main)]/50 p-4 rounded-xl border border-[var(--border-subtle)] text-[var(--text-heading)] placeholder-[var(--text-body)] outline-none focus:border-[var(--accent-gold)] focus:shadow-[0_0_15px_rgba(198,166,100,0.2)] transition-all" 
              />
              <input 
                type="email" 
                placeholder="البريد الإلكتروني" 
                className="w-full bg-[var(--bg-main)]/50 p-4 rounded-xl border border-[var(--border-subtle)] text-[var(--text-heading)] placeholder-[var(--text-body)] outline-none focus:border-[var(--accent-gold)] focus:shadow-[0_0_15px_rgba(198,166,100,0.2)] transition-all" 
              />
              <textarea 
                placeholder="رسالتك" 
                rows="5" 
                className="w-full bg-[var(--bg-main)]/50 p-4 rounded-xl border border-[var(--border-subtle)] text-[var(--text-heading)] placeholder-[var(--text-body)] outline-none focus:border-[var(--accent-gold)] focus:shadow-[0_0_15px_rgba(198,166,100,0.2)] transition-all resize-none"
              ></textarea>
            </div>
            
            <button className="w-full bg-[var(--accent-gold)] text-[var(--bg-main)] font-black py-4 rounded-xl shadow-[0_0_20px_rgba(198,166,100,0.3)] hover:shadow-[0_0_30px_rgba(198,166,100,0.5)] hover:scale-[1.02] transition-all duration-300 text-lg">
              إرسال الرسالة
            </button>
          </motion.form>

        </div>
      </div>
    </div>
  );
}