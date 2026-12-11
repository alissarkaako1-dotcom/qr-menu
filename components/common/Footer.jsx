import { FaInstagram, FaWhatsapp, FaMapMarkerAlt } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="bg-[var(--bg-surface)] border-t border-[var(--border-subtle)] py-10 mt-auto">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-center md:text-right">
          <h3 className="text-2xl font-bold text-[var(--accent-gold)] mb-2">Notre Histoire</h3>
          <p className="text-[var(--text-body)] text-sm flex items-center justify-center md:justify-start gap-2">
            <FaMapMarkerAlt /> دمشق، سوريا
          </p>
        </div>
        <div className="flex gap-4">
          <a href="#" className="w-10 h-10 rounded-full bg-[var(--bg-main)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-heading)] hover:text-[var(--accent-gold)] transition">
            <FaInstagram size={20} />
          </a>
          <a href="#" className="w-10 h-10 rounded-full bg-[var(--bg-main)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-heading)] hover:text-[var(--accent-gold)] transition">
            <FaWhatsapp size={20} />
          </a>
        </div>
      </div>
      <div className="text-center text-[var(--border-subtle)] text-xs mt-8">
        © 2026 جميع الحقوق محفوظة لمطعم قصتنا.
      </div>
    </footer>
  );
}