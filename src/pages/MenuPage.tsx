import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { MenuItem, User } from '../types';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { RegularFoodSection } from '../components/sections/RegularFoodSection';
import { StoreToast } from '../components/StoreOverlays';
import { adminProductApi } from '../services/adminApi';
import { AdminProduct } from '../data/adminMockData';
import { useCart } from '../context/CartContext';
import useAuth from '../hooks/useAuth';

export const MenuPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const auth = useAuth();
  const { addToCart, cartTotalCount } = useCart();

  useEffect(() => {
    if (location.hash === '#contact-us' || location.hash === '#contact') {
      setTimeout(() => {
        const target = document.getElementById('contact-us') || document.getElementById('contact');
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }, 150);
    }
  }, [location.hash, location.pathname]);

  const [backendProducts, setBackendProducts] = useState<AdminProduct[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get('category') || 'All';
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [selectedCardId, setSelectedCardId] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Sync category when navigating with query parameters
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const cat = params.get('category');
    if (cat) {
      setSelectedCategory(cat);
    }
  }, [location.search]);

  // Current user derived from AuthContext
  const currentUser: User | null = useMemo(() => {
    if (!auth?.user) return null;
    return {
      username: auth.user.name || auth.user.username || auth.user.email || 'User',
      email: auth.user.email,
    };
  }, [auth?.user]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3200);
  };

  const handleLogout = () => {
    localStorage.removeItem('ACCESS_TOKEN');
    if (auth?.setUser) {
      auth.setUser(null);
    }
    showToast('You have been logged out.');
  };

  // Fetch available products from MongoDB backend
  useEffect(() => {
    let isMounted = true;
    const fetchMenu = async () => {
      try {
        setIsLoading(true);
        const data = await adminProductApi.getProducts();
        if (isMounted) {
          const available = (data || []).filter((p) => p.isAvailable === true);
          setBackendProducts(available);
        }
      } catch (err) {
        console.error('Failed to load menu products:', err);
        showToast('Failed to load menu products from server.');
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };
    fetchMenu();
    return () => {
      isMounted = false;
    };
  }, []);

  // Categories derived from available products
  const categories = useMemo(() => {
    const base = ['All', 'Burger', 'Pizza', 'Bowls & Salads', 'Pasta', 'Desserts', 'Beverages'];
    const present = new Set<string>();
    backendProducts.forEach((p) => {
      if (p.category) present.add(p.category);
    });
    present.forEach((c) => {
      if (!base.includes(c)) base.push(c);
    });
    return base;
  }, [backendProducts]);

  // Map products to MenuItem schema for display
  const menuItems = useMemo(() => {
    return backendProducts
      .map((p) => {
        const id = p._id || p.id || '';
        const defaultAddons =
          p.customization?.extras && p.customization.extras.length > 0
            ? p.customization.extras.map((e) =>
                e.priceModifier > 0
                  ? `${e.name} (+$${Number(e.priceModifier).toFixed(2)})`
                  : e.name
              )
            : ['Extra Cheese (+$1.50)', 'Crispy Bacon (+$2.00)', 'Garlic Aioli (+$0.80)'];

        const item: MenuItem = {
          id,
          section: 'regular',
          name: p.name,
          price: Number(p.price) || 0,
          rating: p.rating || 4.9,
          reviews: 24,
          category: p.category,
          isDessert: p.category === 'Desserts',
          image: p.image,
          description: p.description,
          defaultAddons,
          addonsText: defaultAddons.slice(0, 3).join(', '),
          isAvailable: p.isAvailable,
          customization: p.customization,
        };
        return item;
      })
      .filter((i) => {
        if (selectedCategory === 'All') return true;
        const filterNorm = selectedCategory.toLowerCase().replace(/s$/, '');
        const itemCatNorm = (i.category || '').toLowerCase().replace(/s$/, '');
        return (
          i.category === selectedCategory ||
          itemCatNorm === filterNorm ||
          itemCatNorm.includes(filterNorm)
        );
      })
      .filter((i) => {
        if (!searchQuery.trim()) return true;
        const q = searchQuery.toLowerCase();
        return (
          i.name.toLowerCase().includes(q) ||
          (i.description || '').toLowerCase().includes(q)
        );
      });
  }, [backendProducts, selectedCategory, searchQuery]);

  // Navigate to Dedicated Product Customization Page on "Buy Now"
  const openCustomerCustomizer = (item: MenuItem, e?: React.MouseEvent<HTMLElement>) => {
    if (e && e.currentTarget) {
      setSelectedCardId(item.id);
      setTimeout(() => setSelectedCardId(null), 700);
    }
    // Navigate to dedicated customization page, passing item in state for instant display
    navigate(`/customize/${item.id}`, { state: { product: item } });
  };

  return (
    <div className="min-h-screen bg-[#0F1710] text-stone-100 font-sans relative overflow-x-hidden selection:bg-lime-400 selection:text-stone-950">
      {/* Ambient background glow */}
      <div className="absolute top-0 right-0 w-[500px] h-[400px] bg-amber-500/08 rounded-full blur-[140px] pointer-events-none z-0" />
      <div className="absolute top-[40%] left-[-100px] w-[450px] h-[450px] bg-lime-500/05 rounded-full blur-[160px] pointer-events-none z-0" />

      <StoreToast message={toastMessage} />

      <Header
        searchQuery={searchQuery}
        isSearchOpen={isSearchOpen}
        cartTotalCount={cartTotalCount}
        currentUser={currentUser}
        onSearchToggle={() => setIsSearchOpen((open) => !open)}
        onSearchChange={setSearchQuery}
        onCartOpen={() => navigate('/cart')}
        onLogout={handleLogout}
        onAuthNavigate={() => navigate('/login')}
      />

      {/* Main Dedicated Menu View */}
      <main className="relative z-10 pt-4 sm:pt-6 pb-20">
        <RegularFoodSection
          regularItems={menuItems}
          categories={categories}
          activeCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          selectedCardId={selectedCardId}
          onCustomizeDish={openCustomerCustomizer}
          isLoading={isLoading}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />
      </main>

      <Footer
        onToast={showToast}
        onNewsletterSubscribe={() => showToast('Thank you for subscribing to our newsletter!')}
      />
    </div>
  );
};

export default MenuPage;

