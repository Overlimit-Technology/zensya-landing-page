const DEPARTMENTS = [
  {
    name: "Pathology Department",
    members: ["Dianne Russell", "Kathryn Murphy", "Albert Flores", "Cameron Williamson", "Brooklyn Simmons"],
  },
  {
    name: "Ophthalmology Department",
    members: ["Dianne Russell", "Arlene McCoy", "Cody Fisher", "Theresa Webb", "Ronald Richards"],
  },
  {
    name: "Neurology Department",
    members: ["Brooklyn Simmons", "Jenny Wilson", "Cody Fisher", "Bessie Cooper", "Ronald Richards"],
  },
];

const TABS = ["Overview", "Patients", "Appointments", "Doctors", "Departments", "Employees", "Pharmacy"];

export default function DepartmentsShowcase() {
  return (
    <section className="px-6 py-10 bg-sky/60">
      <div className="mx-auto max-w-6xl">
        <div className="rounded-3xl border border-navy/10 bg-white shadow-xl overflow-hidden">
          <div className="flex items-center justify-between px-6 py-4 border-b border-navy/5">
            <div className="flex items-center gap-2">
              <svg width="22" height="22" viewBox="0 0 24 24">
                <path
                  d="M12 2C12 6 8 6 8 10C8 12.5 9.8 14 12 14C14.2 14 16 12.5 16 10C16 6 12 6 12 2Z"
                  fill="#0D1B2A"
                />
              </svg>
            </div>
            <nav className="hidden md:flex items-center gap-5 text-[13px]">
              {TABS.map((t) => (
                <span
                  key={t}
                  className={`cursor-pointer ${
                    t === "Departments"
                      ? "px-3 py-1.5 rounded-full bg-mint-light text-mint-dark font-medium"
                      : "text-ink/40"
                  }`}
                >
                  {t}
                </span>
              ))}
            </nav>
            <div className="flex items-center gap-2 text-[13px] text-ink/70">
              <span className="w-7 h-7 rounded-full bg-sky" />
              Johnson Deo
            </div>
          </div>

          <div className="p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
              <h3 className="font-display font-semibold text-navy text-lg">Departments</h3>
              <div className="flex items-center gap-2">
                <input
                  placeholder="Search"
                  className="hidden sm:block text-xs px-3 py-2 rounded-lg bg-sky border-none outline-none w-40"
                  disabled
                />
                <button className="text-xs px-4 py-2 rounded-lg bg-mint text-navy font-medium">
                  + Add New Department
                </button>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              {DEPARTMENTS.map((dept) => (
                <div key={dept.name} className="bg-sky/70 rounded-xl p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <p className="text-sm font-medium text-navy">{dept.name}</p>
                      <p className="text-[10px] text-ink/40">20 Members</p>
                    </div>
                    <span className="text-[10px] text-mint-dark font-medium">View All</span>
                  </div>
                  <div className="space-y-2.5">
                    {dept.members.map((m) => (
                      <div key={m} className="flex items-center gap-2">
                        <span className="w-6 h-6 rounded-full bg-white shrink-0" />
                        <div>
                          <p className="text-[11px] text-ink/70 leading-tight">{m}</p>
                          <p className="text-[9px] text-ink/30 leading-tight">555-0100</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
