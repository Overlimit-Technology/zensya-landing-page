import Reveal from './Reveal';

const ROWS = [
  { id: "#247890", name: "Jenny Wilson", dept: "Accounts", phone: "(704) 555-0127", address: "6391 Elgin St. Celina, Delaware 10299", status: "Active", avatar: "avatar-jenny.png" },
  { id: "#345671", name: "Leslie Alexander", dept: "Receptionists", phone: "(907) 555-0101", address: "4140 Parker Rd. Allentown, New Mexico 31134", status: "Active", avatar: "avatar-leslie.png" },
];
const SKELETON_ROWS = [
  { id: 44, dept: 54, mobile: 61, address: 124, status: 37, action: 53 },
  { id: 44, dept: 54, mobile: 61, address: 124, status: 37, action: 53 },
  { id: 44, dept: 54, mobile: 61, address: 124, status: 37, action: 53 },
  { id: 44, dept: 54, mobile: 61, address: 124, status: 37, action: 53 },
];

export default function EmployeesShowcase() {
  return (
    <Reveal as="div" className="kf-card">
      <div className="kf-intro">
        <div className="kf-intro-text">
          <p className="kf-intro-title">Administra a Tu Equipo Clínico</p>
          <p className="kf-intro-desc">Controla horarios, roles y desempeño de médicos, enfermería y personal administrativo desde un mismo panel.</p>
        </div>
        <div className="kf-intro-btn kf-intro-btn-ghost">
          <img src="/assets/figma/kf/icon-arrow-right-lg.svg" alt="" />
        </div>
      </div>

      <div className="kf-table-wrap">
        <div className="kf-table-bg" />
        <div className="kf-table-content">
          <p className="kf-table-title">Employees</p>

          <div className="kf-table-toolbar">
            <div className="kf-table-search">
              <img src="/assets/figma/kf/icon-search-table.svg" alt="" />
              <span>Search</span>
            </div>
            <div className="kf-table-actions">
              <div className="kf-btn-add">
                <img src="/assets/figma/kf/icon-add-circle-sm.svg" alt="" />
                <span>Add New Employee</span>
              </div>
              <div className="kf-btn-filter">
                <img src="/assets/figma/kf/icon-filter-sm.svg" alt="" />
                <span>Filter</span>
              </div>
            </div>
          </div>

          <div className="kf-employees-grid kf-table-header-row">
            <img className="kf-checkbox" src="/assets/figma/kf/icon-checkbox.svg" alt="" />
            <span>Employee ID</span>
            <span>Employee Name</span>
            <span>Department</span>
            <span>Mobile Number</span>
            <span>Address</span>
            <span>Status</span>
            <span>Action</span>
          </div>

          {ROWS.map((r) => (
            <div className="kf-employees-grid kf-table-row" key={r.id}>
              <img className="kf-checkbox" src="/assets/figma/kf/icon-checkbox.svg" alt="" />
              <span>{r.id}</span>
              <span className="kf-cell-avatar">
                <img className="kf-avatar" src={`/assets/figma/kf/${r.avatar}`} alt="" />
                {r.name}
              </span>
              <span>{r.dept}</span>
              <span>{r.phone}</span>
              <span className="kf-cell-ellipsis">{r.address}</span>
              <span>
                <span className="kf-status-tag kf-status-active">{r.status}</span>
              </span>
              <span className="kf-row-actions">
                <img src="/assets/figma/kf/icon-view.svg" alt="" />
                <img src="/assets/figma/kf/icon-edit.svg" alt="" />
                <img src="/assets/figma/kf/icon-trash.svg" alt="" />
              </span>
            </div>
          ))}

          {SKELETON_ROWS.map((w, i) => (
            <div className="kf-employees-grid kf-table-row" key={i}>
              <span className="kf-skeleton-bar" style={{ width: 19 }} />
              <span className="kf-skeleton-bar" style={{ width: w.id }} />
              <img className="kf-skeleton-name" src="/assets/figma/kf/skeleton-name-employees.svg" alt="" />
              <span className="kf-skeleton-bar" style={{ width: w.dept }} />
              <span className="kf-skeleton-bar" style={{ width: w.mobile }} />
              <span className="kf-skeleton-bar" style={{ width: w.address }} />
              <span className="kf-skeleton-bar" style={{ width: w.status }} />
              <span className="kf-skeleton-bar" style={{ width: w.action }} />
            </div>
          ))}

          <div className="kf-pagination">
            <div className="kf-pagination-showing">
              <span>Showing</span>
              <div className="kf-pagination-select">
                <span>10</span>
                <img src="/assets/figma/kf/icon-chevron-down-sm.svg" alt="" />
              </div>
            </div>
            <span>Showing 1 to 10 out of 60 records</span>
            <div className="kf-pagination-pages">
              <img className="kf-page-arrow kf-page-arrow-prev" src="/assets/figma/kf/icon-chevron-right-sm.svg" alt="" />
              <span className="kf-page kf-page-active">1</span>
              <span className="kf-page">2</span>
              <span className="kf-page">3</span>
              <span className="kf-page">4</span>
              <img className="kf-page-arrow" src="/assets/figma/kf/icon-chevron-right-sm.svg" alt="" />
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  );
}
