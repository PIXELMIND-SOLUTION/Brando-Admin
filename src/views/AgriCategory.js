import { useCallback, useEffect, useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import {
  Plus,
  List,
  Tag,
  Calendar,
  Loader2,
  Edit2,
  Check,
  X,
  Layers,
  Sparkles,
  Hash,
  ArrowUpRight,
  Trash2,
  RefreshCw,
  Search,
} from "lucide-react";

const API = "https://api.brando.org.in/api/agri-categories";

const showAlert = (icon, title, text, timer = 2000) =>
  Swal.fire({
    icon,
    title,
    text,
    timer,
    background: "#0f172a",
    color: "#fff",
    customClass: {
      popup: "rounded-2xl",
      title: "text-lg font-bold",
    },
  });

const AgriCategory = () => {
  const [name, setName] = useState("");
  const [categories, setCategories] = useState([]);
  const [totalCategories, setTotalCategories] = useState(0);
  const [loading, setLoading] = useState({
    create: false,
    update: false,
    delete: false,
  });
  const [fetching, setFetching] = useState(false);
  const [error, setError] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [limit] = useState(10);

  const fetchCategories = useCallback(async () => {
    try {
      setFetching(true);
      setError("");
      const response = await axios.get(API, {
        params: searchTerm.trim()
          ? { search: searchTerm.trim(), page, limit }
          : { page, limit },
      });
      setCategories(response.data?.data || []);
      setTotalCategories(
        typeof response.data?.total === "number"
          ? response.data.total
          : (response.data?.data || []).length
      );
      const nextTotalPages =
        typeof response.data?.pages === "number"
          ? Math.max(1, response.data.pages)
          : 1;
      setTotalPages(nextTotalPages);
      if (page > nextTotalPages) setPage(nextTotalPages);
    } catch (fetchError) {
      console.error(fetchError);
      setError("Failed to fetch Agri categories");
      showAlert("error", "Oops...", "Failed to fetch Agri categories");
    } finally {
      setFetching(false);
    }
  }, [searchTerm, page, limit]);

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!name.trim()) {
      setError("Agri category name is required");
      showAlert("warning", "Name required", "Please enter a category name");
      return;
    }

    try {
      setLoading((previous) => ({ ...previous, create: true }));
      setError("");
      await axios.post(API, { name: name.trim() });
      setName("");
      await fetchCategories();
      showAlert("success", "Success!", "Agri category created successfully");
    } catch (submitError) {
      console.error(submitError);
      const message =
        submitError.response?.data?.message ||
        "Failed to create Agri category";
      setError(message);
      showAlert("error", "Creation failed", message);
    } finally {
      setLoading((previous) => ({ ...previous, create: false }));
    }
  };

  const startEdit = (category) => {
    setEditingId(category._id);
    setEditName(category.name);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditName("");
  };

  const handleUpdate = async (categoryId) => {
    if (!editName.trim()) {
      setError("Agri category name is required");
      showAlert("warning", "Name required", "Please enter a category name");
      return;
    }

    try {
      setLoading((previous) => ({ ...previous, update: true }));
      setError("");
      await axios.put(`${API}/${categoryId}`, { name: editName.trim() });
      cancelEdit();
      await fetchCategories();
      showAlert("success", "Updated!", "Agri category updated successfully");
    } catch (updateError) {
      console.error(updateError);
      const message =
        updateError.response?.data?.message ||
        "Failed to update Agri category";
      setError(message);
      showAlert("error", "Update failed", message);
    } finally {
      setLoading((previous) => ({ ...previous, update: false }));
    }
  };

  const handleDelete = async (categoryId, categoryName) => {
    const result = await Swal.fire({
      title: "Delete Agri Category?",
      text: `Are you sure you want to delete "${categoryName}"?`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Delete",
      cancelButtonText: "Cancel",
      background: "#0f172a",
      color: "#fff",
      customClass: {
        popup: "rounded-2xl",
        confirmButton:
          "bg-gradient-to-r from-red-500 to-rose-600 text-white px-6 py-2 rounded-xl font-semibold mr-3",
        cancelButton:
          "bg-gray-700 text-white px-6 py-2 rounded-xl font-semibold",
      },
    });

    if (!result.isConfirmed) return;

    try {
      setLoading((previous) => ({ ...previous, delete: true }));
      await axios.delete(`${API}/${categoryId}`);
      await fetchCategories();
      showAlert("success", "Deleted!", "Agri category deleted successfully");
      if (editingId === categoryId) cancelEdit();
    } catch (deleteError) {
      console.error(deleteError);
      const message =
        deleteError.response?.data?.message ||
        "Failed to delete Agri category";
      setError(message);
      showAlert("error", "Delete failed", message);
    } finally {
      setLoading((previous) => ({ ...previous, delete: false }));
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-10">
        <div className="flex items-center gap-6">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-green-600 rounded-2xl blur-xl opacity-50" />
            <div className="relative p-4 rounded-2xl bg-gradient-to-br from-[#0f172a] via-[#020617] to-[#020617] text-white border border-white/10">
              <Layers size={28} />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-3xl font-black text-white">
                Agri Category Management
              </h1>
              <Sparkles size={20} className="text-emerald-400 animate-pulse" />
            </div>
            <p className="text-base text-gray-400 font-medium">
              Create and manage agricultural product categories
            </p>
          </div>
        </div>
      </div>

      {error && (
        <div className="mb-8 p-5 bg-red-500/10 border border-red-500/20 rounded-2xl flex items-center gap-4 text-red-400">
          <div className="w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center text-sm font-bold">
            !
          </div>
          <p className="text-sm font-medium flex-1">{error}</p>
          <button
            type="button"
            onClick={() => setError("")}
            className="p-2 hover:bg-white/10 rounded-xl"
          >
            <X size={18} />
          </button>
        </div>
      )}

      <div className="space-y-8">
        <div className="bg-white/5 backdrop-blur-sm rounded-3xl border border-white/10 overflow-hidden">
          <div className="px-8 py-6 bg-gradient-to-r from-emerald-500 to-emerald-600">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-white/20 rounded-xl">
                <Plus size={16} className="text-white" />
              </div>
              <h2 className="text-sm font-black text-white tracking-widest uppercase">
                Create New Agri Category
              </h2>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="p-8">
            <div className="flex flex-col lg:flex-row gap-6">
              <div className="flex-1">
                <label className="text-sm font-bold text-gray-300 flex items-center gap-2 mb-3">
                  <div className="p-1.5 rounded-lg bg-white/10">
                    <Hash size={14} className="text-emerald-400" />
                  </div>
                  Agri Category Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="e.g. Seeds, Spices, Agricultural Bags"
                  className="w-full px-6 py-4 rounded-2xl border border-white/10 bg-white/5 text-sm outline-none text-white placeholder:text-gray-500 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/20"
                />
              </div>

              <div className="flex items-end">
                <button
                  type="submit"
                  disabled={loading.create}
                  className="relative overflow-hidden px-10 py-4 rounded-2xl text-white font-black text-sm transition-all min-w-[160px] disabled:opacity-60"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-emerald-600" />
                  <span className="relative flex items-center justify-center gap-3">
                    {loading.create ? (
                      <Loader2 size={18} className="animate-spin" />
                    ) : (
                      <Plus size={18} />
                    )}
                    Create
                    {!loading.create && (
                      <ArrowUpRight size={16} />
                    )}
                  </span>
                </button>
              </div>
            </div>
          </form>
        </div>

        <div className="bg-white/5 backdrop-blur-sm rounded-3xl border border-white/10 overflow-hidden">
          <div className="px-8 py-6 bg-gradient-to-r from-emerald-500 to-emerald-600">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white/20 rounded-xl">
                  <List size={16} className="text-white" />
                </div>
                <h2 className="text-sm font-black text-white tracking-widest uppercase">
                  Agri Category Directory
                </h2>
              </div>

              <div className="flex items-center gap-2">
                <div className="relative">
                  <Search
                    size={14}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-300"
                  />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(event) => {
                      setSearchTerm(event.target.value);
                      setPage(1);
                    }}
                    placeholder="Search"
                    className="w-40 sm:w-48 pl-9 pr-3 py-2 rounded-xl bg-white/20 border border-white/10 text-white text-sm placeholder:text-gray-300 outline-none focus:bg-white/25"
                  />
                </div>
                <button
                  type="button"
                  onClick={fetchCategories}
                  className="p-2.5 rounded-xl bg-white/20 text-white"
                  title="Refresh"
                >
                  <RefreshCw
                    size={16}
                    className={fetching ? "animate-spin" : ""}
                  />
                </button>
                <div className="flex items-center gap-2 bg-white/20 rounded-xl px-4 py-2">
                  <span className="text-xs font-bold text-white">Total</span>
                  <span className="text-lg font-black text-white">
                    {totalCategories}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="p-8">
            {fetching ? (
              <div className="flex flex-col items-center py-20">
                <Loader2 size={40} className="text-emerald-400 animate-spin" />
                <p className="text-sm font-medium text-gray-500 mt-6">
                  Loading Agri categories...
                </p>
              </div>
            ) : categories.length === 0 ? (
              <div className="text-center py-20">
                <div className="w-24 h-24 mx-auto mb-6 rounded-3xl bg-white/10 flex items-center justify-center">
                  <Layers size={40} className="text-emerald-400" />
                </div>
                <p className="text-white font-bold text-lg mb-2">
                  No Agri categories found
                </p>
                <p className="text-sm text-gray-500">
                  Create your first Agri category to get started
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="min-w-full">
                  <thead>
                    <tr className="border-b border-white/10">
                      {["#", "Agri Category", "Created", "Actions"].map(
                        (heading) => (
                          <th
                            key={heading}
                            className={`px-6 py-4 text-xs font-black text-emerald-400 uppercase tracking-wider ${
                              heading === "Actions"
                                ? "text-right"
                                : "text-left"
                            }`}
                          >
                            {heading}
                          </th>
                        )
                      )}
                    </tr>
                  </thead>
                  <tbody>
                    {categories.map((category, index) => (
                      <tr
                        key={category._id}
                        className="border-b border-white/5 hover:bg-white/5"
                      >
                        <td className="px-6 py-5 font-mono text-sm font-bold text-gray-500">
                          {((page - 1) * limit + index + 1)
                            .toString()
                            .padStart(2, "0")}
                        </td>
                        <td className="px-6 py-5">
                          {editingId === category._id ? (
                            <input
                              type="text"
                              value={editName}
                              onChange={(event) =>
                                setEditName(event.target.value)
                              }
                              autoFocus
                              className="px-4 py-2.5 rounded-xl border border-white/20 focus:border-emerald-500 outline-none text-sm w-full bg-white/10 text-white"
                            />
                          ) : (
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center">
                                <Tag size={14} className="text-emerald-400" />
                              </div>
                              <span className="font-bold text-white">
                                {category.name}
                              </span>
                            </div>
                          )}
                        </td>
                        <td className="px-6 py-5">
                          <div className="flex items-center gap-2 text-gray-400">
                            <Calendar size={14} className="text-emerald-400" />
                            <span className="text-sm font-medium">
                              {category.createdAt
                                ? new Date(
                                    category.createdAt
                                  ).toLocaleDateString("en-US", {
                                    year: "numeric",
                                    month: "short",
                                    day: "numeric",
                                  })
                                : "-"}
                            </span>
                          </div>
                        </td>
                        <td className="px-6 py-5">
                          <div className="flex items-center justify-end gap-2">
                            {editingId === category._id ? (
                              <>
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleUpdate(category._id)
                                  }
                                  disabled={loading.update}
                                  className="p-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-green-500 text-white"
                                  title="Save"
                                >
                                  {loading.update ? (
                                    <Loader2
                                      size={16}
                                      className="animate-spin"
                                    />
                                  ) : (
                                    <Check size={16} />
                                  )}
                                </button>
                                <button
                                  type="button"
                                  onClick={cancelEdit}
                                  className="p-2.5 rounded-xl bg-gray-700 text-white"
                                  title="Cancel"
                                >
                                  <X size={16} />
                                </button>
                              </>
                            ) : (
                              <>
                                <button
                                  type="button"
                                  onClick={() => startEdit(category)}
                                  className="p-2.5 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-500 text-white"
                                  title="Edit"
                                >
                                  <Edit2 size={16} />
                                </button>
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleDelete(
                                      category._id,
                                      category.name
                                    )
                                  }
                                  disabled={loading.delete}
                                  className="p-2.5 rounded-xl bg-gradient-to-r from-red-500 to-rose-500 text-white"
                                  title="Delete"
                                >
                                  {loading.delete ? (
                                    <Loader2
                                      size={16}
                                      className="animate-spin"
                                    />
                                  ) : (
                                    <Trash2 size={16} />
                                  )}
                                </button>
                              </>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {!fetching && categories.length > 0 && (
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-6 pt-5 border-t border-white/10">
                <p className="text-sm text-gray-400">
                  Showing{" "}
                  <span className="font-semibold text-white">
                    {(page - 1) * limit + 1}
                  </span>{" "}
                  to{" "}
                  <span className="font-semibold text-white">
                    {Math.min(page * limit, totalCategories)}
                  </span>{" "}
                  of{" "}
                  <span className="font-semibold text-white">
                    {totalCategories}
                  </span>{" "}
                  categories
                </p>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setPage((current) => Math.max(1, current - 1))}
                    disabled={page <= 1}
                    className="px-3 py-2 rounded-xl bg-white/10 border border-white/10 text-sm text-white disabled:opacity-40 disabled:cursor-not-allowed hover:bg-white/15"
                  >
                    Previous
                  </button>

                  <span className="px-3 py-2 rounded-xl bg-emerald-500/20 border border-emerald-500/30 text-sm font-bold text-emerald-400">
                    {page} / {totalPages}
                  </span>

                  <button
                    type="button"
                    onClick={() =>
                      setPage((current) => Math.min(totalPages, current + 1))
                    }
                    disabled={page >= totalPages}
                    className="px-3 py-2 rounded-xl bg-white/10 border border-white/10 text-sm text-white disabled:opacity-40 disabled:cursor-not-allowed hover:bg-white/15"
                  >
                    Next
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AgriCategory;
