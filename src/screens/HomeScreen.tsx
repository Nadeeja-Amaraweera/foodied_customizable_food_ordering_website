import React, { useState, useMemo, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { MenuItem, HeroDish, FloatingClone, User } from '../types';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { FloatingDishClone, StoreToast } from '../components/StoreOverlays';
import {
  HeroSection,
  FoodCategoriesSection,
  ChefsSection,
  FeaturedSection,
  FreshIngredientsSection,
  FoodExperienceSection,
  WhyChooseUsSection,
  BrandStorySection
} from '../components/sections';
import { adminProductApi, AdminProduct } from '../services/adminApi';
import useAuth from '../hooks/useAuth';
import { useCart } from '../context/CartContext';

export interface HomeScreenProps {
  initialMenuItems?: MenuItem[];
  initialHeroDishes?: HeroDish[];
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  initialMenuItems = [],
  initialHeroDishes = [],
}) => {
  const navigate = useNavigate();
  const location = useLocation();
  const auth = useAuth();
  const { cartTotalCount } = useCart();

  // Smooth scroll to Contact section if landing with hash or contact route
  useEffect(() => {
    if (
      location.hash === '#contact-us' ||
      location.hash === '#contact' ||
      location.pathname === '/contact-us' ||
      location.pathname === '/contact'
    ) {
      setTimeout(() => {
        const target = document.getElementById('contact-us') || document.getElementById('contact');
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }, 150);
    }
  }, [location.hash, location.pathname]);

  // Application Data States
  const [backendProducts, setBackendProducts] = useState<AdminProduct[]>([]);
  const [heroDishes, setHeroDishes] = useState<HeroDish[]>(initialHeroDishes);
  const [activeHeroDish, setActiveHeroDish] = useState<HeroDish | null>(null);

  // Fetch available products from backend MongoDB API
  useEffect(() => {
    let isMounted = true;
    const loadProducts = async () => {
      try {
        const data = await adminProductApi.getProducts();
        if (isMounted) {
          const available = data.filter((p) => p.isAvailable !== false);
          setBackendProducts(available);
          const mappedDishes: HeroDish[] = available.map((p) => ({
            id: p._id || p.id || '',
            name: p.name,
            price: Number(p.price),
            calories: p.preparationTime || '15-20 min',
            image: p.image,
            desc: p.description,
          }));
          setHeroDishes(mappedDishes);
          if (mappedDishes.length > 0 && !activeHeroDish) {
            setActiveHeroDish(mappedDishes[0]);
          }
        }
      } catch (err) {
        console.error('Failed to load products for HomeScreen:', err);
      }
    };
    loadProducts();
    return () => {
      isMounted = false;
    };
  }, []);

  // Floating-In Animation States & Controls
  const [heroAnimKey, setHeroAnimKey] = useState(1);
  const [floatStartVector, setFloatStartVector] = useState({ x: 160, y: 120, rot: -22 });
  const [isAutoFloating, setIsAutoFloating] = useState(false);
  const [floatingClone] = useState<FloatingClone | null>(null);

  // Search State
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Current user derived from AuthContext
  const currentUser: User | null = useMemo(() => {
    if (!auth?.user) return null;
    return {
      username: auth.user.name || auth.user.username || auth.user.email || 'User',
      email: auth.user.email
    };
  }, [auth?.user]);

  // Trigger directional Float-In animation into the main Hero Bowl
  const triggerHeroDishFloat = (
    dish: MenuItem | HeroDish,
    originX = 150,
    originY = 130,
    originRot = -22
  ) => {
    setFloatStartVector({ x: originX, y: originY, rot: originRot });
    setActiveHeroDish({
      id: dish.id,
      name: dish.name,
      price: Number(dish.price),
      calories: 'calories' in dish ? dish.calories : '15-20 min',
      image: dish.image,
      desc: 'desc' in dish ? dish.desc : dish.description || ''
    });
    setHeroAnimKey((prev) => prev + 1);
  };

  // Auto-Orbit Float Showcase Timer
  useEffect(() => {
    if (!isAutoFloating || heroDishes.length === 0) return;
    const angles = [172, 134, 92, 50, 12, -35];
    const timer = setInterval(() => {
      setActiveHeroDish((current) => {
        if (!current || heroDishes.length === 0) return null;
        const currentIndex = heroDishes.findIndex((d) => d.id === current.id);
        const nextIndex = (currentIndex + 1) % heroDishes.length;
        const nextDish = heroDishes[nextIndex];
        const angleRad = ((angles[nextIndex] || 90) * Math.PI) / 180;
        const startX = Math.cos(angleRad) * 215;
        const startY = Math.sin(angleRad) * 215;
        setFloatStartVector({
          x: Math.round(startX),
          y: Math.round(startY),
          rot: nextIndex % 2 === 0 ? -24 : 24
        });
        setHeroAnimKey((k) => k + 1);
        return nextDish;
      });
    }, 3400);
    return () => clearInterval(timer);
  }, [isAutoFloating, heroDishes]);

  // Trigger a temporary notification toast
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3200);
  };

  // Navigate to Dedicated Product Customization Page on "Buy Now"
  const openCustomerCustomizer = (item: MenuItem) => {
    navigate(`/customize/${item.id}`, { state: { product: item } });
  };

  const handleLogout = () => {
    localStorage.removeItem('ACCESS_TOKEN');
    if (auth?.setUser) {
      auth.setUser(null);
    }
    showToast('You have been logged out.');
  };

  return (
    <div className="min-h-screen bg-[#1B2819] text-white font-sans relative overflow-x-hidden selection:bg-[#8BC849] selection:text-[#1B2819]">
      <FloatingDishClone clone={floatingClone} />

      {/* Subtle Forest Green Ambient Lighting */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-[#8BC849]/10 blur-[130px] pointer-events-none -z-10" />
      {/* Warm Ambient Food Showcase Lighting (#FFF7ED at 12% opacity) */}
      <div
        className="absolute top-12 right-0 sm:right-12 w-[480px] sm:w-[620px] h-[480px] sm:h-[620px] rounded-full pointer-events-none -z-10"
        style={{
          background: 'radial-gradient(circle, rgba(255, 247, 237, 0.12) 0%, rgba(254, 215, 170, 0.06) 40%, transparent 70%)',
          filter: 'blur(110px)',
        }}
      />
      <div className="absolute top-[45%] -left-32 w-[500px] h-[500px] rounded-full bg-[#8BC849]/08 blur-[140px] pointer-events-none -z-10" />
      <div className="absolute bottom-[10%] right-[-100px] w-[550px] h-[550px] rounded-full bg-[#8BC849]/08 blur-[140px] pointer-events-none -z-10" />

      {/* Top Organic Deep Forest Green Background Curve */}
      <svg
        className="block absolute top-0 right-0 w-[96%] sm:w-[86%] md:w-[72%] lg:w-[62%] xl:w-[58%] h-[560px] sm:h-[660px] lg:h-[760px] pointer-events-none z-0 overflow-visible transition-all duration-500 opacity-90"
        viewBox="0 0 850 760"
        fill="none"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="heroLimeWave" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#253621" stopOpacity="0.85" />
            <stop offset="55%" stopColor="#202F1D" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#1B2819" stopOpacity="0.2" />
          </linearGradient>
        </defs>
        <path
          d="M 110 0 C 150 150, 240 260, 180 430 C 120 580, 280 690, 850 630 L 850 0 Z"
          fill="url(#heroLimeWave)"
        />
      </svg>

      <StoreToast message={toastMessage} />

      {/* 1. Header Navigation */}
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

      <main>
        {/* 2. Enhanced Hero Section */}
        <HeroSection
          activeHeroDish={activeHeroDish}
          heroDishes={heroDishes}
          heroAnimKey={heroAnimKey}
          floatStartVector={floatStartVector}
          isAutoFloating={isAutoFloating}
          onToggleAutoFloat={() => setIsAutoFloating(!isAutoFloating)}
          onReplayFloat={() => activeHeroDish && triggerHeroDishFloat(activeHeroDish, 165, 135, -24)}
          onSelectHeroDish={(dish, x, y, rot) => triggerHeroDishFloat(dish, x, y, rot)}
          onCustomizeDish={openCustomerCustomizer}
          backendProducts={backendProducts}
        />

        {/* 3. Food Categories Discovery: Quick Navigation by Cuisine/Category */}
        <FoodCategoriesSection />

        {/* 4. Special Chef Section: "Crafted With Passion - Meet the Art Behind Every Bite" */}
        <ChefsSection />

        {/* 5. Featured Favorites: Real Backend Dishes with Customization & Quick Order */}
        <FeaturedSection
          products={backendProducts}
          onCustomizeDish={openCustomerCustomizer}
          onToast={showToast}
        />

        {/* 5. Fresh Ingredients: "Freshness You Can Taste" Farm-to-Table Story */}
        <FreshIngredientsSection />

        {/* 6. Our Food Experience: Cinematic 250-Frame Interactive Prep Visualizer Banner */}
        <FoodExperienceSection />

        {/* 7. Why Choose Foodied: 4 Authentic Core Capabilities */}
        <WhyChooseUsSection />

        {/* 8. Brand Story: Culinary Philosophy & Kitchen Craft */}
        <BrandStorySection />
      </main>

      {/* 9. Footer with Unsplash Attributions & Navigation */}
      <Footer
        onToast={showToast}
        onNewsletterSubscribe={() => showToast('Thank you for subscribing to our newsletter!')}
      />
    </div>
  );
};

export default HomeScreen;
