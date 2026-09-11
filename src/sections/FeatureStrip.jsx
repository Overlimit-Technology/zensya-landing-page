const FEATURES = [
  {
    title: "Make Appointment",
    desc: "We make easy for you to make an appointment with the doctor of your choice.",
    icon: (
      <path d="M4 5h16M4 12h16M4 19h10" strokeWidth="2" strokeLinecap="round" />
    ),
  },
  {
    title: "Find Best Doctors",
    desc: "We provide you with a carefully curated list of the best doctors for your treatment.",
    icon: <circle cx="12" cy="12" r="8" strokeWidth="2" />,
  },
  {
    title: "Online Pharmacy",
    desc: "We can also provide you with prescription medicine after your online consultation.",
    icon: <path d="M12 4v16M4 12h16" strokeWidth="2" strokeLinecap="round" />,
  },
];

const LOGOS = ["Udemy", "Zendesk", "Monday", "Slack", "Oracle"];

export default function FeatureStrip() {
  return (
    <section className="px-6">
      <div className="mx-auto max-w-7xl">
        <div className="grid sm:grid-cols-3 gap-5 -mt-4 mb-20">
          {FEATURES.map((f) => (
            <div
              key={f.title}
              className="bg-sky rounded-2xl p-6 flex flex-col gap-3"
            >
              <div className="w-10 h-10 rounded-full bg-page flex items-center justify-center">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0D1B2A">
                  {f.icon}
                </svg>
              </div>
              <h3 className="font-display font-semibold text-heading text-base">
                {f.title}
              </h3>
              <p className="text-ink/50 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6 pb-20 opacity-40 grayscale">
          {LOGOS.map((logo) => (
            <span key={logo} className="font-display font-semibold text-xl text-ink">
              {logo}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
