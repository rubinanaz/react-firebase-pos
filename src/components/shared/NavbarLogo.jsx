import { Link } from 'react-router-dom';

export default function NavbarLogo() {
  return (
    <Link to="/pos" className="flex items-center gap-2.5 shrink-0 group">
      <div className="w-9 h-9 rounded-md bg-accent flex items-center justify-center shadow-sm">
        <span className="text-white font-bold text-lg leading-none">P</span>
      </div>
      <span className="text-lg font-bold text-white tracking-tight group-hover:text-accent transition-colors hidden sm:inline">
        POS System
      </span>
    </Link>
  );
}
