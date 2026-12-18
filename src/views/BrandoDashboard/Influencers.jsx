import { useState } from "react";
import { Eye, Sparkles } from "lucide-react";
import DashboardShell, {
  DetailField,
  EmptyRecords,
  formatTimestamp,
  RecordModal,
  useDashboardRecords,
} from "./DashboardShared";

const Influencers = () => {
  const records = useDashboardRecords({ endpoint: "influencers", title: "Influencers" });
  const [selected, setSelected] = useState(null);

  return (
    <DashboardShell title="Influencers" icon={Sparkles} records={records}>
      {records.items.length === 0 ? (
        <EmptyRecords icon={Sparkles} />
      ) : (
        <>
          <div className="hidden grid-cols-[44px_minmax(0,1.3fr)_minmax(0,1fr)_minmax(0,1.2fr)_44px] border-b border-white/10 bg-white/[0.03] px-4 py-3 text-xs font-black uppercase tracking-wider text-emerald-400 sm:grid">
            <span>#</span><span>Influencer</span><span>Contact & email</span><span>Consent / joined</span><span className="text-center">View</span>
          </div>
          {records.items.map((influencer, index) => (
            <article key={influencer._id} className="grid grid-cols-[32px_minmax(0,1fr)_40px] gap-3 border-b border-white/10 p-4 last:border-b-0 sm:grid-cols-[44px_minmax(0,1.3fr)_minmax(0,1fr)_minmax(0,1.2fr)_44px] sm:items-center">
              <span className="pt-1 text-sm font-semibold text-gray-400 sm:pt-0">{(records.currentPage - 1) * records.limit + index + 1}</span>
              <div className="flex min-w-0 items-center gap-3">
                {influencer.image && <img src={influencer.image} alt={influencer.name || "Influencer"} className="h-12 w-12 shrink-0 rounded-lg border border-white/10 object-cover" />}
                <div className="min-w-0">
                  <p className="truncate font-semibold text-white">{influencer.name || "Unnamed influencer"}</p>
                  <p className="mt-1 truncate text-sm text-gray-400">{influencer.location || "Location not listed"}</p>
                </div>
              </div>
              <div className="col-start-2 min-w-0 sm:col-auto">
                <p className="truncate text-sm text-white">{influencer.mail || "No email"}</p>
                <p className="mt-1 truncate text-xs text-gray-400">{influencer.number || "No phone number"}</p>
              </div>
              <div className="col-start-2 flex items-center justify-between gap-3 sm:col-auto sm:justify-start">
                <span className={`rounded-full px-2.5 py-1 text-xs ${influencer.whatsappConsent ? "bg-emerald-500/10 text-emerald-300" : "bg-gray-500/10 text-gray-300"}`}>
                  {influencer.whatsappConsent ? "WhatsApp consent" : "No WhatsApp consent"}
                </span>
                <span className="shrink-0 text-xs text-gray-400">{formatTimestamp(influencer.createdAt)}</span>
              </div>
              <button type="button" onClick={() => setSelected(influencer)} aria-label={`View ${influencer.name || "influencer"} details`} className="col-start-3 row-start-1 row-span-3 inline-flex h-fit items-center justify-center rounded-lg bg-emerald-500/10 p-2 text-emerald-400 hover:bg-emerald-500/20 sm:col-auto sm:row-auto">
                <Eye size={17} />
              </button>
            </article>
          ))}
        </>
      )}
      {selected && (
        <RecordModal title="Influencer Details" onClose={() => setSelected(null)}>
          {selected.image && <img src={selected.image} alt={`${selected.name || "Influencer"} profile`} className="h-24 w-24 rounded-xl border border-white/10 object-cover" />}
          <div className="grid gap-3 sm:grid-cols-2">
            <DetailField label="Name" value={selected.name} />
            <DetailField label="User ID" value={selected.userId} />
            <DetailField label="Phone number" value={selected.number} />
            <DetailField label="WhatsApp consent" value={selected.whatsappConsent ? "Yes" : "No"} />
            <DetailField label="Email" value={selected.mail} />
            <DetailField label="Location" value={selected.location} />
            <DetailField label="Created" value={formatTimestamp(selected.createdAt)} />
            <DetailField label="Last updated" value={formatTimestamp(selected.updatedAt)} />
          </div>
        </RecordModal>
      )}
    </DashboardShell>
  );
};

export default Influencers;
