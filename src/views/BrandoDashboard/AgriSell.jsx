import { useState } from "react";
import { Eye, MapPin, ShoppingBag } from "lucide-react";
import DashboardShell, {
  DetailField,
  EmptyRecords,
  formatTimestamp,
  RecordModal,
  resolveImageUrl,
  useDashboardRecords,
} from "./DashboardShared";

const AgriSell = () => {
  const records = useDashboardRecords({ endpoint: "agri/sell", title: "Agri Sell" });
  const [selected, setSelected] = useState(null);

  return (
    <DashboardShell title="Agri Sell" icon={ShoppingBag} records={records}>
      {records.items.length === 0 ? (
        <EmptyRecords icon={ShoppingBag} />
      ) : (
        <>
          <div className="hidden grid-cols-[44px_minmax(0,1.3fr)_minmax(0,1fr)_minmax(0,1.2fr)_44px] border-b border-white/10 bg-white/[0.03] px-4 py-3 text-xs font-black uppercase tracking-wider text-emerald-400 sm:grid">
            <span>#</span><span>Listing</span><span>Category & description</span><span>Price / status</span><span className="text-center">View</span>
          </div>
          {records.items.map((listing, index) => (
            <article key={listing._id} className="grid grid-cols-[32px_minmax(0,1fr)_40px] gap-3 border-b border-white/10 p-4 last:border-b-0 sm:grid-cols-[44px_minmax(0,1.3fr)_minmax(0,1fr)_minmax(0,1.2fr)_44px] sm:items-center">
              <span className="pt-1 text-sm font-semibold text-gray-400 sm:pt-0">{(records.currentPage - 1) * records.limit + index + 1}</span>
              <div className="flex min-w-0 items-center gap-3">
                {listing.image && <img src={resolveImageUrl(listing.image)} alt={listing.name || "Agri listing"} className="h-12 w-12 shrink-0 rounded-lg border border-white/10 object-cover" />}
                <div className="min-w-0">
                  <p className="truncate font-semibold text-white">{listing.name || "Unnamed listing"}</p>
                  <p className="mt-1 truncate text-sm text-gray-400">{listing.owner?.name || listing.ownerModel || "Owner unavailable"}</p>
                </div>
              </div>
              <div className="col-start-2 min-w-0 sm:col-auto">
                <p className="truncate text-sm text-white">{listing.category?.name || "Uncategorized"}</p>
                <p className="mt-1 truncate text-xs text-gray-400">{listing.description || "No description"}</p>
              </div>
              <div className="col-start-2 flex items-center justify-between gap-3 sm:col-auto sm:justify-start">
                <span className="text-sm text-gray-300">{listing.price === null || listing.price === undefined ? "Price not listed" : `₹${listing.price}`}</span>
                <span className={`rounded-full px-2.5 py-1 text-xs ${listing.isActive ? "bg-emerald-500/10 text-emerald-300" : "bg-gray-500/10 text-gray-300"}`}>{listing.isActive ? "Active" : "Inactive"}</span>
              </div>
              <button type="button" onClick={() => setSelected(listing)} aria-label={`View ${listing.name || "Agri Sell"} details`} className="col-start-3 row-start-1 row-span-3 inline-flex h-fit items-center justify-center rounded-lg bg-emerald-500/10 p-2 text-emerald-400 hover:bg-emerald-500/20 sm:col-auto sm:row-auto">
                <Eye size={17} />
              </button>
            </article>
          ))}
        </>
      )}
      {selected && (
        <RecordModal title="Agri Sell Details" onClose={() => setSelected(null)}>
          {selected.image && <img src={resolveImageUrl(selected.image)} alt={selected.name || "Agri Sell listing"} className="max-h-64 w-full rounded-xl border border-white/10 object-cover" />}
          <div className="grid gap-3 sm:grid-cols-2">
            <DetailField label="Listing name" value={selected.name} />
            <DetailField label="Category" value={selected.category?.name} />
            <DetailField label="Price" value={selected.price === null || selected.price === undefined ? "—" : `₹${selected.price}`} />
            <DetailField label="Status" value={selected.isActive ? "Active" : "Inactive"} />
            <DetailField label="Phone number" value={selected.number} />
            <DetailField label="WhatsApp number" value={selected.whatsappNumber} />
            <DetailField label="Owner" value={selected.owner?.name} />
            <DetailField label="Owner mobile" value={selected.owner?.mobileNumber} />
            <DetailField label="Owner type" value={selected.ownerModel} />
            <DetailField label="Created" value={formatTimestamp(selected.createdAt)} />
            <DetailField label="Last updated" value={formatTimestamp(selected.updatedAt)} />
            <DetailField label="Description" value={selected.description} />
          </div>
          {Array.isArray(selected.location?.coordinates) && <p className="flex items-center gap-2 text-sm text-gray-300"><MapPin size={16} className="text-emerald-400" />Latitude: {selected.location.coordinates[1]}, Longitude: {selected.location.coordinates[0]}</p>}
        </RecordModal>
      )}
    </DashboardShell>
  );
};

export default AgriSell;
