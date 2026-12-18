import { useState } from "react";
import { CheckCircle, Eye, MapPin, Phone, Users } from "lucide-react";
import DashboardShell, {
  DetailField,
  EmptyRecords,
  formatTimestamp,
  RecordModal,
  useDashboardRecords,
} from "./DashboardShared";

const WorkingPeople = () => {
  const records = useDashboardRecords({ endpoint: "jobs/working-people", title: "Working People" });
  const [selected, setSelected] = useState(null);

  return (
    <DashboardShell title="Working People" icon={Users} records={records}>
      {records.items.length === 0 ? (
        <EmptyRecords icon={Users} />
      ) : (
        <>
          <div className="hidden grid-cols-[44px_minmax(0,1.3fr)_minmax(0,1fr)_minmax(0,1.2fr)_44px] border-b border-white/10 bg-white/[0.03] px-4 py-3 text-xs font-black uppercase tracking-wider text-emerald-400 sm:grid">
            <span>#</span><span>Working person</span><span>Latest job</span><span>Profile</span><span className="text-center">View</span>
          </div>
          {records.items.map((person, index) => {
            const job = person.userJobs?.[0];
            return (
              <article key={person._id} className="grid grid-cols-[32px_minmax(0,1fr)_40px] gap-3 border-b border-white/10 p-4 last:border-b-0 sm:grid-cols-[44px_minmax(0,1.3fr)_minmax(0,1fr)_minmax(0,1.2fr)_44px] sm:items-center">
                <span className="pt-1 text-sm font-semibold text-gray-400 sm:pt-0">{(records.currentPage - 1) * records.limit + index + 1}</span>
                <div className="min-w-0">
                  <p className="truncate font-semibold text-white">{person.name || "Unnamed user"}</p>
                  <p className="mt-1 flex items-center gap-1.5 text-sm text-gray-400"><Phone size={13} /> {person.mobileNumber || "No phone"}</p>
                </div>
                <div className="col-start-2 min-w-0 sm:col-auto">
                  <p className="truncate text-sm text-white">{job?.designation || "No job listed"}</p>
                  <p className="mt-1 truncate text-xs text-gray-400">{[job?.category?.name, job?.address].filter(Boolean).join(" · ") || "No job details"}</p>
                </div>
                <div className="col-start-2 flex items-center justify-between gap-3 sm:col-auto sm:justify-start">
                  <span className="text-xs text-gray-400">{person.jobsCount || person.userJobs?.length || 0} job(s)</span>
                  <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs ${person.isVerified ? "bg-emerald-500/10 text-emerald-300" : "bg-amber-500/10 text-amber-300"}`}>
                    {person.isVerified && <CheckCircle size={12} />}{person.isVerified ? "Verified" : "Unverified"}
                  </span>
                </div>
                <button type="button" onClick={() => setSelected(person)} aria-label={`View ${person.name || "working person"} details`} className="col-start-3 row-start-1 row-span-3 inline-flex h-fit items-center justify-center rounded-lg bg-emerald-500/10 p-2 text-emerald-400 hover:bg-emerald-500/20 sm:col-auto sm:row-auto">
                  <Eye size={17} />
                </button>
              </article>
            );
          })}
        </>
      )}
      {selected && (
        <RecordModal title="Working Person Details" onClose={() => setSelected(null)}>
          {selected.profileImage && <img src={selected.profileImage} alt={`${selected.name || "User"} profile`} className="h-20 w-20 rounded-xl border border-white/10 object-cover" />}
          <div className="grid gap-3 sm:grid-cols-2">
            <DetailField label="Name" value={selected.name} />
            <DetailField label="Mobile number" value={selected.mobileNumber} />
            <DetailField label="Verification" value={selected.isVerified ? "Verified" : "Unverified"} />
            <DetailField label="Status" value={selected.status} />
            <DetailField label="Jobs count" value={selected.jobsCount ?? selected.userJobs?.length ?? 0} />
            <DetailField label="First job posted" value={formatTimestamp(selected.firstJobAt)} />
            <DetailField label="Registered" value={formatTimestamp(selected.createdAt)} />
            <DetailField label="Last updated" value={formatTimestamp(selected.updatedAt)} />
          </div>
          {selected.location && <p className="flex items-center gap-2 text-sm text-gray-300"><MapPin size={16} className="text-emerald-400" />{selected.location.latitude}, {selected.location.longitude}</p>}
          <div>
            <h3 className="mb-3 font-semibold text-white">Jobs</h3>
            {selected.userJobs?.length ? selected.userJobs.map((job) => (
              <article key={job._id} className="mb-3 rounded-xl border border-white/10 bg-white/5 p-4">
                {job.image && <img src={job.image} alt={job.designation || "Job"} className="mb-3 h-40 w-full rounded-lg object-cover" />}
                <div className="grid gap-3 sm:grid-cols-2">
                  <DetailField label="Designation" value={job.designation} />
                  <DetailField label="Category" value={job.category?.name} />
                  <DetailField label="Contact name" value={job.name} />
                  <DetailField label="Mobile" value={job.mobile} />
                  <DetailField label="Salary" value={job.salary} />
                  <DetailField label="Status" value={job.status} />
                  <DetailField label="Address" value={job.address} />
                  <DetailField label="Description" value={job.description} />
                  <DetailField label="Posted" value={formatTimestamp(job.createdAt)} />
                </div>
              </article>
            )) : <p className="text-sm text-gray-400">No jobs listed.</p>}
          </div>
        </RecordModal>
      )}
    </DashboardShell>
  );
};

export default WorkingPeople;
