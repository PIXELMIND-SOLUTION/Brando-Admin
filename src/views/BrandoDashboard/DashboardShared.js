import { useCallback, useEffect, useState } from "react";
import axios from "axios";
import { createPortal } from "react-dom";
import { useNavigate, useSearchParams } from "react-router-dom";
import {
  ArrowLeft,
  ChevronsLeft,
  ChevronsRight,
  ChevronLeft,
  ChevronRight,
  Clock,
  Eye,
  RefreshCw,
  Search,
  X,
} from "lucide-react";

const API = "https://api.brando.org.in/api/admin/dashboard";
const PAGE_SIZE_OPTIONS = [10, 15, 20, 30, 50];

export const useDashboardRecords = ({ endpoint, title, responseKey }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const filter = searchParams.get("filter") === "today" ? "today" : "total";
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("newest");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchItems = useCallback(async (signal) => {
    setLoading(true);
    setError("");

    try {
      const response = await axios.get(`${API}/${endpoint}`, {
        params: { page, limit, search, sort, filter },
        signal,
      });
      const responseData = response.data?.data;
      const data = responseKey ? responseData?.[responseKey] : responseData;

      if (!response.data?.success || !data || !Array.isArray(data.items)) {
        throw new Error(response.data?.message || `Unexpected ${title} response`);
      }

      setResult(data);
    } catch (requestError) {
      if (requestError.code !== "ERR_CANCELED") {
        console.error(`Could not load ${title}:`, requestError);
        setError("Could not load records. Please try again.");
      }
    } finally {
      if (!signal.aborted) setLoading(false);
    }
  }, [endpoint, filter, limit, page, responseKey, search, sort, title]);

  useEffect(() => {
    const controller = new AbortController();
    fetchItems(controller.signal);
    return () => controller.abort();
  }, [fetchItems]);

  const changeFilter = (nextFilter) => {
    setPage(1);
    setSearchParams({ filter: nextFilter });
  };

  const changeLimit = (event) => {
    setLimit(Number(event.target.value));
    setPage(1);
  };

  const refresh = () => fetchItems(new AbortController().signal);
  const totalPages = Math.max(1, Number(result?.totalPages) || 1);
  const currentPage = Math.min(page, totalPages);
  const items = result?.items || [];
  const count = Number(result?.count) || 0;
  const todayCount = Number(result?.todayCount) || 0;
  const startItem = count === 0 ? 0 : (currentPage - 1) * limit + 1;
  const endItem = Math.min(currentPage * limit, count);
  const pageNumbers = [];

  if (totalPages <= 7) {
    for (let pageNumber = 1; pageNumber <= totalPages; pageNumber += 1) {
      pageNumbers.push(pageNumber);
    }
  } else if (currentPage <= 4) {
    pageNumbers.push(1, 2, 3, 4, 5, "...", totalPages);
  } else if (currentPage >= totalPages - 3) {
    pageNumbers.push(1, "...", totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages);
  } else {
    pageNumbers.push(1, "...", currentPage - 1, currentPage, currentPage + 1, "...", totalPages);
  }

  return {
    filter,
    changeFilter,
    page,
    setPage,
    limit,
    changeLimit,
    search,
    setSearch,
    sort,
    setSort,
    items,
    count,
    todayCount,
    currentPage,
    totalPages,
    startItem,
    endItem,
    pageNumbers,
    loading,
    error,
    refresh,
  };
};

export const DashboardShell = ({ title, icon: Icon, records, children }) => {
  const navigate = useNavigate();
  const { filter, changeFilter, search, setSearch, sort, setSort, limit,
    changeLimit, currentPage, totalPages, startItem, endItem, count,
    pageNumbers, setPage, loading, error, refresh } = records;

  return (
    <div className="mx-auto max-w-7xl px-3 py-4 text-white sm:px-4 sm:py-6 lg:px-6 lg:py-8">
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="mb-4 flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2 text-white transition-all hover:bg-white/20"
      >
        <ArrowLeft size={18} /> Back
      </button>

      <header className="mb-6 rounded-xl border border-white/10 bg-gradient-to-r from-emerald-500/10 to-blue-500/10 p-4">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-600 p-3">
              <Icon size={24} className="text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">{title}</h1>
              <p className="mt-1 text-sm text-gray-400">
                {count.toLocaleString()} total records · {records.todayCount.toLocaleString()} today
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={refresh}
            disabled={loading}
            title="Refresh"
            aria-label="Refresh records"
            className="self-end rounded-xl bg-white/10 p-2.5 text-gray-300 transition-all hover:bg-white/20 sm:self-auto"
          >
            <RefreshCw size={18} className={loading ? "animate-spin" : ""} />
          </button>
        </div>
      </header>

      <section className="mb-6 grid grid-cols-2 gap-4">
        {[
          { key: "today", label: "Today's Records", value: records.todayCount, icon: Clock },
          { key: "total", label: "Total Records", value: count, icon: Icon },
        ].map((stat) => (
          <button
            key={stat.key}
            type="button"
            onClick={() => changeFilter(stat.key)}
            className={`group rounded-xl border p-4 text-left shadow-[0_4px_20px_rgba(0,0,0,0.3)] transition-all hover:shadow-xl ${
              filter === stat.key
                ? "border-emerald-500/40 bg-emerald-500/10"
                : "border-white/10 bg-white/5 hover:bg-white/[0.08]"
            }`}
          >
            <div className="mb-2 flex items-center justify-between">
              <div className="rounded-lg bg-gradient-to-br from-emerald-500 to-emerald-600 p-2 text-white transition-transform group-hover:scale-110">
                <stat.icon size={16} />
              </div>
              <span className="text-xs font-medium text-emerald-400">
                {filter === stat.key ? "Selected" : "View records"}
              </span>
            </div>
            <p className="text-2xl font-black text-white">{stat.value.toLocaleString()}</p>
            <p className="mt-1 text-xs text-gray-400">{stat.label}</p>
          </button>
        ))}
      </section>

      <section className="overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm">
        <div className="flex flex-wrap items-center gap-3 border-b border-white/10 p-4">
          <div className="relative min-w-0 flex-1 sm:max-w-md">
            <Search size={18} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
                setPage(1);
              }}
              placeholder={`Search ${title.toLowerCase()}...`}
              className="w-full rounded-xl border border-white/10 bg-white/5 py-2.5 pl-10 pr-9 text-sm text-white outline-none transition-all placeholder:text-gray-500 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
            />
            {search && (
              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setPage(1);
                }}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
              >
                <X size={16} />
              </button>
            )}
          </div>
          <select
            value={sort}
            onChange={(event) => {
              setSort(event.target.value);
              setPage(1);
            }}
            aria-label="Sort records"
            className="rounded-xl border border-white/10 bg-[#0f172a] px-3 py-2.5 text-sm text-white outline-none focus:border-emerald-500 sm:ml-auto"
          >
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
          </select>
        </div>

        {loading ? (
          <div className="flex items-center justify-center gap-2 p-12 text-sm text-gray-400">
            <RefreshCw size={16} className="animate-spin" /> Loading records...
          </div>
        ) : error ? (
          <div className="p-10 text-center">
            <p className="text-sm text-red-300">{error}</p>
            <button type="button" onClick={refresh} className="mt-3 text-sm font-semibold text-emerald-400 hover:text-emerald-300">
              Try again
            </button>
          </div>
        ) : children}

        <footer className="mt-6 flex flex-col gap-4 rounded-xl border border-white/10 bg-white/10 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-2 text-sm text-gray-400">
            <span>Show</span>
            <select
              value={limit}
              onChange={changeLimit}
              aria-label="Records per page"
              className="rounded-lg border border-white/20 bg-black px-2 py-1 text-sm text-white outline-none focus:border-emerald-500"
            >
              {PAGE_SIZE_OPTIONS.map((size) => <option key={size} value={size}>{size}</option>)}
            </select>
            <span>entries</span>
            <span className="sm:ml-3">Showing {startItem}–{endItem} of {count}</span>
          </div>
          <div className="flex flex-wrap items-center justify-end gap-1">
            <button type="button" onClick={() => setPage(1)} disabled={currentPage === 1 || loading} aria-label="First page" className="rounded-lg border border-white/10 bg-white/10 p-2 text-gray-300 hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-40">
              <ChevronsLeft size={16} />
            </button>
            <button type="button" onClick={() => setPage((value) => Math.max(1, value - 1))} disabled={currentPage === 1 || loading} aria-label="Previous page" className="rounded-lg border border-white/10 bg-white/10 p-2 text-gray-300 hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-40">
              <ChevronLeft size={16} />
            </button>
            {pageNumbers.map((pageNumber, index) => (
              pageNumber === "..."
                ? <span key={`ellipsis-${index}`} className="px-2 text-gray-400">...</span>
                : <button
                  key={pageNumber}
                  type="button"
                  onClick={() => setPage(pageNumber)}
                  disabled={loading}
                  aria-current={currentPage === pageNumber ? "page" : undefined}
                  className={`h-9 min-w-[36px] rounded-lg px-3 font-medium transition-all ${
                    currentPage === pageNumber
                      ? "bg-gradient-to-r from-emerald-500 to-emerald-600 text-white shadow-lg"
                      : "bg-white/10 text-gray-400 hover:bg-white/20 hover:text-white"
                  }`}
                >
                  {pageNumber}
                </button>
            ))}
            <button type="button" onClick={() => setPage((value) => Math.min(totalPages, value + 1))} disabled={currentPage === totalPages || loading} aria-label="Next page" className="rounded-lg border border-white/10 bg-white/10 p-2 text-gray-300 hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-40">
              <ChevronRight size={16} />
            </button>
            <button type="button" onClick={() => setPage(totalPages)} disabled={currentPage === totalPages || loading} aria-label="Last page" className="rounded-lg border border-white/10 bg-white/10 p-2 text-gray-300 hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-40">
              <ChevronsRight size={16} />
            </button>
          </div>
        </footer>
      </section>
    </div>
  );
};

export const DetailField = ({ label, value }) => (
  <div className="min-w-0 rounded-xl border border-white/10 bg-white/5 p-3">
    <p className="text-[11px] font-semibold uppercase tracking-wide text-gray-500">{label}</p>
    <p className="mt-1 break-words text-sm text-gray-100">
      {value === null || value === undefined || value === "" ? "—" : value}
    </p>
  </div>
);

export const formatTimestamp = (value) => {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : date.toLocaleString();
};

export const resolveImageUrl = (image) => {
  if (!image) return "";
  return image.startsWith("http")
    ? image
    : `https://api.brando.org.in${image.startsWith("/") ? "" : "/"}${image}`;
};

export const EmptyRecords = ({ icon: Icon }) => (
  <div className="m-4 rounded-2xl border border-white/10 bg-white/5 py-16 text-center text-sm text-gray-400">
    <Icon size={32} className="mx-auto mb-3 text-emerald-400" />
    No records found.
  </div>
);

export const RecordModal = ({ title, onClose, children }) => createPortal(
  <div
    className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
    onClick={onClose}
  >
    <section
      role="dialog"
      aria-modal="true"
      aria-labelledby="record-detail-title"
      className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/20 bg-gradient-to-br from-[#0f172a] to-[#020617] shadow-2xl"
      onClick={(event) => event.stopPropagation()}
    >
      <header className="sticky top-0 z-10 flex items-center justify-between border-b border-white/10 bg-[#0f172a] p-4">
        <h2 id="record-detail-title" className="flex items-center gap-2 text-lg font-bold text-white">
          <Eye size={19} className="text-emerald-400" /> {title}
        </h2>
        <button type="button" onClick={onClose} aria-label="Close details" className="rounded-lg bg-white/10 p-2 text-gray-300 hover:bg-white/20 hover:text-white">
          <X size={18} />
        </button>
      </header>
      <div className="space-y-5 p-5">{children}</div>
    </section>
  </div>,
  document.body,
);

export default DashboardShell;
