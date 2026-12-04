import { Link } from 'react-router-dom';

export default function Logo({ linkTo = '/' }) {
  return (
    <Link to={linkTo} className="flex items-center gap-2.5 group">
      <div className="w-9 h-9 rounded-md bg-accent flex items-center justify-center shadow-sm">
        <span className="text-white font-bold text-lg leading-none">P</span>
      </div>
      <span className="text-lg font-bold text-heading tracking-tight group-hover:text-accent transition-colors">
        POS System
      </span>
    </Link>
  );
}
