import Reveal from './Reveal';

const DEPARTMENTS = [
  {
    name: "Pathology Department",
    members: [
      { name: "Dianne Russell", phone: "(405) 555-0128", avatar: "avatar-dianne1.png" },
      { name: "Kathryn Murphy", phone: "(208) 555-0112", avatar: "avatar-kathryn.png" },
    ],
  },
  {
    name: "Ophthalmology Department",
    members: [
      { name: "Dianne Russell", phone: "(205) 555-0100", avatar: "avatar-dianne2.png" },
      { name: "Arlene McCoy", phone: "(907) 555-0101", avatar: "avatar-arlene.png" },
    ],
  },
];

export default function DepartmentsPreview() {
  return (
    <Reveal as="div" className="kf-card" delay={120}>
      <div className="kf-intro">
        <div className="kf-intro-text">
          <p className="kf-intro-title">Ficha Clínica Centralizada por Departamento</p>
          <p className="kf-intro-desc">Historia clínica electrónica segura, compartida entre todos los departamentos de tu institución.</p>
        </div>
        <div className="kf-intro-btn kf-intro-btn-ghost">
          <img src="/assets/figma/kf/icon-arrow-right-lg.svg" alt="" />
        </div>
      </div>

      <div className="kf-dept-wrap">
        {DEPARTMENTS.map((dept) => (
          <div className="kf-dept-card" key={dept.name}>
            <span className="kf-dept-view-all">View All</span>
            <div className="kf-dept-head">
              <p className="kf-dept-title">{dept.name}</p>
              <p className="kf-dept-count">20 Members</p>
            </div>
            <div className="kf-dept-divider" />
            <div className="kf-dept-members">
              {dept.members.map((m) => (
                <div className="kf-dept-row" key={m.name}>
                  <img className="kf-dept-avatar" src={`/assets/figma/kf/${m.avatar}`} alt="" />
                  <div className="kf-dept-member-text">
                    <p>{m.name}</p>
                    <p>{m.phone}</p>
                  </div>
                  <img className="kf-dept-chevron" src="/assets/figma/kf/icon-chevron-right-sm.svg" alt="" />
                </div>
              ))}
              {[0, 1, 2].map((i) => (
                <div className="kf-dept-row" key={`sk-${i}`}>
                  <img className="kf-dept-avatar-sk" src="/assets/figma/kf/skeleton-avatar-gray.svg" alt="" />
                  <div className="kf-dept-member-text">
                    <span className="kf-skeleton-bar" style={{ width: 154, height: 14 }} />
                    <span className="kf-skeleton-bar" style={{ width: 104, height: 8 }} />
                  </div>
                  <img className="kf-dept-chevron-sk" src="/assets/figma/kf/skeleton-dot-gray.svg" alt="" />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Reveal>
  );
}
