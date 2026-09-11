const ROWS = [
  { name: "Kristin Watson", dept: "Ophthalmology", phone: "(505) 555-0125", address: "4517 Washington Ave. Manchester, Hawaii 324456", status: "Active", avatar: "avatar-kristin.png" },
  { name: "Esther Howard", dept: "Orthopedics", phone: "(907) 555-0101", address: "1901 Thornridge Cir. Shiloh, Hawaii 81063", status: "In Active", avatar: "avatar-esther.png" },
];
const SKELETON_ROWS = [
  { name: 77, dept: 57, mobile: 45, address: 191, status: 37, action: 53 },
  { name: 77, dept: 57, mobile: 45, address: 191, status: 37, action: 53 },
  { name: 77, dept: 57, mobile: 45, address: 191, status: 37, action: 53 },
  { name: 77, dept: 57, mobile: 45, address: 191, status: 37, action: 53 },
];

import Reveal from './Reveal';

export default function DoctorsShowcase() {
  return (
    <Reveal as="div" className="kf-card">
      <div className="kf-intro">
        <div className="kf-intro-text">
          <p className="kf-intro-title">Agenda Médica Inteligente</p>
          <p className="kf-intro-desc">Tus pacientes reservan citas en línea y tu equipo gestiona la disponibilidad de cada especialista en tiempo real.</p>
        </div>
        <div className="kf-intro-btn kf-intro-btn-solid">
          <img src="/assets/figma/kf/icon-arrow-right-lg.svg" alt="" />
        </div>
      </div>

      <div className="kf-table-wrap">
        <div className="kf-table-bg" />
        <div className="kf-table-content">
          <p className="kf-table-title">Doctors</p>

          <div className="kf-table-toolbar">
            <div className="kf-table-search">
              <img src="/assets/figma/kf/icon-search-table.svg" alt="" />
              <span>Search</span>
            </div>
            <div className="kf-table-actions">
              <div className="kf-btn-add">
                <img src="/assets/figma/kf/icon-add-circle-sm.svg" alt="" />
                <span>Add New Doctor</span>
              </div>
              <div className="kf-btn-filter">
                <img src="/assets/figma/kf/icon-filter-sm.svg" alt="" />
                <span>Filter</span>
              </div>
            </div>
          </div>

          <div className="kf-doctors-grid kf-table-header-row">
            <img className="kf-checkbox" src="/assets/figma/kf/icon-checkbox.svg" alt="" />
            <span>Doctor Name</span>
            <span>Department</span>
            <span>Mobile Number</span>
            <span>Address</span>
            <span>Status</span>
            <span>Action</span>
          </div>

          {ROWS.map((r) => (
            <div className="kf-doctors-grid kf-table-row" key={r.name}>
              <img className="kf-checkbox" src="/assets/figma/kf/icon-checkbox.svg" alt="" />
              <span className="kf-cell-avatar">
                <img className="kf-avatar" src={`/assets/figma/kf/${r.avatar}`} alt="" />
                {r.name}
              </span>
              <span>{r.dept}</span>
              <span>{r.phone}</span>
              <span className="kf-cell-ellipsis">{r.address}</span>
              <span>
                <span className={`kf-status-tag ${r.status === "Active" ? "kf-status-active" : "kf-status-inactive"}`}>{r.status}</span>
              </span>
              <span className="kf-row-actions">
                <img src="/assets/figma/kf/icon-view.svg" alt="" />
                <img src="/assets/figma/kf/icon-edit.svg" alt="" />
                <img src="/assets/figma/kf/icon-trash.svg" alt="" />
              </span>
            </div>
          ))}

          {SKELETON_ROWS.map((w, i) => (
            <div className="kf-doctors-grid kf-table-row" key={i}>
              <span className="kf-skeleton-bar" style={{ width: 19 }} />
              <img className="kf-skeleton-name" src="/assets/figma/kf/skeleton-name-doctors.svg" alt="" />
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
