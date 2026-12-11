export default function DishCard({ dish }) {
  return (
    <div className="bg-[var(--bg-surface)] rounded-2xl overflow-hidden border border-[var(--border-subtle)] group cursor-pointer transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(198,166,100,0.15)] hover:border-[var(--accent-gold)]">
      
      <div className="h-56 w-full overflow-hidden">
        <img 
          src={dish.image} 
          alt={dish.name} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
        />
      </div>

      <div className="p-6">
        <div className="flex justify-between items-center mb-3">
          <h3 className="text-xl font-bold text-[var(--text-heading)] group-hover:text-[var(--accent-gold)] transition-colors">
            {dish.name}
          </h3>
          <span className="text-[var(--accent-gold)] font-black text-xl">${dish.price}</span>
        </div>
        <p className="text-[var(--text-body)] text-sm leading-relaxed">{dish.desc}</p>
      </div>
    </div>
  );
}