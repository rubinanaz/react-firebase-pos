import { useNavigate } from 'react-router-dom';

export default function LandingFooterCTA() {
  const navigate = useNavigate();

  return (
    <section className="max-w-3xl mx-auto px-4 sm:px-6 py-20 text-center">
      <h2 className="text-3xl font-bold text-heading mb-3">Ready to get started?</h2>
      <p className="text-body text-lg mb-8">
        Access your POS system and start managing your business more efficiently.
      </p>
      <button
        type="button"
        onClick={() => navigate('/login')}
        className="px-8 py-3.5 text-base font-semibold text-white bg-accent rounded-md hover:opacity-90 transition-opacity shadow-md"
      >
        Login to your account
      </button>
    </section>
  );
}
