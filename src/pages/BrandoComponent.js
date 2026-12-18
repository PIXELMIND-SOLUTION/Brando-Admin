
import React, { useState, useEffect, useCallback, useRef } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Swal from "sweetalert2";
import {
  Users,
  UserCircle,
  ShoppingBag,
  Receipt,
  ArrowUpRight,
  Sparkles,
  Package,
  CalendarDays,
  UserPlus,
  Image,
  Tag,
  LayoutTemplate,
  RefreshCw,
  Play,
  Pause,
  Clock,
} from "lucide-react";
import { FaPercentage } from "react-icons/fa";

// ==========================================
// TABS
// ==========================================

const tabs = [
  { key: "brando", label: "Brando", icon: Sparkles },
  { key: "users", label: "Users", icon: Users },
  { key: "vendors", label: "Vendors", icon: UserCircle },
];

// ==========================================
// ICON COLORS
// ==========================================

const iconColors = {
  blue: {
    bg: "bg-blue-500/10",
    text: "text-blue-400",
    border: "border-blue-500/20",
    hover: "hover:border-blue-500/40",
  },
  teal: {
    bg: "bg-teal-500/10",
    text: "text-teal-400",
    border: "border-teal-500/20",
    hover: "hover:border-teal-500/40",
  },
  purple: {
    bg: "bg-purple-500/10",
    text: "text-purple-400",
    border: "border-purple-500/20",
    hover: "hover:border-purple-500/40",
  },
  amber: {
    bg: "bg-amber-500/10",
    text: "text-amber-400",
    border: "border-amber-500/20",
    hover: "hover:border-amber-500/40",
  },
  coral: {
    bg: "bg-orange-500/10",
    text: "text-orange-400",
    border: "border-orange-500/20",
    hover: "hover:border-orange-500/40",
  },
  pink: {
    bg: "bg-pink-500/10",
    text: "text-pink-400",
    border: "border-pink-500/20",
    hover: "hover:border-pink-500/40",
  },
};

// ==========================================
// ALERT
// ==========================================

const showAlert = (icon, title, text) => {
  Swal.fire({
    icon,
    title,
    text,
    background: "#0f172a",
    color: "#fff",
    toast: true,
    position: "top-end",
    showConfirmButton: false,
    timer: 2000,
    timerProgressBar: true,
    customClass: {
      popup: "rounded-xl text-sm",
    },
  });
};

// ==========================================
// STAT CARD
// ==========================================

const StatCard = ({ card, navigate }) => {
  const c = iconColors[card.ic];

  const percentage =
    card.total > 0 ? (card.value / card.total) * 100 : 0;

  return (
    <div
      onClick={() => navigate(card.route)}
      className={`relative cursor-pointer rounded-2xl p-4 border ${c.border} ${c.bg} ${c.hover} hover:-translate-y-0.5 hover:shadow-xl transition-all duration-200 group overflow-hidden`}
    >
      {/* Progress Bar */}
      <div
        className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-emerald-500 to-emerald-400 transition-all duration-500"
        style={{ width: `${percentage}%` }}
      />

      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">
            {card.title}
          </p>

          <div className="flex items-end gap-2 mt-1.5 flex-wrap">
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight truncate leading-none">
              {card.value?.toLocaleString() || 0}
            </h2>
          </div>
        </div>

        <div
          className={`p-2.5 rounded-xl ${c.bg} border ${c.border} group-hover:scale-110 transition-transform duration-200 flex-shrink-0`}
        >
          <card.icon size={18} className={c.text} />
        </div>
      </div>

      <div className="mt-3 flex items-center gap-1 text-white/40 text-xs font-semibold group-hover:text-white/70 transition-colors">
        View Details

        <ArrowUpRight
          size={12}
          className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
        />
      </div>
    </div>
  );
};

// ==========================================
// COMBINED HOSTEL CARD
// ==========================================

const CombinedHostelCard = ({ card, navigate }) => {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] overflow-hidden">
      <div className="grid grid-cols-2 divide-x divide-white/10">
        {card.cards.map((item, index) => {
          const c = iconColors[item.ic];
          const Icon = item.icon;

          return (
            <div
              key={index}
              className="p-3 sm:p-5 min-w-0"
            >
              {/* Heading */}
              <div className="flex items-center gap-2 mb-4">
                <div
                  className={`p-2 rounded-lg ${c.bg} border ${c.border}`}
                >
                  <Icon size={16} className={c.text} />
                </div>

                <h3 className="text-xs sm:text-base font-bold text-white">
                  {item.title}
                </h3>
              </div>

              {/* Statistics */}
              <div className="space-y-4">
                {item.items.map((stat, statIndex) => (
                  <div
                    key={statIndex}
                    onClick={() => navigate(stat.route)}
                    className="cursor-pointer group"
                  >
                    <p className="text-[10px] sm:text-xs text-gray-400 mb-1">
                      {stat.label}
                    </p>

                    <div className="flex items-center justify-between gap-1">
                      <span className="text-xl sm:text-2xl font-black text-white">
                        {stat.value?.toLocaleString() || 0}
                      </span>

                      <ArrowUpRight
                        size={13}
                        className={`${c.text} group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform flex-shrink-0`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ==========================================
// COMBINED CATEGORY CARD
// ==========================================

const CombinedCategoryCard = ({ card, navigate }) => {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] overflow-hidden">
      <div className="grid grid-cols-2 divide-x divide-white/10">
        {card.cards.map((item, index) => {
          const c = iconColors[item.ic];
          const Icon = item.icon;

          return (
            <div
              key={index}
              onClick={() => navigate(item.route)}
              className="p-4 sm:p-5 min-w-0 cursor-pointer group"
            >
              <div className="flex items-center gap-2 mb-3">
                <div className={`p-2 rounded-lg ${c.bg} border ${c.border}`}>
                  <Icon size={16} className={c.text} />
                </div>

                <p className="text-xs sm:text-base font-bold text-white leading-tight">
                  {item.title}
                </p>
              </div>

              <div className="space-y-3">
                {item.items.map((stat) => (
                  <div
                    key={stat.label}
                    onClick={(event) => {
                      event.stopPropagation();
                      navigate(stat.route);
                    }}
                    className="cursor-pointer"
                  >
                    <p className="text-[10px] sm:text-xs text-gray-400 mb-1">
                      {stat.label}
                    </p>
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-xl sm:text-2xl font-black text-white">
                        {stat.value?.toLocaleString() || 0}
                      </span>
                      <ArrowUpRight
                        size={13}
                        className={`${c.text} group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform flex-shrink-0`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ==========================================
// QUICK LINK CARD
// ==========================================

const QuickLinkCard = ({ item, navigate }) => {
  const Icon = item.icon;
  const c = iconColors[item.ic];

  return (
    <div
      onClick={() => navigate(item.route)}
      className={`cursor-pointer rounded-2xl p-3 sm:p-4 border ${c.border} ${c.bg} ${c.hover} hover:-translate-y-0.5 transition-all duration-200 group flex flex-col items-center justify-center gap-2 text-center`}
    >
      <div
        className={`p-2 sm:p-2.5 rounded-xl ${c.bg} border ${c.border} group-hover:scale-110 transition-transform duration-200`}
      >
        <Icon size={18} className={c.text} />
      </div>

      <p className="text-[10px] sm:text-[11px] font-semibold text-gray-400 group-hover:text-white transition-colors leading-tight">
        {item.label}
      </p>
    </div>
  );
};

// ==========================================
// MAIN COMPONENT
// ==========================================

const BrandoComponent = () => {
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("brando");
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [lastUpdated, setLastUpdated] = useState(null);
  const [refreshCount, setRefreshCount] = useState(0);
  const [isLoading, setIsLoading] = useState(false);

  const intervalRef = useRef(null);

  // ==========================================
  // STATISTICS STATE
  // ==========================================

  const [stats, setStats] = useState({
    usersToday: 0,
    usersTotal: 0,

    vendorsToday: 0,
    vendorsTotal: 0,

    userOrdersToday: 0,
    userOrdersTotal: 0,

    vendorOrdersToday: 0,
    vendorOrdersTotal: 0,

    hostelsToday: 0,
    hostelsTotal: 0,

    hostelBookingsToday: 0,
    hostelBookingsTotal: 0,

    workingPeopleToday: 0,
    workingPeopleTotal: 0,
    businessOwnersToday: 0,
    businessOwnersTotal: 0,
    agriSellToday: 0,
    agriSellTotal: 0,
    agriBuyToday: 0,
    agriBuyTotal: 0,
    brandsToday: 0,
    brandsTotal: 0,
    influencersToday: 0,
    influencersTotal: 0,
    entrepreneursToday: 0,
    entrepreneursTotal: 0,
    fundersToday: 0,
    fundersTotal: 0,
  });

  // ==========================================
  // FETCH DASHBOARD STATISTICS
  // ==========================================

  const fetchStats = useCallback(async (showNotification = false) => {
    try {
      setIsLoading(true);

      const response = await axios.get(
        "https://api.brando.org.in/api/admin/stats/dashboard"
      );

      const dashboardData = response.data?.data;

      if (!response.data?.success || !dashboardData) {
        throw new Error("Invalid dashboard statistics response");
      }

      const newStats = {
        // USERS
        usersToday: dashboardData.users?.today?.count || 0,
        usersTotal: dashboardData.users?.total?.count || 0,

        // VENDORS
        vendorsToday: dashboardData.vendors?.today?.count || 0,
        vendorsTotal: dashboardData.vendors?.total?.count || 0,

        // USER ORDERS
        userOrdersToday: dashboardData.userOrders?.today?.count || 0,
        userOrdersTotal: dashboardData.userOrders?.total?.count || 0,

        // VENDOR ORDERS
        vendorOrdersToday: dashboardData.vendorOrders?.today?.count || 0,
        vendorOrdersTotal: dashboardData.vendorOrders?.total?.count || 0,

        // HOSTELS
        hostelsToday: dashboardData.hostels?.today?.count || 0,
        hostelsTotal: dashboardData.hostels?.total?.count || 0,

        // HOSTEL BOOKINGS
        hostelBookingsToday:
          dashboardData.hostelBookings?.today?.count || 0,

        hostelBookingsTotal:
          dashboardData.hostelBookings?.total?.count || 0,

        // PLATFORM CATEGORIES
        workingPeopleToday: dashboardData.workingPeople?.today?.count || 0,
        workingPeopleTotal: dashboardData.workingPeople?.total?.count || 0,
        businessOwnersToday: dashboardData.businessOwners?.today?.count || 0,
        businessOwnersTotal: dashboardData.businessOwners?.total?.count || 0,
        agriSellToday: dashboardData.agriSell?.today?.count || 0,
        agriSellTotal: dashboardData.agriSell?.total?.count || 0,
        agriBuyToday: dashboardData.agriBuy?.today?.count || 0,
        agriBuyTotal: dashboardData.agriBuy?.total?.count || 0,
        brandsToday: dashboardData.brands?.today?.count || 0,
        brandsTotal: dashboardData.brands?.total?.count || 0,
        influencersToday: dashboardData.influencers?.today?.count || 0,
        influencersTotal: dashboardData.influencers?.total?.count || 0,
        entrepreneursToday: dashboardData.entrepreneurs?.today?.count || 0,
        entrepreneursTotal: dashboardData.entrepreneurs?.total?.count || 0,
        fundersToday: dashboardData.funders?.today?.count || 0,
        fundersTotal: dashboardData.funders?.total?.count || 0,
      };

      setStats(newStats);
      setLastUpdated(new Date());
      setRefreshCount((prev) => prev + 1);

      if (showNotification) {
        showAlert(
          "success",
          "Data Updated",
          "Dashboard statistics refreshed successfully"
        );
      }
    } catch (error) {
      console.error("Dashboard Stats Fetch Error:", error);

      if (showNotification) {
        showAlert(
          "error",
          "Fetch Failed",
          "Could not update dashboard statistics"
        );
      }
    } finally {
      setIsLoading(false);
    }
  }, []);

  // ==========================================
  // AUTO REFRESH
  // ==========================================

  useEffect(() => {
    if (autoRefresh) {
      intervalRef.current = setInterval(() => {
        fetchStats(false);
      }, 2000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [autoRefresh, fetchStats]);

  // ==========================================
  // INITIAL FETCH
  // ==========================================

  useEffect(() => {
    fetchStats(false);
  }, [fetchStats]);

  // ==========================================
  // REFRESH HANDLERS
  // ==========================================

  const toggleAutoRefresh = () => {
    const newState = !autoRefresh;

    setAutoRefresh(newState);

    showAlert(
      "info",
      newState ? "Auto-Refresh Enabled" : "Auto-Refresh Disabled",
      newState
        ? "Stats will update every 2 seconds"
        : "Manual refresh only"
    );
  };

  const handleManualRefresh = () => {
    fetchStats(true);
  };

  // ==========================================
  // DASHBOARD DATA
  // ==========================================

  const data = {
    // ========================================
    // BRANDO TAB
    // ========================================

    brando: {
      sections: [
        {
          label: "Book Hostel & Add Hostel",
          combined: true,
          cards: [
            {
              title: "Book Hostel",
              icon: CalendarDays,
              ic: "blue",
              items: [
                {
                  label: "Today Bookings",
                  value: stats.hostelBookingsToday,
                  route: "/dashboard/bookings?filter=today",
                },
                {
                  label: "Total Bookings",
                  value: stats.hostelBookingsTotal,
                  route: "/dashboard/bookings",
                },
              ],
            },
            {
              title: "Add Hostel",
              icon: Users,
              ic: "teal",
              items: [
                {
                  label: "Today Hostels",
                  value: stats.hostelsToday,
                  route: "/dashboard/hostels?filter=today",
                },
                {
                  label: "Total Hostels",
                  value: stats.hostelsTotal,
                  route: "/dashboard/hostels?filter=total",
                },
              ],
            },
          ],
        },
        {
          label: "Working People & Business Owner",
          combined: "category",
          cards: [
            {
              title: "Working People",
              items: [
                {
                  label: "Today",
                  value: stats.workingPeopleToday,
                  route: "/dashboard/working-people?filter=today",
                },
                {
                  label: "Total",
                  value: stats.workingPeopleTotal,
                  route: "/dashboard/working-people?filter=total",
                },
              ],
              route: "/dashboard/working-people?filter=total",
              icon: Users,
              ic: "blue",
            },
            {
              title: "Business Owner",
              items: [
                {
                  label: "Today",
                  value: stats.businessOwnersToday,
                  route: "/dashboard/business-owners?filter=today",
                },
                {
                  label: "Total",
                  value: stats.businessOwnersTotal,
                  route: "/dashboard/business-owners?filter=total",
                },
              ],
              route: "/dashboard/business-owners?filter=total",
              icon: UserCircle,
              ic: "teal",
            },
          ],
        },
        {
          label: "Agri Sell & Agri Buy",
          combined: "category",
          cards: [
            {
              title: "AgriSell",
              items: [
                {
                  label: "Today",
                  value: stats.agriSellToday,
                  route: "/dashboard/agri-sell?filter=today",
                },
                {
                  label: "Total",
                  value: stats.agriSellTotal,
                  route: "/dashboard/agri-sell?filter=total",
                },
              ],
              route: "/dashboard/agri-sell?filter=total",
              icon: ShoppingBag,
              ic: "teal",
            },
            {
              title: "Agri Buy",
              items: [
                {
                  label: "Today",
                  value: stats.agriBuyToday,
                  route: "/dashboard/agri-buy?filter=today",
                },
                {
                  label: "Total",
                  value: stats.agriBuyTotal,
                  route: "/dashboard/agri-buy?filter=total",
                },
              ],
              route: "/dashboard/agri-buy?filter=total",
              icon: ShoppingBag,
              ic: "amber",
            },
          ],
        },
        {
          label: "Brand & Influencers",
          combined: "category",
          cards: [
            {
              title: "Brand",
              items: [
                {
                  label: "Today",
                  value: stats.brandsToday,
                  route: "/dashboard/brands?filter=today",
                },
                {
                  label: "Total",
                  value: stats.brandsTotal,
                  route: "/dashboard/brands?filter=total",
                },
              ],
              route: "/dashboard/brands?filter=total",
              icon: Sparkles,
              ic: "purple",
            },
            {
              title: "Influencers",
              items: [
                {
                  label: "Today",
                  value: stats.influencersToday,
                  route: "/dashboard/influencers?filter=today",
                },
                {
                  label: "Total",
                  value: stats.influencersTotal,
                  route: "/dashboard/influencers?filter=total",
                },
              ],
              route: "/dashboard/influencers?filter=total",
              icon: UserCircle,
              ic: "pink",
            },
          ],
        },
        {
          label: "Entrepreneurs & Funders",
          combined: "category",
          cards: [
            {
              title: "Entrepreneurs",
              items: [
                {
                  label: "Today",
                  value: stats.entrepreneursToday,
                  route: "/dashboard/entrepreneurs?filter=today",
                },
                {
                  label: "Total",
                  value: stats.entrepreneursTotal,
                  route: "/dashboard/entrepreneurs?filter=total",
                },
              ],
              route: "/dashboard/entrepreneurs?filter=total",
              icon: Receipt,
              ic: "coral",
            },
            {
              title: "Funders",
              items: [
                {
                  label: "Today",
                  value: stats.fundersToday,
                  route: "/dashboard/funders?filter=today",
                },
                {
                  label: "Total",
                  value: stats.fundersTotal,
                  route: "/dashboard/funders?filter=total",
                },
              ],
              route: "/dashboard/funders?filter=total",
              icon: Receipt,
              ic: "amber",
            },
          ],
        },
      ],
      quickLinks: [],
    },

    // ========================================
    // USERS TAB
    // ========================================

    users: {
      sections: [
        // USERS
        {
          label: "Users",
          cards: [
            {
              title: "Today's users",
              value: stats.usersToday,
              total: stats.usersTotal,
              route: "/dashboard/customers?filter=today",
              icon: UserPlus,
              ic: "blue",
            },
            {
              title: "Total users",
              value: stats.usersTotal,
              total: stats.usersTotal,
              route: "/dashboard/customers",
              icon: Users,
              ic: "teal",
            },
          ],
        },

        // SHOPPING ORDERS
        {
          label: "Shopping Orders",
          cards: [
            {
              title: "Today's orders",
              value: stats.userOrdersToday,
              total: stats.userOrdersTotal,
              route:
                "/dashboard/product-bookings?filter=today&orderType=user",
              icon: ShoppingBag,
              ic: "coral",
            },
            {
              title: "Total orders",
              value: stats.userOrdersTotal,
              total: stats.userOrdersTotal,
              route:
                "/dashboard/product-bookings?orderType=user",
              icon: Receipt,
              ic: "pink",
            },
          ],
        },

        // HOSTEL BOOKINGS
        {
          label: "Hostel Bookings",
          cards: [
            {
              title: "Today's bookings",
              value: stats.hostelBookingsToday,
              total: stats.hostelBookingsTotal,
              route: "/dashboard/bookings?filter=today",
              icon: CalendarDays,
              ic: "purple",
            },
            {
              title: "Total bookings",
              value: stats.hostelBookingsTotal,
              total: stats.hostelBookingsTotal,
              route: "/dashboard/bookings",
              icon: CalendarDays,
              ic: "amber",
            },
          ],
        },
      ],

      // QUICK LINKS
      quickLinks: [
        {
          label: "Banners",
          icon: Image,
          route: "/dashboard/banners",
          ic: "purple",
        },
        {
          label: "Offers",
          icon: Tag,
          route: "/dashboard/offers",
          ic: "coral",
        },
        {
          label: "Shopping",
          icon: ShoppingBag,
          route: "/dashboard/create-product",
          ic: "teal",
        },
        {
          label: "Shopping banners",
          icon: LayoutTemplate,
          route: "/dashboard/product-banners",
          ic: "amber",
        },
      ],
    },

    // ========================================
    // VENDORS TAB
    // ========================================

    vendors: {
      sections: [
        {
          label: "Vendors",
          cards: [
            {
              title: "Today's vendors",
              value: stats.vendorsToday,
              total: stats.vendorsTotal,
              route: "/dashboard/vendors?filter=today",
              icon: UserCircle,
              ic: "purple",
            },
            {
              title: "Total vendors",
              value: stats.vendorsTotal,
              total: stats.vendorsTotal,
              route: "/dashboard/vendors",
              icon: UserCircle,
              ic: "teal",
            },
          ],
        },

        {
          label: "Vendor Shopping Orders",
          cards: [
            {
              title: "Today's orders",
              value: stats.vendorOrdersToday,
              total: stats.vendorOrdersTotal,
              route:
                "/dashboard/product-bookings?filter=today&orderType=vendor",
              icon: ShoppingBag,
              ic: "amber",
            },
            {
              title: "Total orders",
              value: stats.vendorOrdersTotal,
              total: stats.vendorOrdersTotal,
              route:
                "/dashboard/product-bookings?orderType=vendor",
              icon: Package,
              ic: "coral",
            },
          ],
        },
      ],

      // QUICK LINKS
      quickLinks: [
        {
          label: "Banners",
          icon: Image,
          route: "/dashboard/vendor-banners",
          ic: "purple",
        },
        {
          label: "Shopping",
          icon: ShoppingBag,
          route: "/dashboard/create-product",
          ic: "teal",
        },
        {
          label: "Discount",
          icon: FaPercentage,
          route: "/dashboard/hostels",
          ic: "blue",
        },
      ],
    },
  };

  const current = data[activeTab];

  // ==========================================
  // JSX
  // ==========================================

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#020617] via-[#0f172a] to-[#111827] p-3 sm:p-4 md:p-6">

      {/* HEADER */}

      <div className="mb-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-white flex items-center gap-2">
            Brando Overview
            <Sparkles size={18} className="text-cyan-400" />
          </h1>

          <p className="text-gray-400 mt-0.5 text-xs sm:text-sm">
            Real-time analytics and platform statistics
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">

          {/* AUTO REFRESH */}

          <button
            onClick={toggleAutoRefresh}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all duration-200 border ${
              autoRefresh
                ? "bg-emerald-500/20 text-emerald-400 border-emerald-500/30 hover:bg-emerald-500/30"
                : "bg-gray-500/20 text-gray-400 border-gray-500/30 hover:bg-gray-500/30"
            }`}
          >
            {autoRefresh ? (
              <Pause size={14} />
            ) : (
              <Play size={14} />
            )}

            {autoRefresh ? "Auto ON" : "Auto OFF"}
          </button>

          {/* MANUAL REFRESH */}

          <button
            onClick={handleManualRefresh}
            disabled={isLoading}
            className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/10 text-gray-300 hover:bg-white/20 transition-all border border-white/10 text-xs font-semibold disabled:opacity-50"
          >
            <RefreshCw
              size={14}
              className={isLoading ? "animate-spin" : ""}
            />

            Refresh
          </button>

          {/* LIVE INDICATOR */}

          <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/5 border border-white/10">
            {autoRefresh ? (
              <>
                <div className="relative">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </div>

                <span className="text-xs font-semibold text-white">
                  Live
                </span>
              </>
            ) : (
              <>
                <Clock size={12} className="text-gray-400" />

                <span className="text-xs font-semibold text-gray-400">
                  Paused
                </span>
              </>
            )}
          </div>
        </div>
      </div>

      {/* LAST UPDATED */}

      {lastUpdated && (
        <div className="flex items-center justify-end gap-2 mb-4">
          <div className="flex items-center gap-1.5 text-[10px] text-gray-500 bg-white/5 px-2 py-1 rounded-lg">
            <Clock size={10} />

            <span>
              Last updated: {lastUpdated.toLocaleTimeString()}
            </span>

            {autoRefresh && (
              <span className="text-emerald-400 ml-1">
                • Auto-refreshing
              </span>
            )}
          </div>
        </div>
      )}

      {/* TABS */}

      <div className="flex gap-2 mb-6 overflow-x-auto pb-1">
        {tabs.map(({ key, label, icon: Icon }) => (
          <button
            key={key}
            onClick={() => setActiveTab(key)}
            className={`flex items-center gap-2 px-4 sm:px-5 py-2 rounded-xl text-sm font-semibold transition-all duration-200 border whitespace-nowrap ${
              activeTab === key
                ? "bg-white text-gray-900 border-white shadow-lg"
                : "bg-white/5 text-gray-400 border-white/10 hover:bg-white/10 hover:text-white"
            }`}
          >
            <Icon size={15} />
            {label}
          </button>
        ))}
      </div>

      {/* SECTIONS */}

      <div className="space-y-6">
        {current.sections.map((section, sectionIdx) => (
          <div key={section.label}>

            <div
              className={`flex items-center mb-3 ${
                section.combined
                  ? "justify-center relative"
                  : "justify-between"
              }`}
            >
              <p
                className={`font-semibold text-white uppercase tracking-widest ${
                  section.combined
                    ? "text-sm sm:text-base text-center"
                    : "text-[10px] sm:text-[11px]"
                }`}
              >
                {section.label}
              </p>

              {sectionIdx === 0 && autoRefresh && (
                <div
                  className={`flex items-center gap-1 ${
                    section.combined ? "absolute right-0" : ""
                  }`}
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />

                  <span className="text-[9px] text-gray-500">
                    Live
                  </span>
                </div>
              )}
            </div>

            {/* COMBINED HOSTEL CARD OR NORMAL CARDS */}

            {section.combined === "category" ? (
              <CombinedCategoryCard
                card={section}
                navigate={navigate}
              />
            ) : section.combined ? (
              <CombinedHostelCard
                card={section}
                navigate={navigate}
              />
            ) : (
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                {section.cards.map((card, i) => (
                  <StatCard
                    key={i}
                    card={card}
                    navigate={navigate}
                  />
                ))}
              </div>
            )}

          </div>
        ))}

        {/* QUICK LINKS */}

        {current.quickLinks.length > 0 && (
          <div>
            <p className="text-[10px] sm:text-[11px] font-semibold text-gray-500 uppercase tracking-widest mb-3">
              Quick Links
            </p>

            <div
              className={`grid gap-3 ${
                current.quickLinks.length === 5
                  ? "grid-cols-3 sm:grid-cols-5"
                  : current.quickLinks.length === 4
                    ? "grid-cols-2 sm:grid-cols-4"
                    : "grid-cols-3"
              }`}
            >
              {current.quickLinks.map((item, i) => (
                <QuickLinkCard
                  key={i}
                  item={item}
                  navigate={navigate}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* FOOTER */}

      <div className="mt-8 pt-4 border-t border-white/10 text-center">
        <p className="text-[9px] sm:text-[10px] text-gray-500">
          {autoRefresh
            ? `Auto-refreshing every 2 seconds • ${refreshCount} updates performed`
            : "Auto-refresh paused • Click play to enable live updates"}
        </p>
      </div>

    </div>
  );
};

export default BrandoComponent;
