import Reveal from './Reveal';

const DEPARTMENTS = [
  {
    name: "Pathology Department",
    members: [
      { name: "Dianne Russell", phone: "(405) 555-0128", avatar: 1192 },
      { name: "Kathryn Murphy", phone: "(208) 555-0112", avatar: 1193 },
      { name: "Albert Flores", phone: "(907) 555-0101", avatar: 1194 },
      { name: "Cameron Williamson", phone: "(603) 555-0123", avatar: 1195 },
      { name: "Brooklyn Simmons", phone: "(808) 555-0111", avatar: 1196 },
    ],
  },
  {
    name: "Ophthalmology Department",
    members: [
      { name: "Dianne Russell", phone: "(205) 555-0100", avatar: 1197 },
      { name: "Arlene McCoy", phone: "(907) 555-0101", avatar: 1198 },
      { name: "Cody Fisher", phone: "(270) 555-0117", avatar: 1199 },
      { name: "Theresa Webb", phone: "(252) 555-0126", avatar: 1200 },
      { name: "Ronald Richards", phone: "(704) 555-0127", avatar: 1201 },
    ],
  },
  {
    name: "Neurology Department",
    members: [
      { name: "Brooklyn Simmons", phone: "(208) 555-0112", avatar: 1202 },
      { name: "Jenny Wilson", phone: "(308) 555-0121", avatar: 1198 },
      { name: "Cody Fisher", phone: "(702) 555-0122", avatar: 1203 },
      { name: "Bessie Cooper", phone: "(671) 555-0110", avatar: 1200 },
      { name: "Ronald Richards", phone: "(307) 555-0133", avatar: 1204 },
    ],
  },
  {
    name: "Cardiology Department",
    members: [
      { name: "Wade Warren", phone: "(219) 555-0114", avatar: 1205 },
      { name: "Annette Black", phone: "(808) 555-0111", avatar: 1206 },
      { name: "Savannah Nguyen", phone: "(209) 555-0104", avatar: 1207 },
      { name: "Ronald Richards", phone: "(405) 555-0128", avatar: 1208 },
      { name: "Jerome Bell", phone: "(319) 555-0115", avatar: 1209 },
    ],
  },
  {
    name: "Gynaecology Department",
    members: [
      { name: "Wade Warren", phone: "(406) 555-0120", avatar: 1210 },
      { name: "Theresa Webb", phone: "(207) 555-0119", avatar: 1204 },
      { name: "Ralph Edwards", phone: "(239) 555-0108", avatar: 1211 },
      { name: "Arlene McCoy", phone: "(201) 555-0124", avatar: 1212 },
      { name: "Jacob Jones", phone: "(603) 555-0123", avatar: 1213 },
    ],
  },
  {
    name: "Radiology Department",
    members: [
      { name: "Theresa Webb", phone: "(316) 555-0116", avatar: 1200 },
      { name: "Cody Fisher", phone: "(480) 555-0103", avatar: 1199 },
      { name: "Arlene McCoy", phone: "(225) 555-0118", avatar: 1198 },
      { name: "Dianne Russell", phone: "(505) 555-0125", avatar: 1197 },
      { name: "Ronald Richards", phone: "(229) 555-0109", avatar: 1201 },
    ],
  },
];

export default function DashboardShowcase() {
  return (
    <div className="dept-mockup-section">
      <img className="dept-mockup-line-h" src="/assets/figma/dept/line-h.svg" alt="" />
      <img className="dept-mockup-line-v" src="/assets/figma/dept/line-v.svg" alt="" />
      <img className="dept-mockup-sparkle dept-mockup-sparkle-1" src="/assets/figma/dept/icon-sparkle.svg" alt="" />
      <img className="dept-mockup-sparkle dept-mockup-sparkle-2" src="/assets/figma/dept/icon-sparkle.svg" alt="" />
      <img className="dept-mockup-sparkle dept-mockup-sparkle-3" src="/assets/figma/dept/icon-sparkle.svg" alt="" />
      <div className="dept-mockup-outline" />
      <Reveal as="div" className="dept-mockup-card">
        <div className="dept-mockup-header">
          <img className="dept-mockup-logo" src="/assets/figma/dept/logo.svg" alt="Prinstin" />
          <nav className="dept-mockup-nav">
            <span>Overview</span>
            <span>Patients</span>
            <span>Appointments</span>
            <span>Doctors</span>
            <span className="dept-mockup-nav-active">Departments</span>
            <span>Employees</span>
            <span>Pharmacy</span>
          </nav>
          <div className="dept-mockup-header-actions">
            <img src="/assets/figma/dept/icon-notification.svg" alt="" width={17} height={17} />
            <img src="/assets/figma/dept/icon-search-header.svg" alt="" width={17} height={17} />
            <div className="dept-mockup-profile">
              <img className="dept-mockup-profile-pic" src="/assets/figma/dept/profile-pic.png" alt="" />
              <div className="dept-mockup-profile-text">
                <p>Johnson Deo</p>
                <p>Admin</p>
              </div>
              <img src="/assets/figma/dept/icon-chevron-down.svg" alt="" width={10} height={10} />
            </div>
          </div>
        </div>

        <div className="dept-mockup-body">
          <p className="dept-mockup-title">Departments</p>

          <div className="dept-mockup-toolbar">
            <div className="dept-mockup-search">
              <img src="/assets/figma/dept/icon-search-input.svg" alt="" width={17} height={17} />
              <span>Search</span>
            </div>
            <div className="dept-mockup-toolbar-actions">
              <div className="dept-mockup-btn-primary">
                <img src="/assets/figma/dept/icon-add-circle.svg" alt="" width={17} height={17} />
                <span>Add New Department</span>
              </div>
              <div className="dept-mockup-btn-secondary">
                <img src="/assets/figma/dept/icon-filter.svg" alt="" width={17} height={17} />
                <span>Filter</span>
              </div>
            </div>
          </div>

          <div className="dept-mockup-grid">
            {DEPARTMENTS.map((dept) => (
              <div className="dept-mockup-card-item" key={dept.name}>
                <span className="dept-mockup-view-all">View All</span>
                <div className="dept-mockup-card-head">
                  <p className="dept-mockup-card-title">{dept.name}</p>
                  <p className="dept-mockup-card-count">20 Members</p>
                </div>
                <div className="dept-mockup-divider" />
                <div className="dept-mockup-members">
                  {dept.members.map((m, i) => (
                    <div className="dept-mockup-member-row" key={i}>
                      <img className="dept-mockup-avatar" src={`/assets/figma/dept/avatar-${m.avatar}.png`} alt="" />
                      <div className="dept-mockup-member-text">
                        <p>{m.name}</p>
                        <p>{m.phone}</p>
                      </div>
                      <img className="dept-mockup-chevron" src="/assets/figma/dept/icon-chevron-right.svg" alt="" width={8} height={17} />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </div>
  );
}
