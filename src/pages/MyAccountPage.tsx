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
} from 'lucide-react';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { StoreToast } from '../components/StoreOverlays';
import { FloatingLeaf } from '../components/common/FloatingLeaf';
import { orderApi, CustomerOrder, MyOrdersResponse } from '../services/orderApi';
import { useCart } from '../context/CartContext';
import useAuth from '../hooks/useAuth';
import { User } from '../types';

type OrderFilterTab = 'all' | 'preparing' | 'confirmed' | 'cancelled';
type MainAccountTab = 'orders' | 'delivered';

export const MyAccountPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const auth = useAuth();
  const { cartTotalCount } = useCart();

  // Active view tab (orders vs delivered)
  const activeMainTab: MainAccountTab =
    searchParams.get('tab') === 'delivered' ? 'delivered' : 'orders';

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
    fetchMyOrders();
  }, [fetchMyOrders]);

  // When changing filters or main tabs, reset to page 1
  const handleStatusFilterChange = (tab: OrderFilterTab) => {
    setStatusFilter(tab);
    setCurrentPage(1);
  };

  const handleMainTabChange = (tab: MainAccountTab) => {
    setSearchParams(tab === 'delivered' ? { tab: 'delivered' } : {});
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
    <div className="min-h-screen bg-[#1B2819] text-white font-sans relative overflow-x-hidden selection:bg-[#8BC849] selection:text-[#1B2819]">
      {/* Ambient background lighting */}
      <div className="absolute top-0 right-0 w-[500px] h-[400px] bg-[#8BC849]/10 rounded-full blur-[140px] pointer-events-none z-0" />
      <div className="absolute top-[40%] left-[-100px] w-[450px] h-[450px] bg-[#8BC849]/06 rounded-full blur-[160px] pointer-events-none z-0" />

      <FloatingLeaf className="hidden md:block w-28 h-28 absolute top-[400px] -right-6 z-10 opacity-70 rotate-12" />
      <FloatingLeaf
        className="hidden md:block w-32 h-32 absolute top-[850px] -left-8 z-10 opacity-70 -rotate-12"
        flip
      />

      <StoreToast message={toastMessage} />

      <Header
        cartTotalCount={cartTotalCount}
        currentUser={currentUser}
        onCartOpen={() => navigate('/cart')}
        onLogout={handleLogout}
        onAuthNavigate={() => navigate('/login')}
      />

      <main className="relative z-10 max-w-6xl mx-auto px-4 sm:px-8 py-8 sm:py-12">
        {/* Breadcrumb & Navigation Back */}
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
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#8BC849] hover:text-[#A0D65B] transition"
          >
            <UtensilsCrossed className="w-3.5 h-3.5" />
            <span>Order New Food</span>
          </Link>
        </div>

        {/* 1. Customer Account Profile Card */}
        <div className="bg-[#293728] rounded-3xl p-6 sm:p-8 border border-white/12 shadow-xl mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-6 border-b border-white/10">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-tr from-[#8BC849] to-[#A0D65B] text-[#1B2819] flex items-center justify-center font-black text-2xl sm:text-3xl uppercase shadow-md shadow-[#8BC849]/25 ring-4 ring-[#202F1D]">
                {currentUser?.email?.[0] || 'C'}
              </div>

              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                    {currentUser?.username || 'Customer Profile'}
                  </h1>
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#202F1D] text-[#8BC849] border border-white/12">
                    Active Customer
                  </span>
                </div>

                <div className="flex items-center gap-2 text-xs text-[#C5CCBF] mt-1">
                  <Mail className="w-3.5 h-3.5 text-[#929D91]" />
                  <span>{currentUser?.email || 'customer@foodied.com'}</span>
                </div>

                <div className="flex items-center gap-2 text-xs text-[#929D91] mt-0.5">
                  <Shield className="w-3.5 h-3.5 text-[#8BC849]" />
                  <span>Verified Customer Account</span>
                </div>
              </div>
            </div>

            <button
              onClick={handleLogout}
              className="self-start sm:self-center px-4 py-2 rounded-xl text-xs font-bold text-red-400 bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 transition cursor-pointer"
            >
              Sign Out
            </button>
          </div>

          {/* Quick Metrics Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-4 pt-4 sm:pt-6">
            <div className="bg-[#202F1D] p-3 sm:p-4 rounded-2xl border border-white/10">
              <div className="flex items-center gap-1.5 sm:gap-2 text-[#8BC849] text-[11px] sm:text-xs font-bold">
                <ShoppingBag className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                <span className="truncate">Total Orders</span>
              </div>
              <p className="text-xl sm:text-2xl font-black text-white mt-1.5 sm:mt-2">
                {statusCounts.all}
              </p>
            </div>

            <div className="bg-[#202F1D] p-3 sm:p-4 rounded-2xl border border-white/10">
              <div className="flex items-center gap-1.5 sm:gap-2 text-[#8BC849] text-[11px] sm:text-xs font-bold">
                <Flame className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                <span className="truncate">In Kitchen</span>
              </div>
              <p className="text-xl sm:text-2xl font-black text-[#8BC849] mt-1.5 sm:mt-2">
                {statusCounts.preparing + statusCounts.new}
              </p>
            </div>

            <div className="bg-[#202F1D] p-3 sm:p-4 rounded-2xl border border-white/10">
              <div className="flex items-center gap-1.5 sm:gap-2 text-[#8BC849] text-[11px] sm:text-xs font-bold">
                <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                <span className="truncate">Confirmed</span>
              </div>
              <p className="text-xl sm:text-2xl font-black text-white mt-1.5 sm:mt-2">
                {statusCounts.confirmed}
              </p>
            </div>

            <div className="bg-[#202F1D] p-3 sm:p-4 rounded-2xl border border-white/10">
              <div className="flex items-center gap-1.5 sm:gap-2 text-[#8BC849] text-[11px] sm:text-xs font-bold">
                <PackageCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                <span className="truncate">Delivered</span>
              </div>
              <p className="text-xl sm:text-2xl font-black text-[#8BC849] mt-1.5 sm:mt-2">
                {statusCounts.delivered}
              </p>
            </div>
          </div>
        </div>

        {/* 2. Main View Tabs: My Orders vs. Recent Orders (Delivered) */}
        <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 sm:gap-3 border-b border-white/10 mb-6 pb-2">
          <button
            type="button"
            onClick={() => handleMainTabChange('orders')}
            className={`flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-2xl text-xs sm:text-sm font-extrabold transition cursor-pointer flex-1 sm:flex-initial justify-center ${
              activeMainTab === 'orders'
                ? 'bg-[#8BC849] text-[#1B2819] shadow-md shadow-[#8BC849]/25 font-extrabold'
                : 'bg-[#293728] text-[#C5CCBF] hover:text-white border border-white/12'
            }`}
          >
            <Clock className="w-4 h-4 shrink-0" />
            <span className="truncate">My Orders</span>
            <span
              className={`text-[11px] font-black px-1.5 sm:px-2 py-0.5 rounded-full ${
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
            className={`flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-2xl text-xs sm:text-sm font-extrabold transition cursor-pointer flex-1 sm:flex-initial justify-center ${
              activeMainTab === 'delivered'
                ? 'bg-[#8BC849] text-[#1B2819] shadow-md shadow-[#8BC849]/25 font-extrabold'
                : 'bg-[#293728] text-[#C5CCBF] hover:text-white border border-white/12'
            }`}
          >
            <PackageCheck className="w-4 h-4 shrink-0" />
            <span className="truncate">Delivered</span>
            <span
              className={`text-[11px] font-black px-1.5 sm:px-2 py-0.5 rounded-full ${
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
            onClick={fetchMyOrders}
            title="Refresh order history"
            className="sm:ml-auto w-9 h-9 rounded-full bg-[#293728] text-[#C5CCBF] hover:text-white border border-white/12 flex items-center justify-center transition cursor-pointer shrink-0"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
          </button>
        </div>

        {/* 3. Status Filters (Visible on "My Orders" tab) */}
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

        {/* 4. Orders List Display */}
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
          /* Empty State */
          <div className="bg-[#293728] rounded-3xl p-12 sm:p-16 text-center max-w-lg mx-auto border border-white/12 shadow-xl my-6 space-y-4 text-white">
            <div className="w-16 h-16 rounded-full bg-[#202F1D] border border-white/10 text-[#8BC849] flex items-center justify-center mx-auto">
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
          <div className="space-y-5">
            {orders.map((order) => (
              <div
                key={order._id || order.orderNumber}
                className="bg-[#293728] rounded-3xl p-6 border border-white/12 shadow-md transition hover:border-[#8BC849]/40 text-white"
              >
                {/* Order Card Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-white/10 gap-3">
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="text-base font-black text-white">
                        {order.orderNumber}
                      </span>
                      {getStatusBadge(order.status)}
                    </div>
                    <div className="flex items-center gap-2 text-xs text-[#929D91] mt-1">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>Placed on {formatOrderDate(order.placedAt || order.createdAt)}</span>
                    </div>
                  </div>

                  <div className="text-left sm:text-right">
                    <span className="text-[10px] uppercase font-bold text-[#929D91] block tracking-wider">
                      Total Order Amount
                    </span>
                    <span className="text-xl font-black text-[#8BC849]">
                      ${Number(order.totalAmount || 0).toFixed(2)}
                    </span>
                  </div>
                </div>

                {/* Ordered Items List */}
                <div className="py-4 space-y-3.5">
                  {order.items.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3 rounded-2xl bg-[#202F1D] border border-white/10"
                    >
                      <div className="flex items-start gap-3.5 min-w-0">
                        {item.image && (
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-14 h-14 rounded-xl object-cover ring-2 ring-[#8BC849] shrink-0"
                          />
                        )}

                        <div className="min-w-0">
                          <h4 className="font-extrabold text-sm text-white leading-tight">
                            {item.quantity}x {item.name}
                          </h4>

                          {/* Portions & Customizations */}
                          <div className="flex flex-wrap items-center gap-2 mt-1">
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

                {/* Card Footer: Delivery and Payment breakdown */}
                <div className="pt-3 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between text-xs text-[#929D91] gap-2">
                  <div className="flex items-center gap-2">
                    <Truck className="w-3.5 h-3.5 text-[#8BC849]" />
                    <span>
                      Delivery: <span className="font-semibold text-[#C5CCBF]">{order.customer?.deliveryAddress || 'Standard Delivery'}</span>
                    </span>
                  </div>

                  <div>
                    Payment: <span className="font-bold text-[#C5CCBF]">{order.paymentMethod || 'Credit Card'}</span> ({order.paymentStatus || 'Paid'})
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* 5. Pagination Controls */}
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
      </main>

      <Footer
        onToast={showToast}
        onNewsletterSubscribe={() => showToast('Thank you for subscribing to our newsletter!')}
      />
    </div>
  );
};

export default MyAccountPage;
