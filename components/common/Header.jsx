'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import { FaWhatsapp } from 'react-icons/fa';

const navLinks = [
    { name: 'الرئيسية', href: '/' },
    { name: 'من نحن', href: '/about' },
    { name: 'المنيو', href: '/menu' },
    { name: 'العروض', href: '/offers' },
    { name: 'تواصل معنا', href: '/contact' },
    { name: 'QR Code', href: '/qr' },
];

export default function Header() {
    const pathname = usePathname();
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const isActiveLink = (href) => {
        if (href === '/') return pathname === href;
        return pathname.startsWith(href);
    };

    return (
        <>
            <nav className="bg-[var(--bg-surface)] text-[var(--text-heading)] shadow-lg sticky top-0 z-50 border-b border-[var(--border-subtle)]">
                <div className="container mx-auto px-4 h-20 flex justify-between items-center">
                    
                    {/* اللوجو */}
                    <Link href="/" className="flex items-center shrink-0">
                        <Image
                            src="/images/logo.png"
                            alt="Notre Histoire Logo"
                            width={55}
                            height={55}
                            className="w-12 h-12 md:w-14 md:h-14 object-contain rounded-full border-2 border-[var(--accent-gold)]"
                            priority
                        />
                    </Link>

                    {/* قائمة سطح المكتب */}
                    <div className="hidden md:flex items-center gap-6 font-semibold">
                        {navLinks.map((link) => {
                            const isActive = isActiveLink(link.href);
                            return (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className={`transition-all duration-300 ${
                                        isActive
                                            ? 'text-[var(--accent-gold)] drop-shadow-[0_0_8px_rgba(198,166,100,0.8)]'
                                            : 'hover:text-[var(--accent-gold)]'
                                    }`}
                                >
                                    {link.name}
                                </Link>
                            );
                        })}
                    </div>

                    {/* زر الهامبرغر للجوال */}
                    <button
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="md:hidden text-[var(--accent-gold)] p-2 focus:outline-none"
                        aria-label="تبديل القائمة"
                    >
                        <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            {isMenuOpen ? (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            ) : (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            )}
                        </svg>
                    </button>
                </div>

                {/* القائمة المنسدلة للجوال */}
                <div
                    className={`md:hidden transition-all duration-300 ease-in-out overflow-hidden ${
                        isMenuOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
                    }`}
                >
                    <div className="px-4 pt-2 pb-6 space-y-1 bg-[var(--bg-surface)] border-t border-[var(--border-subtle)]">
                        {navLinks.map((link) => {
                            const isActive = isActiveLink(link.href);
                            return (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    onClick={() => setIsMenuOpen(false)}
                                    className={`block px-4 py-3 rounded-xl text-lg font-bold transition-colors ${
                                        isActive
                                            ? 'text-[var(--accent-gold)] bg-[var(--bg-main)]'
                                            : 'text-[var(--text-heading)] hover:text-[var(--accent-gold)] hover:bg-[var(--bg-main)]'
                                    }`}
                                >
                                    {link.name}
                                </Link>
                            );
                        })}
                        
                        {/* زر واتساب في القائمة */}
                        <a
                            href="https://wa.me/963110000000"
                            target="_blank"
                            rel="noreferrer"
                            className="mt-4 flex items-center justify-center gap-2 bg-[#25D366] text-white px-4 py-3 rounded-xl font-bold"
                        >
                            <FaWhatsapp size={24} />
                            تواصل عبر واتساب
                        </a>
                    </div>
                </div>
            </nav>

            {/* زر الواتساب العائم أسفل اليمين */}
            <a
                href="https://wa.me/963110000000"
                target="_blank"
                rel="noreferrer"
                className="fixed bottom-8 right-8 bg-[#25D366] text-white p-4 rounded-full shadow-[0_0_20px_rgba(37,211,102,0.5)] hover:scale-110 transition-transform z-50 animate-bounce"
                aria-label="تواصل واتساب"
            >
                <FaWhatsapp size={32} />
            </a>
        </>
    );
}