import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Search, ShoppingBag, Menu, X, LogOut, ArrowRight, Utensils, Sparkles } from 'lucide-react';
import { User } from '../../types';

export interface HeaderProps {
  searchQuery?: string;
  isSearchOpen?: boolean;
  cartTotalCount?: number;
  currentUser?: User | null;
  transparent?: boolean;
  onSearchToggle?: () => void;
  onSearchChange?: (value: string) => void;
  onCartOpen?: () => void;
  onLogout?: () => void;
  onAuthNavigate?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  searchQuery = '',
  isSearchOpen = false,
  cartTotalCount = 0,
  currentUser = null,
  transparent,
  onSearchToggle,
  onSearchChange,
  onCartOpen,
  onLogout,
  onAuthNavigate,
}) => {
  const location = useLocation();
  const navigate = useNavigate();
  const pathname = location.pathname;

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isHome = pathname === '/';
  const isMenu = pathname === '/menu';
  const isCart = pathname === '/cart';
  const isAccount = pathname === '/account' || pathname === '/my-account';
  const isExperience = pathname === '/experience';
  const isTransparent = transparent ?? isExperience;

  // Auto-close mobile menu on route changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  // Close mobile menu on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isMobileMenuOpen) {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMobileMenuOpen]);

  const handleCartClick = () => {
    setIsMobileMenuOpen(false);
    if (onCartOpen) {
      onCartOpen();
    } else {
      navigate('/cart');
    }
  };

  const handleContactClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const contactElem = document.getElementById('contact-us') || document.getElementById('contact');
    if (contactElem) {
      contactElem.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/#contact-us');
    }
  };

  const handleNavClick = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      {/* ── Component-Specific Liquid Glass CSS ── */}
      <style>{`
        .liquid-glass-bar {
          background: linear-gradient(180deg, rgba(255, 255, 255, 0.82) 0%, rgba(255, 255, 255, 0.60) 100%);
          backdrop-filter: blur(20px) saturate(190%);
          -webkit-backdrop-filter: blur(20px) saturate(190%);
          border: 1px solid rgba(255, 255, 255, 0.85);
          box-shadow: 
            0 20px 45px -15px rgba(0, 0, 0, 0.07),
            0 6px 16px -4px rgba(0, 0, 0, 0.03),
            inset 0 1.5px 1px 0 rgba(255, 255, 255, 0.95),
            inset 0 -1px 2px 0 rgba(0, 0, 0, 0.02);
        }

        .liquid-glass-bar-dark {
          background: linear-gradient(180deg, rgba(28, 29, 34, 0.80) 0%, rgba(16, 17, 21, 0.65) 100%);
          backdrop-filter: blur(24px) saturate(180%);
          -webkit-backdrop-filter: blur(24px) saturate(180%);
          border: 1px solid rgba(255, 255, 255, 0.20);
          box-shadow: 
            0 20px 45px -15px rgba(0, 0, 0, 0.45),
            0 6px 16px -4px rgba(0, 0, 0, 0.30),
            inset 0 1.5px 1px 0 rgba(255, 255, 255, 0.35),
            inset 0 -1px 2px 0 rgba(0, 0, 0, 0.25);
        }

        .liquid-glass-icon-btn {
          background: rgba(255, 255, 255, 0.65);
          border: 1px solid rgba(255, 255, 255, 0.85);
          box-shadow: 
            0 2px 8px -1px rgba(0, 0, 0, 0.05),
            inset 0 1px 1px 0 rgba(255, 255, 255, 0.9);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
        }
        .liquid-glass-icon-btn:hover {
          background: rgba(255, 255, 255, 0.95);
        }

        .liquid-glass-icon-btn-dark {
          background: rgba(255, 255, 255, 0.12);
          border: 1px solid rgba(255, 255, 255, 0.22);
          box-shadow: 
            0 2px 8px -1px rgba(0, 0, 0, 0.30),
            inset 0 1px 1px 0 rgba(255, 255, 255, 0.25);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
        }
        .liquid-glass-icon-btn-dark:hover {
          background: rgba(255, 255, 255, 0.22);
        }

        .liquid-cta-btn {
          background: #111215;
          color: #ffffff;
          border: 1px solid rgba(255, 255, 255, 0.12);
          box-shadow: 
            0 4px 12px -2px rgba(0, 0, 0, 0.25),
            inset 0 1px 1px 0 rgba(255, 255, 255, 0.18);
        }
        .liquid-cta-btn:hover {
          background: #1c1d22;
          box-shadow: 
            0 6px 16px -2px rgba(0, 0, 0, 0.35),
            inset 0 1px 1px 0 rgba(255, 255, 255, 0.25);
        }

        .liquid-mobile-drawer {
          background: linear-gradient(180deg, rgba(255, 255, 255, 0.92) 0%, rgba(255, 255, 255, 0.82) 100%);
          backdrop-filter: blur(24px) saturate(190%);
          -webkit-backdrop-filter: blur(24px) saturate(190%);
          border: 1px solid rgba(255, 255, 255, 0.85);
          box-shadow: 
            0 25px 50px -12px rgba(0, 0, 0, 0.12),
            inset 0 1.5px 1px 0 rgba(255, 255, 255, 1);
        }

        .liquid-mobile-drawer-dark {
          background: linear-gradient(180deg, rgba(24, 25, 30, 0.92) 0%, rgba(15, 16, 20, 0.85) 100%);
          backdrop-filter: blur(24px) saturate(180%);
          -webkit-backdrop-filter: blur(24px) saturate(180%);
          border: 1px solid rgba(255, 255, 255, 0.18);
          box-shadow: 
            0 25px 50px -12px rgba(0, 0, 0, 0.6),
            inset 0 1.5px 1px 0 rgba(255, 255, 255, 0.3);
        }
      `}</style>

      {/* ── Floating Liquid Glass Header Container ── */}
      <header
        className="fixed top-3.5 sm:top-5 left-0 right-0 z-40 w-full px-3.5 sm:px-6 pointer-events-none transition-all duration-300"
      >
        <div className="max-w-[1020px] mx-auto w-full">
          {/* ── Main Liquid Glass Floating Pill ── */}
          <div
            className={`pointer-events-auto w-full h-[54px] sm:h-[58px] px-3.5 sm:px-5 rounded-full flex items-center justify-between gap-3 sm:gap-6 transition-all duration-300 ${
              isTransparent
                ? isScrolled
                  ? 'liquid-glass-bar-dark shadow-2xl backdrop-blur-2xl'
                  : 'liquid-glass-bar-dark'
                : isScrolled
                ? 'liquid-glass-bar shadow-[0_25px_50px_-12px_rgba(0,0,0,0.12),0_10px_25px_-5px_rgba(0,0,0,0.06),inset_0_1.5px_1px_0_rgba(255,255,255,0.95)]'
                : 'liquid-glass-bar'
            }`}
          >
            {/* ── 1. Left: Brand Logo & Glass Badge ── */}
            <Link
              to="/"
              onClick={handleNavClick}
              className="flex items-center gap-2.5 group cursor-pointer shrink-0 select-none"
            >
              {/* Minimal Diamond Glass Emblem matching reference image */}
              <div
                className={`w-7 h-7 sm:w-8 sm:h-8 rounded-[10px] flex items-center justify-center transition-transform duration-200 group-hover:scale-105 ${
                  isTransparent
                    ? 'bg-white/10 border border-white/25 shadow-inner'
                    : 'bg-gradient-to-br from-white/95 to-white/40 border border-white shadow-[0_2px_6px_rgba(0,0,0,0.06),inset_0_1px_1px_rgba(255,255,255,1)]'
                }`}
              >
                <div className="w-2.5 h-2.5 rounded-full bg-[#F66C01] shadow-[0_0_8px_rgba(246,108,1,0.6)] animate-pulse" />
              </div>

              {/* Exact Brand Name */}
              <span
                className={`font-black text-lg sm:text-[19px] tracking-tight transition-colors ${
                  isTransparent ? 'text-white' : 'text-[#141519]'
                }`}
              >
                FOODIED
                <span className="text-[#F66C01] ml-0.5">.</span>
              </span>
            </Link>

            {/* ── 2. Center: Navigation Links ── */}
            <nav className="hidden md:flex items-center gap-4 lg:gap-8 text-xs lg:text-sm font-medium">
              <Link
                to="/"
                className={`transition-colors duration-150 relative py-1 whitespace-nowrap ${
                  isHome
                    ? isTransparent
                      ? 'text-white font-bold'
                      : 'text-[#111215] font-bold'
                    : isTransparent
                    ? 'text-white/70 hover:text-white'
                    : 'text-[#4B5563] hover:text-[#111215]'
                }`}
              >
                <span>Home</span>
                {isHome && (
                  <span className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-[#F66C01] rounded-full shadow-[0_0_6px_rgba(246,108,1,0.6)]" />
                )}
              </Link>

              <Link
                to="/menu"
                className={`transition-colors duration-150 relative py-1 whitespace-nowrap ${
                  isMenu
                    ? isTransparent
                      ? 'text-white font-bold'
                      : 'text-[#111215] font-bold'
                    : isTransparent
                    ? 'text-white/70 hover:text-white'
                    : 'text-[#4B5563] hover:text-[#111215]'
                }`}
              >
                <span>Menu</span>
                {isMenu && (
                  <span className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-[#F66C01] rounded-full shadow-[0_0_6px_rgba(246,108,1,0.6)]" />
                )}
              </Link>

              <Link
                to="/experience"
                className={`transition-colors duration-150 relative py-1 whitespace-nowrap ${
                  isExperience
                    ? isTransparent
                      ? 'text-white font-bold'
                      : 'text-[#111215] font-bold'
                    : isTransparent
                    ? 'text-white/70 hover:text-white'
                    : 'text-[#4B5563] hover:text-[#111215]'
                }`}
              >
                <span>Experience</span>
                {isExperience && (
                  <span className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-[#F66C01] rounded-full shadow-[0_0_6px_rgba(246,108,1,0.6)]" />
                )}
              </Link>

              <button
                type="button"
                onClick={handleContactClick}
                className={`transition-colors duration-150 py-1 cursor-pointer font-medium whitespace-nowrap ${
                  isTransparent
                    ? 'text-white/70 hover:text-white'
                    : 'text-[#4B5563] hover:text-[#111215]'
                }`}
              >
                Contact Us
              </button>
            </nav>

            {/* ── 3. Right: Action Controls & Primary CTA ── */}
            <div className="flex items-center gap-2 sm:gap-2.5">
              {/* Optional Search Bar Input & Toggle */}
              {onSearchToggle && onSearchChange && (
                <div className="relative hidden sm:flex items-center">
                  {isSearchOpen && (
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(event) => onSearchChange(event.target.value)}
                      placeholder="Search dishes..."
                      className="w-32 lg:w-44 px-3 py-1.5 mr-2 rounded-full bg-white/90 text-xs text-gray-800 shadow-sm border border-white/80 focus:outline-none focus:ring-2 focus:ring-[#F66C01]"
                    />
                  )}
                  <button
                    onClick={onSearchToggle}
                    aria-label="Search Menu"
                    className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center transition-all cursor-pointer ${
                      isTransparent
                        ? 'liquid-glass-icon-btn-dark text-white'
                        : 'liquid-glass-icon-btn text-[#141519]'
                    }`}
                  >
                    <Search className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}

              {/* Cart Button with Count Badge */}
              <button
                onClick={handleCartClick}
                aria-label="Shopping Bag Cart"
                title="View Cart"
                className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center relative transition-all cursor-pointer shrink-0 ${
                  isCart
                    ? 'bg-[#F66C01] text-white shadow-sm'
                    : isTransparent
                    ? 'liquid-glass-icon-btn-dark text-white'
                    : 'liquid-glass-icon-btn text-[#141519]'
                }`}
              >
                <ShoppingBag className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                {cartTotalCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#F66C01] text-white text-[9px] font-black flex items-center justify-center shadow-sm">
                    {cartTotalCount}
                  </span>
                )}
              </button>

              {/* Desktop User Account / Primary Dark Pill CTA Button */}
              <div className="hidden md:flex items-center pl-1">
                {currentUser ? (
                  <div className="flex items-center gap-1.5">
                    <Link
                      to="/account"
                      title="View My Account & Orders"
                      className={`flex items-center gap-2 pl-2 pr-3.5 py-1.5 rounded-full transition-all duration-200 cursor-pointer shadow-sm hover:scale-[1.02] active:scale-[0.98] ${
                        isAccount
                          ? 'bg-[#111215] text-white ring-2 ring-[#F66C01]/50'
                          : isTransparent
                          ? 'bg-white/15 text-white hover:bg-white/25 border border-white/20'
                          : 'liquid-cta-btn'
                      }`}
                    >
                      <span className="w-6 h-6 rounded-full bg-[#F66C01] text-white flex items-center justify-center text-[10px] font-black uppercase shadow-xs shrink-0">
                        {currentUser.email?.[0]?.toUpperCase() || 'U'}
                      </span>
                      <span className="text-xs font-semibold max-w-[100px] truncate">
                        {currentUser.username || currentUser.email?.split('@')[0] || 'My Account'}
                      </span>
                    </Link>
                    {onLogout && (
                      <button
                        onClick={onLogout}
                        title="Sign out"
                        className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                          isTransparent
                            ? 'text-white/60 hover:text-red-400'
                            : 'text-gray-400 hover:text-red-500'
                        }`}
                      >
                        <LogOut className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <button
                      onClick={onAuthNavigate || (() => navigate('/login'))}
                      className={`text-xs font-semibold px-2.5 py-1.5 transition-colors cursor-pointer ${
                        isTransparent
                          ? 'text-white/80 hover:text-white'
                          : 'text-[#4B5563] hover:text-[#111215]'
                      }`}
                    >
                      Sign In
                    </button>

                    {/* Primary Dark Pill Button matching reference image ("Get Started") */}
                    <button
                      onClick={onAuthNavigate || (() => navigate('/register'))}
                      className="liquid-cta-btn rounded-full px-5 py-2 sm:py-2.5 text-xs sm:text-sm font-semibold transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] cursor-pointer flex items-center gap-1.5"
                    >
                      <span>Get Started</span>
                    </button>
                  </div>
                )}
              </div>

              {/* Mobile Hamburger Drawer Toggle */}
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                aria-label="Toggle navigation menu"
                aria-expanded={isMobileMenuOpen}
                className={`md:hidden w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center transition-all cursor-pointer ${
                  isTransparent
                    ? 'liquid-glass-icon-btn-dark text-white'
                    : 'liquid-glass-icon-btn text-[#141519]'
                }`}
              >
                {isMobileMenuOpen ? (
                  <X className="w-4 h-4" />
                ) : (
                  <Menu className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          {/* ── 4. Mobile Navigation Liquid Glass Dropdown Card ── */}
          {isMobileMenuOpen && (
            <div
              className={`md:hidden pointer-events-auto mt-2.5 w-full rounded-3xl p-5 transition-all duration-300 animate-in fade-in slide-in-from-top-2 ${
                isTransparent ? 'liquid-mobile-drawer-dark' : 'liquid-mobile-drawer'
              }`}
            >
              {/* Navigation links */}
              <div className="space-y-1.5">
                <p className="text-[10px] uppercase font-bold tracking-widest text-[#F66C01] px-2 mb-2">
                  Navigation
                </p>

                <Link
                  to="/"
                  onClick={handleNavClick}
                  className={`flex items-center justify-between px-3.5 py-3 rounded-2xl text-sm font-semibold transition-colors ${
                    isHome
                      ? 'bg-[#111215] text-white shadow-sm'
                      : isTransparent
                      ? 'text-white hover:bg-white/10'
                      : 'text-gray-800 hover:bg-black/5'
                  }`}
                >
                  <span>Home</span>
                  <ArrowRight className="w-4 h-4 opacity-70" />
                </Link>

                <Link
                  to="/menu"
                  onClick={handleNavClick}
                  className={`flex items-center justify-between px-3.5 py-3 rounded-2xl text-sm font-semibold transition-colors ${
                    isMenu
                      ? 'bg-[#111215] text-white shadow-sm'
                      : isTransparent
                      ? 'text-white hover:bg-white/10'
                      : 'text-gray-800 hover:bg-black/5'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Utensils className="w-4 h-4" />
                    <span>Food Menu</span>
                  </div>
                  <ArrowRight className="w-4 h-4 opacity-70" />
                </Link>

                <Link
                  to="/experience"
                  onClick={handleNavClick}
                  className={`flex items-center justify-between px-3.5 py-3 rounded-2xl text-sm font-semibold transition-colors ${
                    isExperience
                      ? 'bg-[#111215] text-white shadow-sm'
                      : isTransparent
                      ? 'text-white hover:bg-white/10'
                      : 'text-gray-800 hover:bg-black/5'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Sparkles className="w-4 h-4" />
                    <span>Food Experience</span>
                  </div>
                  <ArrowRight className="w-4 h-4 opacity-70" />
                </Link>

                <button
                  type="button"
                  onClick={handleContactClick}
                  className={`w-full flex items-center justify-between px-3.5 py-3 rounded-2xl text-sm font-semibold text-left transition-colors cursor-pointer ${
                    isTransparent
                      ? 'text-white hover:bg-white/10'
                      : 'text-gray-800 hover:bg-black/5'
                  }`}
                >
                  <span>Contact Us</span>
                  <ArrowRight className="w-4 h-4 opacity-70" />
                </button>
              </div>

              {/* Mobile Auth / Profile Section */}
              <div
                className={`pt-4 mt-4 border-t ${
                  isTransparent ? 'border-white/15' : 'border-black/5'
                }`}
              >
                {currentUser ? (
                  <div className="space-y-2.5">
                    <Link
                      to="/account"
                      onClick={handleNavClick}
                      className={`flex items-center gap-3 p-3 rounded-2xl transition-colors ${
                        isTransparent ? 'bg-white/10 text-white' : 'bg-black/5 text-gray-900'
                      }`}
                    >
                      <span className="w-9 h-9 rounded-full bg-[#F66C01] text-white flex items-center justify-center font-bold text-xs uppercase shadow-xs shrink-0">
                        {currentUser.email?.[0]?.toUpperCase() || 'U'}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-bold truncate">
                          {currentUser.username || currentUser.email?.split('@')[0]}
                        </p>
                        <p className="text-[11px] text-gray-400 truncate">{currentUser.email}</p>
                      </div>
                      <span className="text-[11px] font-bold text-[#F66C01]">View Orders</span>
                    </Link>

                    {onLogout && (
                      <button
                        type="button"
                        onClick={() => {
                          setIsMobileMenuOpen(false);
                          onLogout();
                        }}
                        className="w-full py-2.5 px-3 rounded-2xl text-xs font-semibold text-red-500 hover:bg-red-50/50 flex items-center justify-center gap-2 transition border border-red-200/40"
                      >
                        <LogOut className="w-3.5 h-3.5" />
                        <span>Sign Out</span>
                      </button>
                    )}
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        setIsMobileMenuOpen(false);
                        onAuthNavigate ? onAuthNavigate() : navigate('/login');
                      }}
                      className={`py-2.5 px-4 rounded-full text-xs font-semibold text-center transition-colors cursor-pointer ${
                        isTransparent
                          ? 'bg-white/15 text-white hover:bg-white/25 border border-white/20'
                          : 'bg-white border border-gray-200 text-gray-800 hover:bg-gray-50'
                      }`}
                    >
                      Sign In
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setIsMobileMenuOpen(false);
                        onAuthNavigate ? onAuthNavigate() : navigate('/register');
                      }}
                      className="liquid-cta-btn py-2.5 px-4 rounded-full text-xs font-semibold text-center cursor-pointer"
                    >
                      Get Started
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </header>

      {/* ── Document Flow Spacer (Ensures page headings are never obscured by fixed navbar) ── */}
      {!isTransparent && (
        <div className="h-[74px] sm:h-[82px] w-full pointer-events-none shrink-0" aria-hidden="true" />
      )}
    </>
  );
};

export default Header;
