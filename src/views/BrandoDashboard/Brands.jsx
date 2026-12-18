import { useState } from "react";
import { Building2, Eye } from "lucide-react";
import DashboardShell, {
  DetailField,
  EmptyRecords,
  formatTimestamp,
  RecordModal,
  useDashboardRecords,
} from "./DashboardShared";

const Brands = () => {
  const records = useDashboardRecords({ endpoint: "brands", title: "Brands" });
  const [selected, setSelected] = useState(null);

  return (
    <DashboardShell title="Brands" icon={Building2} records={records}>
      {records.items.length === 0 ? (
        <EmptyRecords icon={Building2} />
      ) : (
        <>
          <div className="hidden grid-cols-[44px_minmax(0,1.3fr)_minmax(0,1fr)_minmax(0,1.2fr)_44px] border-b border-white/10 bg-white/[0.03] px-4 py-3 text-xs font-black uppercase tracking-wider text-emerald-400 sm:grid">
            <span>#</span><span>Brand</span><span>Company & links</span><span>Contact / location</span><span className="text-center">View</span>
          </div>
          {records.items.map((brand, index) => (
            <article key={brand._id} className="grid grid-cols-[32px_minmax(0,1fr)_40px] gap-3 border-b border-white/10 p-4 last:border-b-0 sm:grid-cols-[44px_minmax(0,1.3fr)_minmax(0,1fr)_minmax(0,1.2fr)_44px] sm:items-center">
              <span className="pt-1 text-sm font-semibold text-gray-400 sm:pt-0">{(records.currentPage - 1) * records.limit + index + 1}</span>
              <div className="flex min-w-0 items-center gap-3">
                {brand.image && <img src={brand.image} alt={brand.name || "Brand"} className="h-12 w-12 shrink-0 rounded-lg border border-white/10 object-cover" />}
                <div className="min-w-0">
                  <p className="truncate font-semibold text-white">{brand.name || "Unnamed brand"}</p>
                  <p className="mt-1 truncate text-sm text-gray-400">{brand.companyName || "Company not listed"}</p>
                </div>
              </div>
              <div className="col-start-2 min-w-0 sm:col-auto">
                <p className="truncate text-sm text-white">{brand.brandURL || "No brand URL"}</p>
                <p className="mt-1 truncate text-xs text-gray-400">{brand.brandEmail || "No brand email"}</p>
              </div>
              <div className="col-start-2 flex items-center justify-between gap-3 sm:col-auto sm:justify-start">
                <span className="truncate text-sm text-gray-300">{brand.contactNumber || "No contact number"}</span>
                <span className="shrink-0 text-xs text-gray-400">{formatTimestamp(brand.createdAt)}</span>
              </div>
              <button type="button" onClick={() => setSelected(brand)} aria-label={`View ${brand.name || "brand"} details`} className="col-start-3 row-start-1 row-span-3 inline-flex h-fit items-center justify-center rounded-lg bg-emerald-500/10 p-2 text-emerald-400 hover:bg-emerald-500/20 sm:col-auto sm:row-auto">
                <Eye size={17} />
              </button>
            </article>
          ))}
        </>
      )}
      {selected && (
        <RecordModal title="Brand Details" onClose={() => setSelected(null)}>
          {selected.image && <img src={selected.image} alt={`${selected.name || "Brand"} profile`} className="h-24 w-24 rounded-xl border border-white/10 object-cover" />}
          <div className="grid gap-3 sm:grid-cols-2">
            <DetailField label="Name" value={selected.name} />
            <DetailField label="User ID" value={selected.userId} />
            <DetailField label="Company" value={selected.companyName} />
            <DetailField label="Brand URL" value={selected.brandURL} />
            <DetailField label="Contact number" value={selected.contactNumber} />
            <DetailField label="Brand email" value={selected.brandEmail} />
            <DetailField label="Location" value={selected.Location} />
            <DetailField label="Created" value={formatTimestamp(selected.createdAt)} />
            <DetailField label="Last updated" value={formatTimestamp(selected.updatedAt)} />
          </div>
        </RecordModal>
      )}
    </DashboardShell>
  );
};

export default Brands;
