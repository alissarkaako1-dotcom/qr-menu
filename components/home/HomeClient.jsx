'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { FaStar, FaUtensils, FaWineGlassAlt, FaArrowLeft, FaPlay, FaGift, FaQrcode, FaTimes } from 'react-icons/fa';
import { QRCodeCanvas } from 'qrcode.react';

export default function HomeClient() {
    const [showQR, setShowQR] = useState(false);

    const featuredDishes = [
        { id: 1, name: 'ستيك بالفلفل', desc: 'ستيك بقري مع صوص الفلفل الكريمي', price: 24, image: '/images/steak.jpg' },
        { id: 2, name: 'شوربة البصل', desc: 'شوربة كلاسيكية بالجبن والبقسماط', price: 8, image: '/images/soup.jpg' },
        { id: 3, name: 'كريم بروليه', desc: 'حلوى فرنسية بطبقة كراميل مقرمشة', price: 9, image: '/images/creme-brulee.jpg' },
    ];

    const offers = [
        { id: 1, title: 'عشاء رومانسي', desc: 'خصم 20% على عشاء شخصين', icon: <FaWineGlassAlt /> },
        { id: 2, title: 'غداء رجال الأعمال', desc: 'طبق رئيسي + مشروب بسعر خاص', icon: <FaUtensils /> },
        { id: 3, title: 'احتفال ميلاد', desc: 'كيكة مجانية مع الحجز المسبق', icon: <FaGift /> },
    ];

    const floatingEmojis = [
        { emoji: '🧸', top: '10%', left: '5%', delay: 0, duration: 6 },
        { emoji: '🧸', top: '20%', left: '85%', delay: 1, duration: 7 },
        { emoji: '🧸', top: '60%', left: '10%', delay: 2, duration: 5 },
        { emoji: '🧸', top: '70%', left: '90%', delay: 0.5, duration: 8 },
        { emoji: '🧸', top: '40%', left: '50%', delay: 1.5, duration: 6 },
        { emoji: '🧸', top: '80%', left: '40%', delay: 2.5, duration: 7 },
        { emoji: '🧸', top: '15%', left: '60%', delay: 3, duration: 5 },
        { emoji: '🧸', top: '50%', left: '80%', delay: 0.8, duration: 9 },
    ];

    const menuUrl = "http://localhost:3000/menu";

    return (
        <div dir="rtl" className="bg-[var(--bg-main)] overflow-hidden font-sans relative">
            
            {/* طبقة الدباديب الطايرة */}
            <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
                {floatingEmojis.map((item, index) => (
                    <motion.div
                        key={index}
                        className="absolute text-4xl md:text-6xl opacity-20"
                        style={{ top: item.top, left: item.left }}
                        animate={{ y: [0, -30, 0, 30, 0], rotate: [0, 10, -10, 0] }}
                        transition={{ duration: item.duration, repeat: Infinity, ease: "easeInOut", delay: item.delay }}
                    >
                        {item.emoji}
                    </motion.div>
                ))}
            </div>

            {/* ===== 1. Hero Section ===== */}
            <section className="relative h-screen flex items-center justify-center overflow-hidden z-10">
                <Image src="/images/home-bg.jpg" alt="Notre Histoire" fill className="object-cover opacity-30 scale-105" priority />
                <div className="absolute inset-0 bg-gradient-to-b from-[var(--bg-main)]/80 via-[var(--bg-main)]/50 to-[var(--bg-main)]"></div>

                <div className="relative z-10 container mx-auto px-6 text-center max-w-5xl">
                    
                    {/* اللوجو بعد التعديل (حجم أصغر ومسافة فوق) */}
                    <div className="mb-10 mt-12 flex justify-center">
                        <div className="relative w-24 h-24 md:w-32 md:h-32 rounded-full border-4 border-[var(--accent-gold)] p-1 shadow-[0_0_40px_rgba(198,166,100,0.3)] bg-[var(--bg-surface)]/50 backdrop-blur-md overflow-hidden">
                            <Image src="/images/logo.png" alt="Logo" width={128} height={128} className="object-contain w-full h-full rounded-full" priority />
                        </div>
                    </div>
                    
                    <span className="inline-block text-[var(--accent-gold)] font-bold text-lg tracking-[0.3em] uppercase mb-6 drop-shadow-md">
                        L'ART DE LA GASTRONOMIE
                    </span>

                    <h1 className="text-5xl sm:text-6xl md:text-8xl font-black leading-tight mb-8 text-[var(--text-heading)] drop-shadow-2xl">
                        نُقَدِّمُ لَكُمْ <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--accent-gold)] to-[#F4EFE6]">
                            قِصَّةً تُرْوَى
                        </span>
                    </h1>
                    
                    <p className="text-xl md:text-2xl text-[var(--text-body)] max-w-3xl mx-auto mb-12 leading-relaxed font-medium drop-shadow-lg">
                        تجربة طعام فرنسية فاخرة تدمج بين أصالة المطبخ ودفء الضيافة، لتصنع معنا ذكريات لا تُنسى على كل طاولة.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
                        <Link href="/menu" className="group relative px-10 py-5 bg-[var(--accent-gold)] text-[var(--bg-main)] font-black text-lg rounded-full overflow-hidden shadow-[0_0_30px_rgba(198,166,100,0.4)] hover:scale-105 transition-all duration-300">
                            <span className="relative z-10 flex items-center gap-3">
                                اكتشف المنيو <FaArrowLeft className="group-hover:-translate-x-2 transition-transform" />
                            </span>
                        </Link>
                        <Link href="/about" className="flex items-center gap-4 px-8 py-4 text-[var(--text-heading)] font-bold text-lg hover:text-[var(--accent-gold)] transition-colors group">
                            <span className="w-14 h-14 rounded-full border-2 border-[var(--border-subtle)] flex items-center justify-center group-hover:border-[var(--accent-gold)] transition-colors">
                                <FaPlay className="ml-1 text-sm" />
                            </span>
                            قصتنا
                        </Link>
                    </div>
                </div>
            </section>

            {/* ===== 2. Story Section ===== */}
            <section className="py-32 px-6 relative bg-[var(--bg-surface)] z-10">
                <div className="container mx-auto max-w-6xl">
                    <div className="flex flex-col lg:flex-row items-center gap-16">
                        <div className="lg:w-1/2 relative group">
                            <div className="absolute -inset-2 bg-gradient-to-r from-[var(--accent-gold)] to-[var(--accent-wine)] rounded-3xl blur opacity-30 group-hover:opacity-60 transition duration-700"></div>
                            <div className="relative rounded-3xl overflow-hidden border border-[var(--border-subtle)]">
                                <img src="/images/about-bg.jpg" alt="عن المطعم" className="w-full h-[500px] object-cover transform group-hover:scale-105 transition-transform duration-700" />
                            </div>
                        </div>

                        <div className="lg:w-1/2 space-y-8">
                            <div className="flex items-center gap-4">
                                <span className="w-12 h-[2px] bg-[var(--accent-gold)]"></span>
                                <span className="text-[var(--accent-gold)] font-bold tracking-widest text-sm uppercase">Our Story</span>
                            </div>
                            
                            <h2 className="text-4xl md:text-6xl font-black text-[var(--text-heading)] leading-tight">
                                قِصَّتُنَا: <br />
                                <span className="text-[var(--accent-gold)]">شَغَفٌ</span> وَإِبْدَاعٌ
                            </h2>
                            
                            <p className="text-[var(--text-body)] text-xl leading-loose">
                                في عام 2026، قررنا أن نفتح أبواب "قصتنا" ليس كمجرد مطعم، بل كمساحة تجمع بين شغف الطهي الفرنسي ودفء الضيافة العربية. كل طبق نقدمه هو فصل من فصول حكايتنا، وكل تفصيل صُمم ليروي لكم قصة حبنا للطعام الأصيل والفخامة الهادئة.
                            </p>
                            
                            <Link href="/about" className="inline-flex items-center gap-3 text-[var(--accent-gold)] font-bold text-lg hover:gap-5 transition-all duration-300">
                                اقرأ المزيد عنا <FaArrowLeft />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* ===== 3. Featured Dishes ===== */}
            <section className="py-32 px-6 bg-[var(--bg-main)] relative z-10">
                <div className="container mx-auto max-w-7xl">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                        <div>
                            <span className="text-[var(--accent-gold)] font-bold tracking-widest text-sm uppercase mb-3 block">Chef's Choice</span>
                            <h2 className="text-4xl md:text-6xl font-black text-[var(--text-heading)]">أَطْبَاقُنَا <span className="text-[var(--accent-gold)]">المُمَيَّزَة</span></h2>
                        </div>
                        <Link href="/menu" className="px-8 py-3 rounded-full border border-[var(--accent-gold)] text-[var(--accent-gold)] font-bold hover:bg-[var(--accent-gold)] hover:text-[var(--bg-main)] transition-all duration-300">
                            تصفح الكل
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                        {featuredDishes.map((dish) => (
                            <div key={dish.id} className="group relative bg-[var(--bg-surface)] rounded-[2rem] overflow-hidden border border-[var(--border-subtle)] hover:border-[var(--accent-gold)]/50 transition-all duration-500 hover:-translate-y-4 hover:shadow-[0_20px_50px_rgba(198,166,100,0.15)]">
                                <div className="h-72 relative overflow-hidden">
                                    <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-surface)] to-transparent z-10"></div>
                                    <img src={dish.image} alt={dish.name} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
                                    <span className="absolute top-6 right-6 z-20 bg-[var(--accent-gold)] text-[var(--bg-main)] font-black text-sm px-4 py-1.5 rounded-full shadow-lg">${dish.price}</span>
                                </div>
                                <div className="p-8 relative z-20 -mt-10">
                                    <h3 className="text-2xl font-black text-[var(--text-heading)] mb-3 group-hover:text-[var(--accent-gold)] transition-colors">{dish.name}</h3>
                                    <p className="text-[var(--text-body)] text-sm leading-relaxed mb-6">{dish.desc}</p>
                                    <div className="w-full h-[1px] bg-[var(--border-subtle)] mb-6"></div>
                                    <Link href="/menu" className="flex justify-between items-center text-[var(--accent-gold)] font-bold text-sm">
                                        <span>أضف للطلب</span>
                                        <span className="w-8 h-8 rounded-full bg-[var(--bg-main)] flex items-center justify-center group-hover:bg-[var(--accent-gold)] group-hover:text-[var(--bg-main)] transition-colors"><FaArrowLeft /></span>
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ===== 4. Offers Section ===== */}
            <section className="py-32 px-6 bg-[var(--bg-surface)] relative z-10">
                <div className="container mx-auto max-w-6xl">
                    <div className="text-center mb-16">
                        <span className="text-[var(--accent-gold)] font-bold tracking-widest text-sm uppercase mb-3 block">Special Offers</span>
                        <h2 className="text-4xl md:text-6xl font-black text-[var(--text-heading)]">عُرُوضُنَا <span className="text-[var(--accent-gold)]">الحَصْرِيَّة</span></h2>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {offers.map((offer) => (
                            <div key={offer.id} className="group flex flex-col items-center text-center p-10 rounded-3xl bg-[var(--bg-main)] border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] transition-all duration-300 hover:-translate-y-2">
                                <div className="w-20 h-20 rounded-full bg-[var(--bg-surface)] text-[var(--accent-gold)] flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-[var(--accent-gold)] group-hover:text-[var(--bg-main)] transition-all duration-500 shadow-lg text-3xl">
                                    {offer.icon}
                                </div>
                                <h3 className="text-2xl font-bold text-[var(--text-heading)] mb-3">{offer.title}</h3>
                                <p className="text-[var(--text-body)] text-sm leading-relaxed mb-8 flex-grow">{offer.desc}</p>
                                <Link href="/offers" className="w-full py-3 rounded-xl border border-[var(--accent-gold)] text-[var(--accent-gold)] font-bold hover:bg-[var(--accent-gold)] hover:text-[var(--bg-main)] transition-all duration-300">
                                    احجز الآن
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ===== 5. QR Box Section (جديد) ===== */}
            <section className="py-20 px-6 bg-[var(--bg-main)] relative z-10">
                <div className="container mx-auto max-w-4xl">
                    <div 
                        onClick={() => setShowQR(true)}
                        className="group cursor-pointer bg-gradient-to-r from-[var(--bg-surface)] to-[var(--bg-main)] border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 transition-all duration-500 hover:shadow-[0_0_40px_rgba(198,166,100,0.15)] relative overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--accent-gold)]/5 rounded-full blur-3xl group-hover:bg-[var(--accent-gold)]/10 transition-colors"></div>

                        <div className="text-right z-10">
                            <h3 className="text-2xl md:text-3xl font-black text-[var(--text-heading)] mb-3 group-hover:text-[var(--accent-gold)] transition-colors">
                                امسح الكود واكتشف المنيو
                            </h3>
                            <p className="text-[var(--text-body)] text-lg max-w-md">
                                وجه كاميرا هاتفك نحو الرمز لفتح قائمة الطعام الرقمية مباشرة.
                            </p>
                        </div>

                        <div className="w-20 h-20 md:w-24 md:h-24 bg-[var(--accent-gold)]/10 rounded-2xl flex items-center justify-center text-[var(--accent-gold)] group-hover:scale-110 group-hover:bg-[var(--accent-gold)] group-hover:text-[var(--bg-main)] transition-all duration-500 z-10 border border-[var(--accent-gold)]/30">
                            <FaQrcode size={40} />
                        </div>
                    </div>
                </div>
            </section>

            {/* ===== 6. CTA Section ===== */}
            <section className="py-32 px-6 relative overflow-hidden bg-[var(--bg-main)] z-10">
                <div className="relative z-10 container mx-auto max-w-4xl text-center">
                    <h2 className="text-4xl md:text-6xl font-black mb-8 text-[var(--text-heading)] leading-tight">
                        لِنَبْدَأْ فَصْلاً جَدِيداً مِنْ <br />
                        <span className="text-[var(--accent-gold)]">قِصَّتِنَا</span>
                    </h2>
                    <p className="text-xl text-[var(--text-body)] max-w-2xl mx-auto mb-12">
                        تواصل معنا اليوم لحجز طاولتك، أو للاستفسار عن عروضنا وخدماتنا.
                    </p>
                    <Link href="/contact" className="inline-flex items-center gap-3 px-12 py-5 bg-[var(--accent-gold)] text-[var(--bg-main)] font-black rounded-full text-xl hover:scale-105 transition-all duration-300 shadow-[0_0_40px_rgba(198,166,100,0.4)]">
                        تواصل معنا الآن <FaArrowLeft />
                    </Link>
                </div>
            </section>

            {/* نافذة الـ QR المنبثقة */}
            <AnimatePresence>
                {showQR && (
                    <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100] flex items-center justify-center p-4"
                        onClick={() => setShowQR(false)}
                    >
                        <motion.div 
                            initial={{ scale: 0.9, y: 20 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.9, y: 20 }}
                            onClick={(e) => e.stopPropagation()}
                            className="bg-[var(--bg-surface)] border-2 border-[var(--accent-gold)] rounded-[2rem] p-10 max-w-sm w-full relative shadow-[0_0_50px_rgba(198,166,100,0.3)] flex flex-col items-center text-center"
                        >
                            <button 
                                onClick={() => setShowQR(false)}
                                className="absolute top-4 right-4 text-[var(--text-body)] hover:text-red-500 transition-colors"
                            >
                                <FaTimes size={24} />
                            </button>

                            <h3 className="text-2xl font-black text-[var(--text-heading)] mb-2">منيو قصتنا</h3>
                            <p className="text-[var(--accent-gold)] text-sm mb-8 font-bold">امسح الرمز لفتح المنيو</p>

                            <div className="bg-white p-4 rounded-xl shadow-lg">
                                <QRCodeCanvas value={menuUrl} size={200} level={"H"} includeMargin={true} />
                            </div>

                            <p className="mt-8 text-[var(--text-body)] text-xs">
                                أو قم بزيارة الرابط مباشرة: <br/>
                                <span className="text-[var(--text-heading)] font-bold mt-1 inline-block bg-[var(--bg-main)] px-3 py-1 rounded-md">localhost:3000/menu</span>
                            </p>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

        </div>
    );
}