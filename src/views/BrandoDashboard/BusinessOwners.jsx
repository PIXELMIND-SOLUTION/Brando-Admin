import { useState } from "react";
import { Briefcase, Eye, MapPin, Phone } from "lucide-react";
import DashboardShell, {
  DetailField,
  EmptyRecords,
  formatTimestamp,
  RecordModal,
  useDashboardRecords,
} from "./DashboardShared";

const BusinessOwners = () => {
  const records = useDashboardRecords({ endpoint: "jobs/business-owners", title: "Business Owners" });
  const [selected, setSelected] = useState(null);

  return (
    <DashboardShell title="Business Owners" icon={Briefcase} records={records}>
      {records.items.length === 0 ? (
        <EmptyRecords icon={Briefcase} />
      ) : (
        <>
          <div className="hidden grid-cols-[44px_minmax(0,1.3fr)_minmax(0,1fr)_minmax(0,1.2fr)_44px] border-b border-white/10 bg-white/[0.03] px-4 py-3 text-xs font-black uppercase tracking-wider text-emerald-400 sm:grid">
            <span>#</span><span>Business</span><span>Category & description</span><span>Pay / type</span><span className="text-center">View</span>
          </div>
          {records.items.map((business, index) => (
            <article key={business._id} className="grid grid-cols-[32px_minmax(0,1fr)_40px] gap-3 border-b border-white/10 p-4 last:border-b-0 sm:grid-cols-[44px_minmax(0,1.3fr)_minmax(0,1fr)_minmax(0,1.2fr)_44px] sm:items-center">
              <span className="pt-1 text-sm font-semibold text-gray-400 sm:pt-0">{(records.currentPage - 1) * records.limit + index + 1}</span>
              <div className="min-w-0">
                <p className="truncate font-semibold text-white">{business.hostelName || "Unnamed business"}</p>
                <p className="mt-1 flex items-center gap-1.5 text-sm text-gray-400"><Phone size={13} /> {business.number || "No phone"}</p>
              </div>
              <div className="col-start-2 min-w-0 sm:col-auto">
                <p className="truncate text-sm text-white">{business.category?.name || "Uncategorized"}</p>
                <p className="mt-1 truncate text-xs text-gray-400">{business.description || "No description"}</p>
              </div>
              <div className="col-start-2 flex items-center justify-between gap-3 sm:col-auto sm:justify-start">
                <span className="text-sm text-gray-300">{business.salary ? `₹${business.salary}` : "Salary not listed"}</span>
                <span className="rounded-full bg-blue-500/10 px-2.5 py-1 text-xs text-blue-300">{business.type || "Business"}</span>
              </div>
              <button type="button" onClick={() => setSelected(business)} aria-label={`View ${business.hostelName || "business owner"} details`} className="col-start-3 row-start-1 row-span-3 inline-flex h-fit items-center justify-center rounded-lg bg-emerald-500/10 p-2 text-emerald-400 hover:bg-emerald-500/20 sm:col-auto sm:row-auto">
                <Eye size={17} />
              </button>
            </article>
          ))}
        </>
      )}
      {selected && (
        <RecordModal title="Business Owner Details" onClose={() => setSelected(null)}>
          {selected.jobImageUrl && <img src={selected.jobImageUrl} alt={selected.hostelName || "Business"} className="max-h-64 w-full rounded-xl border border-white/10 object-cover" />}
          <div className="grid gap-3 sm:grid-cols-2">
            <DetailField label="Business name" value={selected.hostelName} />
            <DetailField label="Phone number" value={selected.number} />
            <DetailField label="Category" value={selected.category?.name} />
            <DetailField label="Salary" value={selected.salary} />
            <DetailField label="Type" value={selected.type} />
            <DetailField label="Created" value={formatTimestamp(selected.createdAt)} />
            <DetailField label="Last updated" value={formatTimestamp(selected.updatedAt)} />
            <DetailField label="Description" value={selected.description} />
          </div>
          {selected.location?.coordinates && <p className="flex items-center gap-2 text-sm text-gray-300"><MapPin size={16} className="text-emerald-400" />{selected.location.coordinates.lat}, {selected.location.coordinates.long}</p>}
        </RecordModal>
      )}
    </DashboardShell>
  );
};

export default BusinessOwners;
