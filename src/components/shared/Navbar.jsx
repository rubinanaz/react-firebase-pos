import { useState, useEffect } from 'react';
import { NavLink, useNavigate, useLocation, useSearchParams } from 'react-router-dom';
import {
  Search,
  Users,
  Plus,
  Package,
  ShoppingCart,
  Truck,
  Settings,
  LogOut,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import NavbarLogo from './NavbarLogo';

const navButtons = [
  { to: '/customers', label: 'Customers', icon: Users },
  { to: '/inventory', label: 'Inventory', icon: Package },
  { to: '/suppliers', label: 'Suppliers', icon: Truck },
  { to: '/settings', label: 'Settings', icon: Settings },
];

function getInitials(user) {
  if (user?.name) {
    const parts = user.name.trim().split(/\s+/);
    if (parts.length >= 2) return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    return parts[0].slice(0, 2).toUpperCase();
  }
  if (user?.email) return user.email.slice(0, 2).toUpperCase();
  return 'U';
}

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const [searchInput, setSearchInput] = useState(
    () => searchParams.get('search') || ''
  );

  useEffect(() => {
    if (location.pathname === '/pos') {
      setSearchInput(searchParams.get('search') || '');
    }
  }, [location.pathname, searchParams]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const q = searchInput.trim();
    if (location.pathname === '/pos') {
      navigate(q ? `/pos?search=${encodeURIComponent(q)}` : '/pos', { replace: true });
    } else {
      navigate(q ? `/pos?search=${encodeURIComponent(q)}` : '/pos');
    }
  };

  const handleSearchChange = (e) => {
    setSearchInput(e.target.value);
    if (location.pathname === '/pos') {
      const q = e.target.value.trim();
      navigate(q ? `/pos?search=${encodeURIComponent(q)}` : '/pos', { replace: true });
    }
  };

  const handleAddProduct = () => {
    navigate('/inventory?add=1');
  };

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const linkClass = ({ isActive }) =>
    `flex items-center gap-1.5 px-2.5 sm:px-3 py-2 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap transition-colors flex-shrink-0 ${
      isActive
        ? 'bg-accent/20 text-accent'
        : 'text-gray-300 hover:text-white hover:bg-white/10'
    }`;

  return (
    <nav className="bg-navbar text-white px-3 sm:px-4 py-3 shadow-lg sticky top-0 z-40">
      <div className="max-w-[1600px] mx-auto flex flex-col gap-3">
        <div className="flex items-center justify-between gap-2 min-w-0">
          <NavbarLogo />
          <div className="flex items-center gap-2 shrink-0">
            <div
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-accent flex items-center justify-center text-xs sm:text-sm font-bold text-white ring-2 ring-white/20"
              title={user?.email || 'User'}
            >
              {getInitials(user)}
            </div>
            <button
              type="button"
              onClick={handleLogout}
              className="flex items-center gap-1.5 px-2 sm:px-3 py-2 text-xs sm:text-sm font-medium text-gray-300 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
            >
              <LogOut size={18} />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>

        <form onSubmit={handleSearchSubmit} className="w-full min-w-0">
          <div className="relative">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
            />
            <input
              type="search"
              value={searchInput}
              onChange={handleSearchChange}
              placeholder="Search products..."
              className="w-full pl-10 pr-4 py-2 bg-white/10 border border-white/10 rounded-lg text-sm text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent/50"
            />
          </div>
        </form>

        <div className="flex items-center gap-1 overflow-x-auto pb-0.5 -mx-1 px-1 scrollbar-thin">
          <NavLink to="/pos" className={linkClass}>
            <ShoppingCart size={16} />
            <span>POS</span>
          </NavLink>
          {navButtons.slice(0, 1).map(({ to, label, icon: Icon }) => (
            <NavLink key={to} to={to} className={linkClass}>
              <Icon size={16} />
              <span>{label}</span>
            </NavLink>
          ))}
          <button
            type="button"
            onClick={handleAddProduct}
            className="flex items-center gap-1.5 px-2.5 sm:px-3 py-2 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap transition-colors flex-shrink-0 text-gray-300 hover:text-white hover:bg-white/10"
          >
            <Plus size={16} />
            <span>Add Product</span>
          </button>
          {navButtons.slice(1).map(({ to, label, icon: Icon }) => (
            <NavLink key={to} to={to} className={linkClass}>
              <Icon size={16} />
              <span>{label}</span>
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  );
}
