import { useNavigate } from 'react-router-dom';
import Logo from './Logo';

export default function LandingHeader() {
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <Logo />
        <button
          type="button"
          onClick={() => navigate('/login')}
          className="px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-accent rounded-md hover:opacity-90 transition-opacity shadow-sm whitespace-nowrap"
        >
          Login to system
        </button>
      </div>
    </header>
  );
}
