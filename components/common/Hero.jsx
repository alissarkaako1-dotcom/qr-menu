export default function Hero({ title, description, image, badge }) {
  return (
    <section className="relative w-full h-[60vh] flex items-center justify-center overflow-hidden">
      <img src={image} alt={title} className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-[var(--bg-main)]/80 backdrop-blur-[2px]"></div>
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-10">
        {badge && (
          <span className="inline-block bg-[var(--bg-surface)] text-[var(--accent-gold)] border border-[var(--accent-gold)] px-6 py-2 rounded-full text-sm font-bold mb-6">
            {badge}
          </span>
        )}
        <h1 className="text-4xl md:text-6xl font-extrabold text-[var(--text-heading)] mb-6">{title}</h1>
        <p className="text-[var(--text-body)] text-lg md:text-xl leading-relaxed mb-8">{description}</p>
        <div className="w-32 h-1.5 bg-[var(--accent-gold)] mx-auto rounded-full"></div>
      </div>
    </section>
  );
}