'use client';

import { useState } from 'react';
import { FaGift, FaStar, FaWineGlassAlt, FaUtensils, FaPhoneAlt, FaTimes } from 'react-icons/fa';

export default function OffersClient() {
  const [showModal, setShowModal] = useState(false);
  const [selectedOffer, setSelectedOffer] = useState("");

  const offers = [
    { 
      id: 1, 
      title: "ليلة باريسية", 
      desc: "عشاء رومانسي لشخصين يشمل مقبلات، طبق رئيسي، وحلوى فرنسية مع خصم 20%.", 
      icon: <FaWineGlassAlt className="text-5xl text-[var(--accent-gold)] group-hover:scale-110 transition-transform duration-300" /> 
    },
    { 
      id: 2, 
      title: "غداء رجال الأعمال", 
      desc: "وجبة غداء سريعة وفاخرة (طبق رئيسي + مشروب) من الأحد للخميس بسعر خاص.", 
      icon: <FaUtensils className="text-5xl text-[var(--accent-gold)] group-hover:scale-110 transition-transform duration-300" /> 
    },
    { 
      id: 3, 
      title: "احتفال بعيد ميلادك", 
      desc: "احجز طاولتك مسبقاً واحصل على كيكة فرنسية مجانية وشمعة احتفال.", 
      icon: <FaGift className="text-5xl text-[var(--accent-gold)] group-hover:scale-110 transition-transform duration-300" /> 
    },
  ];

  const handleBookClick = (offerTitle) => {
    setSelectedOffer(offerTitle);
    setShowModal(true);
  };

  return (
    <div className="relative">
      <div className="max-w-7xl mx-auto py-24 px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        {offers.map((offer) => (
          <div 
            key={offer.id} 
            className="bg-[var(--bg-surface)] p-10 rounded-3xl border border-[var(--border-subtle)] flex flex-col items-center text-center group cursor-pointer transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(198,166,100,0.15)] hover:border-[var(--accent-gold)]"
          >
            <div className="mb-6 p-4 rounded-full bg-[var(--bg-main)] border border-[var(--border-subtle)] group-hover:border-[var(--accent-gold)] transition-colors">
              {offer.icon}
            </div>
            
            <h3 className="text-2xl font-bold text-[var(--text-heading)] mb-3 group-hover:text-[var(--accent-gold)] transition-colors">
              {offer.title}
            </h3>
            
            <p className="text-[var(--text-body)] mb-8 leading-relaxed flex-grow">
              {offer.desc}
            </p>
            
            <button 
              onClick={() => handleBookClick(offer.title)}
              className="text-[var(--bg-main)] bg-[var(--accent-gold)] font-bold flex items-center justify-center gap-2 px-8 py-3 rounded-xl hover:shadow-[0_0_20px_rgba(198,166,100,0.4)] transition-all duration-300 hover:scale-105 w-full"
            >
              احجز الآن <FaStar />
            </button>
          </div>
        ))}
      </div>

      {/* النافذة المنبثقة (Modal) */}
      {showModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-[var(--bg-surface)] border border-[var(--accent-gold)] rounded-3xl p-8 max-w-md w-full text-center relative shadow-[0_0_50px_rgba(198,166,100,0.2)] animate-in fade-in zoom-in duration-300">
            
            {/* زر الإغلاق */}
            <button 
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4 text-[var(--text-body)] hover:text-[var(--accent-gold)] transition-colors"
            >
              <FaTimes size={24} />
            </button>

            <div className="w-20 h-20 bg-[var(--bg-main)] border-2 border-[var(--accent-gold)] rounded-full flex items-center justify-center mx-auto mb-6">
              <FaPhoneAlt className="text-3xl text-[var(--accent-gold)]" />
            </div>

            <h3 className="text-2xl font-bold text-[var(--text-heading)] mb-2">للحجز والاستفسار</h3>
            <p className="text-[var(--accent-gold)] mb-6">عرض: {selectedOffer}</p>
            
            <p className="text-[var(--text-body)] text-sm mb-6">
              يرجى الاتصال بنا مباشرة لحجز طاولتك وتأكيد العرض:
            </p>

            <a 
              href="tel:+963110000000" 
              className="block w-full bg-[var(--accent-gold)] text-[var(--bg-main)] font-black text-xl py-4 rounded-xl hover:shadow-[0_0_20px_rgba(198,166,100,0.5)] transition-all duration-300 tracking-wider"
              dir="ltr"
            >
              +963 11 000 0000
            </a>
          </div>
        </div>
      )}
    </div>
  );
}