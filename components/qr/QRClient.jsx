'use client';

import { useState } from 'react';
import { QRCodeCanvas } from 'qrcode.react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaQrcode, FaTimes, FaExpand, FaPrint } from 'react-icons/fa';

export default function QRClient() {
    const [isOpen, setIsOpen] = useState(false);
    const menuUrl = "http://localhost:3000/menu"; // رابط المنيو

    return (
        <div className="bg-[var(--bg-main)] min-h-screen flex flex-col items-center justify-center py-24 px-6 relative overflow-hidden">
            
            {/* خلفيات ضوئية */}
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[var(--accent-gold)]/10 rounded-full blur-[120px] pointer-events-none"></div>
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[var(--accent-wine)]/10 rounded-full blur-[120px] pointer-events-none"></div>

            <motion.div 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-center mb-16 relative z-10"
            >
                <span className="text-[var(--accent-gold)] font-bold tracking-[0.3em] uppercase text-sm mb-4 block">Scan & Discover</span>
                <h1 className="text-4xl md:text-6xl font-black text-[var(--text-heading)] mb-6">
                    رَمْزُ <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--accent-gold)] to-[#F4EFE6]">الْمَنِيُو</span>
                </h1>
                <p className="text-[var(--text-body)] text-lg max-w-2xl mx-auto">
                    اضغط على البطاقة أدناه لفتح رمز الاستجابة السريعة (QR) ومسحه بكاميرا هاتفك للوصول إلى قائمة الطعام.
                </p>
            </motion.div>

            {/* البوكس التفاعلي (اللي بيفتح المودال) */}
            <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                whileHover={{ scale: 1.02 }}
                onClick={() => setIsOpen(true)}
                className="group cursor-pointer relative w-full max-w-2xl bg-[var(--bg-surface)]/60 backdrop-blur-xl rounded-[3rem] border border-[var(--border-subtle)] p-12 flex flex-col items-center text-center shadow-[0_0_50px_rgba(0,0,0,0.3)] hover:border-[var(--accent-gold)] transition-all duration-500 z-10 overflow-hidden"
            >
                {/* تأثير لمعة خلف البوكس */}
                <div className="absolute inset-0 bg-gradient-to-br from-[var(--accent-gold)]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                <div className="w-32 h-32 rounded-full bg-[var(--bg-main)] border-2 border-[var(--border-subtle)] flex items-center justify-center mb-8 group-hover:border-[var(--accent-gold)] group-hover:shadow-[0_0_30px_rgba(198,166,100,0.3)] transition-all duration-500 relative">
                    <FaQrcode className="text-5xl text-[var(--accent-gold)] group-hover:scale-110 transition-transform duration-500" />
                    {/* حلقة متوهجة */}
                    <div className="absolute inset-0 rounded-full border border-[var(--accent-gold)]/30 animate-ping opacity-20"></div>
                </div>

                <h2 className="text-3xl font-black text-[var(--text-heading)] mb-3 group-hover:text-[var(--accent-gold)] transition-colors">
                    اضغط لمسح الرمز
                </h2>
                <p className="text-[var(--text-body)]">
                    انقر هنا لعرض رمز الـ QR بشكل واضح وكبير.
                </p>

                <div className="mt-8 flex items-center gap-2 text-[var(--accent-gold)] font-bold text-sm bg-[var(--bg-main)] px-6 py-2 rounded-full border border-[var(--border-subtle)] group-hover:border-[var(--accent-gold)] transition-all">
                    <FaExpand /> عرض الرمز
                </div>
            </motion.div>

            {/* نافذة الـ QR المنبثقة (Modal) */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/80 backdrop-blur-md z-[100] flex items-center justify-center p-4"
                        onClick={() => setIsOpen(false)}
                    >
                        <motion.div 
                            initial={{ scale: 0.9, y: 20 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.9, y: 20 }}
                            onClick={(e) => e.stopPropagation()}
                            className="bg-[var(--bg-surface)] border-2 border-[var(--accent-gold)] rounded-[2rem] p-10 max-w-md w-full relative shadow-[0_0_60px_rgba(198,166,100,0.2)] flex flex-col items-center text-center"
                        >
                            <button 
                                onClick={() => setIsOpen(false)}
                                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[var(--bg-main)] flex items-center justify-center text-[var(--text-body)] hover:text-red-500 hover:bg-red-500/10 transition-colors"
                            >
                                <FaTimes size={20} />
                            </button>

                            <h3 className="text-3xl font-black text-[var(--text-heading)] mb-2">منيو قصتنا</h3>
                            <p className="text-[var(--accent-gold)] text-sm mb-8 font-bold tracking-wider uppercase">Scan To View Menu</p>

                            <div className="bg-white p-4 rounded-2xl shadow-2xl">
                                <QRCodeCanvas value={menuUrl} size={250} level={"H"} includeMargin={true} />
                            </div>

                            <p className="mt-8 text-[var(--text-body)] text-sm">
                                أو قم بزيارة الرابط مباشرة: <br/>
                                <span className="text-[var(--text-heading)] font-bold mt-2 inline-block bg-[var(--bg-main)] px-4 py-2 rounded-lg border border-[var(--border-subtle)]">localhost:3000/menu</span>
                            </p>

                            <button 
                                onClick={() => window.print()}
                                className="mt-6 w-full py-3 rounded-xl bg-[var(--accent-gold)] text-[var(--bg-main)] font-bold flex items-center justify-center gap-2 hover:bg-opacity-90 transition-all"
                            >
                                <FaPrint /> طباعة الرمز
                            </button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

        </div>
    );
}