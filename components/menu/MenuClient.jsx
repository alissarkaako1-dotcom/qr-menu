'use client';

import { useState } from 'react';
import { FaStar, FaTrash, FaEdit, FaTimes, FaSave } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';

export default function MenuClient() {
    const categories = [
        { id: 'all', name: 'الكل' },
        { id: 'appetizers', name: 'مقبلات' },
        { id: 'main', name: 'أطباق رئيسية' },
        { id: 'desserts', name: 'حلويات' },
        { id: 'drinks', name: 'مشروبات' },
    ];

    const initialDishes = [
        { id: 1, category: 'appetizers', name: 'شوربة البصل الفرنسية', desc: 'شوربة كلاسيكية بالجبن والبقسماط', price: 8, image: '/images/soup.jpg', popular: true },
        { id: 2, category: 'appetizers', name: 'سلطة سيزر', desc: 'خس طازج مع دجاج مشوي وصوص خاص', price: 10, image: '/images/salad.jpg', popular: false },
        { id: 3, category: 'main', name: 'ستيك بالفلفل', desc: 'ستيك بقري مع صوص الفلفل الكريمي', price: 24, image: '/images/steak.jpg', popular: true },
        { id: 4, category: 'main', name: 'دجاج مشوي بالأعشاب', desc: 'دجاج مشوي مع خضار سوتيه', price: 18, image: '/images/chicken.jpg', popular: false },
        { id: 5, category: 'desserts', name: 'كريم بروليه', desc: 'حلوى فرنسية بطبقة كراميل مقرمشة', price: 9, image: '/images/creme-brulee.jpg', popular: true },
        { id: 6, category: 'desserts', name: 'إكلير فاخر', desc: 'إكلير محشو بالكريمة الفاخرة', price: 7, image: '/images/eclair.jpg', popular: false },
        { id: 7, category: 'drinks', name: 'عصير برتقال طازج', desc: 'عصير طبيعي 100%', price: 5, image: '/images/orange-juice.jpg', popular: false },
        { id: 8, category: 'drinks', name: 'قهوة فرنسية', desc: 'قهوة مختصة محضرة بعناية', price: 4, image: '/images/coffee.jpg', popular: true },
    ];

    const [dishes, setDishes] = useState(initialDishes);
    const [activeCategory, setActiveCategory] = useState('all');
    
    // حالات التعديل
    const [editingDish, setEditingDish] = useState(null);
    const [editName, setEditName] = useState('');
    const [editDesc, setEditDesc] = useState('');
    const [editPrice, setEditPrice] = useState('');

    // دالة الحذف
    const handleDelete = (id) => {
        if (confirm('هل أنت متأكد من حذف هذا الطبق؟')) {
            setDishes(dishes.filter(dish => dish.id !== id));
        }
    };

    // دالة فتح التعديل
    const handleEditClick = (dish) => {
        setEditingDish(dish);
        setEditName(dish.name);
        setEditDesc(dish.desc);
        setEditPrice(dish.price);
    };

    // دالة حفظ التعديل
    const handleSaveEdit = (e) => {
        e.preventDefault();
        setDishes(dishes.map(d => 
            d.id === editingDish.id 
                ? { ...d, name: editName, desc: editDesc, price: Number(editPrice) } 
                : d
        ));
        setEditingDish(null);
    };

    const filteredDishes = activeCategory === 'all' 
        ? dishes 
        : dishes.filter(dish => dish.category === activeCategory);

    return (
        <div className="bg-[var(--bg-main)] min-h-screen py-20 px-6 font-sans">
            <div className="container mx-auto max-w-7xl">
                
                <div className="text-center mb-16">
                    <span className="text-[var(--accent-gold)] font-bold tracking-[0.3em] uppercase text-sm mb-4 block">Our Menu</span>
                    <h1 className="text-4xl md:text-6xl font-black text-[var(--text-heading)]">قَائِمَةُ <span className="text-[var(--accent-gold)]">الطَّعَام</span></h1>
                </div>

                <div className="flex flex-wrap justify-center gap-4 mb-16">
                    {categories.map((cat) => (
                        <button
                            key={cat.id}
                            onClick={() => setActiveCategory(cat.id)}
                            className={`px-8 py-3 rounded-full font-bold text-lg transition-all duration-300 border-2 ${
                                activeCategory === cat.id
                                    ? 'bg-[var(--accent-gold)] text-[var(--bg-main)] border-[var(--accent-gold)] shadow-[0_0_20px_rgba(198,166,100,0.4)]'
                                    : 'bg-transparent text-[var(--text-heading)] border-[var(--border-subtle)] hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)]'
                            }`}
                        >
                            {cat.name}
                        </button>
                    ))}
                </div>

                <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <AnimatePresence>
                        {filteredDishes.map((dish) => (
                            <motion.div
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.8 }}
                                transition={{ duration: 0.3 }}
                                key={dish.id}
                                className="group relative bg-[var(--bg-surface)] rounded-3xl overflow-hidden border border-[var(--border-subtle)] hover:border-[var(--accent-gold)]/50 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_15px_40px_rgba(198,166,100,0.1)]"
                            >
                                <div className="absolute top-4 left-4 z-20 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    <button 
                                        onClick={() => handleDelete(dish.id)}
                                        className="w-10 h-10 rounded-full bg-red-500/90 text-white flex items-center justify-center hover:bg-red-600 transition-colors shadow-lg backdrop-blur-sm"
                                        title="حذف الطبق"
                                    >
                                        <FaTrash size={14} />
                                    </button>
                                    <button 
                                        onClick={() => handleEditClick(dish)}
                                        className="w-10 h-10 rounded-full bg-[var(--accent-gold)]/90 text-[var(--bg-main)] flex items-center justify-center hover:bg-[var(--accent-gold)] transition-colors shadow-lg backdrop-blur-sm"
                                        title="تعديل الطبق"
                                    >
                                        <FaEdit size={14} />
                                    </button>
                                </div>

                                <div className="relative h-60 overflow-hidden">
                                    <img 
                                        src={dish.image} 
                                        alt={dish.name} 
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                                    />
                                    {dish.popular && (
                                        <span className="absolute bottom-4 right-4 bg-[var(--accent-wine)] text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1 shadow-lg">
                                            <FaStar className="text-[var(--accent-gold)]" /> الأكثر طلباً
                                        </span>
                                    )}
                                </div>

                                <div className="p-6">
                                    <div className="flex justify-between items-start mb-2">
                                        <h3 className="text-xl font-bold text-[var(--text-heading)] group-hover:text-[var(--accent-gold)] transition-colors">
                                            {dish.name}
                                        </h3>
                                        <span className="text-[var(--accent-gold)] font-black text-xl">
                                            ${dish.price}
                                        </span>
                                    </div>
                                    <p className="text-[var(--text-body)] text-sm mb-6 line-clamp-2">
                                        {dish.desc}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>
            </div>

            {/* نافذة التعديل (Modal) */}
            {editingDish && (
                <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-3xl p-8 max-w-md w-full relative shadow-2xl">
                        <button 
                            onClick={() => setEditingDish(null)}
                            className="absolute top-4 right-4 text-[var(--text-body)] hover:text-red-500 transition-colors"
                        >
                            <FaTimes size={20} />
                        </button>

                        <h3 className="text-2xl font-black text-[var(--text-heading)] mb-6 text-center">
                            تعديل الطبق
                        </h3>

                        <form onSubmit={handleSaveEdit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-bold text-[var(--text-body)] mb-1">اسم الطبق</label>
                                <input 
                                    type="text" 
                                    value={editName} 
                                    onChange={(e) => setEditName(e.target.value)}
                                    className="w-full bg-[var(--bg-main)] border border-[var(--border-subtle)] rounded-xl p-3 text-[var(--text-heading)] focus:outline-none focus:border-[var(--accent-gold)]"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-[var(--text-body)] mb-1">الوصف</label>
                                <input 
                                    type="text" 
                                    value={editDesc} 
                                    onChange={(e) => setEditDesc(e.target.value)}
                                    className="w-full bg-[var(--bg-main)] border border-[var(--border-subtle)] rounded-xl p-3 text-[var(--text-heading)] focus:outline-none focus:border-[var(--accent-gold)]"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-[var(--text-body)] mb-1">السعر</label>
                                <input 
                                    type="number" 
                                    value={editPrice} 
                                    onChange={(e) => setEditPrice(e.target.value)}
                                    className="w-full bg-[var(--bg-main)] border border-[var(--border-subtle)] rounded-xl p-3 text-[var(--text-heading)] focus:outline-none focus:border-[var(--accent-gold)]"
                                    required
                                />
                            </div>
                            <button 
                                type="submit"
                                className="w-full py-3 mt-4 rounded-xl bg-[var(--accent-gold)] text-[var(--bg-main)] font-bold flex items-center justify-center gap-2 hover:bg-opacity-90 transition-all"
                            >
                                <FaSave /> حفظ التعديلات
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}