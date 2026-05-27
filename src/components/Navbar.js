import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { FaHeart, FaMoon, FaShoppingCart, FaSun, FaUser } from 'react-icons/fa';
import { useCart } from '../context/CartContext';
import { useTheme } from '../context/ThemeContext';
import { useWishlist } from '../context/WishlistContext';
import { useAuth } from '../context/AuthContext';

const navCls =
  'text-sm font-semibold text-slate-600 hover:text-primary-600 dark:text-slate-200 dark:hover:text-primary-400';

export default function Navbar() {
  const { totals } = useCart();
  const { items } = useWishlist();
  const { isDark, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-slate-950/90">
      <div className="container py-3">
        <div className="flex items-center justify-between">
          <Link to="/" className="font-display text-2xl font-extrabold text-primary-600">
            ShopVerse
          </Link>
          <nav className="hidden items-center gap-5 md:flex">
            <NavLink to="/" className={navCls}>Home</NavLink>
            <NavLink to="/products" className={navCls}>Products</NavLink>
            <NavLink to="/about" className={navCls}>About</NavLink>
            <NavLink to="/contact" className={navCls}>Contact</NavLink>
          </nav>
          <div className="flex items-center gap-2">
            <button onClick={toggleTheme} className="btn btn-light dark:bg-slate-800 dark:text-slate-100">
              {isDark ? <FaSun /> : <FaMoon />}
            </button>
            <Link to="/wishlist" className="relative btn btn-light dark:bg-slate-800 dark:text-slate-100">
              <FaHeart />
              {items.length > 0 && <span className="absolute -right-1 -top-1 rounded-full bg-rose-500 px-1 text-[10px] text-white">{items.length}</span>}
            </Link>
            <Link to="/cart" className="relative btn btn-light dark:bg-slate-800 dark:text-slate-100">
              <FaShoppingCart />
              {totals.count > 0 && <span className="absolute -right-1 -top-1 rounded-full bg-primary-600 px-1 text-[10px] text-white">{totals.count}</span>}
            </Link>
            <Link to={user ? '/checkout' : '/login'} className="btn btn-light dark:bg-slate-800 dark:text-slate-100">
              <FaUser />
            </Link>
            {user && (
              <button onClick={logout} className="hidden rounded-xl bg-slate-900 px-3 py-2 text-xs font-semibold text-white md:block">
                Logout
              </button>
            )}
            <button onClick={() => setOpen((v) => !v)} className="btn btn-light md:hidden dark:bg-slate-800 dark:text-slate-100">
              Menu
            </button>
          </div>
        </div>
        {open && (
          <nav className="mt-3 grid gap-2 rounded-xl border border-slate-200 p-3 md:hidden dark:border-slate-800">
            <NavLink onClick={() => setOpen(false)} to="/" className={navCls}>Home</NavLink>
            <NavLink onClick={() => setOpen(false)} to="/products" className={navCls}>Products</NavLink>
            <NavLink onClick={() => setOpen(false)} to="/about" className={navCls}>About</NavLink>
            <NavLink onClick={() => setOpen(false)} to="/contact" className={navCls}>Contact</NavLink>
            {!user && <NavLink onClick={() => setOpen(false)} to="/login" className={navCls}>Login</NavLink>}
          </nav>
        )}
      </div>
    </header>
  );
}

