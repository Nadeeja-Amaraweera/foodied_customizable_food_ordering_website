import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Search,
  ShoppingBag,
  Menu,
  X,
  LogOut,
  Utensils,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { User } from '../../types';

export interface HeaderProps {
  searchQuery?: string;
  isSearchOpen?: boolean;
  cartTotalCount?: number;
  currentUser?: User | null;
  transparent?: boolean;
  searchPlaceholder?: string;
  onSearchToggle?: () => void;
  onSearchChange?: (val: string) => void;
  onSearchSubmit?: (e: React.FormEvent) => void;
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
      {/* ── Component-Specific Liquid Glass CSS (Forest Theme) ── */}
      <style>{`
        .liquid-glass-bar {
          background: linear-gradient(180deg, rgba(32, 47, 29, 0.90) 0%, rgba(27, 40, 25, 0.82) 100%);
          backdrop-filter: blur(24px) saturate(180%);
          -webkit-backdrop-filter: blur(24px) saturate(180%);
          border: 1px solid rgba(255, 255, 255, 0.18);
          box-shadow: 
            0 20px 45px -15px rgba(0, 0, 0, 0.55),
            0 8px 20px -4px rgba(0, 0, 0, 0.35),
            inset 0 1.5px 1px 0 rgba(160, 214, 91, 0.30),
            inset 0 -1px 2px 0 rgba(0, 0, 0, 0.3);
        }

        .liquid-glass-bar-dark {
          background: linear-gradient(180deg, rgba(22, 33, 20, 0.94) 0%, rgba(16, 24, 15, 0.88) 100%);
          backdrop-filter: blur(24px) saturate(180%);
          -webkit-backdrop-filter: blur(24px) saturate(180%);
          border: 1px solid rgba(255, 255, 255, 0.18);
          box-shadow: 
            0 20px 45px -15px rgba(0, 0, 0, 0.65),
            0 8px 20px -4px rgba(0, 0, 0, 0.45),
            inset 0 1.5px 1px 0 rgba(160, 214, 91, 0.35),
            inset 0 -1px 2px 0 rgba(0, 0, 0, 0.35);
        }

        .liquid-glass-icon-btn {
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.16);
          color: #FFFFFF;
          box-shadow: 
            0 2px 8px -1px rgba(0, 0, 0, 0.25),
            inset 0 1px 1px 0 rgba(255, 255, 255, 0.2);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          transition: all 0.2s ease;
        }
        .liquid-glass-icon-btn:hover {
          background: rgba(139, 200, 73, 0.2);
          border-color: rgba(139, 200, 73, 0.5);
          color: #8BC849;
          transform: translateY(-1px);
        }

        .liquid-glass-icon-btn-dark {
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.16);
          color: #FFFFFF;
          box-shadow: 
            0 2px 8px -1px rgba(0, 0, 0, 0.30),
            inset 0 1px 1px 0 rgba(255, 255, 255, 0.2);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          transition: all 0.2s ease;
        }
        .liquid-glass-icon-btn-dark:hover {
          background: rgba(139, 200, 73, 0.22);
          border-color: #8BC849;
          color: #8BC849;
          transform: translateY(-1px);
        }

        .liquid-cta-btn {
          background: #8BC849;
          color: #1B2819;
          font-weight: 700;
          border: 1px solid rgba(255, 255, 255, 0.2);
          box-shadow: 
            0 4px 16px rgba(139, 200, 73, 0.3),
            inset 0 1px 1px 0 rgba(255, 255, 255, 0.4);
          transition: all 0.2s ease;
        }
        .liquid-cta-btn:hover {
          background: #A0D65B;
          box-shadow: 
            0 6px 20px rgba(139, 200, 73, 0.45),
            inset 0 1px 1px 0 rgba(255, 255, 255, 0.5);
          transform: translateY(-1px);
        }

        .liquid-mobile-drawer {
          background: linear-gradient(180deg, rgba(32, 47, 29, 0.96) 0%, rgba(27, 40, 25, 0.92) 100%);
          backdrop-filter: blur(24px) saturate(180%);
          -webkit-backdrop-filter: blur(24px) saturate(180%);
          border: 1px solid rgba(255, 255, 255, 0.18);
          box-shadow: 
            0 25px 50px -12px rgba(0, 0, 0, 0.6),
            inset 0 1.5px 1px 0 rgba(160, 214, 91, 0.3);
        }

        .liquid-mobile-drawer-dark {
          background: linear-gradient(180deg, rgba(22, 33, 20, 0.96) 0%, rgba(16, 24, 15, 0.92) 100%);
          backdrop-filter: blur(24px) saturate(180%);
          -webkit-backdrop-filter: blur(24px) saturate(180%);
          border: 1px solid rgba(255, 255, 255, 0.18);
          box-shadow: 
            0 25px 50px -12px rgba(0, 0, 0, 0.7),
            inset 0 1.5px 1px 0 rgba(160, 214, 91, 0.35);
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
                ? 'liquid-glass-bar shadow-[0_25px_50px_-12px_rgba(0,0,0,0.6),0_10px_25px_-5px_rgba(0,0,0,0.4),inset_0_1.5px_1px_0_rgba(160,214,91,0.35)]'
                : 'liquid-glass-bar'
            }`}
          >
            {/* ── 1. Left: Brand Logo & Glass Badge ── */}
            <Link
              to="/"
              onClick={handleNavClick}
              className="flex items-center gap-2.5 group cursor-pointer shrink-0 select-none"
            >
              {/* Minimal Diamond Glass Emblem with Lime Accent */}
              <div
                className="w-7 h-7 sm:w-8 sm:h-8 rounded-[10px] flex items-center justify-center transition-transform duration-200 group-hover:scale-105 bg-white/10 border border-white/20 shadow-inner"
              >
                <div className="w-2.5 h-2.5 rounded-full bg-[#8BC849] shadow-[0_0_8px_rgba(139,200,73,0.8)] animate-pulse" />
              </div>

              {/* Exact Brand Name */}
              <span className="font-black text-lg sm:text-[19px] tracking-tight text-white transition-colors">
                FOODIED
                <span className="text-[#8BC849] ml-0.5">.</span>
              </span>
            </Link>

            {/* ── 2. Center: Navigation Links ── */}
            <nav className="hidden md:flex items-center gap-4 lg:gap-8 text-xs lg:text-sm font-semibold">
              <Link
                to="/"
                className={`transition-colors duration-150 relative py-1 whitespace-nowrap ${
                  isHome
                    ? 'text-white font-bold'
                    : 'text-[#E2E8F0] hover:text-[#8BC849]'
                }`}
              >
                <span>Home</span>
                {isHome && (
                  <span className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-[#8BC849] rounded-full shadow-[0_0_6px_rgba(139,200,73,0.8)]" />
                )}
              </Link>

              <Link
                to="/menu"
                className={`transition-colors duration-150 relative py-1 whitespace-nowrap ${
                  isMenu
                    ? 'text-white font-bold'
                    : 'text-[#E2E8F0] hover:text-[#8BC849]'
                }`}
              >
                <span>Menu</span>
                {isMenu && (
                  <span className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-[#8BC849] rounded-full shadow-[0_0_6px_rgba(139,200,73,0.8)]" />
                )}
              </Link>

              <Link
                to="/experience"
                className={`transition-colors duration-150 relative py-1 whitespace-nowrap ${
                  isExperience
                    ? 'text-white font-bold'
                    : 'text-[#E2E8F0] hover:text-[#8BC849]'
                }`}
              >
                <span>Experience</span>
                {isExperience && (
                  <span className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-[#8BC849] rounded-full shadow-[0_0_6px_rgba(139,200,73,0.8)]" />
                )}
              </Link>

              <button
                type="button"
                onClick={handleContactClick}
                className="transition-colors duration-150 py-1 cursor-pointer font-semibold whitespace-nowrap text-[#E2E8F0] hover:text-[#8BC849]"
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
                      className="w-32 lg:w-44 px-3 py-1.5 mr-2 rounded-full bg-[#202F1D] text-xs text-white placeholder-[#929D91] shadow-sm border border-white/15 focus:outline-none focus:ring-2 focus:ring-[#8BC849]"
                    />
                  )}
                  <button
                    onClick={onSearchToggle}
                    aria-label="Search Menu"
                    className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center transition-all cursor-pointer ${
                      isTransparent ? 'liquid-glass-icon-btn-dark' : 'liquid-glass-icon-btn'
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
                    ? 'bg-[#8BC849] text-[#1B2819] shadow-sm'
                    : isTransparent
                    ? 'liquid-glass-icon-btn-dark'
                    : 'liquid-glass-icon-btn'
                }`}
              >
                <ShoppingBag className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                {cartTotalCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#8BC849] text-[#1B2819] text-[9px] font-black flex items-center justify-center shadow-sm">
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
                          ? 'bg-[#293728] text-white ring-2 ring-[#8BC849]/60'
                          : 'bg-[#202F1D] border border-white/15 text-white hover:border-[#8BC849]'
                      }`}
                    >
                      <span className="w-6 h-6 rounded-full bg-[#8BC849] text-[#1B2819] flex items-center justify-center text-[10px] font-black uppercase shadow-xs shrink-0">
                        {currentUser.email?.[0]?.toUpperCase() || 'U'}
                      </span>
                      <span className="text-xs font-semibold max-w-[100px] truncate text-white">
                        {currentUser.username || currentUser.email?.split('@')[0] || 'My Account'}
                      </span>
                    </Link>
                    {onLogout && (
                      <button
                        onClick={onLogout}
                        title="Sign out"
                        className="w-8 h-8 rounded-full flex items-center justify-center transition-colors cursor-pointer text-[#E2E8F0] hover:text-red-400"
                      >
                        <LogOut className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <button
                      onClick={onAuthNavigate || (() => navigate('/login'))}
                      className="text-xs font-semibold px-2.5 py-1.5 transition-colors cursor-pointer text-[#E2E8F0] hover:text-white"
                    >
                      Sign In
                    </button>

                    {/* Primary Lime-Green Pill Button ("Get Started") */}
                    <button
                      onClick={onAuthNavigate || (() => navigate('/register'))}
                      className="liquid-cta-btn rounded-full px-5 py-2 sm:py-2.5 text-xs sm:text-sm font-bold transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] cursor-pointer flex items-center gap-1.5"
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
                  isTransparent ? 'liquid-glass-icon-btn-dark' : 'liquid-glass-icon-btn'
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
                <p className="text-[10px] uppercase font-bold tracking-widest text-[#8BC849] px-2 mb-2">
                  Navigation
                </p>

                <Link
                  to="/"
                  onClick={handleNavClick}
                  className={`flex items-center justify-between px-3.5 py-3 rounded-2xl text-sm font-semibold transition-colors ${
                    isHome
                      ? 'bg-[#8BC849] text-[#1B2819] shadow-sm'
                      : 'text-[#E2E8F0] hover:bg-white/10 hover:text-white'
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
                      ? 'bg-[#8BC849] text-[#1B2819] shadow-sm'
                      : 'text-[#E2E8F0] hover:bg-white/10 hover:text-white'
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
                      ? 'bg-[#8BC849] text-[#1B2819] shadow-sm'
                      : 'text-[#E2E8F0] hover:bg-white/10 hover:text-white'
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
                  className="w-full flex items-center justify-between px-3.5 py-3 rounded-2xl text-sm font-semibold text-left transition-colors cursor-pointer text-[#E2E8F0] hover:bg-white/10 hover:text-white"
                >
                  <span>Contact Us</span>
                  <ArrowRight className="w-4 h-4 opacity-70" />
                </button>
              </div>

              {/* Mobile Auth / Profile Section */}
              <div className="pt-4 mt-4 border-t border-white/12">
                {currentUser ? (
                  <div className="space-y-3">
                    <div
                      onClick={() => {
                        setIsMobileMenuOpen(false);
                        navigate('/account');
                      }}
                      className="flex items-center justify-between p-3 rounded-2xl bg-[#202F1D] border border-white/10 cursor-pointer"
                    >
                      <div className="flex items-center gap-3">
                        <span className="w-9 h-9 rounded-full bg-[#8BC849] text-[#1B2819] flex items-center justify-center text-xs font-black uppercase">
                          {currentUser.email?.[0]?.toUpperCase() || 'U'}
                        </span>
                        <div>
                          <p className="text-sm font-bold text-white">
                            {currentUser.username || 'My Profile'}
                          </p>
                          <p className="text-[11px] text-[#929D91]">
                            {currentUser.email}
                          </p>
                        </div>
                      </div>
                      <span className="text-xs text-[#8BC849] font-semibold">
                        View Orders
                      </span>
                    </div>

                    {onLogout && (
                      <button
                        type="button"
                        onClick={() => {
                          setIsMobileMenuOpen(false);
                          onLogout();
                        }}
                        className="w-full py-2.5 px-4 rounded-full border border-red-500/30 text-red-400 hover:bg-red-500/10 text-xs font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
                      >
                        <LogOut className="w-4 h-4" />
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
                      className="py-2.5 px-4 rounded-full text-xs font-semibold text-center transition-colors cursor-pointer bg-white/10 text-white hover:bg-white/20 border border-white/15"
                    >
                      Sign In
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setIsMobileMenuOpen(false);
                        onAuthNavigate ? onAuthNavigate() : navigate('/register');
                      }}
                      className="liquid-cta-btn py-2.5 px-4 rounded-full text-xs font-bold text-center cursor-pointer"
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
