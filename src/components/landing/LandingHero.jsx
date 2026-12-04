import { useNavigate } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';

export default function LandingHero() {
  const navigate = useNavigate();

  return (
    <section className="max-w-3xl mx-auto px-4 sm:px-6 pt-16 pb-12 text-center">
      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-gray-200 bg-white text-sm text-body mb-8 shadow-sm">
        <ShoppingCart size={16} className="text-accent" />
        <span>Modern point of sale</span>
      </div>
      <h1 className="text-4xl sm:text-5xl font-bold text-heading tracking-tight leading-tight mb-5">
        Run your business with confidence
      </h1>
      <p className="text-lg text-body leading-relaxed mb-10 max-w-2xl mx-auto">
        Complete POS system with inventory management, secure payments, and real-time
        analytics. Everything you need to manage sales efficiently.
      </p>
      <button
        type="button"
        onClick={() => navigate('/login')}
        className="inline-flex items-center gap-2 px-8 py-3.5 text-base font-semibold text-white bg-accent rounded-md hover:opacity-90 transition-opacity shadow-md"
      >
        <ShoppingCart size={20} />
        Login to POS system
      </button>
    </section>
  );
}
