import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { useNavigate, Link, useSearchParams } from 'react-router-dom';
import {
  User as UserIcon,
  ShoppingBag,
  Clock,
  CheckCircle2,
  XCircle,
  Flame,
  Truck,
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  PackageCheck,
  Calendar,
  Sparkles,
  RefreshCw,
  Mail,
  Shield,
  UtensilsCrossed,
  Award,
  Leaf,
  MapPin,
  ChevronRight as ChevronRightIcon,
  ArrowRight,
  Check,
} from 'lucide-react';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { StoreToast } from '../components/StoreOverlays';
import { orderApi, CustomerOrder, MyOrdersResponse } from '../services/orderApi';
import { useCart } from '../context/CartContext';
import useAuth from '../hooks/useAuth';
import { User } from '../types';
import {
  BasilLeaf,
  CherryTomato,
  RosemaryBranch,
  MushroomSlice,
  FloatingIngredientParticles,
} from '../components/common/BotanicalDecorations';

type OrderFilterTab = 'all' | 'preparing' | 'confirmed' | 'cancelled';
type MainAccountTab = 'orders' | 'delivered' | 'rewards';

export const MyAccountPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const auth = useAuth();
  const { cartTotalCount } = useCart();

  // Active view tab (orders vs delivered vs rewards)
  const tabParam = searchParams.get('tab');
  const activeMainTab: MainAccountTab =
    tabParam === 'delivered' ? 'delivered' : tabParam === 'rewards' ? 'rewards' : 'orders';

  // Status filter for the Order History tab
  const [statusFilter, setStatusFilter] = useState<OrderFilterTab>('all');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const itemsPerPage = 4;

  const [orders, setOrders] = useState<CustomerOrder[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [totalPages, setTotalPages] = useState<number>(1);
  const [totalOrdersCount, setTotalOrdersCount] = useState<number>(0);
  const [statusCounts, setStatusCounts] = useState<{
    all: number;
    preparing: number;
    confirmed: number;
    cancelled: number;
    delivered: number;
    new: number;
  }>({
    all: 0,
    preparing: 0,
    confirmed: 0,
    cancelled: 0,
    delivered: 0,
    new: 0,
  });

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Authenticated user representation
  const currentUser: User | null = useMemo(() => {
    if (!auth?.user) return null;
    return {
      username: auth.user.name || auth.user.username || auth.user.email || 'Customer',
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
    navigate('/login');
  };

  // Fetch orders from backend API
  const fetchMyOrders = useCallback(async () => {
    try {
      setIsLoading(true);
      // Determine backend status param
      let queryStatus = 'all';
      if (activeMainTab === 'delivered') {
        queryStatus = 'delivered';
      } else if (statusFilter !== 'all') {
        queryStatus = statusFilter;
      }

      const res: MyOrdersResponse = await orderApi.getMyOrders({
        status: queryStatus,
        page: currentPage,
        limit: itemsPerPage,
      });

      setOrders(res.data || []);
      setTotalPages(res.pagination?.totalPages || 1);
      setTotalOrdersCount(res.pagination?.total || 0);
      if (res.statusCounts) {
        setStatusCounts(res.statusCounts);
      }
    } catch (err: any) {
      console.error('Failed to load customer orders:', err);
      showToast(err?.response?.data?.message || 'Could not load your orders');
    } finally {
      setIsLoading(false);
    }
  }, [activeMainTab, statusFilter, currentPage, itemsPerPage]);

  useEffect(() => {
    if (activeMainTab !== 'rewards') {
      fetchMyOrders();
    } else {
      setIsLoading(false);
    }
  }, [fetchMyOrders, activeMainTab]);

  // When changing filters or main tabs, reset to page 1
  const handleStatusFilterChange = (tab: OrderFilterTab) => {
    setStatusFilter(tab);
    setCurrentPage(1);
  };

  const handleMainTabChange = (tab: MainAccountTab) => {
    if (tab === 'delivered') {
      setSearchParams({ tab: 'delivered' });
    } else if (tab === 'rewards') {
      setSearchParams({ tab: 'rewards' });
    } else {
      setSearchParams({});
    }
    setCurrentPage(1);
  };

  const formatOrderDate = (dateString?: string) => {
    if (!dateString) return 'Just now';
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch {
      return dateString;
    }
  };

  // Order progression step helper:
  // 0: Placed, 1: Confirmed, 2: Preparing, 3: Delivered
  const getOrderStep = (status: string): number => {
    const s = status.toLowerCase();
    if (s === 'delivered') return 3;
    if (s === 'preparing') return 2;
    if (s === 'confirmed') return 1;
    return 0; // new / placed
  };

  const getStatusBadge = (status: string) => {
    switch (status.toLowerCase()) {
      case 'new':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-indigo-500/15 text-indigo-400 border border-indigo-500/30">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Order Placed</span>
          </span>
        );
      case 'preparing':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#8BC849]/15 text-[#8BC849] border border-[#8BC849]/30">
            <Flame className="w-3.5 h-3.5 text-[#8BC849] animate-pulse" />
            <span>Preparing in Kitchen</span>
          </span>
        );
      case 'confirmed':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-teal-500/15 text-teal-400 border border-teal-500/30">
            <CheckCircle2 className="w-3.5 h-3.5 text-teal-400" />
            <span>Kitchen Confirmed</span>
          </span>
        );
      case 'delivered':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#8BC849]/20 text-[#8BC849] border border-[#8BC849]/40">
            <PackageCheck className="w-3.5 h-3.5 text-[#8BC849]" />
            <span>Delivered</span>
          </span>
        );
      case 'cancelled':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-rose-500/15 text-rose-400 border border-rose-500/30">
            <XCircle className="w-3.5 h-3.5 text-rose-400" />
            <span>Cancelled</span>
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-white/10 text-white">
            {status}
          </span>
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#0F1710] text-stone-100 font-sans relative overflow-x-hidden selection:bg-lime-400 selection:text-stone-950">
      {/* Ambient background lighting */}
      <div className="absolute top-0 right-0 w-[550px] h-[450px] bg-amber-500/08 rounded-full blur-[140px] pointer-events-none z-0" />
      <div className="absolute top-[40%] left-[-100px] w-[500px] h-[500px] bg-lime-500/05 rounded-full blur-[160px] pointer-events-none z-0" />

      {/* Botanical Margin Accents */}
      <div className="absolute top-28 -right-8 pointer-events-none opacity-40 hidden lg:block animate-float-slow">
        <BasilLeaf size={72} rotation={25} />
      </div>
      <div className="absolute top-[650px] -left-8 pointer-events-none opacity-30 hidden lg:block animate-float-medium">
        <RosemaryBranch size={84} rotation={-35} />
      </div>
      <div className="absolute bottom-48 -right-6 pointer-events-none opacity-35 hidden lg:block animate-float-sway">
        <CherryTomato size={42} rotation={15} />
      </div>
      <FloatingIngredientParticles count={6} />

      <StoreToast message={toastMessage} />

      <Header
        cartTotalCount={cartTotalCount}
        currentUser={currentUser}
        onCartOpen={() => navigate('/cart')}
        onLogout={handleLogout}
        onAuthNavigate={() => navigate('/login')}
      />

      <main className="relative z-10 max-w-6xl mx-auto px-4 sm:px-8 py-8 sm:py-12">
        {/* Breadcrumb & Quick Link */}
        <div className="flex items-center justify-between gap-4 mb-6">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-bold text-[#C5CCBF] hover:text-[#8BC849] transition"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>

          <Link
            to="/menu"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#8BC849] hover:text-[#A0D65B] transition bg-[#202F1D] px-3.5 py-1.5 rounded-full border border-white/10 shadow-xs"
          >
            <UtensilsCrossed className="w-3.5 h-3.5" />
            <span>Explore Food Menu</span>
          </Link>
        </div>

        {/* 1. Customer Account Profile Banner Card */}
        <div className="bg-[#293728] rounded-3xl p-6 sm:p-8 border border-white/12 shadow-xl mb-8 relative overflow-hidden">
          {/* Subtle botanical corner watermark */}
          <div className="absolute -top-6 -right-6 pointer-events-none opacity-15">
            <BasilLeaf size={110} rotation={45} />
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-6 border-b border-white/10 relative z-10">
            <div className="flex items-center gap-4 sm:gap-5">
              {/* Avatar with Status Ring */}
              <div className="relative">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-tr from-[#8BC849] to-[#A0D65B] text-[#1B2819] flex items-center justify-center font-black text-2xl sm:text-3xl uppercase shadow-md shadow-[#8BC849]/25 ring-4 ring-[#202F1D]">
                  {currentUser?.email?.[0] || 'C'}
                </div>
                <span className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-[#8BC849] border-2 border-[#1B2819] flex items-center justify-center shadow-xs">
                  <span className="w-2 h-2 rounded-full bg-[#1B2819]" />
                </span>
              </div>

              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                    {currentUser?.username || 'Customer Profile'}
                  </h1>
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#202F1D] text-[#8BC849] border border-white/12 flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-[#8BC849]" />
                    VIP Epicurean Member
                  </span>
                </div>

                <div className="flex items-center gap-2 text-xs text-[#C5CCBF] mt-1.5">
                  <Mail className="w-3.5 h-3.5 text-[#929D91]" />
                  <span>{currentUser?.email || 'customer@foodied.com'}</span>
                </div>

                <div className="flex items-center gap-2 text-xs text-[#929D91] mt-0.5">
                  <Shield className="w-3.5 h-3.5 text-[#8BC849]" />
                  <span>Verified Customer · Organic Foodie</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2.5 self-start sm:self-center">
              <button
                onClick={handleLogout}
                className="px-4 py-2 rounded-xl text-xs font-bold text-red-400 bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 transition cursor-pointer"
              >
                Sign Out
              </button>
            </div>
          </div>

          {/* Quick Metrics Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-4 pt-4 sm:pt-6 relative z-10">
            <div className="bg-[#202F1D] p-3.5 sm:p-4 rounded-2xl border border-white/10 hover:border-[#8BC849]/30 transition group">
              <div className="flex items-center gap-1.5 sm:gap-2 text-[#8BC849] text-[11px] sm:text-xs font-bold">
                <ShoppingBag className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                <span className="truncate">Total Orders</span>
              </div>
              <p className="text-xl sm:text-2xl font-black text-white mt-1.5">
                {statusCounts.all}
              </p>
            </div>

            <div className="bg-[#202F1D] p-3.5 sm:p-4 rounded-2xl border border-white/10 hover:border-[#8BC849]/30 transition group">
              <div className="flex items-center gap-1.5 sm:gap-2 text-[#8BC849] text-[11px] sm:text-xs font-bold">
                <Flame className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 text-[#8BC849] animate-pulse" />
                <span className="truncate">In Kitchen</span>
              </div>
              <p className="text-xl sm:text-2xl font-black text-[#8BC849] mt-1.5">
                {statusCounts.preparing + statusCounts.new}
              </p>
            </div>

            <div className="bg-[#202F1D] p-3.5 sm:p-4 rounded-2xl border border-white/10 hover:border-[#8BC849]/30 transition group">
              <div className="flex items-center gap-1.5 sm:gap-2 text-[#8BC849] text-[11px] sm:text-xs font-bold">
                <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                <span className="truncate">Confirmed</span>
              </div>
              <p className="text-xl sm:text-2xl font-black text-white mt-1.5">
                {statusCounts.confirmed}
              </p>
            </div>

            <div className="bg-[#202F1D] p-3.5 sm:p-4 rounded-2xl border border-white/10 hover:border-[#8BC849]/30 transition group">
              <div className="flex items-center gap-1.5 sm:gap-2 text-[#8BC849] text-[11px] sm:text-xs font-bold">
                <PackageCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                <span className="truncate">Delivered</span>
              </div>
              <p className="text-xl sm:text-2xl font-black text-[#8BC849] mt-1.5">
                {statusCounts.delivered}
              </p>
            </div>
          </div>
        </div>

        {/* 2. Main View Tabs: My Orders vs Delivered vs Rewards */}
        <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 sm:gap-3 border-b border-white/10 mb-6 pb-2">
          <button
            type="button"
            onClick={() => handleMainTabChange('orders')}
            className={`flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-extrabold transition cursor-pointer flex-1 sm:flex-initial justify-center ${
              activeMainTab === 'orders'
                ? 'bg-[#8BC849] text-[#1B2819] shadow-md shadow-[#8BC849]/25 font-black'
                : 'bg-[#293728] text-[#C5CCBF] hover:text-white border border-white/12 hover:bg-[#303D2B]'
            }`}
          >
            <Clock className="w-4 h-4 shrink-0" />
            <span className="truncate">Active &amp; All Orders</span>
            <span
              className={`text-[11px] font-black px-2 py-0.5 rounded-full ${
                activeMainTab === 'orders'
                  ? 'bg-[#1B2819] text-[#8BC849]'
                  : 'bg-[#202F1D] text-[#C5CCBF]'
              }`}
            >
              {statusCounts.all}
            </span>
          </button>

          <button
            type="button"
            onClick={() => handleMainTabChange('delivered')}
            className={`flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-extrabold transition cursor-pointer flex-1 sm:flex-initial justify-center ${
              activeMainTab === 'delivered'
                ? 'bg-[#8BC849] text-[#1B2819] shadow-md shadow-[#8BC849]/25 font-black'
                : 'bg-[#293728] text-[#C5CCBF] hover:text-white border border-white/12 hover:bg-[#303D2B]'
            }`}
          >
            <PackageCheck className="w-4 h-4 shrink-0" />
            <span className="truncate">Delivered</span>
            <span
              className={`text-[11px] font-black px-2 py-0.5 rounded-full ${
                activeMainTab === 'delivered'
                  ? 'bg-[#1B2819] text-[#8BC849]'
                  : 'bg-[#202F1D] text-[#C5CCBF]'
              }`}
            >
              {statusCounts.delivered}
            </span>
          </button>

          <button
            type="button"
            onClick={() => handleMainTabChange('rewards')}
            className={`flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-extrabold transition cursor-pointer flex-1 sm:flex-initial justify-center ${
              activeMainTab === 'rewards'
                ? 'bg-[#8BC849] text-[#1B2819] shadow-md shadow-[#8BC849]/25 font-black'
                : 'bg-[#293728] text-[#C5CCBF] hover:text-white border border-white/12 hover:bg-[#303D2B]'
            }`}
          >
            <Award className="w-4 h-4 shrink-0" />
            <span className="truncate">Perks &amp; Rewards</span>
          </button>

          {activeMainTab !== 'rewards' && (
            <button
              type="button"
              onClick={fetchMyOrders}
              title="Refresh order history"
              className="sm:ml-auto w-10 h-10 rounded-full bg-[#293728] text-[#C5CCBF] hover:text-white border border-white/12 flex items-center justify-center transition cursor-pointer shrink-0 hover:border-[#8BC849]/50"
            >
              <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin text-[#8BC849]' : ''}`} />
            </button>
          )}
        </div>

        {/* 3. Status Filters (Visible on "Orders" tab) */}
        {activeMainTab === 'orders' && (
          <div className="flex flex-wrap items-center gap-2 mb-6">
            <span className="text-xs font-bold text-[#C5CCBF] mr-1">Filter Status:</span>
            {[
              { id: 'all' as const, label: 'All Orders', count: statusCounts.all },
              { id: 'preparing' as const, label: 'Preparing', count: statusCounts.preparing },
              { id: 'confirmed' as const, label: 'Confirmed', count: statusCounts.confirmed },
              { id: 'cancelled' as const, label: 'Cancelled', count: statusCounts.cancelled },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleStatusFilterChange(tab.id)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition flex items-center gap-2 cursor-pointer ${
                  statusFilter === tab.id
                    ? 'bg-[#8BC849] text-[#1B2819] shadow-xs font-bold'
                    : 'bg-[#293728] text-[#C5CCBF] border border-white/12 hover:border-[#8BC849]/40 hover:text-white'
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`text-[10px] font-black px-1.5 py-0.2 rounded-full ${
                    statusFilter === tab.id
                      ? 'bg-[#1B2819]/25 text-[#1B2819]'
                      : 'bg-[#202F1D] text-[#C5CCBF]'
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            ))}
          </div>
        )}

        {/* 4. Tab Content: Rewards View */}
        {activeMainTab === 'rewards' && (
          <div className="space-y-6">
            <div className="bg-[#293728] rounded-3xl p-6 sm:p-8 border border-white/12 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#8BD448]/10 rounded-full blur-3xl pointer-events-none" />
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-6 border-b border-white/10">
                <div>
                  <span className="text-xs font-bold text-[#8BC849] uppercase tracking-wider">
                    Foodied Epicurean Tier
                  </span>
                  <h3 className="text-2xl font-black text-white mt-1">
                    Organic Rewards &amp; Privileges
                  </h3>
                  <p className="text-xs sm:text-sm text-[#C5CCBF] mt-1.5 max-w-md">
                    Every order earns points towards bespoke culinary tastings, priority courier dispatch, and complimentary seasonal garnishes.
                  </p>
                </div>
                <div className="bg-[#202F1D] border border-white/10 rounded-2xl p-4 text-center shrink-0">
                  <span className="text-[11px] font-bold text-[#929D91] block uppercase">Reward Points</span>
                  <span className="text-3xl font-black text-[#8BD448]">480 pts</span>
                </div>
              </div>

              {/* 4 Perks Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <div className="bg-[#202F1D] rounded-2xl p-5 border border-white/10 flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#8BC849]/15 text-[#8BC849] flex items-center justify-center shrink-0">
                    <Leaf className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-sm text-white">100% Farm-to-Table</h4>
                    <p className="text-xs text-[#929D91] mt-1 leading-relaxed">
                      Every dish uses organic-certified produce grown by local regional growers.
                    </p>
                  </div>
                </div>

                <div className="bg-[#202F1D] rounded-2xl p-5 border border-white/10 flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#8BC849]/15 text-[#8BC849] flex items-center justify-center shrink-0">
                    <Truck className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-sm text-white">Priority Dispatch</h4>
                    <p className="text-xs text-[#929D91] mt-1 leading-relaxed">
                      Your orders are routed to our fastest express delivery couriers in under 20 mins.
                    </p>
                  </div>
                </div>

                <div className="bg-[#202F1D] rounded-2xl p-5 border border-white/10 flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#8BC849]/15 text-[#8BC849] flex items-center justify-center shrink-0">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-sm text-white">Custom Recipe Memory</h4>
                    <p className="text-xs text-[#929D91] mt-1 leading-relaxed">
                      Your favorite portion sizes, spice heat, and gourmet extras are pre-saved.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 5. Orders List Display (Orders or Delivered Tabs) */}
        {activeMainTab !== 'rewards' && (
          <>
            {isLoading ? (
              /* Loading Skeletons */
              <div className="space-y-4">
                {[1, 2, 3].map((sk) => (
                  <div
                    key={sk}
                    className="bg-[#293728] rounded-3xl p-6 border border-white/12 shadow-sm animate-pulse space-y-4"
                  >
                    <div className="flex justify-between items-center">
                      <div className="h-5 bg-white/15 rounded-md w-36" />
                      <div className="h-6 bg-white/15 rounded-full w-24" />
                    </div>
                    <div className="h-16 bg-white/10 rounded-2xl w-full" />
                    <div className="flex justify-between items-center pt-2">
                      <div className="h-4 bg-white/15 rounded w-28" />
                      <div className="h-6 bg-white/15 rounded w-20" />
                    </div>
                  </div>
                ))}
              </div>
            ) : orders.length === 0 ? (
              /* Friendly Empty State */
              <div className="bg-[#293728] rounded-3xl p-12 sm:p-16 text-center max-w-lg mx-auto border border-white/12 shadow-xl my-6 space-y-4 text-white relative overflow-hidden">
                <div className="w-16 h-16 rounded-full bg-[#202F1D] border border-white/10 text-[#8BD448] flex items-center justify-center mx-auto shadow-xs">
                  <ShoppingBag className="w-8 h-8" />
                </div>

                <div>
                  <h3 className="text-xl font-black text-white">
                    {activeMainTab === 'delivered'
                      ? 'No Delivered Orders Yet'
                      : `No ${statusFilter === 'all' ? '' : statusFilter} orders found`}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#C5CCBF] max-w-sm mx-auto mt-2 leading-relaxed">
                    {activeMainTab === 'delivered'
                      ? 'When your delicious customized food orders are delivered by our express couriers, they will appear right here!'
                      : 'You do not have any orders matching the active filter. Explore our menu to place an order!'}
                  </p>
                </div>

                <Link
                  to="/menu"
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#8BC849] hover:bg-[#A0D65B] text-[#1B2819] text-xs font-bold transition shadow-sm"
                >
                  <span>Explore Food Menu</span>
                  <UtensilsCrossed className="w-3.5 h-3.5" />
                </Link>
              </div>
            ) : (
              /* Orders Cards */
              <div className="space-y-6">
                {orders.map((order) => {
                  const currentStep = getOrderStep(order.status);
                  const isCancelled = order.status.toLowerCase() === 'cancelled';

                  return (
                    <div
                      key={order._id || order.orderNumber}
                      className="bg-[#293728] rounded-3xl p-6 sm:p-7 border border-white/12 shadow-lg transition hover:border-[#8BC849]/50 text-white relative overflow-hidden group"
                    >
                      {/* Order Card Header */}
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-white/10 gap-3">
                        <div>
                          <div className="flex items-center gap-3">
                            <span className="text-base sm:text-lg font-black text-white tracking-wide">
                              {order.orderNumber}
                            </span>
                            {getStatusBadge(order.status)}
                          </div>
                          <div className="flex items-center gap-2 text-xs text-[#929D91] mt-1.5">
                            <Calendar className="w-3.5 h-3.5" />
                            <span>Placed on {formatOrderDate(order.placedAt || order.createdAt)}</span>
                          </div>
                        </div>

                        <div className="text-left sm:text-right">
                          <span className="text-[10px] uppercase font-bold text-stone-400 block tracking-wider">
                            Total Order Amount
                          </span>
                          <span className="text-xl sm:text-2xl font-bold text-stone-100">
                            ${Number(order.totalAmount || 0).toFixed(2)}
                          </span>
                        </div>
                      </div>

                      {/* Visual Order Progress Tracker */}
                      {!isCancelled ? (
                        <div className="py-4 border-b border-white/08">
                          <div className="grid grid-cols-4 gap-2 text-center relative">
                            {/* Track Connector Lines with visible borders */}
                            <div className="absolute top-3 left-[12%] right-[12%] h-1 bg-stone-800 border-t border-stone-600/60 -z-0" />
                            <div
                              className="absolute top-3 left-[12%] h-1 bg-lime-400 transition-all duration-500 -z-0"
                              style={{
                                width: `${(Math.min(currentStep, 3) / 3) * 76}%`,
                              }}
                            />

                            {/* Step 1: Placed */}
                            <div className="flex flex-col items-center relative z-10">
                              <span
                                className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold transition ${
                                  currentStep >= 0
                                    ? 'bg-lime-400 text-stone-950 shadow-xs'
                                    : 'bg-stone-800 text-stone-400 border border-stone-600'
                                }`}
                              >
                                <Check className="w-3 h-3 stroke-[3]" />
                              </span>
                              <span className="text-[11px] font-bold text-stone-100 mt-1.5">Placed</span>
                            </div>

                            {/* Step 2: Confirmed */}
                            <div className="flex flex-col items-center relative z-10">
                              <span
                                className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold transition ${
                                  currentStep >= 1
                                    ? 'bg-lime-400 text-stone-950 shadow-xs'
                                    : 'bg-stone-800 text-stone-400 border border-stone-600'
                                }`}
                              >
                                {currentStep >= 1 ? (
                                  <Check className="w-3 h-3 stroke-[3]" />
                                ) : (
                                  '2'
                                )}
                              </span>
                              <span
                                className={`text-[11px] font-bold mt-1.5 ${
                                  currentStep >= 1 ? 'text-stone-100' : 'text-stone-400'
                                }`}
                              >
                                Confirmed
                              </span>
                            </div>

                            {/* Step 3: Preparing */}
                            <div className="flex flex-col items-center relative z-10">
                              <span
                                className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold transition ${
                                  currentStep >= 2
                                    ? 'bg-lime-400 text-stone-950 shadow-xs'
                                    : 'bg-stone-800 text-stone-400 border border-stone-600'
                                }`}
                              >
                                {currentStep >= 2 ? (
                                  <Flame className="w-3 h-3 text-stone-950" />
                                ) : (
                                  '3'
                                )}
                              </span>
                              <span
                                className={`text-[11px] font-bold mt-1.5 ${
                                  currentStep >= 2 ? 'text-amber-400' : 'text-stone-400'
                                }`}
                              >
                                In Kitchen
                              </span>
                            </div>

                            {/* Step 4: Delivered */}
                            <div className="flex flex-col items-center relative z-10">
                              <span
                                className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold transition ${
                                  currentStep >= 3
                                    ? 'bg-lime-400 text-stone-950 shadow-xs'
                                    : 'bg-stone-800 text-stone-400 border border-stone-600'
                                }`}
                              >
                                {currentStep >= 3 ? (
                                  <PackageCheck className="w-3 h-3 text-stone-950" />
                                ) : (
                                  '4'
                                )}
                              </span>
                              <span
                                className={`text-[11px] font-bold mt-1.5 ${
                                  currentStep >= 3 ? 'text-stone-100' : 'text-stone-400'
                                }`}
                              >
                                Delivered
                              </span>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="py-2.5 px-3.5 my-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-xs text-rose-400 flex items-center gap-2">
                          <XCircle className="w-4 h-4 text-rose-400" />
                          <span>This order was cancelled and will not be prepared.</span>
                        </div>
                      )}

                      {/* Ordered Items List */}
                      <div className="py-4 space-y-3">
                        {order.items.map((item, idx) => (
                          <div
                            key={idx}
                            className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-2xl bg-[#202F1D] border border-white/10 hover:border-[#8BC849]/30 transition"
                          >
                            <div className="flex items-start gap-3.5 min-w-0">
                              {item.image && (
                                <img
                                  src={item.image}
                                  alt={item.name}
                                  className="w-14 h-14 rounded-xl object-cover ring-2 ring-[#8BC849]/60 shrink-0"
                                />
                              )}

                              <div className="min-w-0">
                                <h4 className="font-extrabold text-sm text-white leading-tight">
                                  {item.quantity}x {item.name}
                                </h4>

                                {/* Portions & Customizations */}
                                <div className="flex flex-wrap items-center gap-2 mt-1.5">
                                  {item.customization?.size && (
                                    <span className="px-2 py-0.5 rounded-full bg-[#293728] text-[#8BC849] text-[10px] font-bold border border-white/10">
                                      Size: {item.customization.size}
                                    </span>
                                  )}
                                  {item.customization?.spiceLevel && (
                                    <span className="px-2 py-0.5 rounded-full bg-[#293728] text-[#A0D65B] text-[10px] font-bold border border-white/10">
                                      {item.customization.spiceLevel}
                                    </span>
                                  )}
                                </div>

                                {/* Extras */}
                                {item.customization?.extras &&
                                  item.customization.extras.length > 0 && (
                                    <p className="text-[11px] text-[#C5CCBF] mt-1">
                                      <span className="font-semibold text-white">+ Extras:</span>{' '}
                                      {item.customization.extras.join(', ')}
                                    </p>
                                  )}

                                {/* Notes */}
                                {item.customization?.specialInstructions && (
                                  <p className="text-[10px] italic text-amber-300 mt-1 bg-amber-950/40 px-2 py-0.5 rounded inline-block border border-amber-600/30">
                                    Note: &ldquo;{item.customization.specialInstructions}&rdquo;
                                  </p>
                                )}
                              </div>
                            </div>

                            <div className="text-right shrink-0">
                              <span className="text-sm font-extrabold text-white block">
                                ${Number(item.totalPrice || item.unitPrice * item.quantity).toFixed(2)}
                              </span>
                              <span className="text-[11px] text-[#929D91]">
                                (${Number(item.unitPrice).toFixed(2)} each)
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Card Footer: Delivery, Payment & Reorder Action */}
                      <div className="pt-3.5 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between text-xs text-[#929D91] gap-3">
                        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                          <div className="flex items-center gap-1.5">
                            <Truck className="w-3.5 h-3.5 text-[#8BC849]" />
                            <span>
                              Delivery:{' '}
                              <span className="font-semibold text-[#C5CCBF]">
                                {order.customer?.deliveryAddress || 'Standard Delivery'}
                              </span>
                            </span>
                          </div>

                          <div className="text-[11px]">
                            Payment:{' '}
                            <span className="font-bold text-[#C5CCBF]">
                              {order.paymentMethod || 'Credit Card'}
                            </span>{' '}
                            ({order.paymentStatus || 'Paid'})
                          </div>
                        </div>

                        <Link
                          to="/menu"
                          className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#8BC849]/15 hover:bg-[#8BC849] text-[#8BC849] hover:text-[#1B2819] text-xs font-bold border border-[#8BC849]/30 transition self-start sm:self-auto cursor-pointer"
                        >
                          <span>Order Again</span>
                          <ArrowRight className="w-3 h-3" />
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* 6. Pagination Controls */}
            {!isLoading && totalPages > 1 && (
              <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-white/10">
                <span className="text-xs text-[#C5CCBF] font-semibold">
                  Showing page {currentPage} of {totalPages} ({totalOrdersCount} total orders)
                </span>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    disabled={currentPage <= 1}
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    className={`px-3 py-1.5 rounded-xl border text-xs font-bold transition flex items-center gap-1 cursor-pointer ${
                      currentPage <= 1
                        ? 'border-white/06 text-[#929D91]/40 cursor-not-allowed bg-[#202F1D]'
                        : 'border-white/12 text-[#C5CCBF] hover:text-white hover:bg-[#202F1D] bg-[#293728]'
                    }`}
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Previous</span>
                  </button>

                  {/* Page Number Buttons */}
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((pg) => (
                    <button
                      key={pg}
                      type="button"
                      onClick={() => setCurrentPage(pg)}
                      className={`w-8 h-8 rounded-xl text-xs font-bold transition cursor-pointer ${
                        currentPage === pg
                          ? 'bg-[#8BC849] text-[#1B2819] font-bold shadow-xs'
                          : 'bg-[#293728] border border-white/12 text-[#C5CCBF] hover:bg-[#303D2B] hover:text-white'
                      }`}
                    >
                      {pg}
                    </button>
                  ))}

                  <button
                    type="button"
                    disabled={currentPage >= totalPages}
                    onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                    className={`px-3 py-1.5 rounded-xl border text-xs font-bold transition flex items-center gap-1 cursor-pointer ${
                      currentPage >= totalPages
                        ? 'border-white/06 text-[#929D91]/40 cursor-not-allowed bg-[#202F1D]'
                        : 'border-white/12 text-[#C5CCBF] hover:text-white hover:bg-[#202F1D] bg-[#293728]'
                    }`}
                  >
                    <span>Next</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </main>

      <Footer
        onToast={showToast}
        onNewsletterSubscribe={() => showToast('Thank you for subscribing to our newsletter!')}
      />
    </div>
  );
};

export default MyAccountPage;
